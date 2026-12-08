# Document Service

The Document Service owns document metadata, version metadata, upload sessions,
audit activities, an outbox, and private S3 object access. It never reads
`user_db`, `project_db`, or `auth_db`; `userId` and `projectId` are external UUIDs.

## Workflow

`POST /api/v1/documents/upload/initiate` validates a PDF request, optionally
checks project ownership through Project Service, creates document/version/session
records transactionally, writes `document.upload.initiated` to the outbox, and
returns a five-minute presigned PUT URL. The browser uploads directly to S3.
`POST /api/v1/documents/upload/complete` performs `HeadObject` verification
(size/content type) before marking the records uploaded and writing the uploaded
event. URLs are bearer credentials and are never persisted or logged.

## API

Authenticated routes: `GET /documents`, `GET /documents/:id`, `PATCH /documents/:id`,
`POST /documents/:id/download-url`, `DELETE /documents/:id`,
`POST /documents/:id/restore`, `GET /documents/:id/versions`, and the upload
initiate/complete/cancel routes. Download URLs are short-lived and private.

## Storage and configuration

Use IAM workload identity in production (`AWS_REGION`, `AWS_S3_BUCKET`,
`AWS_S3_UPLOAD_PREFIX`, `AWS_S3_PRESIGNED_URL_EXPIRY`,
`AWS_S3_DOWNLOAD_URL_EXPIRY`, `AWS_S3_MAX_FILE_SIZE_MB`). Local MinIO can use
`S3_ENDPOINT_URL` and `S3_FORCE_PATH_STYLE=true`. Do not set AWS access keys in
source-controlled files; rotate any key that has been exposed.

The current implementation accepts PDF metadata only. MIME/extension checks do
not prove PDF validity; malware scanning and structural validation belong to the
future processing/security workflow. Physical S3 cleanup is intentionally
asynchronous and soft deletion is used first.

## Database

Run from this service directory: `npm run migrate:deploy`. The migration is
`20261203030000_create_document_management_tables`. The schema contains
Document, DocumentVersion, DocumentUpload, DocumentActivity, and OutboxEvent.
