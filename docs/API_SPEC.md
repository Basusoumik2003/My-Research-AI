---
status: Draft for engineering review
subtitle: Unified AI-Powered Research Intelligence Platform
title: API Specification
version: 1.0
---

# 1. API conventions

-   Base path: `/api/v1`
-   Format: JSON over HTTPS.
-   Authentication: secure session or bearer access token, depending on
    deployment.
-   IDs: UUID strings.
-   Timestamps: ISO 8601 UTC.
-   Pagination: cursor-based for provider/search results; page/limit may
    be used for small administrative lists.
-   Idempotency: support `Idempotency-Key` for uploads, ingestion
    requests, exports and other retry-sensitive operations.
-   Errors: consistent machine-readable envelope.
-   OpenAPI: generated from FastAPI schemas and versioned with the
    release.

## 1.1 Error envelope

``` json
{
  "error": {
    "code": "PROJECT_ACCESS_DENIED",
    "message": "You do not have permission to access this project.",
    "request_id": "req_123",
    "details": {}
  }
}
```

Do not expose internal stack traces, SQL, provider credentials, or
private resource existence to unauthorized users.

# 2. Authentication and account

  Method   Endpoint                  Purpose
  -------- ------------------------- -----------------------
  POST     `/auth/register`          Create account
  POST     `/auth/login`             Authenticate
  POST     `/auth/logout`            End session
  POST     `/auth/refresh`           Refresh session/token
  POST     `/auth/forgot-password`   Start recovery
  POST     `/auth/reset-password`    Complete recovery
  GET      `/me`                     Current profile
  PATCH    `/me`                     Update profile

Institutional SSO endpoints should be added through an OIDC/SAML
integration module rather than hard-coded into the core account
endpoints.

# 3. Workspace, institution and membership

  ------------------------------------------------------------------------------------------------
  Method                  Endpoint                                         Purpose
  ----------------------- ------------------------------------------------ -----------------------
  GET                     `/workspaces`                                    List accessible
                                                                           workspaces

  POST                    `/workspaces`                                    Create personal/group
                                                                           workspace where
                                                                           permitted

  GET                     `/organizations/{org_id}`                        Read organization
                                                                           settings

  PATCH                   `/organizations/{org_id}`                        Update permitted
                                                                           organization settings

  GET                     `/organizations/{org_id}/departments`            List departments

  POST                    `/organizations/{org_id}/departments`            Create department

  GET                     `/workspaces/{workspace_id}/members`             List members

  POST                    `/workspaces/{workspace_id}/invitations`         Invite member

  PATCH                   `/workspaces/{workspace_id}/members/{user_id}`   Change membership role

  DELETE                  `/workspaces/{workspace_id}/members/{user_id}`   Revoke membership
  ------------------------------------------------------------------------------------------------

Every operation must check the actor's organization/workspace
permission.

# 4. Research projects

  --------------------------------------------------------------------------------------------
  Method                  Endpoint                                     Purpose
  ----------------------- -------------------------------------------- -----------------------
  GET                     `/projects`                                  List accessible
                                                                       projects

  POST                    `/projects`                                  Create project

  GET                     `/projects/{project_id}`                     Project details

  PATCH                   `/projects/{project_id}`                     Update project

  DELETE                  `/projects/{project_id}`                     Archive/delete project

  GET                     `/projects/{project_id}/members`             List project members

  POST                    `/projects/{project_id}/members`             Add project member

  PATCH                   `/projects/{project_id}/members/{user_id}`   Change project role

  DELETE                  `/projects/{project_id}/members/{user_id}`   Remove project member
  --------------------------------------------------------------------------------------------

Example create request:

``` json
{
  "title": "Explainable AI in Medical Diagnosis",
  "description": "Literature review and comparative analysis.",
  "research_question": "How are explainability methods evaluated in clinical diagnosis?",
  "discipline": "Computer Science",
  "visibility": "private"
}
```

# 5. Academic discovery

  -------------------------------------------------------------------------------------------
  Method                  Endpoint                                    Purpose
  ----------------------- ------------------------------------------- -----------------------
  GET                     `/discovery/search`                         Search external
                                                                      scholarly records

  GET                     `/discovery/papers/{paper_id}`              Canonical paper details

  GET                     `/discovery/papers/{paper_id}/references`   References where
                                                                      available

  GET                     `/discovery/papers/{paper_id}/citations`    Citing works where
                                                                      available

  GET                     `/discovery/authors/{author_id}`            Author details

  GET                     `/discovery/providers`                      Available provider
                                                                      capabilities
  -------------------------------------------------------------------------------------------

Example:

`GET /api/v1/discovery/search?q=explainable%20AI&year_from=2021&year_to=2026&provider=openalex,semantic_scholar&cursor=...`

Response:

``` json
{
  "items": [
    {
      "id": "canonical-paper-uuid",
      "title": "Example publication title",
      "authors": [{"name": "Example Author", "orcid": null}],
      "publication_year": 2024,
      "doi": null,
      "providers": [{"name": "openalex", "record_id": "provider-id"}],
      "landing_page_url": "https://example.org/paper",
      "full_text_access": {
        "status": "unknown",
        "license": null
      }
    }
  ],
  "next_cursor": null
}
```

The example is illustrative. Provider-specific fields should be
normalized without inventing missing metadata.

# 6. Research library and documents

  -----------------------------------------------------------------------------------------------
  Method                  Endpoint                                        Purpose
  ----------------------- ----------------------------------------------- -----------------------
  GET                     `/projects/{project_id}/papers`                 List saved papers

  POST                    `/projects/{project_id}/papers`                 Save paper to project

  DELETE                  `/projects/{project_id}/papers/{paper_id}`      Remove saved paper

  POST                    `/projects/{project_id}/documents/upload-url`   Create signed upload

  POST                    `/documents/{document_id}/confirm-upload`       Confirm upload and
                                                                          enqueue ingestion

  GET                     `/documents/{document_id}`                      Document status/details

  GET                     `/documents/{document_id}/versions`             List versions

  POST                    `/documents/{document_id}/reprocess`            Reprocess authorized
                                                                          version

  DELETE                  `/documents/{document_id}`                      Request deletion

  GET                     `/documents/{document_id}/pages/{page}`         Retrieve authorized
                                                                          page preview
  -----------------------------------------------------------------------------------------------

Upload URL request:

``` json
{
  "filename": "research-paper.pdf",
  "mime_type": "application/pdf",
  "file_size_bytes": 2450000,
  "sha256": "client-computed-checksum"
}
```

Response:

``` json
{
  "document_id": "uuid",
  "version_id": "uuid",
  "upload_url": "short-lived-signed-url",
  "expires_at": "2026-11-30T12:00:00Z"
}
```

# 7. Research Copilot and RAG

  Method   Endpoint                                      Purpose
  -------- --------------------------------------------- ----------------------------------------
  POST     `/projects/{project_id}/conversations`        Create conversation
  GET      `/conversations/{conversation_id}`            Read conversation
  POST     `/conversations/{conversation_id}/messages`   Ask question
  GET      `/conversations/{conversation_id}/messages`   List messages
  POST     `/research/answer`                            Stateless research question, if needed
  POST     `/research/compare`                           Compare selected papers/documents

Example message request:

``` json
{
  "content": "Compare the evaluation methods used in these papers.",
  "source_scope": {
    "private_project_documents": true,
    "external_discovery": false,
    "selected_paper_ids": ["paper-uuid-1", "paper-uuid-2"]
  },
  "response_preferences": {
    "include_citations": true,
    "answer_style": "structured"
  }
}
```

Response:

``` json
{
  "message_id": "uuid",
  "status": "completed",
  "answer": "The selected studies use different evaluation approaches...",
  "citations": [
    {
      "citation_id": "uuid",
      "source_type": "private_document",
      "paper_title": "Example study",
      "page_number": 8,
      "section_title": "Evaluation",
      "passage": "Illustrative source passage",
      "open_url": "/api/v1/documents/document-uuid/pages/8"
    }
  ],
  "limitations": [],
  "provenance": {
    "retrieval_version": "hybrid-v1",
    "prompt_version": "research-answer-v1"
  }
}
```

For long-running generation, return a job or stream events using SSE. Do
not hold an API request open during long ingestion or report-generation
workflows.

# 8. Literature review and citations

  ---------------------------------------------------------------------------------------------
  Method                  Endpoint                                      Purpose
  ----------------------- --------------------------------------------- -----------------------
  POST                    `/projects/{project_id}/literature-reviews`   Create review

  GET                     `/literature-reviews/{review_id}`             Read review

  POST                    `/literature-reviews/{review_id}/papers`      Add papers

  POST                    `/literature-reviews/{review_id}/extract`     Extract structured
                                                                        evidence

  GET                     `/literature-reviews/{review_id}/matrix`      Get comparison matrix

  PATCH                   `/literature-review-items/{item_id}`          Correct/approve
                                                                        extracted fields

  POST                    `/exports/references`                         Export BibTeX/RIS

  POST                    `/exports/literature-matrix`                  Export CSV/XLSX
  ---------------------------------------------------------------------------------------------

Extracted evidence should retain source passage/page references and a
review status such as `unreviewed`, `verified`, or `corrected`.

# 9. Institution administration and usage

  ----------------------------------------------------------------------------------------
  Method                  Endpoint                                 Purpose
  ----------------------- ---------------------------------------- -----------------------
  GET                     `/organizations/{org_id}/usage`          Aggregated usage

  GET                     `/organizations/{org_id}/audit-events`   Authorized audit view

  GET                     `/organizations/{org_id}/members`        Institution members

  POST                    `/organizations/{org_id}/groups`         Create research group

  GET                     `/organizations/{org_id}/policies`       Read policies

  PATCH                   `/organizations/{org_id}/policies`       Update permitted
                                                                   policies

  GET                     `/billing/subscription`                  Current subscription

  POST                    `/billing/checkout-session`              Start checkout
  ----------------------------------------------------------------------------------------

Do not expose private message contents or private documents in
institution usage reports unless a documented policy and explicit
authorization permit it.

# 10. API security checklist

-   Validate access token/session on every protected route.
-   Resolve tenant and project access server-side.
-   Apply object-level authorization to reads, writes, exports and
    downloads.
-   Validate MIME type, file signature, file size and checksum.
-   Use short-lived signed upload/download URLs.
-   Rate-limit expensive discovery and AI endpoints.
-   Add idempotency for retried operations.
-   Validate source scope against actual permissions.
-   Avoid mass assignment; whitelist mutable fields.
-   Log security events without leaking document contents.
-   Test IDOR, cross-tenant access, replay and privilege escalation.
