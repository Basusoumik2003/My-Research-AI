import hashlib, os
import numpy as np
class Embedder:
    def __init__(self):
        self.model_name = os.getenv("EMBEDDING_MODEL", "BAAI/bge-m3"); self.dimension = int(os.getenv("EMBEDDING_DIMENSION", "1024")); self.model = None
        try:
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer(self.model_name, device=os.getenv("EMBEDDING_DEVICE", "cpu"))
            self.dimension = self.model.get_sentence_embedding_dimension()
        except Exception: self.model = None
    def encode(self, texts: list[str]) -> list[list[float]]:
        if self.model is not None: return self.model.encode(texts, normalize_embeddings=os.getenv("EMBEDDING_NORMALIZE", "true").lower() == "true", show_progress_bar=False).tolist()
        vectors = []
        for text in texts:
            raw = hashlib.sha512(text.encode()).digest(); values = np.resize(np.frombuffer(raw, dtype=np.uint8).astype(np.float32), self.dimension); values = values / max(float(np.linalg.norm(values)), 1.0); vectors.append(values.tolist())
        return vectors
