# Agent Architecture Documentation Changelog

## 1.2 — 2026-12-01

This is a documentation architecture update. It does not implement
application code or change current runtime behavior. The seven source
documents have their metadata version set to `1.2`.

### Important changes

- **Product definition (`PRD.md`):** Defines exactly three user-facing
  assistant modes: Research Assistant (`research`), Literature Review
  Assistant (`literature_review`), and Academic Writing Assistant
  (`academic_writing`). Describes mode responsibilities, boundaries,
  assistant-selection journeys, and staged P0/P1/P2 capability
  delivery. Preserves existing personas, requirements, product
  principles, and evidence rules.
- **System design (`ARCHITECTURE.md`):** Adds one central Research
  Copilot Orchestrator inside the modular monolith, with three bounded
  workflows and reusable internal capabilities. Specifies
  authorization, workflow state, time/token limits, retries,
  clarification, worker use, and observability without introducing
  microservices.
- **Persistence (`DATABASE.md`):** Adds
  `conversations.assistant_mode`, with three allowed values and a
  backward-compatible `research` default, plus nullable
  `messages.structured_result` and `messages.provenance` fields for
  typed outputs and reproducibility. Defines additive migration and
  rollout guidance. Does not add assistant, agent, or workflow tables.
- **API (`API_SPEC.md`):** Defines mode selection when creating a
  conversation, persisted conversation-mode behavior, backward
  compatibility for existing clients, and explicit mode requirements
  for stateless Copilot requests. Documents a common response envelope,
  mode-specific structured results, streaming event envelope, and
  server-side authorization/validation requirements without adding
  per-capability endpoints.
- **AI/RAG design (`AI_RAG_DESIGN.md`):** Adds typed request/state/result
  contracts, mode-specific workflow responsibilities, proposed
  LangGraph module names, capability reuse, evidence validation, and
  bounded execution controls. Preserves the existing ingestion,
  retrieval, provider, evaluation, and security design.
- **Roadmap (`TASKS.md`):** Adds incomplete orchestrator, assistant,
  API/schema, testing, security, observability, and evaluation tasks;
  maps them incrementally to P0/P1/P2 and records prerequisites. No
  incomplete work is marked done.
- **Interaction design (`DESIGN_SYSTEM.md`):** Defines exactly three
  primary assistant navigation/selection entries, mode-specific empty
  states, and common loading, streaming, clarification, permission,
  error, conflict, and insufficient-evidence behavior. Keeps the
  existing brand and visual system.

### Compatibility and preservation

- Existing tenant, workspace, project, conversation/message, citation,
  and source-scope relationships remain intact.
- Existing REST base path, Copilot endpoints, scholarly providers,
  storage/retrieval choices, modular-monolith deployment, and security
  requirements are preserved.
- Existing conversations are assigned `research` during the proposed
  additive schema migration; legacy clients that omit the new field
  continue to receive that default.
- Literature-gap statements remain corpus-scoped hypotheses, never
  proof that no prior research exists. External and private sources
  remain distinguishable.
- The backend Copilot package currently contains only an empty
  initializer, and the frontend navigation still reflects the
  pre-update labels. Those application files were inspected but not
  changed under the documentation-only scope; v1.2 describes the target
  architecture, not implemented behavior.

### Consistency validation

- All seven source documents declare version `1.2`.
- The same three mode names and wire values are used in the PRD,
  architecture, database, API, AI/RAG design, roadmap, and design
  system.
- API `assistant_mode` values match the database conversation field and
  the workflow-routing contracts; typed API results align with the
  nullable message result/provenance fields.
- The architecture and AI/RAG workflow descriptions both place the
  orchestrator inside the modular monolith and reuse internal
  capabilities.
- The roadmap includes staged implementation, shared prerequisites,
  security/evaluation tasks, and no completion claims.
- The design system has three assistant entry points; research-gap
  analysis is part of Literature Review Assistant, not a fourth
  assistant.
- No application code or runtime behavior was changed as part of this
  documentation update.

### Unresolved decisions and assumptions

- Numeric per-request token budgets, wall-clock deadlines, per-node
  timeouts, retry ceilings, and mode-specific rate limits must be set
  through deployment policy before production; this update intentionally
  does not invent values.
- The exact versioned `structured_result.data` schemas and SSE payload
  serialization must be finalized alongside implementation/OpenAPI
  schemas.
- Whether any workflow needs durable/resumable graph checkpoints is
  undecided. The current design assumes ephemeral state for
  synchronous work and the existing worker boundary for long-running
  work.
- The rollout policy for showing unavailable P1/P2 modes in an earlier
  release (disabled with explanation versus feature-flagged visibility)
  remains a product decision; unavailable modes must never silently
  fall back to a different assistant.
- Supported citation styles, export formats beyond existing
  requirements, and writing workspace details remain subject to the
  existing open product/design decisions.
- Application implementation, migrations, tests, and generated
  OpenAPI documentation remain future work; this update validates
  documentation consistency only.
