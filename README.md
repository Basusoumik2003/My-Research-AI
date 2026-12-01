# My Research AI — Unified AI-Powered Research Intelligence Platform

Production-oriented modular monolith monorepo for academic discovery, private RAG-based research knowledge bases, Research Copilot, literature review, research gap analysis, collaboration, and institutional SaaS.

## Engineering Documentation (`docs/`)

All primary source-of-truth engineering documents live untouched inside `docs/`:

- `docs/PRD.md` — Product vision, personas, scope (P0/P1/P2), journeys, and requirements
- `docs/ARCHITECTURE.md` — Modular monolith boundaries, tenancy, discovery, ingestion, RAG, security, and observability
- `docs/DATABASE.md` — Logical ERD, PostgreSQL tables, Qdrant payload design, indexes, and data lifecycle
- `docs/API_SPEC.md` — `/api/v1` REST contracts, error envelope, SSE streaming, and security checklist
- `docs/AI_RAG_DESIGN.md` — Parsing, OCR, section-aware chunking, BGE-M3/reranking, citation validation, LangGraph, and evaluations
- `docs/TASKS.md` — Delivery milestones (M0–M7), epics (E0–E9), sprint sequence, and MVP release gates
- `docs/DESIGN_SYSTEM.md` — Visual environments, design tokens, typography, components, and WCAG 2.2 AA standards

## Repository Layout

- `frontend/` — React, TypeScript, Vite, Material UI, Tailwind CSS, Framer Motion, Lucide React, Zustand
- `backend/app/` — FastAPI modular monolith (14 bounded domain modules, shared contracts, scholarly adapters, AI/RAG pipelines)
- `backend/workers/` — Independently scalable asynchronous background workers
- `backend/migrations/` — Alembic schema, index, and PostgreSQL RLS migrations
- `backend/evals/` — Curated RAG retrieval, citation validity, and extraction evaluation harness
- `backend/tests/` — Unit, integration, cross-tenant security, provider contract, worker, and load tests
- `infra/` — Docker, PostgreSQL, Qdrant, Redis, AWS S3, OpenTelemetry/Prometheus/Grafana, and Terraform IaC
- `.github/` — CI/CD workflows, security scanning, and gated evaluation pipelines
- `scripts/` — Operational and developer automation scripts

## Local Infrastructure

Copy `.env.example` to `.env`, then start core backing services:

```bash
make infra-up
```
