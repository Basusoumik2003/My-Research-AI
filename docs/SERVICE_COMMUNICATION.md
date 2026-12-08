# Service Communication

Synchronous calls use versioned REST endpoints under `/api/v1`, private service
URLs, explicit timeouts, and correlation IDs. Asynchronous contracts use the
shared event envelope and are intended for Redis Streams; Redis Pub/Sub is not
used for durable jobs.

Future event types include `user.created`, `project.created`,
`document.uploaded`, `document.processing.requested`,
`document.processing.completed`, and `document.processing.failed`. Consumers
must persist processed event IDs and safely retry idempotent handlers.
