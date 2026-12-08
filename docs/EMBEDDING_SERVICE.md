# Embedding Service

FastAPI service on port 8091. It owns Qdrant collection
`research_document_chunks`, enforces the trusted internal authorization header,
and exposes batch/generate/search plus document/version deletion APIs under
`/internal/v1/embeddings`.

`EMBEDDING_MODEL` defaults to `BAAI/bge-m3`; when sentence-transformers is
installed it loads once per worker. A deterministic normalized development
fallback keeps CPU-only tests and local boot usable; production must install and
load the configured model. `EMBEDDING_DIMENSION` defaults to 1024.

Every search adds a Qdrant `userId` filter before optional project/document
filters. Collection creation and payload indexes are idempotent.
