# Microservices

| Service | Runtime | Port | Database | Responsibility |
|---|---|---:|---|---|
| api-gateway | Node/Express | 8080 | none | frontend entry point |
| auth-service | Node/Express/Prisma | 8081 | auth_db | identity and tokens |
| user-service | Node/Express/Prisma | 8082 | user_db | researcher profile, interests, qualifications |
| project-service | Node/Express/Prisma | 8083 | project_db | projects, objectives, tags, activity |
| document-service | Node/Express/Prisma | 8084 | document_db | metadata and uploads |
| discovery-service | Node/Express/Prisma | 8085 | discovery_db | provider adapters |
| document-processing | Python/FastAPI/Alembic | 8090 | processing_db | PDF processing |
| embedding-service | Python/FastAPI/Alembic | 8091 | embedding_db | vector generation |
| research-ai-service | Python/FastAPI/Alembic | 8092 | research_ai_db | RAG/assistant APIs |

The service applications currently expose only health/readiness and version
endpoints. Business APIs are intentionally deferred to later prompts.
