import os
import json
import urllib.request
from datetime import datetime, timezone
from uuid import UUID
import boto3
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from .chunking import chunk_pages
from .models import DocumentChunk, DocumentProcessingJob, ExtractedDocument
from .parser import PyMuPDFParser
load_dotenv()
app = FastAPI(title="Document Processing Service", version="v1")
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql+asyncpg://postgres:database2003@localhost:5432/processing_db")
engine = None; sessions = None
def get_sessions():
    global engine, sessions
    if sessions is None:
        engine = create_async_engine(DATABASE_URL, pool_pre_ping=True); sessions = async_sessionmaker(engine, expire_on_commit=False)
    return sessions
class ProcessingEvent(BaseModel):
    eventId: UUID; eventType: str; data: dict

def send_embeddings(chunks, event: ProcessingEvent):
    body = {
        "chunks": [
            {
                "documentId": str(event.data["documentId"]),
                "documentVersionId": str(event.data["documentVersionId"]),
                "userId": str(event.data["userId"]),
                "projectId": str(event.data["projectId"]) if event.data.get("projectId") else None,
                "chunkIndex": chunk.index,
                "content": chunk.content,
                "pageStart": chunk.page_start,
                "pageEnd": chunk.page_end,
                "sectionTitle": chunk.section_title,
                "metadata": {"sourceType": "PDF"},
                "contentHash": chunk.content_hash,
            }
            for chunk in chunks
        ]
    }
    request = urllib.request.Request(
        f"{os.getenv('EMBEDDING_SERVICE_URL', 'http://localhost:8091')}/internal/v1/embeddings/batch",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "Authorization": "Bearer internal-processing"},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=180) as response:
        if response.status >= 300:
            raise RuntimeError(f"Embedding service returned HTTP {response.status}")

def notify_document_service(event: ProcessingEvent, status: str):
    request = urllib.request.Request(
        f"{os.getenv('DOCUMENT_SERVICE_URL', 'http://localhost:8084')}/internal/v1/documents/{event.data['documentId']}/processing-status",
        data=json.dumps({"status": status}).encode(),
        headers={"Content-Type": "application/json", "x-internal-service-token": os.getenv("INTERNAL_SERVICE_TOKEN", "local-internal-service-token")},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        if response.status >= 300:
            raise RuntimeError(f"Document service returned HTTP {response.status}")
@app.get("/health")
async def health(): return {"status": "ok", "service": "document-processing"}
@app.get("/ready")
async def ready(): return {"status": "ready", "service": "document-processing"}
@app.post("/internal/v1/processing/events")
async def accept_event(event: ProcessingEvent):
    print(f"[document-processing] received {event.eventType} for document {event.data.get('documentId')}", flush=True)
    if event.eventType not in ("document.processing.requested", "document.processing.requested.v1"): raise HTTPException(400, "Unsupported event type")
    required = ("documentId", "documentVersionId", "userId", "bucket", "objectKey")
    if any(k not in event.data for k in required): raise HTTPException(422, "Invalid processing event")
    async with get_sessions()() as db:
        existing = await db.scalar(select(DocumentProcessingJob).where(DocumentProcessingJob.event_id == event.eventId))
        if existing: return {"jobId": str(existing.id), "status": existing.status, "idempotent": True}
        job = DocumentProcessingJob(event_id=event.eventId, document_id=event.data["documentId"], document_version_id=event.data["documentVersionId"], user_id=event.data["userId"], project_id=event.data.get("projectId"), status="PROCESSING", stage="DOWNLOAD", started_at=datetime.now(timezone.utc)); db.add(job); await db.commit(); await db.refresh(job)
    try:
        s3 = boto3.client("s3", region_name=os.getenv("AWS_REGION", "ap-south-1"), endpoint_url=os.getenv("S3_ENDPOINT_URL") or None); raw = s3.get_object(Bucket=event.data["bucket"], Key=event.data["objectKey"])["Body"].read()
        pages = PyMuPDFParser().parse(raw); chunks = chunk_pages(pages, int(os.getenv("CHUNK_TARGET_TOKENS", "800")), int(os.getenv("CHUNK_MAX_TOKENS", "1000")), int(os.getenv("CHUNK_OVERLAP_TOKENS", "120")), int(os.getenv("CHUNK_MIN_TOKENS", "100")))
        async with get_sessions()() as db:
            job = await db.get(DocumentProcessingJob, job.id); job.stage = "EXTRACTION"; db.add(ExtractedDocument(document_id=job.document_id, document_version_id=job.document_version_id, user_id=job.user_id, extraction_status="COMPLETED", page_count=len(pages), word_count=sum(len(p.text.split()) for p in pages), character_count=sum(len(p.text) for p in pages), parser_name="pymupdf", parser_version="1.x", metadata_json={"sourceType": "PDF"}))
            for c in chunks: db.add(DocumentChunk(document_id=job.document_id, document_version_id=job.document_version_id, user_id=job.user_id, project_id=job.project_id, chunk_index=c.index, content=c.content, token_count=c.token_count, page_start=c.page_start, page_end=c.page_end, section_title=c.section_title, metadata_json={"sourceType": "PDF"}, content_hash=c.content_hash))
            await db.commit()
        send_embeddings(chunks, event)
        print(f"[document-processing] embeddings generated for document {event.data['documentId']}: {len(chunks)} chunks", flush=True)
        notify_document_service(event, "READY")
        async with get_sessions()() as db:
            job = await db.get(DocumentProcessingJob, job.id); job.status = "COMPLETED"; job.stage = "EMBEDDING_COMPLETED"; job.completed_at = datetime.now(timezone.utc); await db.commit()
        return {"jobId": str(job.id), "status": "COMPLETED", "pageCount": len(pages), "chunkCount": len(chunks)}
    except Exception as exc:
        print(f"[document-processing] failed for document {event.data.get('documentId')}: {exc}", flush=True)
        try:
            notify_document_service(event, "FAILED")
        except Exception:
            pass
        async with get_sessions()() as db:
            job = await db.get(DocumentProcessingJob, job.id); job.status = "FAILED"; job.error_code = str(exc)[:64]; job.error_message = "Document processing failed"; await db.commit()
        raise HTTPException(422, "Document processing failed")
@app.get("/internal/v1/processing/jobs/{job_id}")
async def get_job(job_id: UUID):
    async with get_sessions()() as db:
        job = await db.get(DocumentProcessingJob, job_id)
        if not job: raise HTTPException(404, "Job not found")
        return {"jobId": str(job.id), "status": job.status, "stage": job.stage, "retryCount": job.retry_count, "errorCode": job.error_code, "startedAt": job.started_at, "completedAt": job.completed_at}
@app.get("/internal/v1/processing/documents/{document_id}/status")
async def document_status(document_id: UUID):
    async with get_sessions()() as db:
        job = await db.scalar(select(DocumentProcessingJob).where(DocumentProcessingJob.document_id == document_id).order_by(DocumentProcessingJob.created_at.desc()))
        if not job: raise HTTPException(404, "Processing job not found")
        return {"jobId": str(job.id), "status": job.status, "stage": job.stage, "retryCount": job.retry_count}
