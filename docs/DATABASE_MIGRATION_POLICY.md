# Database Migration Policy

Node services use their local `prisma/schema.prisma` and Prisma Migrate.
Python services use their local `alembic.ini` and `app/migrations/versions`.

When a model changes, create and review a named migration, test upgrade and
rollback where practical, and commit the migration with the code change.
Never use `prisma db push`, `SQLAlchemy create_all()`, or manual production
schema edits as substitutes.

Examples:

```bash
npx prisma migrate dev --schema services/project-service/prisma/schema.prisma --name create_projects
alembic -c services/document-processing/alembic.ini revision --autogenerate -m "create_processing_jobs"
```
