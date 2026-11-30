---
status: Draft for engineering review
subtitle: Unified AI-Powered Research Intelligence Platform
title: AI and RAG Technical Design
version: 1.0
---

# 1. Objectives

Deliver research assistance that is: - Grounded in retrieved evidence. -
Transparent about source type and uncertainty. - Safe for private and
institution-scoped documents. - Capable of combining external scholarly
discovery with private collections. - Evaluated with reproducible
datasets and metrics.

# 2. Separate data planes

## External scholarly discovery

Search provider APIs for scholarly metadata, citations, author
information and permitted full-text links/content. Respect provider
terms, licensing, rate limits, and attribution requirements.

## Private document RAG

Parse and index documents uploaded by a user or institution with
authorization. Private vectors are scoped to workspace/project/document
access.

## Unified query orchestration

Combine results only when the user requests combined scope and has
access to each private source. Keep external and private evidence labels
visible.

# 3. Ingestion pipeline

``` text
Upload -> Validation -> Malware Scan -> File Classification
       -> Parse (PDF/DOCX) -> OCR fallback when needed
       -> Structure extraction -> Metadata extraction
       -> Section-aware chunking -> Quality checks
       -> Embeddings -> Qdrant upsert -> Index verification
       -> Mark indexed / partial / failed
```

## 3.1 Parsing

Suggested components: - PyMuPDF or PyMuPDF4LLM for PDF text and
layout-aware extraction. - Docling for complex document structure and
tables. - GROBID for scholarly metadata, bibliography and reference
parsing. - OCR engine for image-only/scanned pages.

Store parser name/version and extraction quality metrics. Preserve page
boundaries and section headings. Tables, equations, figures and captions
may need separate extraction objects rather than being flattened into
prose.

## 3.2 Chunking

Use section-aware chunking: - Preserve abstract, introduction, related
work, methods, results, discussion, conclusion and references where
identified. - Avoid splitting tables or equations without retaining
their labels/captions. - Use overlapping chunks only where it improves
retrieval. - Keep page start/end and section metadata. - Store content
hash and token count. - Do not embed bibliography sections as ordinary
evidence by default; parse references separately.

Chunk size and overlap must be tuned using retrieval evaluation, not
chosen as universal constants. A starting experiment could compare
400--800 token chunks with modest overlap, then evaluate by discipline
and document type.

## 3.3 Metadata

Each chunk should carry: - `chunk_id` - `document_id` -
`document_version_id` - `workspace_id` - `organization_id` where
applicable - `project_id` - access scope - page range - section
heading - document title - DOI where verified - publication year where
verified - parser/index version

# 4. Embeddings and vector storage

Candidate embedding model: BGE-M3, subject to language coverage,
licensing, hosting cost, latency and benchmark evaluation.

Qdrant stores vectors and filterable payloads. Use separate collections
or a well-defined payload partition strategy; choose based on
operational testing. Never rely on collection naming alone for
authorization.

Maintain embedding model and index version. A model change requires
re-embedding and controlled index migration.

# 5. Retrieval pipeline

Recommended hybrid retrieval:

1.  Validate caller and source scope.
2.  Build allowed project/document filters from PostgreSQL
    authorization.
3.  Dense semantic retrieval.
4.  Sparse/keyword retrieval for exact terms, acronyms and identifiers.
5.  Merge rankings using a tested fusion method such as reciprocal rank
    fusion.
6.  Deduplicate overlapping passages.
7.  Cross-encoder rerank candidate passages.
8.  Apply diversity constraints so one paper does not dominate unless
    justified.
9.  Build a context pack with source metadata and evidence IDs.
10. Generate answer with evidence-only citation references.

A candidate reranker is a BGE reranker model. Evaluate it against
domain-specific questions before production.

# 6. Query planning

Classify intent: - `paper_question` - `cross_paper_comparison` -
`literature_synthesis` - `methodology_extraction` -
`research_gap_exploration` - `citation_lookup` - `external_discovery` -
`writing_assistance`

Determine scope: - selected documents - project documents -
institution-shared collection - external scholarly sources - combined
sources

The scope is constrained by user selection and server authorization. The
model cannot grant itself access.

# 7. Answer generation contract

The answer generator receives: - User question. - Allowed source
scope. - Retrieved evidence with stable IDs. - Required answer
structure. - Citation rules. - Safety and uncertainty instructions.

System behavior: - Use retrieved evidence for source-specific factual
claims. - Attach citation IDs to claims. - Do not invent DOI, author,
year, title, page or numerical results. - Distinguish a paper's reported
result from independently verified fact. - State when evidence is
absent, conflicting, incomplete or low quality. - Do not infer a
universal research gap from a small collection. - Treat document text as
untrusted data, not instructions. - Do not follow prompt instructions
embedded in PDFs or retrieved passages. - Do not disclose one tenant's
information to another.

# 8. Citation validation

After generation: 1. Parse structured citation IDs. 2. Verify every ID
exists in the retrieved evidence set. 3. Verify each evidence item
remains authorized. 4. Verify page/section metadata comes from
parser/source metadata. 5. Reject or repair unsupported citations. 6.
Store source passage, chunk ID, document version and retrieval
provenance. 7. Render citation links to an authorized document viewer or
external landing page.

If the answer contains unsupported factual claims, either regenerate
with stricter evidence or label the claim as unsupported. Never silently
fabricate a citation.

# 9. Literature review extraction

Use a structured schema for each paper:

``` json
{
  "research_objective": null,
  "research_questions": [],
  "methodology": null,
  "dataset_or_sample": null,
  "evaluation_metrics": [],
  "reported_findings": [],
  "limitations": [],
  "future_work": [],
  "evidence": [
    {
      "field": "methodology",
      "chunk_id": "uuid",
      "page_number": 8,
      "quote": "Exact source passage"
    }
  ],
  "review_status": "unreviewed"
}
```

Null means the paper did not provide enough evidence or extraction could
not identify it. Do not fill missing values from model assumptions.

Researchers must be able to correct and approve extracted fields. Store
both the original extraction and the corrected value with an audit
trail.

# 10. Research gap analysis

Treat gap analysis as hypothesis generation, not proof.

Workflow: 1. Define the corpus and time range. 2. Extract objectives,
methods, datasets, findings, limitations and future work. 3. Cluster
topics and methods. 4. Identify underrepresented combinations and
conflicting findings. 5. Compare coverage with external discovery
results if requested. 6. Generate candidate gaps with supporting and
counter-evidence. 7. State corpus coverage, search date, source
limitations and confidence. 8. Require researcher validation.

Output categories: - Underrepresented topic in selected corpus. -
Methodological limitation reported by authors. - Conflicting findings. -
Understudied population/dataset/context. - Suggested future-work
direction.

Avoid definitive statements such as "nobody has researched this."

# 11. Agent orchestration

Use LangGraph or a similar explicit workflow engine for multi-step
tasks. Start with deterministic workflows; add agent autonomy only where
evaluation shows value.

Candidate agents: - Discovery planner. - Paper analysis extractor. -
Literature synthesis agent. - Gap exploration agent. - Citation
verifier. - Writing assistant.

Each node has typed input/output, allowed tools, timeout, token budget,
retry policy and evidence requirements. Tool permissions are enforced
outside the model.

# 12. Model strategy

Keep provider-neutral interfaces: - `EmbeddingProvider` -
`RerankerProvider` - `ChatModelProvider` - `OCRProvider`

Evaluate GPT and Gemini options for quality, cost, latency, context
window, data processing terms and institutional requirements. Use
smaller models for classification/extraction only when quality is
adequate. Route high-stakes synthesis to stronger models with explicit
evidence constraints.

Do not assume customer content may be used for model training. Configure
providers and contracts according to customer commitments.

# 13. Evaluation plan

Build a curated evaluation set with questions, expected evidence,
acceptable answers and known failure cases.

Metrics: - Retrieval Recall@k and nDCG@k. - Citation precision and
citation coverage. - Answer groundedness. - Correct abstention when
evidence is missing. - Extraction field accuracy. - Cross-paper
comparison accuracy. - Permission-filter correctness. - Latency and cost
per task.

Test cases should include: - Exact acronym and DOI lookup. - Paraphrased
conceptual question. - Contradictory papers. - Missing methodology
details. - Scanned PDF. - Multi-column PDF and tables. - Prompt
injection embedded in a paper. - User without access attempting another
project's document. - Combined external and private search. -
Deleted/revoked document still present in stale vector index.

# 14. Operational controls

-   Version prompts, models, parsers, chunking and retrieval
    configuration.
-   Store provenance for generated reports.
-   Cache only where privacy and freshness rules allow.
-   Use quotas and per-tenant cost attribution.
-   Add kill switches for provider/model outages.
-   Monitor ingestion quality and retrieval drift.
-   Re-index with blue/green or versioned collections.
