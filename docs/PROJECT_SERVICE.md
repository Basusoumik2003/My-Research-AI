# Research Project Service

Project Service owns individual research projects and all project-local
objectives, questions, tags, activity, status, and statistics in `project_db`.
It never accesses Auth or User databases. The owner is always the UUID from the
validated JWT subject.

## Endpoints

Authenticated endpoints are under `/api/v1/projects`:

- `POST|GET /` and `GET /statistics`
- `GET|PATCH|DELETE /:projectId`
- `POST /:projectId/archive` and `/restore`
- Objective CRUD and `/objectives/reorder`
- Research question CRUD
- `GET /:projectId/activity`

Deleted projects are soft-deleted. Archived projects are excluded from normal
lists and edits until restored. Restore returns a project to `PLANNING`.

## Database and migration

```bash
npm run migrate:deploy
npm run dev
```

Set `PROJECT_DATABASE_URL` and `JWT_ACCESS_SECRET` in the service `.env`.
The migration is `20261203020000_create_research_projects`.

## Events

`src/events/projectEvents.ts` defines versioned lifecycle contracts. Redis
Streams/outbox delivery is not yet active, so publishers are represented by an
interface and should publish only after the owning transaction commits.
