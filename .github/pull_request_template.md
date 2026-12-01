## Summary

Describe the change and reference the relevant epic/task in `docs/TASKS.md`.

## Definition of Done Checklist (`docs/TASKS.md` §5)

- [ ] Acceptance criteria met
- [ ] Authorization enforced server-side (no client-trusted tenant/project/role IDs)
- [ ] Automated tests cover success, failure, and permission boundaries
- [ ] Structured logs/metrics added without logging raw private documents or secrets
- [ ] API/schema docs updated if contracts changed
- [ ] Migrations are reversible (if applicable)
- [ ] User-visible errors follow `API_SPEC.md` ErrorEnvelope without leaking internals
