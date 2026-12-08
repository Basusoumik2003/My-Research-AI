# Backend Architecture

My Research uses independently deployable services. The React frontend calls
the API Gateway; the gateway calls domain services over private Docker network
HTTP. The current `backend/app` package is preserved as legacy/reference code.

Node services own Auth, User, Project, Document, and Discovery domains.
Python services own document processing, embeddings, and research AI.
PostgreSQL is one local instance with one database per owning service.

## Foundation boundaries

No service reads another service's tables. Shared packages contain only
language-neutral event contracts, logging helpers, security helpers, and small
utilities. ORM models remain service-local.
