---
status: Draft for engineering review
subtitle: Unified AI-Powered Research Intelligence Platform
title: Database Design and ERD
version: 1.0
---

# 1. Database principles

-   PostgreSQL is the source of truth for application and authorization
    data.
-   Qdrant stores embeddings and retrieval payloads only.
-   Use UUID primary keys and UTC timestamps.
-   Keep canonical scholarly metadata separate from provider-specific
    records.
-   Keep a document's original upload separate from parsed text and
    document versions.
-   Apply tenant/workspace scoping consistently.
-   Use soft deletion only where recovery or audit requirements justify
    it; define final purge separately.

# 2. Core ERD

``` mermaid
erDiagram
  USERS ||--o{ WORKSPACE_MEMBERS : joins
  WORKSPACES ||--o{ WORKSPACE_MEMBERS : contains
  ORGANIZATIONS ||--o{ WORKSPACES : owns
  ORGANIZATIONS ||--o{ DEPARTMENTS : has
  DEPARTMENTS ||--o{ RESEARCH_GROUPS : has
  WORKSPACES ||--o{ RESEARCH_PROJECTS : contains
  RESEARCH_PROJECTS ||--o{ PROJECT_MEMBERS : grants
  USERS ||--o{ PROJECT_MEMBERS : participates
  RESEARCH_PROJECTS ||--o{ PROJECT_DOCUMENTS : contains
  RESEARCH_PAPERS ||--o{ PAPER_PROVIDER_RECORDS : identified_by
  RESEARCH_PAPERS ||--o{ PROJECT_PAPERS : saved_in
  RESEARCH_PROJECTS ||--o{ PROJECT_PAPERS : includes
  PROJECT_DOCUMENTS ||--o{ DOCUMENT_VERSIONS : versions
  DOCUMENT_VERSIONS ||--o{ DOCUMENT_CHUNKS : produces
  USERS ||--o{ CONVERSATIONS : owns
  CONVERSATIONS ||--o{ MESSAGES : contains
  MESSAGES ||--o{ CITATIONS : cites
  DOCUMENT_CHUNKS ||--o{ CITATIONS : supports
  RESEARCH_PAPERS ||--o{ CITATIONS : references
```

# 3. Main tables

The following is a logical schema. Exact SQL types, indexes,
constraints, and RLS policies should be finalized in migrations.

## Identity and tenancy

### `users`

-   `id UUID PK`
-   `email CITEXT UNIQUE`
-   `display_name TEXT`
-   `status TEXT`
-   `created_at TIMESTAMPTZ`
-   `updated_at TIMESTAMPTZ`

### `organizations`

-   `id UUID PK`
-   `name TEXT`
-   `slug CITEXT UNIQUE`
-   `organization_type TEXT` --- university, college, lab, research_org,
    other
-   `status TEXT`
-   `settings JSONB`
-   `created_at`, `updated_at`

### `workspaces`

-   `id UUID PK`
-   `organization_id UUID NULL FK`
-   `name TEXT`
-   `workspace_type TEXT` --- personal, institution, group
-   `created_by UUID FK users`
-   `created_at`, `updated_at`

### `workspace_members`

-   `workspace_id UUID FK`
-   `user_id UUID FK`
-   `role TEXT`
-   `status TEXT`
-   `joined_at TIMESTAMPTZ`
-   PK (`workspace_id`, `user_id`)

### `departments`

-   `id UUID PK`
-   `organization_id UUID FK`
-   `name TEXT`
-   `created_at`

### `research_groups`

-   `id UUID PK`
-   `department_id UUID FK`
-   `name TEXT`
-   `created_at`

## Projects and access

### `research_projects`

-   `id UUID PK`
-   `workspace_id UUID FK`
-   `title TEXT`
-   `description TEXT`
-   `research_question TEXT NULL`
-   `discipline TEXT NULL`
-   `visibility TEXT` --- private, members, workspace
-   `created_by UUID FK users`
-   `status TEXT`
-   `created_at`, `updated_at`

### `project_members`

-   `project_id UUID FK`
-   `user_id UUID FK`
-   `role TEXT` --- owner, editor, reviewer, viewer
-   `granted_by UUID FK users`
-   `created_at`
-   PK (`project_id`, `user_id`)

Authorization should be evaluated from membership and policy, not from a
role string supplied by the client.

## Scholarly metadata

### `research_papers`

-   `id UUID PK`
-   `doi CITEXT NULL`
-   `title TEXT`
-   `abstract TEXT NULL`
-   `publication_year SMALLINT NULL`
-   `publication_date DATE NULL`
-   `venue_name TEXT NULL`
-   `publisher TEXT NULL`
-   `landing_page_url TEXT NULL`
-   `open_access_status TEXT NULL`
-   `created_at`, `updated_at`

Do not assume DOI is present or globally unique in malformed provider
data; use a partial unique index for normalized DOI where safe.

### `paper_provider_records`

-   `id UUID PK`
-   `paper_id UUID FK`
-   `provider TEXT`
-   `provider_work_id TEXT`
-   `raw_metadata JSONB`
-   `last_seen_at TIMESTAMPTZ`
-   UNIQUE (`provider`, `provider_work_id`)

### `authors`

-   `id UUID PK`
-   `display_name TEXT`
-   `orcid TEXT NULL`
-   `created_at`

### `paper_authors`

-   `paper_id UUID FK`
-   `author_id UUID FK`
-   `author_order INT`
-   `author_role TEXT NULL`
-   PK (`paper_id`, `author_id`, `author_order`)

### `paper_references`

-   `source_paper_id UUID FK`
-   `target_paper_id UUID NULL FK`
-   `raw_reference TEXT`
-   `resolved_doi TEXT NULL`
-   `resolution_status TEXT`
-   PK (`source_paper_id`, `raw_reference`)

## Library and documents

### `project_papers`

-   `project_id UUID FK`
-   `paper_id UUID FK`
-   `added_by UUID FK users`
-   `collection_id UUID NULL`
-   `notes TEXT NULL`
-   `created_at`
-   PK (`project_id`, `paper_id`)

### `project_documents`

-   `id UUID PK`
-   `project_id UUID FK`
-   `uploaded_by UUID FK users`
-   `display_name TEXT`
-   `document_type TEXT`
-   `access_scope TEXT`
-   `status TEXT`
-   `created_at`, `updated_at`

### `document_versions`

-   `id UUID PK`
-   `document_id UUID FK`
-   `version_number INT`
-   `storage_key TEXT`
-   `mime_type TEXT`
-   `file_size_bytes BIGINT`
-   `sha256 TEXT`
-   `parser_name TEXT NULL`
-   `parser_version TEXT NULL`
-   `ingestion_status TEXT`
-   `created_at`
-   UNIQUE (`document_id`, `version_number`)

### `document_chunks`

-   `id UUID PK`
-   `document_version_id UUID FK`
-   `chunk_index INT`
-   `section_title TEXT NULL`
-   `page_start INT NULL`
-   `page_end INT NULL`
-   `content TEXT`
-   `content_hash TEXT`
-   `token_count INT`
-   `embedding_model TEXT`
-   `index_version TEXT`
-   `created_at`
-   UNIQUE (`document_version_id`, `chunk_index`, `index_version`)

Store vectors in Qdrant keyed by chunk UUID. Avoid duplicating large
vector arrays in PostgreSQL unless a specific recovery requirement
justifies it.

## Conversations and evidence

### `conversations`

-   `id UUID PK`
-   `workspace_id UUID FK`
-   `project_id UUID NULL FK`
-   `user_id UUID FK`
-   `title TEXT`
-   `source_scope JSONB`
-   `created_at`, `updated_at`

### `messages`

-   `id UUID PK`
-   `conversation_id UUID FK`
-   `role TEXT`
-   `content TEXT`
-   `model_provider TEXT NULL`
-   `model_name TEXT NULL`
-   `prompt_version TEXT NULL`
-   `created_at`

### `citations`

-   `id UUID PK`
-   `message_id UUID FK`
-   `paper_id UUID NULL FK`
-   `document_version_id UUID NULL FK`
-   `chunk_id UUID NULL FK`
-   `source_type TEXT`
-   `page_number INT NULL`
-   `section_title TEXT NULL`
-   `quoted_text TEXT NULL`
-   `source_url TEXT NULL`
-   `created_at`

Enforce a constraint that each citation resolves to at least one valid
source target. External metadata-only records must not pretend to have a
full-text passage.

## Literature review, notes and usage

### `literature_reviews`

-   `id UUID PK`
-   `project_id UUID FK`
-   `title TEXT`
-   `status TEXT`
-   `created_by UUID FK users`
-   `created_at`, `updated_at`

### `literature_review_items`

-   `id UUID PK`
-   `literature_review_id UUID FK`
-   `paper_id UUID FK`
-   `extracted_evidence JSONB`
-   `reviewer_status TEXT`
-   `updated_at`

### `research_notes`

-   `id UUID PK`
-   `project_id UUID FK`
-   `created_by UUID FK users`
-   `title TEXT`
-   `content JSONB`
-   `visibility TEXT`
-   `created_at`, `updated_at`

### `usage_records`

-   `id UUID PK`
-   `organization_id UUID NULL FK`
-   `workspace_id UUID FK`
-   `user_id UUID FK`
-   `usage_type TEXT`
-   `quantity NUMERIC`
-   `unit TEXT`
-   `provider TEXT NULL`
-   `model TEXT NULL`
-   `estimated_cost NUMERIC NULL`
-   `created_at`

### `audit_events`

-   `id UUID PK`
-   `organization_id UUID NULL FK`
-   `actor_user_id UUID NULL FK`
-   `action TEXT`
-   `resource_type TEXT`
-   `resource_id UUID NULL`
-   `request_id TEXT`
-   `metadata JSONB`
-   `created_at`

# 4. Qdrant payload design

Example payload (not a client-authoritative permission record):

``` json
{
  "chunk_id": "uuid",
  "document_id": "uuid",
  "document_version_id": "uuid",
  "workspace_id": "uuid",
  "organization_id": "uuid-or-null",
  "project_id": "uuid",
  "access_scope": "project",
  "section_title": "Methodology",
  "page_start": 8,
  "page_end": 9,
  "embedding_model": "bge-m3",
  "index_version": "v1"
}
```

The API must first resolve access from PostgreSQL, then construct Qdrant
filters from authorized scopes. Do not accept arbitrary Qdrant filters
from the browser.

# 5. Indexes and constraints

Recommended: - B-tree on all foreign keys and common scope fields. -
Partial unique index on normalized DOI where DOI is not null. - Unique
(`provider`, `provider_work_id`). - GIN indexes for selected JSONB
fields only when query patterns justify them. - Full-text search index
for titles/abstracts where useful. - Index (`project_id`, `created_at`)
for documents and conversations. - Index (`workspace_id`, `status`) for
projects. - Index (`document_version_id`, `chunk_index`) for chunks. -
Index (`organization_id`, `created_at`) for audit and usage.

# 6. Data lifecycle

1.  Upload creates document metadata and a pending version.
2.  Confirmed upload creates an ingestion job.
3.  Successful parsing writes chunks and vector points.
4.  Re-indexing creates a new index version; switch active version only
    after validation.
5.  Document deletion revokes access immediately, then asynchronously
    removes vectors and objects.
6.  User/tenant deletion follows a documented retention and backup purge
    process.
7.  Audit records are retained according to contract and applicable law.

# 7. Migration and validation checklist

-   All tenant-owned tables have a defined scope and access policy.
-   Foreign keys and uniqueness rules are tested.
-   RLS policies are tested using multiple tenant identities.
-   Cross-tenant access tests cover API, SQL, vector retrieval, object
    storage and exports.
-   Deletion tests confirm eventual removal from all active stores.
-   DOI and provider deduplication tests include missing and malformed
    identifiers.
