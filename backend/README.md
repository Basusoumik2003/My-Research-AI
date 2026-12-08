# My Research Backend

This directory contains the Phase 2 microservices foundation. The existing
`app/` package is preserved as a legacy/reference backend while new services
live under `services/` and communicate through documented APIs and events.

## Local development

```bash
docker compose up --build
```

Only the API Gateway is exposed as a frontend-facing service. Local S3
storage is provided by MinIO and uses the AWS S3 API.

See `../docs/LOCAL_DEVELOPMENT.md` and `../docs/BACKEND_ARCHITECTURE.md`.
