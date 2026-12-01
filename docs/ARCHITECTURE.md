---
status: Draft for engineering review
subtitle: Unified AI-Powered Research Intelligence Platform
title: System Architecture
version: 1.2
---

# 1. Architecture goals

-   Support individual SaaS users and institution tenants.
-   Combine external academic discovery with private RAG.
-   Enforce tenant and project isolation at every data boundary.
-   Preserve scholarly metadata provenance and document-level evidence.
-   Start with a modular monolith and asynchronous workers.
-   Keep provider, model, vector database, and object storage
    integrations replaceable.
-   Present exactly three user-facing assistant modes through one
    Research Copilot Orchestrator; keep capability execution bounded,
    deterministic where possible, and permission-checked outside the
    LLM.

# 2. High-level architecture

``` text
Web Client (React + TypeScript)
        |
   API Gateway / FastAPI
        |
        +-- Identity & Tenant Module
        +-- Project & Collaboration Module
        +-- Discovery Module ---- Academic Provider Adapters
        +-- Library & Document Module
        +-- Research Copilot Orchestrator
        |     +-- Research Assistant workflow
        |     +-- Literature Review Assistant workflow
        |     +-- Academic Writing Assistant workflow
        +-- Reusable discovery, retrieval, literature, citation
        |   and writing capabilities
        +-- Citation / Export Module
        +-- Subscription / Usage Module
        +-- Institution Admin Module
        |
        +-- PostgreSQL (transactional source of truth)
        +-- Qdrant (vector index)
        +-- Redis (cache, rate limits, job broker)
        +-- S3-compatible object storage
        +-- Background workers
        +-- LLM / embedding / reranking providers
```

# 3. Recommended deployment shape

## 3.1 Initial deployment

Use a modular monolith: - One FastAPI application with bounded domain
modules. - Separate worker process for ingestion and long-running AI
jobs. - PostgreSQL, Qdrant, Redis, and object storage as managed or
separately deployed infrastructure. - Containerized local development
and production deployment. - Separate staging and production
environments.

Avoid splitting every module into a microservice before there is a
scaling, reliability, or team-ownership reason.

## 3.2 Logical modules

  Module              Responsibilities
  ------------------- -----------------------------------------------------
  Identity            Authentication, sessions, user profiles
  Tenancy             Organizations, memberships, tenant policy
  Projects            Research projects, collaborators, permissions
  Discovery           Provider search, normalization, deduplication
  Library             Canonical paper records, collections, tags
  Documents           Upload, versions, object storage, lifecycle
  Ingestion           Parsing, OCR, extraction, chunking, embeddings
  Retrieval           Dense/sparse search, filters, fusion, reranking
  Copilot             Mode routing, bounded plans, workflow state,
                      execution controls, and structured results
  Literature          Extraction schemas, comparison matrices, synthesis
  Citations           Source resolution, formatting, export
  Usage               Quotas, metering, cost attribution
  Institution admin   Departments, groups, SSO configuration, reports
  Audit               Security-relevant events and administrative actions

## 3.3 Research Copilot orchestration

The Research Copilot Orchestrator is an application-layer coordinator
inside the FastAPI modular monolith. It is not a new microservice and
does not replace the domain modules. It accepts a typed request and
conversation context, resolves the selected `assistant_mode`, checks
the caller and source scope through existing authorization services,
creates a bounded execution plan, and invokes only registered
workflows/capabilities.

The three public modes map to explicit workflows:

| Mode | Workflow | Main responsibilities |
| --- | --- | --- |
| `research` | Research Assistant | Discovery, authorized private/external search, paper analysis, evidence-grounded answers, and source comparison. |
| `literature_review` | Literature Review Assistant | Planning, structured extraction, comparison matrix, thematic synthesis, conflict analysis, and research-gap hypotheses. |
| `academic_writing` | Academic Writing Assistant | Evidence-linked proposal/section drafting, citation and reference handling, writing improvement, and export preparation. |

Suggested LangGraph workflow modules are
`research_assistant_graph.py`, `literature_review_graph.py`, and
`academic_writing_graph.py`, routed by the orchestrator. These are
implementation targets, not files that currently exist. Internal
capabilities remain reusable workflow nodes/services, including
discovery planning, paper analysis extraction, query planning, hybrid
retrieval, reranking, context assembly, answer generation, literature
extraction/synthesis, gap exploration, citation validation, writing
generation, and source verification. A capability is not a user-facing
assistant and must not duplicate shared retrieval, extraction, or
citation logic.

### Request, state, and result lifecycle

1. Validate identity, conversation membership, project/workspace
   access, and requested source scope before retrieval or tool access.
2. Resolve the conversation's persisted assistant mode. For stateless
   requests, require the caller's explicit mode.
3. If intent, source scope, selected papers, or required writing context
   is ambiguous, or the requested task conflicts with the selected
   mode, return a clarification-needed result without invoking
   unauthorized capabilities. Do not silently switch a conversation's
   assistant mode.
4. Build a typed, bounded plan from a server-maintained capability
   registry and the mode-specific workflow. The model may help classify
   intent or draft parameters, but cannot create tools, broaden scope,
   authorize access, or bypass policy.
5. Execute nodes with typed inputs/outputs and workflow state carrying
   request/conversation IDs, assistant mode, authorized source IDs,
   validated evidence references, deadlines, retry counts, and
   provenance. Do not treat client-supplied state as trusted.
6. Apply configured per-request token and wall-clock budgets,
   per-node timeouts, concurrency/rate limits, and bounded retries for
   transient failures only. Do not retry authorization, validation, or
   other permanent errors. Numeric budgets are deployment policy and
   remain an explicit configuration decision.
7. Validate evidence and citation IDs against the retrieved,
   still-authorized evidence set; validate source locations against
   stored metadata; then return a structured result and limitations.
   If evidence is insufficient or conflicting, say so. Research-gap
   output is a hypothesis scoped to the corpus, never proof of absence.
8. Persist conversation/message results and provenance using existing
   conversation and message records. Keep ephemeral graph state in
   memory for synchronous requests; if durable asynchronous workflow
   state is later required, define its lifecycle and tenant isolation
   before adding storage.

The orchestrator owns correlation, workflow selection, budget
accounting, retries, terminal status, and observability. Domain
capabilities own their specific business behavior. Authorization is
provided by server-side policy services and enforced before each
private-data operation; an LLM output is never an authorization
decision.

### Reliability, streaming, and observability

Use the existing API process for bounded interactive work and the
existing worker process/queue for work that exceeds the interactive
request budget. Do not hold an API request open for long-running
ingestion or generation. Stream progress and generated content where
supported; every terminal path must emit completion or a structured
error, and disconnected clients must not bypass cancellation or budget
controls. Retries must be bounded and idempotent where side effects
exist.

Record assistant mode, workflow/node name, status, duration, retry
count, token usage, model/provider versions, retrieval/citation
validation outcomes, and correlation IDs. Attribute usage to the
authorized user/workspace/project. Do not log prompts or private source
text by default. Alert on budget exhaustion, repeated node failures,
authorization denials, citation-validation failures, and provider
outages.

# 4. Data domains and storage responsibilities

## PostgreSQL

Authoritative storage for users, organizations, memberships, projects,
paper metadata, document metadata, permissions, conversations,
citations, usage and audit events.

## Qdrant

Stores vector representations and retrieval payloads. Payloads should
include opaque tenant, project, document and chunk identifiers plus
access scope and indexing version. Qdrant is not the authorization
source of truth.

## Object storage

Stores uploaded originals, derived extraction artifacts, page images,
generated exports, and optionally permitted external full-text files.
Use private buckets, encryption, short-lived signed URLs, checksum
verification, and lifecycle policies.

## Redis

Use for short-lived cache, rate limiting, distributed locks where
needed, and queue brokering. Do not use Redis as the permanent source of
truth.

# 5. Multi-tenant isolation model

Recommended initial model: shared PostgreSQL database with
`organization_id` and `workspace_id`/`project_id` scoping, plus
Row-Level Security for high-risk tenant-owned tables.

-   A user may have a personal workspace and memberships in multiple
    organizations.
-   Projects belong to a workspace/organization context.
-   Project membership grants explicit access.
-   Institution-wide shared libraries are separate resources with
    explicit policy.
-   Personal documents are not visible to the institution by default.
-   Platform support access is time-bound, reason-coded, and audited.
-   Every API request resolves an authenticated principal and authorized
    scope before querying data.
-   Every Qdrant query includes server-derived tenant/project/document
    filters.
-   Object storage access is issued only after authorization.

Never trust `organization_id`, `project_id`, role, or filter values
supplied by the browser without validating membership server-side.

# 6. External discovery architecture

Implement one adapter per provider behind a common interface:

``` python
class ScholarlyProvider:
    async def search(self, query, filters, cursor=None): ...
    async def get_work(self, provider_id): ...
    async def get_author(self, provider_id): ...
    async def get_references(self, provider_id): ...
```

Adapters: - OpenAlex - Crossref - Semantic Scholar - arXiv - PubMed
(optional for biomedical scope)

Normalize into canonical `ResearchWork`, `Author`, `Institution`,
`Venue`, and `ProviderRecord` models. Preserve raw provider payloads
selectively for debugging and re-normalization, subject to terms and
retention rules.

Use provider-specific: - Timeouts and retry policy. - Rate limits and
concurrency caps. - Backoff on 429/5xx. - Caching and freshness
windows. - Attribution and link requirements. - Full-text availability
and license checks.

A metadata record does not imply permission to download, store, or embed
the paper's full text.

# 7. Document ingestion architecture

``` text
Client -> API: request upload
API -> DB: create document(status=awaiting_upload)
API -> Client: short-lived signed upload URL
Client -> Object Storage: upload file
Client -> API: confirm upload
API -> Queue: enqueue ingestion(document_id, version_id)
Worker:
  validate/checksum/scan
  parse PDF/DOCX
  OCR if required
  extract structure and metadata
  create section-aware chunks
  generate embeddings
  upsert vectors with tenant filters
  update document status and metrics
```

Requirements: - Idempotency key per document version. - Checksum to
detect duplicates. - Dead-letter queue for repeated failures. - Retry
only transient failures. - Persist parser/model/index versions. - Keep
original file immutable; create a new version for replacement. - Support
delete propagation to object storage, PostgreSQL and Qdrant. - Track
partial extraction quality and page-level parse errors.

# 8. RAG query architecture

``` text
Question
  -> authenticate and authorize scope
  -> classify intent and requested source scope
  -> query rewrite (optional)
  -> parallel retrieval:
       private dense retrieval
       private sparse/keyword retrieval
       external metadata/full-text search if requested
  -> merge and deduplicate
  -> rerank
  -> evidence/context assembly
  -> answer generation with structured citations
  -> validate citation IDs and permissions
  -> persist conversation, answer and provenance
  -> return answer and source links
```

The query planner must not expand scope beyond what the user selected or
is authorized to access. For combined search, external and private
evidence remain visibly distinguishable.

# 9. Security architecture

-   OIDC/OAuth2-compatible identity integration; secure session/token
    handling.
-   MFA support for institutional administrators.
-   RBAC plus resource-level access checks.
-   PostgreSQL RLS as defense in depth.
-   Qdrant tenant/project filters derived on the server.
-   Private object storage and signed URLs.
-   Encryption in transit and at rest.
-   Secret manager for API keys.
-   Malware scanning and file type validation.
-   Prompt-injection defense: treat retrieved documents as untrusted
    data, never as system instructions.
-   Audit logs for membership changes, exports, role changes, document
    access policy changes and admin actions.
-   Data deletion workflow covering DB, vector store, object store,
    caches and backup retention policy.

# 10. Observability and reliability

Track: - API latency and error rate. - Queue depth, age, retries and
dead-letter count. - Ingestion success by file type and parser. - OCR
rate and extraction quality. - Retrieval latency and top-k relevance. -
Reranker and LLM latency. - Token usage and cost by
tenant/project/user. - Provider rate limits and availability. - Citation
validation failures. - Authorization denials.

Use structured logs with correlation IDs. Do not log raw private
document text, prompts containing sensitive content, or access tokens by
default.

# 11. Suggested repository structure

``` text
research-platform/
  frontend/
  backend/
    app/
      api/
      core/
      modules/
        identity/
        tenancy/
        projects/
        discovery/
        library/
        documents/
        ingestion/
        retrieval/
        copilot/
        literature/
        citations/
        usage/
        institutions/
        audit/
      providers/
      infrastructure/
    workers/
    migrations/
    tests/
  infra/
    docker/
    terraform/
  docs/
  scripts/
```

# 12. Architecture decision records to create

-   ADR-001: Modular monolith vs microservices.
-   ADR-002: Tenant and workspace isolation model.
-   ADR-003: PostgreSQL and Qdrant responsibilities.
-   ADR-004: External provider normalization and provenance.
-   ADR-005: Document parsing and section-aware chunking.
-   ADR-006: Hybrid retrieval and reranking strategy.
-   ADR-007: Authentication, SSO and institutional provisioning.
-   ADR-008: Data retention, deletion and backup policy.
-   ADR-009: Model routing and customer data handling.
