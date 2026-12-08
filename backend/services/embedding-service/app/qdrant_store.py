import os
from qdrant_client import QdrantClient, models
class VectorStore:
    def __init__(self): self.collection = os.getenv("QDRANT_COLLECTION", "research_document_chunks"); self.client = QdrantClient(url=os.getenv("QDRANT_URL", "http://localhost:6333"), api_key=os.getenv("QDRANT_API_KEY") or None, check_compatibility=False)
    def ensure(self, dimension: int):
        try: self.client.get_collection(self.collection)
        except Exception:
            self.client.create_collection(self.collection, vectors_config=models.VectorParams(size=dimension, distance=models.Distance.COSINE))
            for field in ("userId", "projectId", "documentId", "documentVersionId"): self.client.create_payload_index(self.collection, field, models.PayloadSchemaType.KEYWORD)
    def upsert(self, vectors, chunks):
        self.client.upsert(self.collection, [models.PointStruct(id=str(c["chunkId"]), vector=v, payload=c) for v, c in zip(vectors, chunks)])
    def search(self, vector, user_id: str, project_id: str | None, document_id: str | None, limit: int):
        must = [models.FieldCondition(key="userId", match=models.MatchValue(value=user_id))]
        if project_id: must.append(models.FieldCondition(key="projectId", match=models.MatchValue(value=project_id)))
        if document_id: must.append(models.FieldCondition(key="documentId", match=models.MatchValue(value=document_id)))
        return self.client.query_points(self.collection, query=vector, query_filter=models.Filter(must=must), limit=limit, with_payload=True).points
    def delete_filter(self, key: str, value: str): self.client.delete(self.collection, models.FilterSelector(filter=models.Filter(must=[models.FieldCondition(key=key, match=models.MatchValue(value=value))])))
