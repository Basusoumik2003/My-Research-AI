.PHONY: infra-up infra-down infra-logs lint typecheck test eval openapi

infra-up:
	docker compose up -d postgres qdrant redis minio

infra-down:
	docker compose down

infra-logs:
	docker compose logs -f postgres qdrant redis minio

lint:
	@echo "Run frontend and backend linters once dependencies are installed."

typecheck:
	@echo "Run frontend tsc and backend mypy once dependencies are installed."

test:
	@echo "Run frontend Vitest/Playwright and backend Pytest suites once implemented."

eval:
	@echo "Run backend/evals/runner.py once RAG pipelines are implemented."

openapi:
	@echo "Export FastAPI OpenAPI schema to docs/api/ and frontend/src/types/ once APIs are implemented."
