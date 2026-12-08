# Database Ownership

Each service has a separate database and credentials. The API Gateway has no
database access. Cross-domain data is referenced by UUID and resolved through
service APIs or events. S3/MinIO objects belong to Document Service; Qdrant
collections belong to Embedding Service.

| Owner | Database |
|---|---|
| Auth Service | auth_db |
| User Service | user_db |
| Project Service | project_db |
| Document Service | document_db |
| Discovery Service | discovery_db |
| Document Processing | processing_db |
| Embedding Service | embedding_db |
| Research AI Service | research_ai_db |
