# User & Researcher Profile Service

The User Service owns researcher profiles, interests, qualifications,
preferences, and completion status in the dedicated `user_db` database. It
never reads Auth Service tables. `authUserId` is an external UUID reference
from the validated JWT subject and has no cross-database foreign key.

## Endpoints

All endpoints are under `/api/v1/users` and require `Authorization: Bearer <access-token>`:

- `POST|GET|PATCH|DELETE /me/profile`
- `POST|GET /me/interests`, `PATCH|DELETE /me/interests/:interestId`
- `POST|GET /me/qualifications`, `PATCH|DELETE /me/qualifications/:qualificationId`
- `GET|PATCH /me/preferences`
- `GET /me/completion`

Profile deletion is a soft delete. It does not delete the Auth account, and
dependent records remain recoverable inside the User Service database.

## Authentication

Tokens are verified with `JWT_ACCESS_SECRET`, issuer `my-research-auth`,
audience `my-research-api`, HS256, expiry, and a UUID `sub` claim. In a future
deployment this secret can be replaced with Auth Service public-key/JWKS
verification without changing ownership rules.

## Migrations and local development

```bash
npm run migrate:deploy
npm run dev
```

Set `USER_DATABASE_URL` and `JWT_ACCESS_SECRET` in
`backend/services/user-service/.env`. The initial migration is
`20261203010000_create_researcher_profiles`.

## Events

`src/events/userCreated.ts` defines the versioned `user.created.v1` envelope and
an idempotent consumer interface. Redis Streams wiring is intentionally not
invented before the shared event broker is finalized; Auth can publish this
contract and the consumer can be connected to it later.
