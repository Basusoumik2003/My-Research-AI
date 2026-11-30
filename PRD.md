---
status: Draft for engineering review
subtitle: Unified AI-Powered Research Intelligence Platform
title: Product Requirements Document
version: 1.0
---

# 1. Product overview

## 1.1 Vision

Build a unified research workspace for students, PhD scholars,
professors, independent researchers, research groups, universities, and
research institutions. The platform combines global academic discovery
with private, permission-controlled research knowledge bases.

The product supports the research lifecycle: discover literature,
collect and organize sources, understand papers, synthesize evidence,
compare methods and findings, identify potential research gaps,
collaborate, and prepare evidence-grounded academic drafts.

## 1.2 Product principles

1.  **Evidence before eloquence:** generated claims must be traceable to
    source passages.
2.  **Researcher remains accountable:** AI assists; it does not certify
    scientific truth or replace peer review.
3.  **Private by default:** uploaded documents, chats, notes, and
    institutional collections are private unless explicitly shared.
4.  **Source transparency:** distinguish external metadata, open full
    text, licensed content, and user-uploaded content.
5.  **Reproducibility:** retain source identifiers, retrieval settings,
    prompt/model versions, and report provenance.
6.  **Interoperability:** support DOI, BibTeX, RIS, CSV, DOCX, and PDF
    workflows where appropriate.
7.  **Modular evolution:** begin with a modular monolith and extract
    services only when scale or team boundaries justify it.

# 2. Target users and customers

  -----------------------------------------------------------------------
  Persona                 Primary needs           Typical permissions
  ----------------------- ----------------------- -----------------------
  Student / research      Find papers, understand Own workspace; project
  scholar                 methods, manage a       membership
                          thesis project          

  PhD scholar             Literature synthesis,   Own projects; invited
                          evidence comparison,    collaborators
                          research notes          

  Professor / supervisor  Supervise projects,     Explicitly assigned
                          comment on work, share  project access
                          reading lists           

  Independent researcher  Personal library,       Personal workspace
                          discovery, RAG, writing 
                          support                 

  Research group lead     Shared collections,     Group administration
                          team projects,          
                          group-level workflows   

  Department              Manage department users Department-scoped
  administrator           and resources           administration

  Institution             Tenant settings,        Institution-wide
  administrator           identity, usage,        administration
                          billing, audit          

  Platform administrator  Platform operations and Restricted operational
                          support                 access; audited
  -----------------------------------------------------------------------

A professor or institution administrator must not automatically gain
access to every user's private project. Access is granted through
explicit membership, delegated administration, or a documented
institutional policy.

# 3. Product scope

## 3.1 MVP (P0)

-   Authentication, user profiles, workspaces, organizations,
    invitations.
-   Multi-tenant authorization and project-level membership.
-   Research project creation and management.
-   Academic discovery connectors for OpenAlex, Crossref, Semantic
    Scholar, and arXiv, subject to each provider's terms and rate
    limits.
-   Normalized publication metadata and deduplication by DOI/provider
    identifiers.
-   Research library with upload, metadata editing, tags, collections,
    and document status.
-   PDF and DOCX ingestion; OCR path for scanned documents.
-   Private RAG over authorized project documents.
-   Research Copilot with multi-document Q&A.
-   Evidence citations containing document/paper identity, page,
    section, and passage reference where available.
-   Basic usage metering, audit events, and operational monitoring.

## 3.2 Next release (P1)

-   Paper summaries and structured extraction of objective, method,
    dataset, results, limitations, and future work.
-   Literature review matrix and multi-paper comparison.
-   Citation manager with BibTeX and RIS export and common citation
    styles.
-   Research notes and annotations.
-   Collaboration, supervisor comments, and shared collections.
-   Institutional administration, department/group structure, SSO
    integration, and usage analytics.
-   Research writing workspace with evidence-linked drafts.

## 3.3 Advanced release (P2)

-   Research knowledge graph.
-   Potential research-gap analysis across a defined corpus.
-   Research trend analysis.
-   Configurable multi-agent workflows.
-   Advanced institution analytics and dedicated deployment options.

## 3.4 Out of scope for initial release

-   Claiming comprehensive coverage of all scholarly literature.
-   Automatically deciding whether a research hypothesis is true.
-   Automated peer review or publication acceptance prediction.
-   Downloading paywalled content without authorization.
-   Training foundation models on customer documents by default.
-   Plagiarism certification or AI-detection claims.
-   Unreviewed autonomous submission of academic work.

# 4. Core user journeys

## 4.1 Individual researcher onboarding

1.  User registers and verifies email.
2.  User creates a personal workspace.
3.  User creates a research project with title, topic, discipline, and
    optional research question.
4.  User searches external scholarly metadata.
5.  User saves selected records to the project library.
6.  User uploads authorized full-text documents.
7.  Ingestion status is visible: queued, processing, indexed, partially
    processed, or failed.
8.  User asks questions in Research Copilot and opens citations in the
    source document.

## 4.2 Institutional onboarding

1.  Institution is provisioned by sales or platform operations.
2.  Institution administrator configures name, domain, identity
    settings, retention policy, and subscription.
3.  Administrator creates departments and research groups.
4.  Members join through invitation, approved domain-based enrollment,
    or SSO.
5.  Projects and shared collections are created with explicit
    membership.
6.  Institution administrators view aggregated usage and audit events
    without automatically reading private project content.

## 4.3 Unified discovery and private RAG

1.  Researcher enters a question or topic.
2.  Query planner identifies search intent and selected scope: external,
    private project, institution-shared, or combined.
3.  External connector searches academic metadata and returns permitted
    records/full-text links.
4.  Private retrieval searches only authorized document collections.
5.  Results are normalized, deduplicated, filtered, and reranked.
6.  The answer generator uses retrieved evidence only for factual
    claims.
7.  The response labels source type and links each claim to evidence.
8.  If evidence is insufficient, the system says so and offers narrower
    searches or additional sources.

## 4.4 Literature review workflow

1.  Researcher selects a project and a set of papers.
2.  System extracts structured evidence per paper.
3.  Researcher reviews and corrects extracted fields.
4.  System builds a comparison matrix.
5.  Researcher requests synthesis by theme, method, dataset, finding, or
    limitation.
6.  Draft paragraphs include evidence references and are editable.
7.  Export includes a bibliography and provenance metadata.

# 5. Functional requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Acceptance criteria
  ----------------------- ----------------------- -----------------------
  FR-001                  User authentication     Registration, login,
                                                  logout, recovery,
                                                  verified email

  FR-002                  Tenant/workspace        User can belong to
                          management              multiple organizations
                                                  and personal workspace

  FR-003                  Project access control  Every project operation
                                                  checks membership and
                                                  permission

  FR-004                  Academic discovery      Search by query, title,
                                                  author, DOI, year,
                                                  source and topic where
                                                  provider supports it

  FR-005                  Metadata normalization  Provider records map to
                                                  a canonical
                                                  scholarly-work model
                                                  while preserving
                                                  provider IDs

  FR-006                  Deduplication           DOI first; then
                                                  provider identifiers;
                                                  conservative
                                                  title/author/year
                                                  matching

  FR-007                  Document upload         Signed upload, file
                                                  validation, size
                                                  limits, checksum,
                                                  malware scanning

  FR-008                  Ingestion               Parse, extract
                                                  metadata, chunk, embed,
                                                  index, and report
                                                  failures

  FR-009                  RAG chat                Answers are grounded in
                                                  authorized retrieved
                                                  chunks

  FR-010                  Citations               Every source-backed
                                                  claim can link to a
                                                  source record and
                                                  passage/page when
                                                  available

  FR-011                  Library management      Save, tag, organize,
                                                  remove, and update
                                                  document metadata

  FR-012                  Usage metering          Record model, token,
                                                  embedding, storage, and
                                                  connector usage

  FR-013                  Audit                   Record sensitive
                                                  administrative and
                                                  access-control changes

  FR-014                  Export                  Export references in
                                                  BibTeX/RIS and selected
                                                  matrices in CSV

  FR-015                  Collaboration           Invite members and
                                                  assign project-scoped
                                                  roles
  -----------------------------------------------------------------------

# 6. Non-functional requirements

-   **Security:** TLS in transit; encryption at rest; secrets in a
    managed secret store; least-privilege service identities.
-   **Tenant isolation:** authorization enforced in API, database
    queries, object storage, and vector retrieval.
-   **Availability:** define an initial target of 99.5% monthly for
    production MVP, excluding announced maintenance; revise after
    operational data.
-   **Performance:** target p95 under 500 ms for ordinary metadata/API
    reads; asynchronous document ingestion; communicate AI response
    latency separately.
-   **Scalability:** workers scale independently from API instances;
    ingestion jobs are idempotent and retryable.
-   **Observability:** structured logs, metrics, traces, queue depth,
    connector health, and model cost.
-   **Accessibility:** target WCAG 2.2 AA for core workflows.
-   **Data portability:** users can export their references, documents
    where permitted, notes, and generated outputs.
-   **Retention:** configurable retention and deletion workflows, with
    backups and legal holds handled explicitly.

# 7. Evidence and citation requirements

Each evidence item should carry: - Canonical work ID and provider
identifiers, if applicable. - Source class: external metadata, external
full text, institution-shared document, or user-private document. -
Document version and content checksum. - Page number and section heading
when available. - Chunk/passage identifier and exact quoted passage. -
Retrieval timestamp and retrieval method. - License/access status when
known.

Do not fabricate page numbers, DOI values, authors, publication dates,
or citations. If page-level location is unavailable, show the most
precise verified location and label the limitation.

# 8. Success metrics

-   Search-to-save conversion.
-   Percentage of uploaded documents successfully indexed.
-   Median and p95 ingestion time by document type.
-   Citation validity rate from sampled evaluation.
-   Answer groundedness and retrieval recall on a curated test set.
-   Research project weekly active users.
-   Literature matrix completion and export rate.
-   Institution activation and member adoption.
-   AI cost per active researcher and per successful task.
-   Permission-denial and cross-tenant leakage test results (target:
    zero leakage).

# 9. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Hallucinated citations              Citation IDs generated from
                                      retrieved evidence, validation
                                      before response

  Publisher copyright restrictions    Store metadata and links where full
                                      text cannot lawfully be stored;
                                      honor licenses

  Cross-tenant data leakage           Defense-in-depth authorization,
                                      RLS, Qdrant filters, isolation
                                      tests

  Poor PDF extraction                 Quality scoring, OCR fallback,
                                      manual correction and reprocessing

  Incomplete scholarly coverage       Show provider/source coverage and
                                      search limitations

  Incorrect extracted results         Preserve source passage; require
                                      researcher verification

  AI cost growth                      Quotas, caching, model routing,
                                      batch embeddings and usage
                                      visibility

  Vendor/API changes                  Connector adapters, contract tests,
                                      backoff and provider monitoring
  -----------------------------------------------------------------------

# 10. Open decisions

-   Initial supported disciplines and language coverage.
-   Maximum upload size and per-plan storage quotas.
-   Institution SSO standards and provisioning model.
-   Data residency and retention requirements for institutional
    customers.
-   Initial LLM and embedding providers.
-   Whether dedicated tenant infrastructure is required for enterprise
    contracts.
-   Citation styles required at launch.
-   Legal review of provider terms and full-text processing rights.
