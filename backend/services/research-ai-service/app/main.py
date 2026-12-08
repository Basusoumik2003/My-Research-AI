import json, time
from uuid import UUID
from fastapi import FastAPI, Depends, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field
from sqlalchemy import select
from .auth import user_id
from .config import settings
from .db import get_sessions
from .llm import generate
from .models import ResearchConversation, ResearchMessage, ResearchCitation, ResearchFeedback, ResearchQueryLog
from .retrieval import retrieve, context
app=FastAPI(title="Research AI Service",version="v1")
class ConversationIn(BaseModel): title:str|None=None; projectId:UUID|None=None; conversationType:str="GENERAL"
class AskIn(BaseModel): question:str=Field(min_length=2,max_length=10000); conversationId:UUID|None=None; projectId:UUID|None=None; documentId:UUID|None=None
class FeedbackIn(BaseModel): rating:str; feedbackText:str|None=None
def conv_data(c): return {"id":str(c.id),"title":c.title,"projectId":str(c.project_id) if c.project_id else None,"conversationType":c.conversation_type,"status":c.status,"createdAt":c.created_at,"updatedAt":c.updated_at}
@app.get("/health")
async def health(): return {"status":"ok","service":"research-ai-service"}
@app.get("/ready")
async def ready(): return {"status":"ready","service":"research-ai-service","llmProvider":settings.llm_provider}
@app.post("/api/v1/research/conversations")
async def create_conversation(body:ConversationIn,user:UUID=Depends(user_id)):
    async with get_sessions()() as db:
        c=ResearchConversation(user_id=user,project_id=body.projectId,title=body.title or "New research conversation",conversation_type=body.conversationType); db.add(c); await db.commit(); await db.refresh(c); return {"success":True,"data":conv_data(c)}
@app.get("/api/v1/research/conversations")
async def list_conversations(user:UUID=Depends(user_id)):
    async with get_sessions()() as db: return {"success":True,"data":[conv_data(x) for x in (await db.scalars(select(ResearchConversation).where(ResearchConversation.user_id==user).order_by(ResearchConversation.updated_at.desc()))).all()]}
async def ask(body:AskIn,user:UUID,mode="ask"):
    started=time.perf_counter(); chunks=await retrieve(user,body.question,body.projectId,body.documentId); source_context,used=context(chunks); history=[]
    async with get_sessions()() as db:
        c=None
        if body.conversationId: c=await db.scalar(select(ResearchConversation).where(ResearchConversation.id==body.conversationId,ResearchConversation.user_id==user))
        if not c: c=ResearchConversation(user_id=user,project_id=body.projectId,title=body.question[:80],conversation_type="DOCUMENT" if body.documentId else "PROJECT" if body.projectId else "GENERAL"); db.add(c); await db.flush()
        history=[{"role":m.role.lower(),"content":m.content} for m in (await db.scalars(select(ResearchMessage).where(ResearchMessage.conversation_id==c.id).order_by(ResearchMessage.created_at.desc()).limit(settings.history_window))).all()][::-1]
        msg=ResearchMessage(conversation_id=c.id,user_id=user,role="USER",content=body.question,status="COMPLETED"); db.add(msg); await db.flush()
        try: answer,provider,model=await generate(body.question,source_context,history); status="COMPLETED"
        except Exception as e: answer="The configured AI provider is temporarily unavailable."; provider=model=None; status="FAILED"
        assistant=ResearchMessage(conversation_id=c.id,user_id=user,role="ASSISTANT",content=answer,status=status,model_provider=provider,model_name=model,latency_ms=int((time.perf_counter()-started)*1000)); db.add(assistant); await db.flush()
        citations=[]
        for i,x in enumerate(used,1):
            try: citation=ResearchCitation(message_id=assistant.id,document_id=UUID(x["documentId"]),document_version_id=UUID(x["documentVersionId"]),chunk_id=UUID(x["chunkId"]),citation_index=i,page_start=x.get("pageStart"),page_end=x.get("pageEnd"),section_title=x.get("sectionTitle"),quoted_text=(x.get("content") or "")[:500],relevance_score=x.get("similarityScore")); db.add(citation); citations.append({"citationIndex":i,**{k:x.get(k) for k in ("documentId","documentVersionId","chunkId","pageStart","pageEnd","sectionTitle")}})
            except (KeyError,ValueError): continue
        db.add(ResearchQueryLog(user_id=user,conversation_id=c.id,project_id=body.projectId,query_type=mode,retrieval_count=len(used),model_provider=provider,model_name=model,latency_ms=int((time.perf_counter()-started)*1000),status=status)); await db.commit()
        return {"conversationId":str(c.id),"messageId":str(assistant.id),"answer":answer,"citations":citations,"retrieval":{"retrievedCount":len(chunks),"usedCount":len(used)},"model":{"provider":provider,"name":model}}
@app.post("/api/v1/research/ask")
async def ask_endpoint(body:AskIn,user:UUID=Depends(user_id)): return {"success":True,"data":await ask(body,user)}
@app.post("/api/v1/research/chat")
async def chat(body:AskIn,user:UUID=Depends(user_id)): return {"success":True,"data":await ask(body,user,"chat")}
@app.post("/api/v1/research/projects/{project_id}/ask")
async def project_ask(project_id:UUID,body:AskIn,user:UUID=Depends(user_id)): body.projectId=project_id; return {"success":True,"data":await ask(body,user,"project")}
@app.post("/api/v1/research/documents/{document_id}/ask")
async def document_ask(document_id:UUID,body:AskIn,user:UUID=Depends(user_id)): body.documentId=document_id; return {"success":True,"data":await ask(body,user,"document")}
@app.post("/api/v1/research/chat/stream")
async def stream(body:AskIn,user:UUID=Depends(user_id)):
    async def events():
        yield f"event: message.started\ndata: {json.dumps({'status':'started'})}\n\n"; result=await ask(body,user,"stream"); yield f"event: message.completed\ndata: {json.dumps(result)}\n\n"
    return StreamingResponse(events(),media_type="text/event-stream")
@app.post("/api/v1/research/messages/{message_id}/feedback")
async def feedback(message_id:UUID,body:FeedbackIn,user:UUID=Depends(user_id)):
    if body.rating not in ("POSITIVE","NEGATIVE"): raise HTTPException(400,"rating must be POSITIVE or NEGATIVE")
    async with get_sessions()() as db: db.add(ResearchFeedback(user_id=user,message_id=message_id,rating=body.rating,feedback_text=body.feedbackText)); await db.commit(); return {"success":True}
