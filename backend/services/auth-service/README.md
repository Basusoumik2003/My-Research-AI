# Auth Service

Owns registration, email verification, login, JWT access tokens, secure refresh
token rotation, logout, password reset, and authentication security events.
It does not own researcher profiles, projects, documents, or AI data.

## Configuration

Required: `AUTH_DATABASE_URL` and `JWT_ACCESS_SECRET` (at least 32 characters).
Optional: `PORT`, `JWT_ACCESS_TTL`, `REFRESH_TOKEN_TTL_DAYS`, `COOKIE_SECURE`,
and `CORS_ORIGIN`.

## Endpoints

`POST /api/v1/auth/register`, `/verify-email`, `/login`, `/refresh`, `/logout`,
`/forgot-password`, and `/reset-password`. Refresh tokens are HttpOnly cookies;
only their hashes are stored in PostgreSQL.

## Migrations

```bash
npm run migrate:dev -- --name create_authentication_tables
npm run migrate:deploy
```

The initial migration is committed at
`prisma/migrations/20261203000000_create_authentication_tables`.
Never use `prisma db push` or automatic production synchronization.
