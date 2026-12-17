# Title and terminology audit

Reviewed December 3, 2026, Pacific time.

## Scope and current decision

This is a targeted editorial review of current titles, subtitles, descriptions, selected arguments, and Lexicon entries. It is not a full comparison of every PDF and web edition, an assessment of empirical validity, or a novelty search.

The approved title, hero, and URL of **The Reciprocal Intelligence Doctrine** remain in place. The related-work note on the Doctrine is published. The proposed note on **The Reciprocity Principle of Emerging Intelligence** and the proposed Lexicon definitions remain pending.

## Priority 1: reciprocity

**Works:** The Reciprocal Intelligence Doctrine; The Reciprocity Principle of Emerging Intelligence; the Lexicon entry Reciprocal Intelligence.

The earlier Principle argues that habits practiced toward AI can carry into human relationships. The Doctrine concerns revisable inquiry, cognitive delegation, and human and institutional accountability. The earlier paper already addresses civic institutions, government services, and national security, so describing the Doctrine merely as a narrowing to institutions would misstate the distinction.

The current Lexicon defines Reciprocal Intelligence broadly as a feedback relationship between intelligent systems and human behavior. That definition does not distinguish the two mechanisms clearly. This is a naming and relationship problem, not a finding that the papers duplicate each other.

**Proposed response:** Keep both titles and URLs, add short reciprocal links beneath the publication details, define Reciprocity Principle as the behavioral proposition, and clarify the Doctrine's use of Reciprocal Intelligence. Do not imply that one paper supersedes or validates the other.

### Published note for the Doctrine

**Related work.** My earlier [The Reciprocity Principle of Emerging Intelligence](/writing/the-reciprocity-principle-of-emerging-intelligence) examines whether habits rehearsed with AI carry into human relationships. This paper addresses how institutions can delegate cognitive work while retaining accountability. Here, reciprocity concerns the revision of inquiry in light of evidence; it does not replace the earlier behavioral argument.

### Proposed note for the Principle

**Related work.** [The Reciprocal Intelligence Doctrine](/writing/papers/the-reciprocal-intelligence-doctrine) examines a separate question: how institutions should delegate cognitive work while retaining accountability. That paper uses reciprocity to describe how evidence and context can revise an inquiry. The present paper concerns the potential transfer of behavioral habits from AI interaction into human relationships.

### Proposed Lexicon definitions

**Reciprocity Principle:** The proposition that habits practiced in interactions with AI can influence how people interact with one another. It concerns behavioral carryover; the extent and conditions of that carryover require empirical evaluation.

**Reciprocal Intelligence:** An exchange in which human context and evidence surfaced through AI can revise an inquiry. In the Reciprocal Intelligence Doctrine, that exchange operates within defined scope, differentiated authority, and continuing human and institutional accountability.

**Source files:**

- `src/pages/writing/the-reciprocity-principle-of-emerging-intelligence.md`
- `src/pages/writing/papers/the-reciprocal-intelligence-doctrine.md`
- `src/data/lexiconData.ts`

## Priority 2: governed intelligence and edition titles

The Papers index lists **Toward a Human-Governed Intelligence Infrastructure** as a PDF. The web edition is titled **Toward a Human-Centered Intelligence Infrastructure**, while its body also uses the governed-infrastructure formulation. The relationship between these editions needs verification before choosing a canonical title.

**System Architecture for Governed Intelligence** concerns technical control points and enforcement. **HARMONIC: Designing Trust Under Uncertainty** concerns decision support through signal, confidence, context, and escalation. Their descriptions should identify those objects instead of presenting every work as a general introduction to trust and governance.

**Status:** Open. Compare the PDF and web text before deciding whether the title variation reflects a revision, adaptation, or inconsistency. No titles or routes changed.

**Source files:** `src/pages/writing/papers/index.astro`; `src/pages/writing/toward-a-human-centered-intelligence-infrastructure.md`; `src/pages/writing/system-architecture-for-governed-intelligence.md`; `src/pages/work/harmonic-framework.md`.

## Priority 3: operational empathy

**Operational Empathy** examines how systems accommodate people's real circumstances through defaults, friction, and recovery. **Operational Empathy as Intelligence Capability** applies contextual interpretation to intelligence analysis. These uses are compatible, but the second should identify its relationship to the broader concept if Matthew intends it as an extension.

**Status:** Open editorial question. Clarify application versus redefinition; do not automatically rename either work.

**Source files:** `src/pages/writing/operational-empathy.md`; `src/pages/writing/operational-empathy-as-intelligence-capability.md`; `src/data/lexiconData.ts`.

## Watch: surfaces and agency

**Designing the Collaborative Surface** addresses opportunities for distinct human capabilities to influence shared work. **Second Cognitive Surface** describes AI as an external cognitive aid. **From Natural Interaction to Legible Agency** concerns the visibility of an agent's interpretation, authority, action, interruption, and recovery.

This is useful thematic recurrence when each term retains a concrete referent. The Collaborative Surface subtitle already clarifies its focus on team composition. A repeated word alone is not a reason to retitle a work.

**Source files:** `src/pages/writing/papers/designing-the-collaborative-surface.md`; `src/pages/writing/from-natural-interaction-to-legible-agency.md`; `src/data/lexiconData.ts`.

## Watch: repeated cases behind different titles

**Trust Is a System Property** and **The Poll Site Is a Decision System** both draw on Santa Clara County voting operations. Their relationship deserves review because the case and mechanism may overlap even though their titles differ. **Trust Is Not a Feature** and **Designing Trust Inside Modern Data Infrastructure** share the broader theme that trust follows system behavior, but should not be treated as duplicates on that basis.

**Status:** Further comparison needed. Ask whether each piece adds a distinct claim, applies the idea to a different setting, or deliberately revisits earlier work. Make intentional revisiting visible.

**Source files:** The correspondingly named Markdown files under `src/pages/writing/`.

## Toy Story and Toy Stories

Reviewed December 17, 2026. *Toy Story* (December 29, 2026) examines how the other toys help preserve Woody’s status as Andy’s favorite. *Toy Stories* (June 17, 2027) follows how viewers learn to recognize motives as they grow older. The subtitles distinguish the two essays. Keep both titles and URLs, and include the subtitles when listing them together.

## Ongoing editorial test

### Case-study title pass, December 11, 2026

Matthew is refactoring the eleven AtN case studies and removing the repeated “Designing” construction from their titles. The [case-study refactor punch list](CASE-STUDY-REFACTOR.md) tracks the manuscript queue, evidence questions, and title-consistency surfaces. Preserve existing routes. This decision does not automatically rename papers or essays with “Designing” in their titles.

### Dremio case separation, December 11, 2026

Matthew approved **Inspecting Data Before the Query** for the case at the stable `/work/dremio/` route. Its subject is choosing and inspecting datasets, their documented meaning, and the dependencies a practitioner is permitted to see. **Moving the Edge at Dremio** follows onboarding into SQL authoring, versioned data, and merge workflows. **Before the Query Runs** begins with the observed AWS setup handoff and split authority.

The shared query language connects distinct parts of the work. Keep the new case’s deck and directory blurb focused on dataset inspection, preserve both neighboring titles, and link to the two companion pieces.

The older AtN route `/career/case-studies/content/dremio/` redirects to the canonical case using the site's existing static Astro redirect pattern. The legacy Career overview links directly to the new title and route, and its case list imports the canonical manuscript metadata instead of keeping an older copy. mattm.cc is unchanged.

### HARMONIC case revision, December 11, 2026

Matthew approved **H.A.R.M.O.N.I.C.: Middleware for Authorship, Consent, and Context** at the stable `/work/harmonic-framework/` route. This supersedes the case’s earlier confidence-and-escalation framing recorded above. The revised case presents his independent architectural specifications for AI-assisted writing and spoken intake, including human review, consent, context, and retention responsibilities. It spells out **Human-Aligned Recursive Method for Ontological Narrative Integrity and Coherence** once in the body and distinguishes the current specification stage from future implementation and evaluation.

The nearest related paper, **The Reciprocal Intelligence Doctrine**, develops the broader argument about cognitive delegation and accountability. The case documents the proposed architecture and its human controls. Keep that distinction in descriptions and related links, and preserve the approved reduced-disclosure scope. The directory uses the revised title and blurb; the older Career case redirects to the canonical route.

### Santa Clara County case revision, December 11, 2026

Matthew approved **Observable Trust on the Vote Center Floor** at the stable `/work/santa-clara-county-registrar-of-voters/` route. The case describes his work as a Vote Center Lead applying county procedures, coordinating language assistance, putting accessibility resources into use, and explaining the next step to voters. Operational transparency and a helpful approach are grounded in specific encounters rather than presented as a general security guarantee.

**The Poll Site Is a Decision System** examines how election procedures handle uncertainty. **Anecdotal Evidence** develops the reflection prompted by the observer visit and the stories from the floor. The case documents Matthew and the team’s operational decisions across those encounters. Keep the related pieces distinct, preserve their titles, and link to both from the case. **Trust Is a System Property** remains part of the broader overlap review above; this publication does not resolve or rename that essay.

The directory adopts the new title and locked blurb, while the older Career case redirects to the canonical Work route. The four approved tags are Civic Systems, Accessibility, Operational Leadership, and Public Trust.

### Early-career case revision, December 11, 2026

Matthew approved **Before We Called Them Design Systems** at the stable `/work/designing-systems-before-they-were-called-systems/` route. It replaces **Designing Systems Before They Were Called Systems** with an archival account of selected work at Netscape, AOL, Friendster, Yahoo!, and Evernote. The locked scope is **1997–2012 · Selected work**, with **1997–2012** in the directory. The personal title refers to Matthew's practice of defining shared rules in specifications and sketches; it does not establish when design systems or component libraries first existed.

The four figure groups use twelve original archival images to document module replacement, identity and relationship cues, personalized page behavior, and capture workflows. Matthew confirmed **My World** as the internal name for the My Yahoo! work. Keep the 2006 Stock Portfolio specification distinct from later portal captures, and identify the Food sketches as concepts rather than shipped interfaces. The title and descriptions should preserve this concrete scope without turning the archive into a claim of historical priority or measured product success.

The companion Field Studies have narrower subjects: **Every Square Had an Owner** examines design reviews and homepage ownership at Yahoo!; **The Network Couldn't Hold** examines social meaning and inconsistent relationship state at Friendster; **Palette as Exploration** follows research and interaction questions in Skitch. Their titles remain unchanged. The case's directory and résumé links use the locked title, and the legacy Career page redirects to the canonical Work route with its listing reading canonical metadata.

### Listing consistency, December 11, 2026

Home, Work, the Field Study and Case Study directories, topic pages, and the legacy Career case list now read study titles from canonical manuscript frontmatter. Approved directory blurbs live in `listingDescription` when they differ from the article's `description`; listing components use `listingDescription ?? description`. Preserve the article deck and the approved listing blurb as separate fields rather than copying titles or blurbs into page templates. Résumé study links also resolve the full canonical title from their destination.

This pass preserves all thirteen Field Study directory blurbs and all ten published Case Study directory blurbs. It aligns the two Work reading samples with those blurbs, uses title case for the Work heading, and describes Dremio's 75 percent improvement as the full path from signup to a usable workspace. The older CA Technologies Career route now redirects to its canonical Work case. The mattm.cc migration remains a separate decision.

### Review questions

Before adopting a new title or named concept, answer:

1. Which existing work is the nearest neighbor?
2. What differs in the claim, mechanism, scope, or evidence?
3. Does the title or subtitle help the reader see that difference?
4. Does the Lexicon use the term consistently?
5. Do the website, PDF, listing, and references use the same canonical title, or explain why they differ?

Resolve conceptual ambiguity before spending effort on title art. Preserve useful thematic continuity and stable links.
