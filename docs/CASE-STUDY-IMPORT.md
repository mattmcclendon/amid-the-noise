# Case studies on Amid the Noise

The eleven case-study manuscripts were copied from `mattmcclendon/mattm-cc`
at commit `0083a7347a9b2010c9407f8de64a693195d8b3b5` on December 11, 2026.
The source repository, website, domain, and redirects were not changed.
These are independent AtN copies; there is no ongoing synchronization.

## Destinations

Each source `src/content/case-studies/<slug>.md` is now an AtN page at
`src/pages/work/<slug>.md`, served at `/work/<slug>/`. Both Dremio slugs
remain distinct. `/work/case-studies/` lists all eleven entries in their
original Selected Work and Systems & Frameworks groups.
The index is linked from both Work and the Writing introduction.

## Preserved content

The title, description, company, role, timeframe, grouping, ordering, tags,
body prose, image alt text, figure captions, and table semantics are retained.
Engagement timeframes are not converted into publication dates. Audible's
description of proposed workflows remains intact.

All sixteen referenced illustrations were copied without changing their
image bytes from `public/img/case-studies/` into
`public/images/work/case-studies/`. PNG dimensions were added to the
AtN image markup to reserve layout space.

The AtN copies use `CaseStudyLayout.astro`. Explicit Markdown rules appear
above H2 sections only, using the site's existing 60% hairline treatment.
The three closing philosophy links now lead to the existing AtN paper
`/writing/papers/designing-the-collaborative-surface/`. Related reading
connects each imported study to existing AtN material.

Case-study details use a compact editorial byline. Figure links open the
accessible `CaseStudyImageViewer.astro` dialog, with zoom, a persistent close
control, and restoration of the reading position. Original image URLs remain
available when JavaScript is disabled or a link is opened in another tab.

The redesigned Work page uses three featured case studies, a linked career
history with LinkedIn access, and a How I Work reading selection.
