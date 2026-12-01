---
status: Initial implementation backlog
subtitle: Unified AI-Powered Research Intelligence Platform
title: Engineering Tasks and Delivery Roadmap
version: 1.2
---

# 1. Delivery strategy

Build a secure, useful vertical slice before expanding the feature
surface:

1.  User creates a workspace and project.
2.  User discovers a paper.
3.  User saves the paper to a project.
4.  User uploads an authorized PDF.
5.  System indexes the document.
6.  User asks a question.
7.  System returns an answer with verifiable page-level citations.
8.  User invites a collaborator and permissions are enforced.

Recommended initial approach: modular monolith, asynchronous workers,
PostgreSQL, Qdrant, Redis and object storage.

# 2. Milestones

  -----------------------------------------------------------------------
  Milestone               Outcome                 Exit criteria
  ----------------------- ----------------------- -----------------------
  M0 Foundation           Repository,             Repeatable
                          environments, CI/CD,    local/staging
                          observability           deployment

  M1 Identity & tenancy   Users, workspaces,      Cross-tenant tests pass
                          organizations,          
                          permissions             

  M2 Discovery            Provider adapters and   Search and save paper
                          normalized records      flow works

  M3 Library & ingestion  Secure upload and       Supported PDFs indexed
                          document indexing       with status

  M4 Copilot and RAG      Bounded orchestration,   Research Assistant
                          Research Assistant,     returns permission-
                          hybrid retrieval and    checked cited answers
                          cited answers
  M5 Literature tools     Literature Review       Researcher can
                          Assistant: extraction,  verify/edit/export
                          synthesis and matrix
  M6 Academic writing    Evidence-linked          Researcher reviews
                          Academic Writing         and exports drafts
                          Assistant
  M7 Institution          Departments, groups,    Tenant admin workflows
  workflows               admin and usage         work
  M8 Hardening            Security, load, backup, Production readiness
                          deletion and billing    review passed
  -----------------------------------------------------------------------

The three assistant names and modes are fixed across releases:
Research Assistant (`research`), Literature Review Assistant
(`literature_review`), and Academic Writing Assistant
(`academic_writing`). A single mode selector is the only assistant
entry-point set. Mode availability and capability depth are delivered
incrementally; do not create extra assistant navigation entries.

Release alignment: P0 delivers the orchestrator contract, conversation
mode persistence, bounded Research Assistant workflow, and shared
evidence controls. P1 delivers structured literature review workflows,
initial corpus-scoped gap hypotheses, and evidence-linked academic
writing. P2 expands research-gap/trend analysis and configurable
composition of bounded internal workflow nodes. None of these phases
introduces unrestricted agents or a fourth assistant.

# 3. Work breakdown

## Epic E0 --- Project foundation

-   [ ] Create monorepo or coordinated frontend/backend repositories.
-   [ ] Add development, staging and production configuration.
-   [ ] Add Docker Compose for local PostgreSQL, Qdrant and Redis.
-   [ ] Add environment validation and secret handling.
-   [ ] Add linting, formatting, type checking and tests.
-   [ ] Add CI pipeline and container build.
-   [ ] Add database migration framework.
-   [ ] Add structured logging, request IDs and health checks.
-   [ ] Document local setup and release process.

## Epic E1 --- Identity and multi-tenancy

-   [ ] Implement registration, login, logout and recovery.
-   [ ] Implement user profile and verified email.
-   [ ] Implement personal workspace provisioning.
-   [ ] Implement organization provisioning.
-   [ ] Implement workspace membership and invitations.
-   [ ] Implement departments and research groups.
-   [ ] Implement project membership roles.
-   [ ] Implement server-side authorization dependency.
-   [ ] Add PostgreSQL RLS policies for tenant-owned tables.
-   [ ] Add audit events for membership and role changes.
-   [ ] Add cross-tenant and IDOR automated tests.

## Epic E2 --- Research project management

-   [ ] Create/list/read/update/archive projects.
-   [ ] Add project research question, discipline and metadata.
-   [ ] Add project member management.
-   [ ] Add project dashboard summary.
-   [ ] Add project activity events.
-   [ ] Add private/shared visibility policy.
-   [ ] Test access revocation and collaborator removal.

## Epic E3 --- External academic discovery

-   [ ] Define scholarly provider adapter interface.
-   [ ] Implement OpenAlex search adapter.
-   [ ] Implement Crossref search/metadata adapter.
-   [ ] Implement Semantic Scholar adapter.
-   [ ] Implement arXiv adapter.
-   [ ] Define canonical paper and author schemas.
-   [ ] Preserve provider record IDs and source provenance.
-   [ ] Implement DOI/provider-ID deduplication.
-   [ ] Add conservative title-author-year matching.
-   [ ] Implement provider rate limits, retry/backoff and caching.
-   [ ] Display full-text access/license status when available.
-   [ ] Save discovered papers to project libraries.
-   [ ] Add connector contract tests and fixture data.

## Epic E4 --- Document library and ingestion

-   [ ] Create document upload intent endpoint.
-   [ ] Generate short-lived signed upload URLs.
-   [ ] Validate file signature, MIME type, size and checksum.
-   [ ] Add malware scanning integration.
-   [ ] Confirm upload and enqueue ingestion.
-   [ ] Implement worker queue and retry policy.
-   [ ] Parse PDF with page preservation.
-   [ ] Parse DOCX.
-   [ ] Add OCR fallback for scanned PDFs.
-   [ ] Extract title, authors, DOI and section headings where possible.
-   [ ] Implement section-aware chunking.
-   [ ] Store chunks and parser provenance in PostgreSQL.
-   [ ] Generate embeddings.
-   [ ] Upsert vectors into Qdrant with scoped payload.
-   [ ] Add ingestion progress/status API.
-   [ ] Add reprocessing and version management.
-   [ ] Add delete propagation to DB, Qdrant and object storage.
-   [ ] Test duplicate uploads and worker idempotency.

## Epic E5 --- Research Assistant and Copilot orchestration (P0)

-   [ ] Implement project-authorized retrieval scope.
-   [ ] Implement dense retrieval.
-   [ ] Implement sparse/keyword retrieval.
-   [ ] Implement result fusion.
-   [ ] Integrate reranker and benchmark it.
-   [ ] Implement context assembly with evidence IDs.
-   [ ] Implement query intent classification.
-   [ ] Define typed assistant request, workflow state, node, and
    result contracts with the three allowed `assistant_mode` values.
-   [ ] Add additive migration for `conversations.assistant_mode` and
    nullable `messages.structured_result`/`messages.provenance`;
    default/backfill existing conversations to `research` and test
    tenant/project isolation and legacy message reads remain unchanged.
-   [ ] Add API mode selection on conversation creation and stateless
    answer requests; resolve message mode from the persisted
    conversation.
-   [ ] Implement the central orchestrator with a server-maintained
    capability allowlist, bounded execution plan, clarification state,
    budget/deadline enforcement, transient-only bounded retries, and
    structured terminal results.
-   [ ] Implement `research_assistant_graph.py` using shared discovery,
    retrieval, reranking, context, generation, and citation services.
-   [ ] Implement answer generation with structured citations.
-   [ ] Validate citation IDs and source permissions.
-   [ ] Persist conversations and messages.
-   [ ] Implement streaming or asynchronous response delivery.
-   [ ] Emit mode-aware workflow status, structured results, terminal
    errors, and correlation/provenance metadata.
-   [ ] Add source viewer links with page navigation.
-   [ ] Add insufficient-evidence abstention.
-   [ ] Add prompt-injection tests using adversarial PDFs.
-   [ ] Add model and prompt version provenance.
-   [ ] Add tests proving the model cannot add tools, widen scope, or
    bypass server authorization and execution limits.

## Epic E6 --- Literature Review Assistant (P1; gap expansion P2)

-   [ ] Define structured paper extraction schema.
-   [ ] Implement `literature_review_graph.py` through the central
    orchestrator, reusing shared extraction and citation validation.
-   [ ] Extract objective, methodology, dataset, metrics, findings,
    limitations and future work.
-   [ ] Preserve evidence passage/page for each extracted field.
-   [ ] Add human verification/correction workflow.
-   [ ] Build comparison matrix UI/API.
-   [ ] Add theme-based synthesis.
-   [ ] Identify conflicting findings and compare methodologies and
    datasets with evidence references.
-   [ ] Add initial corpus-scoped research-gap hypotheses with
    supporting/counter-evidence and explicit coverage limitations.
-   [ ] Extend gap/trend exploration in P2; report hypotheses, never
    proof that no prior research exists.
-   [ ] Export matrix to CSV.
-   [ ] Export references to BibTeX and RIS.
-   [ ] Add APA/IEEE formatting after style requirements are confirmed.

## Epic E7 --- Academic Writing Assistant (P1)

-   [ ] Define typed writing request/result contracts and clarify
    required audience, section, style, source scope, and purpose.
-   [ ] Implement `academic_writing_graph.py` through the central
    orchestrator using shared retrieval, source verification, and
    citation services.
-   [ ] Draft proposals and requested academic paper sections as
    editable, evidence-linked drafts.
-   [ ] Support introduction, methodology, results, and discussion
    assistance when source evidence and user-provided context permit.
-   [ ] Insert/format citations and manage references without
    fabricating source metadata.
-   [ ] Add export-ready document generation after output formats and
    styling requirements are confirmed.
-   [ ] Require researcher review; do not implement autonomous
    submission or publication.

## Epic E8 --- Institution administration

-   [ ] Create institution settings.
-   [ ] Manage departments and research groups.
-   [ ] Invite and deactivate members.
-   [ ] Add role and policy management.
-   [ ] Add institution-level shared library.
-   [ ] Add aggregated usage dashboard.
-   [ ] Add audit event viewer with permission checks.
-   [ ] Add SSO integration (OIDC first; SAML if required).
-   [ ] Add institution-level retention settings.
-   [ ] Add tenant isolation acceptance tests.

## Epic E9 --- Usage, subscriptions and billing

-   [ ] Define metered units: tokens, embeddings, storage, ingestion,
    connector calls.
-   [ ] Attribute usage to user, workspace and organization.
-   [ ] Add plan and quota model.
-   [ ] Add quota enforcement and graceful limit messages.
-   [ ] Integrate payment provider for individual SaaS if selected.
-   [ ] Add institution contract/invoice workflow.
-   [ ] Add usage export and cost reporting.
-   [ ] Add alert thresholds for abnormal usage.

## Epic E10 --- Security, quality and production readiness

-   [ ] Threat model tenant and document access.
-   [ ] Threat-model orchestration state, tool allowlists, prompt
    injection, mode routing, cancellation, and budget exhaustion.
-   [ ] Add dependency and container vulnerability scanning.
-   [ ] Add backup and restore test.
-   [ ] Add data export and deletion workflow.
-   [ ] Add rate limiting and abuse controls.
-   [ ] Add load tests for search, ingestion and chat.
-   [ ] Add retrieval evaluation dataset and baseline.
-   [ ] Add citation validity evaluation.
-   [ ] Evaluate each assistant mode for groundedness, structured
    result validity, abstention/clarification, and permission
    enforcement.
-   [ ] Add per-mode workflow latency, token/cost, retry, failure, and
    citation-validation observability without logging private prompts
    or document text by default.
-   [ ] Add incident response and provider outage runbooks.
-   [ ] Complete privacy, copyright and provider terms review.
-   [ ] Complete accessibility review.
-   [ ] Complete production readiness review.

### Dependency and delivery gates

-   E5 depends on identity/tenancy and project authorization (E1/E2),
    discovery (E3), and document ingestion (E4) for private-source
    workflows. Public/external discovery-only slices may be developed
    while private RAG prerequisites are in progress.
-   E6 and E7 depend on the E5 mode/result contracts, orchestrator,
    shared evidence/citation validation, and the relevant project/source
    authorization. They reuse E5 services rather than duplicating them.
-   P2 gap/trend expansion depends on evaluated P1 extraction and
    synthesis, adequate corpus provenance, and explicit coverage
    reporting.
-   Each mode must pass its own behavior, citation, permission,
    evaluation, and observability gates before that mode's capabilities
    are advertised as available.

# 4. Suggested sprint sequence

Assuming a small engineering team, use two-week sprints as a planning
unit, not a guaranteed delivery estimate.

  Sprint   Focus
  -------- ---------------------------------------------------------
  1        Repo, CI, environments, auth skeleton
  2        Workspaces, organizations, RBAC, projects
  3        OpenAlex/Crossref discovery and canonical paper records
  4        Library, signed upload, object storage
  5        PDF parsing, chunking, ingestion workers
  6        Embeddings, Qdrant, scoped retrieval
  7        Hybrid retrieval, reranking, orchestrator, Research Assistant
  8        Evaluation, source viewer, streaming, hardening
  9        Literature Review Assistant, extraction and comparison
  10       Academic Writing Assistant and evidence-linked drafts
  11       Institution administration and usage metering

Actual duration depends on team size, SSO requirements, document
complexity, security review and provider approvals.

# 5. Definition of done

A task is done only when: - Acceptance criteria are met. - Authorization
is checked server-side. - Tests cover success, failure and permission
boundaries. - Logs/metrics are added for operational workflows. - API
and schema documentation are updated. - Migrations are reversible or
have a documented recovery plan. - User-visible errors are actionable
and do not expose internals. - Relevant privacy, copyright and retention
behavior is documented.

# 6. MVP release gate

Do not release the MVP until: - A user can create a project and
discover/save a scholarly record. - A user can upload and index an
authorized PDF. - A user can ask a question and receive a cited
answer. - Citations resolve to actual source passages/pages where
available. - A user cannot access another tenant's documents through
API, Qdrant, object storage, exports or chat. - Deletion and access
revocation are tested. - Provider rate limits and outages are handled. -
Usage is measurable. - Core flows are accessible and responsive.
