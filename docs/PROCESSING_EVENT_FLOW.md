# Processing event flow

Document Service writes `document.processing.requested` to its outbox after a
verified upload. The processing service accepts the versioned event, deduplicates
by `eventId`, persists processing state, extracts/chunks the object, and is
designed to hand chunks to the embedding service. Event delivery should use the
existing durable broker/Redis Streams integration; Redis Pub/Sub is not used.
