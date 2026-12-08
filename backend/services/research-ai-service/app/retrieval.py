import httpx
from uuid import UUID
from .config import settings
async def retrieve(user_id: UUID, query: str, project_id: UUID | None = None, document_id: UUID | None = None) -> list[dict]:
    body={"query":query,"projectId":str(project_id) if project_id else None,"documentId":str(document_id) if document_id else None,"topK":settings.top_k}
    async with httpx.AsyncClient(timeout=20) as client:
        response=await client.post(f"{settings.embedding_service_url}/internal/v1/embeddings/search",json=body,headers={"Authorization":f"Bearer {user_id}"}); response.raise_for_status()
    return [x for x in response.json().get("items",[]) if float(x.get("similarityScore") or 0) >= settings.min_score][:settings.max_chunks]
def context(chunks: list[dict]) -> tuple[str,list[dict]]:
    used=[]; seen=set(); parts=[]
    for c in chunks:
        if c.get("chunkId") in seen: continue
        seen.add(c.get("chunkId")); used.append(c); i=len(used); parts.append(f"[SOURCE {i}]\nDocument ID: {c.get('documentId')}\nPage: {c.get('pageStart') or 'unknown'}-{c.get('pageEnd') or 'unknown'}\nSection: {c.get('sectionTitle') or 'unknown'}\nContent: {c.get('content','')}")
    return "\n\n".join(parts), used
