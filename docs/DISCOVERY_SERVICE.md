# Academic Discovery Service

Discovery runs on port 8085 and exposes authenticated routes through the
Gateway at `/api/v1/discovery`. Search fans out to OpenAlex, Semantic Scholar,
and Crossref with per-provider timeouts, normalizes results, merges duplicate
DOIs/arXiv IDs/titles, ranks them, and reports provider failures without
discarding successful results.

Routes currently implemented:

- `GET /discovery/search?q=...&provider=openalex,semantic_scholar,crossref`
- `GET /discovery/providers`
- `POST /discovery/saved`
- `GET /discovery/saved`

The Prisma migration is `20261203050000_create_discovery_records`. No foreign
keys are created to another service database. Provider credentials are optional
except where a provider requires an API key. Search history is stored, but raw
search result sets are not persisted by default.

The initial slice does not yet implement full provider-specific paper detail,
author, citation/reference, related-paper, arXiv XML, or Document Service PDF
import workflows. Those should be added as subsequent increments without
changing the provider interface.
