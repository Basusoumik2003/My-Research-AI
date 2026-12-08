# Qdrant schema

Collection: `research_document_chunks`, cosine distance, dense dimension 1024
by default. Payload indexes cover `userId`, `projectId`, `documentId`, and
`documentVersionId`. Point IDs are deterministic UUID5 values from version and
chunk index. User filtering is mandatory for search.
