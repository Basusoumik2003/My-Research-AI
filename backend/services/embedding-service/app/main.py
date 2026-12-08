from uuid import UUID, uuid5, NAMESPACE_URL
from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field
from .embedder import Embedder
from .qdrant_store import VectorStore
app = FastAPI(title="Embedding Service", version="v1")
embedder = Embedder(); store = VectorStore()
class Chunk(BaseModel):
    chunkId: UUID | None = None; documentId: UUID; documentVersionId: UUID; userId: UUID; projectId: UUID | None = None; chunkIndex: int; content: str; pageStart: int | None = None; pageEnd: int | None = None; sectionTitle: str | None = None; metadata: dict = {}; contentHash: str
class Batch(BaseModel): chunks: list[Chunk] = Field(min_length=1, max_length=128)
class Search(BaseModel): query: str = Field(min_length=1, max_length=2000); projectId: UUID | None = None; documentId: UUID | None = None; topK: int = Field(default=10, ge=1, le=50)
def trusted_user(header: str | None) -> str:
    if not header or not header.startswith("Bearer "): raise HTTPException(401, "Internal authentication required")
    return header[7:]
@app.get("/health")
async def health(): return {"status": "ok", "service": "embedding-service", "model": embedder.model_name, "modelLoaded": embedder.model is not None}
@app.get("/ready")
async def ready():
    try: store.ensure(embedder.dimension); return {"status": "ready", "service": "embedding-service", "dimension": embedder.dimension}
    except Exception: raise HTTPException(503, "Qdrant unavailable")
@app.post("/internal/v1/embeddings/batch")
async def batch(body: Batch, authorization: str | None = Header(default=None)):
    trusted_user(authorization); chunks = []
    for chunk in body.chunks:
        point = chunk.model_dump(); point["chunkId"] = str(chunk.chunkId or uuid5(NAMESPACE_URL, f"{chunk.documentVersionId}:{chunk.chunkIndex}")); point["userId"] = str(chunk.userId); chunks.append(point)
    vectors = embedder.encode([c["content"] for c in chunks]); store.ensure(len(vectors[0])); store.upsert(vectors, chunks); return {"count": len(chunks), "dimension": len(vectors[0])}
@app.post("/internal/v1/embeddings/generate")
async def generate(chunk: Chunk, authorization: str | None = Header(default=None)): return await batch(Batch(chunks=[chunk]), authorization)
@app.post("/internal/v1/embeddings/search")
async def search(body: Search, authorization: str | None = Header(default=None)):
    user_id = trusted_user(authorization); points = store.search(embedder.encode([body.query])[0], user_id, str(body.projectId) if body.projectId else None, str(body.documentId) if body.documentId else None, body.topK)
    return {"items": [{"chunkId": p.payload.get("chunkId"), "documentId": p.payload.get("documentId"), "documentVersionId": p.payload.get("documentVersionId"), "content": p.payload.get("content"), "similarityScore": p.score, "pageStart": p.payload.get("pageStart"), "pageEnd": p.payload.get("pageEnd"), "sectionTitle": p.payload.get("sectionTitle"), "metadata": p.payload.get("metadata", {})} for p in points]}
@app.delete("/internal/v1/embeddings/documents/{document_id}")
async def delete_document(document_id: UUID, authorization: str | None = Header(default=None)): trusted_user(authorization); store.delete_filter("documentId", str(document_id)); return {"deleted": True}
@app.delete("/internal/v1/embeddings/versions/{version_id}")
async def delete_version(version_id: UUID, authorization: str | None = Header(default=None)): trusted_user(authorization); store.delete_filter("documentVersionId", str(version_id)); return {"deleted": True}
