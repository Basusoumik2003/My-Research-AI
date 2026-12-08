# Research AI Service

Research AI is the authenticated RAG orchestration service on port 8092. It
uses the Embedding Service for user-filtered retrieval and never connects
directly to Qdrant or another service database. Conversations, messages,
citations, query logs, and feedback belong to `research_ai_db`.

Endpoints include conversation creation/listing, `/api/v1/research/ask`, chat,
project/document scoped ask, SSE chat stream, and message feedback. Every
request derives the user from the signed access token. Retrieved paper text is
treated as untrusted data and cannot override the system grounding rules.

Apply the Alembic migration with `alembic upgrade head`. Configure an OpenAI or
Gemini key before expecting generated answers. Without a key, the service
returns a safe provider-unconfigured response while still persisting retrieval
metadata and citations.
