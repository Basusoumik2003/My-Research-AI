# Frontend–Backend Integration Audit

## Current frontend

The React/Vite frontend has marketing, authentication, dashboard, projects,
project details, library, upload, settings, and help pages. Workspace state is
currently provided by `WorkspaceContext` and persisted by
`src/services/storage.ts`/`workspaceService.ts` in localStorage. Login,
registration, project mutations, and document records are therefore demo
operations, not backend calls.

## Backend contracts found

- Auth: `/api/v1/auth/register`, `/login`, `/refresh`, `/logout`, email/password
  verification and reset. Refresh uses an HttpOnly cookie; login returns an
  access token and user.
- User: `/api/v1/users/me/profile`, interests, qualifications, preferences and
  completion.
- Projects: `/api/v1/projects` CRUD, archive/restore, objectives, questions,
  activity and statistics.
- Documents: upload initiate/complete/cancel, list, details, metadata update,
  download URL, delete/restore and versions.
- Discovery: search, providers and saved papers.
- Research AI: conversations, ask/chat, scoped ask, stream and feedback.

The browser must call only `VITE_API_BASE_URL` (the API Gateway). Direct
microservice URLs are not used.

## Risks and mismatches

1. The Gateway currently needs an auth proxy route; without it the browser
   cannot perform login/register through the Gateway.
2. Existing pages use frontend-only domain types and mock field names that do
   not exactly match backend Prisma responses.
3. Document direct-to-S3 upload requires an actual S3/MinIO bucket and CORS
   configuration; the browser must not send PDF bytes through the Gateway.
4. Research AI and discovery expose only the currently implemented backend
   slice; unsupported UI actions must remain documented rather than mocked.
5. Refresh restoration requires credentials included on `/auth/refresh` and an
   in-memory access token strategy.

## Implementation sequence

API client and auth session first, then profile, projects/dashboard, document
upload/library, discovery, Research AI, and finally integration tests and
documentation. Existing visual components and design tokens are preserved.
