# Embedding model setup

For production install the sentence-transformers runtime and cache
`BAAI/bge-m3` locally or in the image. Set `EMBEDDING_DEVICE=cpu` for local
development or `cuda` for a GPU worker, plus `EMBEDDING_BATCH_SIZE` and
`EMBEDDING_NORMALIZE=true`. BGE-M3 is large; CPU inference is suitable for
development only.
