# Document Processing Service

FastAPI service on port 8090. It accepts the durable internal
`document.processing.requested.v1` event at
`POST /internal/v1/processing/events`, downloads the private S3 object, parses
PDF pages with PyMuPDF, normalizes text, creates deterministic SHA-256 chunks,
and stores job/extraction/chunk metadata in `processing_db`.

Chunk defaults are 800 target, 1000 maximum, 120 overlap, and 100 minimum
tokens; configure `CHUNK_*_TOKENS`. Apply the Alembic revision
`20261203040000_create_processing_tables` with `alembic upgrade head`.

The current adapter explicitly rejects encrypted, corrupted, and image-only
PDFs. OCR and Docling are future adapters. S3 access uses the boto3 default
credential chain and no public URLs.
