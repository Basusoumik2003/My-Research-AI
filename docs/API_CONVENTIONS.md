# API Conventions

All public APIs are versioned under `/api/v1`. Successful responses use JSON;
errors use `{ "error": { "code": "...", "message": "...", "details": {} } }`.
Every request gets an `X-Correlation-ID`, supplied by the caller or generated
at the boundary. Access-token identity is authoritative for ownership checks;
frontend-supplied user IDs are never trusted.

Health endpoints are lightweight liveness checks. Readiness checks are for
dependency readiness and must return a non-2xx status when required dependencies
are unavailable once those checks are implemented.
