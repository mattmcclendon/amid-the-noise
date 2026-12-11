# Case Study Refactor Punch List

Updated December 11, 2026, Pacific time.

## Scope

This is the working queue for refactoring the eleven AtN case studies. It records findings encountered during the Work-page review and identifies what still needs examination. It is not a completed audit of every manuscript, and an open evidence question does not mean a published claim is false.

The canonical manuscripts live in `src/pages/work/`. Matthew is also revising their titles, so read the current version before editing. Preserve existing URLs and leave mattm.cc unchanged. See [the import record](CASE-STUDY-IMPORT.md) for provenance and [the title and terminology audit](TITLE-TERMINOLOGY-AUDIT.md) for related naming questions.

## Priority punch list

- [ ] **CS-01: Make the case-study titles distinguish the work.** Matthew wants to remove the repeated “Designing” construction from the case-study titles. Review each title against the specific problem, decision, or outcome in its body. This instruction concerns Case Studies; it does not automatically rename essays or papers such as *Designing Invisible Systems* or *Designing the Collaborative Surface*. Check the surfaces listed below after each title decision.

- [ ] **CS-02: Preserve Audible’s actual delivery status.** The [Audible case](../src/pages/work/which-contract-terms-apply.md) describes contract analysis and proposed, mid-fidelity workflows. Product still needed to decide whether sale date or processing date governed a royalty calculation. Keep the distinction between clarifying the model, proposing the workflow, and shipping a resolved business rule. Preserve the role wording: **Senior Interaction Designer (Punchcut) / Principal UX Designer (Audible)**.

- [ ] **CS-03: Ground CA’s narrative in the documented encounter.** A proposed Work-card rewrite put a founder, researcher, and sales lead in one review meeting. The [CA Field Study](../src/pages/writing/field-studies/ca-technologies.md) does not establish that event; its opening describes different meanings of validation in representative terms. This is a caution about proposed copy, not a fabricated scene found in the published article. The specific documented encounter is the WhoZoo conversation with HR and M&A buyers: they wanted expertise discovery and ruled out employee-email ingestion. Use that encounter where appropriate, or ask Matthew to confirm a different memory before presenting it as an observed event.

- [ ] **CS-04: Keep CA’s timing claim precise.** The [CA case](../src/pages/work/ca-technologies.md) describes arranging funding, staffing, problem validation, MVP definition, estimates, and early commercial plans in roughly a month. Do not turn venture formation and scoping into a claim that a complete product shipped in a month. Verify the language around venture outcomes separately from the operating model.

- [ ] **CS-05: Finish separating the two Dremio cases.** Matthew locked the revised [Moving the Edge](../src/pages/work/dremio-enterprise-systems.md) flagship and matching directory blurb after review. The **75 percent improvement covers the full path from signup to a usable workspace**, and the **SQL authoring, versioned data, and merge workflows shipped within roughly six months**. This supersedes the earlier eight-month estimate. The existing merge screenshots specifically show a **commit-order conflict and manual reordering**, not selection between competing row values. Before-and-after timing values have not been supplied; do not invent them or treat the listing as independent evidence. **Still pending:** give [Decision Clarity](../src/pages/work/dremio.md) a distinct central problem around exploration, dataset previews, permissions, and lineage; align its collection blurb with that scope; and review its 20-times query-performance and 80-percent data-preparation claims separately for scope and attribution.

- [ ] **CS-06: Preserve Dremio’s split-authority problem.** The [Dremio Field Study](../src/pages/writing/field-studies/dremio.md) supports a setup screen that asked an evaluator for credentials held by a cloud administrator, and a handoff that preserved pending project context. It does not establish that every analyst personally had to configure AWS before reaching a usable workspace, or that Matthew watched a particular usability-test session. Keep those distinctions in case prose and related-content blurbs.

- [ ] **CS-07: Keep Automation Anywhere’s oversight paths distinct.** The [Field Study](../src/pages/writing/field-studies/automation-anywhere.md) distinguishes operators reviewing uncertain or rule-failing records from administrators investigating discrepancies in records already accepted with high confidence. The illustrations are workflow reconstructions. Preserve “could” for the recurring failure mode, avoid inventing a particular witnessed invoice incident, and do not imply that the operator queue caught every accepted error. Check the [case study](../src/pages/work/automation-anywhere.md) against those boundaries.

- [ ] **CS-08: Qualify Wells Fargo’s organizational and outcome claims.** The 17-business-unit figure describes the organizational span; adoption varied by initiative. Do not imply that every unit ran the same customer-escalation pilot. During the [case refactor](../src/pages/work/wells-fargo.md), verify the basis and scope of its current “4 previously stalled AI initiatives” and “3 months” outcome statements, alongside the [Field Study](../src/pages/writing/field-studies/wells-fargo.md). This is an evidence review, not a finding that the figures are false.

- [ ] **CS-09: Audit outcomes, ownership, and related reading across all eleven pieces.** Distinguish Matthew’s decisions from team contributions, measured outcomes from intended benefits, and shipped software from proposals or independent frameworks. Give numeric claims a measurement basis where one is available. Keep full product arcs in Case Studies, specific observed artifacts or workflow moments in Field Study blurbs, and broader syntheses in Essay descriptions. Do not manufacture a scene to make a piece fit its label. Link to named companion pieces and explain what each adds.

- [x] **CS-10: Align related writing with the established site links.** The case-study template now uses the existing `ContentRow` treatment with the title first and content type beneath, established spacing and hairlines, and the appropriate content-type accent. Link destinations are preserved and descriptions are omitted unless authored. The competing bespoke list/link styling was removed from `case-study.css`. This refinement accompanies the smaller, more compact Autodesk portal diagram.

## Language for the remaining revisions

Matthew asked for concrete phrasing in the Dremio review and subsequent case-study work. Avoid recurring abstractions such as “intersection” and “surface,” and remove em dashes from new case-study prose and captions. Name the actual screen, workflow, decision, or team interaction. Preserve canonical titles of linked publications unless a title change is separately approved.

## Title and description consistency

The case-study collection reads the canonical title from frontmatter. The case layout also derives the H1, Pagefind title, and document metadata from it. These update together.

The following require a separate check:

- `src/pages/work.astro` has manual résumé link labels. Current shorter labels include *Early Lessons in Platform Design*, *Human-in-the-Loop Control*, *Decision Governance in Regulated AI*, and *Precomposing Velocity*. Their routes work. Decide whether each remains an intentional short label or should follow the revised title.
- `src/pages/work/case-studies.astro` has a separate `caseStudyDescriptions` map. Editing a manuscript’s description does not update that collection blurb.
- The Dremio, CA, and Automation Anywhere Field Studies contain manually written companion-case titles. `src/pages/writing/designing-under-constraint-autodesk.md` also names the Autodesk case directly.
- `relatedContent` labels, image lettering, captions, alt text, and existing PDF references need checking when their titles change. Preserve meaningful distinctions between an illustration, a reconstruction, and a shipped screen.
- All eleven manuscripts have `shortTitle`, but the current AtN case layout and collection do not consume it. Changing it alone will not change those displays.

Keep three or four useful tags, explicit 60-percent hairlines above H2s, and the established image-viewer behavior while editing content. These are preservation checks, not newly discovered defects.

## Manuscript queue

Titles below are a snapshot for identification. Stable routes identify the work as titles evolve. The Autodesk and Moving the Edge at Dremio body refactors are complete; body refactoring remains pending for the other nine entries.

| Current title | Stable route |
| --- | --- |
| Which contract terms apply? | `/work/which-contract-terms-apply/` |
| Composing the Transition at Autodesk | `/work/autodesk-composing-the-transition/` |
| Moving the Edge at Dremio | `/work/dremio-enterprise-systems/` |
| Precomposing Velocity at CA Technologies | `/work/ca-technologies/` |
| Designing Decision Clarity in Distributed Data Systems | `/work/dremio/` |
| Designing Human-in-the-Loop Control for AI Automation | `/work/automation-anywhere/` |
| Designing Decision Governance in Regulated AI Systems | `/work/wells-fargo/` |
| HARMONIC: Designing Trust Under Uncertainty | `/work/harmonic-framework/` |
| Designing Access in Civic Decision Systems | `/work/santa-clara-county-registrar-of-voters/` |
| Designing Decision Systems Under Uncertainty | `/work/designing-decision-systems-under-uncertainty/` |
| Designing Systems Before They Were Called Systems | `/work/designing-systems-before-they-were-called-systems/` |

## Case-study refactors completed

- [x] **Autodesk: Composing the Transition.** Matthew approved the full revised case and directory blurb after editorial review. The case now includes the production feature running under a designer’s desk, two senior information architects with roughly 45 years of combined experience, six weeks of stakeholder conversations, the EVP’s account-domain ownership decision, and self-service license management and credit purchasing. Preserve the corrected recognition: the CEO named the group a top-performing team, and Matthew was one of the top three leaders to watch in 2013. The recognition reference in the companion essay, *Transformation Without Amnesia*, was aligned with this correction. The portal figure is a conceptual illustration, not a historical screenshot or an exact backend diagram. Related reading links to *Designing Invisible Systems* and *Designing the Collaborative Surface*.

- [x] **Dremio: Moving the Edge.** Matthew locked the full revised case and directory blurb with three final phrasing edits. Preserve the signup-to-usable-workspace measurement, roughly six-month delivery timing, three-person design team, split AWS setup handoff, and all thirteen existing screenshots in sequence. The commit review and merge captions now describe the actual screens, including the commit-order conflict. Related reading remains *Before the Query Runs*.

## Work-page changes completed in this pass

- [x] Narrow the Dremio card to the credentials screen and preserved setup handoff.
- [x] Replace the CA featured card with the Automation Anywhere Field Study, grounded in the accepted-error and reconciliation-alert workflow.
- [x] Replace the early-career generic archive link with *Every Square Had an Owner*.
- [x] Make the résumé’s inline space explicit and simplify contact markup to two direct links using `matthew@amidthenoise.com` and LinkedIn. The reported missing space and empty bullet were not reproducible in the live DOM.
- [x] Use regular-weight reading links with a continuous underline through the space before the arrow.

The featured selections now provide a wider range of subjects. They still overlap with employers in the résumé; the change does not create an employer-exclusive reading shelf.
