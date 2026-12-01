---
status: Draft for product and frontend implementation
subtitle: Unified AI-Powered Research Intelligence Platform
title: Design System
version: 1.2
---

# 1. Purpose and design direction

This document defines the visual language, reusable UI patterns,
interaction behavior, responsive rules, and accessibility requirements
for the Unified AI-Powered Research Intelligence Platform.

The visual direction is inspired by the supplied SAI International
School reference: a spacious white canvas, floating rounded navigation,
editorial serif headlines, warm coral accents, soft photography,
restrained shadows, and small hand-drawn details. Adapt this into a
premium academic technology identity; do not copy school-specific
branding or imagery.

## Product design goals

-   Premium, calm, trustworthy, academic, and modern.
-   Readable for long-form academic content.
-   Clear distinction between external publications, private documents,
    and institution-shared sources.
-   Marketing website is expressive and photographic; authenticated
    workspace is efficient and productivity-focused.
-   Evidence, citations, uncertainty, and document status must be easy
    to understand.

## Two visual environments

**Public website:** editorial serif headlines, large academic
photography, generous whitespace, floating rounded navbar, coral CTA,
restrained illustrations.

**Authenticated application:** sans-serif UI, persistent workspace
navigation, compact data components, readable document viewer, visible
citations, minimal decoration.

# 2. Brand foundations

  Attribute       UI expression
  --------------- --------------------------------------------------------
  Scholarly       Editorial typography and careful source presentation
  Trustworthy     Neutral surfaces, visible provenance, restrained color
  Intelligent     Structured AI workflows and useful visualizations
  Approachable    Plain language, helpful empty states
  Collaborative   Shared project indicators and activity history
  Premium         Spacious layouts, subtle borders, precise typography

Voice: clear, measured, evidence-aware, and helpful. Avoid claims such
as "guaranteed discoveries." Prefer "potential research gap" over
"undiscovered gap." Label AI-generated content as assistance, not
verified fact.

# 3. Color system

## Core tokens

  Token                 Hex         Usage
  --------------------- ----------- ----------------------------------------
  `brand.coral`         `#D4574D`   Primary CTA, active states, highlights
  `brand.coral-hover`   `#BE493F`   Primary hover
  `brand.coral-soft`    `#F8E7E4`   Selected backgrounds
  `brand.navy`          `#202D43`   Main headings and text
  `brand.navy-soft`     `#34445D`   Secondary headings
  `surface.canvas`      `#F8F7F3`   Warm canvas
  `surface.primary`     `#FFFFFF`   Main cards and reading surfaces
  `surface.secondary`   `#F4F5F6`   Secondary panels and inputs
  `surface.sand`        `#E8E3DA`   Warm separators
  `brand.sage`          `#65746C`   Secondary accent
  `text.secondary`      `#64748B`   Supporting text
  `text.muted`          `#8993A2`   Metadata
  `border.default`      `#E3E6EA`   Standard borders
  `border.strong`       `#CBD2DA`   Emphasized borders

## Semantic colors

  Token                 Hex         Meaning
  --------------------- ----------- ----------------------------------
  `status.success`      `#287A57`   Completed, indexed, verified
  `status.success-bg`   `#E8F4ED`   Success surface
  `status.warning`      `#A96A16`   Partial extraction, needs review
  `status.warning-bg`   `#FFF4DF`   Warning surface
  `status.error`        `#B83D3D`   Failed, blocked, destructive
  `status.error-bg`     `#FCEAEA`   Error surface
  `status.info`         `#3F668F`   Informational
  `status.info-bg`      `#EAF1F8`   Information surface

Rules: Coral is reserved for primary actions and important highlights.
Navy is the primary text color. Use semantic colors only for actual
status. Never communicate status by color alone. Maintain WCAG 2.2 AA
contrast. Charts need labels/legends and a color-blind-aware palette.

# 4. Typography

Display/headlines: `Playfair Display` or `Cormorant Garamond` (choose
one). Application UI/body: `Inter`. Fallbacks: `Georgia, serif` and
`Arial, sans-serif`.

  Token          Desktop size / line height   Usage
  -------------- ---------------------------- -------------------
  `display-xl`   64 / 1.08                    Marketing hero
  `display-lg`   52 / 1.12                    Marketing section
  `heading-1`    40 / 1.2                     Page title
  `heading-2`    32 / 1.25                    Section title
  `heading-3`    24 / 1.3                     Panel title
  `heading-4`    20 / 1.35                    Card title
  `body-lg`      18 / 1.6                     Intro text
  `body-md`      16 / 1.55                    Default body
  `body-sm`      14 / 1.5                     Supporting text
  `label`        13 / 1.4                     Form labels
  `caption`      12 / 1.4                     Metadata

Use serif typography only for editorial marketing headings. Use Inter
for controls, tables, navigation, and application content. Use tabular
numerals for metrics. Keep long-form reading around 60--80 characters
per line. Do not shrink ordinary mobile body text below 14px.

# 5. Spacing, sizing and layout

Use a 4px base spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80,
96px.

Radius tokens: 6px (small), 10px (medium), 16px (large), 22px (extra
large), 999px (pill).

Elevation: - `shadow-sm`: `0 2px 8px rgba(32,45,67,0.06)` - `shadow-md`:
`0 8px 24px rgba(32,45,67,0.10)` - `shadow-nav`:
`0 4px 12px rgba(32,45,67,0.12)`

Marketing content max width: 1440px with a 12-column desktop grid.
Application layout: collapsible sidebar + flexible main content +
optional contextual panel. Gutters: 24--32px desktop, 20px tablet, 16px
mobile. Constrain long-form reading width.

# 6. Responsive breakpoints

  Name            Width Behavior
  ------ -------------- ---------------------------------------------
  `xs`         0--599px Single column, mobile menu, stacked forms
  `sm`       600--899px Compact navigation and panels
  `md`      900--1199px Tablet/compact desktop, collapsible sidebar
  `lg`     1200--1535px Full application layout
  `xl`          1536px+ Wider workspace with bounded reading column

Requirements: no horizontal overflow at 320px; sidebars become drawers
on small screens; forms stack on mobile; tables become cards or
controlled horizontal scroll; PDF controls must not cover content; chat
composer remains usable with mobile keyboards; touch targets should be
at least 44×44 CSS px where practical.

# 7. Navigation

## Public website

Floating rounded white navbar with subtle shadow; brand left; links and
coral CTA right. Suggested links: Product, Research Tools, For
Institutions, Resources, Pricing, Sign In, Get Started. Collapse into a
mobile drawer.

## Application sidebar

Overview; My Research; Research Assistant; Literature Review
Assistant; Academic Writing Assistant; Discover Papers; Research
Library; Knowledge Graph; References; Collaborators; Settings.

Institution administrators may additionally see Institution Overview,
Departments, Research Groups, Members, Shared Libraries, Usage &
Billing, and Audit & Security.

Always show current workspace/project context. Use icon plus text, not
icon alone. Only show administrative navigation when authorized.

### Assistant entry points and selection

The authenticated workspace has exactly three primary assistant entry
points: **Research Assistant**, **Literature Review Assistant**, and
**Academic Writing Assistant**. Present them in one clearly labeled
assistant group and use a single shared conversation/workspace shell.
Discovery, library, reference, and knowledge-graph screens remain
product work areas, not additional assistants. Research-gap exploration
belongs inside Literature Review Assistant, not in a separate assistant
navigation item.

The selector must show each mode's purpose and current availability.
Capabilities may be staged by release; an unavailable mode must explain
that it is not yet available and must not silently route to another
mode. A conversation uses one mode for its lifetime; changing mode
starts a new conversation so history and response expectations remain
clear. Always show the active assistant name, selected project, and
source scope before submission.

# 8. Core component specifications

**Buttons:** primary coral, secondary neutral/outlined, tertiary ghost,
destructive semantic, icon-only with accessible name. States: default,
hover, active, focus-visible, disabled, loading. Loading prevents
duplicate submission and communicates progress.

**Inputs and forms:** labels above fields; placeholders are not labels;
common control height 44--48px; helper text and inline validation;
errors programmatically associated with fields. Search inputs may have
leading search and trailing clear controls.

**Cards and panels:** white surface, subtle border, 16px radius; clear
title/metadata/content/action hierarchy; avoid excessive nested cards.
Compact cards for library/search results and larger editorial cards only
on marketing pages.

**Badges and status chips:** Indexed/Processing/Failed, Open
access/Restricted/Unknown, Private/Shared, Verified/Needs review. Always
include text.

**Dialogs and drawers:** dialogs for focused confirmation and short
tasks; drawers for filters, contextual details and mobile navigation.
Confirm destructive actions.

**Tables:** clear headings, sorting indicators, aligned numeric columns,
keyboard-accessible actions, and loading/empty/error/partial states.
Provide mobile card transformation or accessible horizontal scrolling.

# 9. Research-specific components

## Academic paper result card

Show title, authors, year, venue, DOI if available, abstract snippet,
provider/source, verified access status, provider-attributed citation
count where available, save-to-project and open-source actions. Never
invent missing metadata.

## Research library item

Show title, file type/version, ingestion status, project/collection,
added by/date, tags, and permission-gated actions: open, rename, move,
reprocess, export metadata, delete.

## PDF/document reader

Document canvas, page navigation, in-document search, outline/section
navigation, collapsible AI panel, evidence highlights, page number and
source metadata. Indicate incomplete extraction/OCR. On mobile use a
focused reader and separate AI bottom sheet/tab.

## Research Copilot

Research Copilot is the shared workspace and orchestration surface for
the three assistant modes, not a fourth assistant. Distinguish user and
AI messages; show the selected mode and source scope before submission;
display inline citations and a source panel; open the correct document
page or external landing page; label source type (external metadata,
external full text, private project document, institution-shared
document); support insufficient-evidence and conflicting-evidence
states; keep provenance visible when copying/exporting.

| Assistant mode | Purpose shown in the selector | Empty state |
| --- | --- | --- |
| Research Assistant (`research`) | Discover and understand papers; ask evidence-grounded questions across authorized sources. | "Search scholarly sources, choose a project library, or ask a question about selected papers." |
| Literature Review Assistant (`literature_review`) | Extract, compare, and synthesize evidence across a selected paper set. | "Choose papers or a project collection to build an evidence-backed literature review." |
| Academic Writing Assistant (`academic_writing`) | Draft and improve academic content with traceable evidence and references. | "Choose a writing goal and authorized sources to start an evidence-linked draft." |

Show loading progress at workflow milestones without exposing internal
agent/node terminology as additional product assistants. For streamed
responses, announce new content accessibly and keep citations attached
to the relevant result. On completion, display structured result
sections, sources, limitations, and provenance.

Required states across all modes:

- **Clarification required:** ask one focused question at a time; retain
  the selected mode and authorized scope while waiting.
- **Streaming/loading:** show current activity, cancel where supported,
  prevent duplicate submissions, and announce progress to assistive
  technology.
- **Insufficient evidence:** state that evidence was inadequate and
  offer safe next steps such as broadening the user's selected sources;
  never imply the model can grant itself access.
- **Conflicting evidence:** show both sides with source links and avoid
  presenting a forced consensus.
- **Permission denied:** explain that the selected source is
  inaccessible without revealing private resource existence or content.
- **Error/timeout/budget limit:** provide an actionable retry or
  recovery path, preserve the user's draft/input, and do not display a
  success-shaped partial result.
- **Research-gap result:** label it as a potential gap within the
  selected corpus, show scope/search date and counter-evidence, and
  state that it is not proof no prior research exists.
- **Academic draft:** visually distinguish generated draft text from
  verified source passages; make citations and evidence links available
  for review before export.

## Citation/evidence block

Show stable reference label, title, author/year where known,
page/section where available, short supporting passage, source
type/access status, and open-source action. Never invent page numbers.

## Literature review matrix

Suggested fields: paper, objective, methodology, dataset/sample,
evaluation metrics, findings, limitations, future work, verification
status. Allow column controls and evidence drill-down for each extracted
field.

## Research gap insight card

Show candidate gap, category, supporting evidence, counter-evidence,
corpus scope/search date, caveat and researcher review status. Phrase as
"Potential gap in this collection," never as proof no research exists.

## Knowledge graph

Use labeled nodes/edges, legend, filters, keyboard-accessible table/list
alternative, and distinguish sourced relationships from AI-inferred
relationships.

# 10. Marketing website page patterns

Hero: white or warm ivory background; floating rounded navbar; large
serif headline such as "Where Research Meets Intelligence"; supporting
copy about discovery and private research knowledge; prominent academic
search field or dual CTA; large photo of researcher, library, lab or
collaboration; small coral hand-drawn accents. Never put critical text
over busy imagery without contrast protection.

Homepage order: 1. Hero. 2. Academic discovery. 3. Private research
workspace. 4. Three-assistant suite (Research Assistant, Literature
Review Assistant, Academic Writing Assistant). 5. Research intelligence
and knowledge graph. 6. Institutional solutions. 7. Trust, privacy and
research integrity. 8. Final CTA. 9. Footer.

Imagery: authentic academic scenes---researchers reading papers,
laboratories, university libraries, group collaboration, conferences,
notebooks and scientific instruments. Avoid generic robot heads, glowing
brains, random code backgrounds, or imagery implying unsupported
capabilities.

# 11. Motion and interaction

Use Framer Motion for restrained transitions: 150--220ms hover/focus;
200--300ms drawers/dialogs; 300--500ms major section reveals. Use small
fades/slides for marketing content and subtle navigation transitions.
Avoid continuous decoration in the workspace, parallax that harms
readability, and movement in dense tables. Respect
`prefers-reduced-motion`.

# 12. Iconography and illustration

Use one line-icon family such as Lucide, typically 16px, 20px or 24px,
with consistent stroke weight. Pair unfamiliar icons with
labels/tooltips. Hand-drawn coral illustrations belong in
marketing/editorial contexts, not dense research tables.

# 13. Data visualization

Use simple charts with title, units, date range, legend and source.
Distinguish provider-reported from platform-calculated metrics. Provide
accessible table alternatives. Show missing/partial data; avoid 3D
charts and unsupported causal claims.

# 14. Accessibility

Target WCAG 2.2 AA: full keyboard navigation and visible focus; semantic
headings, landmarks, labels and buttons; screen-reader announcements for
ingestion and AI states; sufficient contrast; form errors associated
with fields; no color-only status or chart meaning; accessible names for
icon-only controls; dialog focus management; reduced-motion support;
accessible alternatives for graphs and complex tables.

# 15. Content and empty-state patterns

-   Empty library: "Your research library is empty. Discover a paper or
    upload a document to get started."
-   Processing: "Your document is being processed. You can leave this
    page; we'll update its status here."
-   Partial extraction: "Some pages could not be extracted. Review the
    document or retry with OCR."
-   No evidence: "I couldn't find enough evidence in the selected
    sources to answer confidently."
-   Metadata only: "Publication details are available, but full text was
    not available through this source."
-   Potential gap: "This topic appears underrepresented in the selected
    collection. Broaden your search before treating it as a research
    gap."

# 16. Frontend implementation guidance

Suggested stack: React + TypeScript, Material UI for accessible
primitives, Tailwind CSS for layout/token utilities (with clear
ownership), Framer Motion, Lucide icons, and Storybook or an equivalent
component catalog.

Rules: define tokens as CSS variables/theme tokens; avoid hard-coded
colors; use semantic variants; keep marketing and authenticated
workspace components separate; build responsive behavior into shared
components; document component props/states; implement loading, empty,
error, success, disabled and permission-denied states; add visual
regression checks; avoid styling the same component with competing
systems.

# 17. Design token starter set

``` css
:root {
  --color-coral: #D4574D;
  --color-coral-hover: #BE493F;
  --color-coral-soft: #F8E7E4;
  --color-navy: #202D43;
  --color-navy-soft: #34445D;
  --color-ivory: #F8F7F3;
  --color-white: #FFFFFF;
  --color-surface-secondary: #F4F5F6;
  --color-sand: #E8E3DA;
  --color-sage: #65746C;
  --color-text-primary: #202D43;
  --color-text-secondary: #64748B;
  --color-text-muted: #8993A2;
  --color-border: #E3E6EA;
  --font-display: "Playfair Display", Georgia, serif;
  --font-ui: "Inter", Arial, sans-serif;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 16px;
  --radius-xl: 22px;
  --radius-pill: 999px;
  --shadow-sm: 0 2px 8px rgba(32,45,67,0.06);
  --shadow-md: 0 8px 24px rgba(32,45,67,0.10);
  --shadow-nav: 0 4px 12px rgba(32,45,67,0.12);
}
```

# 18. Design QA checklist

-   [ ] Approved colors and typography tokens used.
-   [ ] Correct marketing or application visual environment selected.
-   [ ] Tested at 320px, tablet, laptop and wide desktop.
-   [ ] No horizontal overflow or clipped primary actions.
-   [ ] Keyboard focus visible and logical.
-   [ ] Form labels, errors and helper text accessible.
-   [ ] Loading, empty, error, partial and permission-denied states
    exist.
-   [ ] Citation and source provenance remain visible.
-   [ ] Status not communicated by color alone.
-   [ ] Charts and graphs have accessible alternatives.
-   [ ] Reduced-motion preference respected.
-   [ ] Images have useful alt text or are decorative.
-   [ ] Contrast meets WCAG 2.2 AA.
-   [ ] No fabricated scholarly metadata or unsupported AI claims.

# 19. Open design decisions

Confirm before final implementation: final brand name/logo; dark-mode
decision (light mode is default); font licensing/hosting; final chart
palette; mobile navigation after usability testing; institution-specific
branding; localization and multilingual typography; PDF reader
implementation approach.
