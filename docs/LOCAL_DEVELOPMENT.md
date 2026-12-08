# Local Development

1. Copy `.env.example` to `.env` and replace local secrets.
2. Start the foundation with `docker compose up --build`.
3. Check the gateway with `http://localhost:8080/health` and `/ready`.

Only port 8080 is exposed by Compose for application traffic. PostgreSQL,
Redis, Qdrant, and MinIO are reachable by services on the internal network.
MinIO is the local AWS S3-compatible implementation.

Node service commands run from `backend/`, for example:
`npm run typecheck --workspace=@my-research/project-service`.
Python services use Python 3.12 virtual environments and `pip install -e .[dev]`.
