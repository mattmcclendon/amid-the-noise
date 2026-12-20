# Case Study Refactor Punch List

Updated December 20, 2026, Pacific time.

## Scope

This is the working queue for refactoring the ten active AtN case studies. It began with eleven; Matthew withdrew the general advisory case from public discovery while preserving its manuscript. The queue records findings encountered during the Work-page review and identifies what still needs examination. It is not a completed audit of every manuscript, and an open evidence question does not mean a published claim is false.

The canonical manuscripts live in `src/pages/work/`. Matthew is also revising their titles, so read the current version before editing. Preserve existing URLs and leave mattm.cc unchanged. See [the import record](CASE-STUDY-IMPORT.md) for provenance and [the title and terminology audit](TITLE-TERMINOLOGY-AUDIT.md) for related naming questions.

## Priority punch list

- [ ] **CS-01: Make the case-study titles distinguish the work.** Matthew wants to remove the repeated “Designing” construction from the case-study titles. Review each title against the specific problem, decision, or outcome in its body. This instruction concerns Case Studies; it does not automatically rename essays or papers such as *Designing Invisible Systems* or *Designing the Collaborative Surface*. Check the surfaces listed below after each title decision.

- [ ] **CS-02: Preserve Audible’s actual delivery status.** The [Audible case](../src/pages/work/which-contract-terms-apply.md) describes contract analysis and proposed, mid-fidelity workflows. Product still needed to decide whether sale date or processing date governed a royalty calculation. Keep the distinction between clarifying the model, proposing the workflow, and shipping a resolved business rule. Preserve the role wording: **Senior Interaction Designer (Punchcut) / Principal UX Designer (Audible)**.

- [x] **CS-03: Ground CA’s narrative in the documented encounter.** The revised [CA case](../src/pages/work/ca-technologies.md) uses the WhoZoo conversations with HR and M&A buyers: they wanted expertise discovery and ruled out employee-email ingestion. The result is scoped to those buyers and the decision about what to scope and demonstrate. A previously proposed Work-card scene involving a founder, researcher, and sales lead was not established by the [Field Study](../src/pages/writing/field-studies/ca-technologies.md) and has not been introduced. Do not broaden the finding to every enterprise buyer or claim that no code had been written.

- [x] **CS-04: Keep CA’s timing claim precise.** The [CA case](../src/pages/work/ca-technologies.md) now limits the roughly one-month claim to initial venture formation and scoping: securing initial funding, beginning hiring, framing the customer problem, defining an MVP, and estimating effort. Subsequent investment depends on evidence and approval. Jarvis’s exit to CA’s mainstream product organization and Waffle.io’s integration announced by June 2018 are separately sourced; neither establishes a one-month product launch.

- [x] **CS-05: Separate the two Dremio cases.** Matthew locked both manuscripts and their directory blurbs. [Moving the Edge](../src/pages/work/dremio-enterprise-systems.md) covers onboarding into SQL authoring, versioned data, and merge workflows. Its **75 percent improvement covers the full path from signup to a usable workspace**, and the later workflows shipped within **roughly six months**, superseding the earlier eight-month estimate. The merge screenshots show a **commit-order conflict and manual reordering**, not selection between competing row values. Before-and-after timing values have not been supplied; do not invent them. [Inspecting Data Before the Query](../src/pages/work/dremio.md) now covers dataset selection, previews, documentation, permissions, and lineage. Its earlier 20-times query-performance and 80-percent data-preparation figures were removed from the locked revision rather than attributed to this work without a measurement basis.

- [ ] **CS-06: Preserve Dremio’s split-authority problem.** The [Dremio Field Study](../src/pages/writing/field-studies/dremio.md) supports a setup screen that asked an evaluator for credentials held by a cloud administrator, and a handoff that preserved pending project context. It does not establish that every analyst personally had to configure AWS before reaching a usable workspace, or that Matthew watched a particular usability-test session. Keep those distinctions in case prose and related-content blurbs.

- [x] **CS-07: Keep Automation Anywhere’s oversight paths distinct.** Matthew locked [Auditing Confident Mistakes](../src/pages/work/automation-anywhere.md), preserving the distinction between operators reviewing uncertain or rule-failing records and administrators investigating accepted records through later discrepancies or sampled source audits. Raising the review threshold sends more records to validation; it does not establish that accepted records are correct. The two illustrations are conceptual reconstructions, with an illustrative 80-percent threshold rather than a claimed historical operating setting. Preserve “could” for the recurring failure mode, avoid inventing a particular witnessed invoice incident, and do not imply automatic drift detection or immediate retraining after each correction.

- [x] **CS-08: Qualify Wells Fargo’s organizational and outcome claims.** Matthew locked [The AI Sprint Kit](../src/pages/work/wells-fargo.md) and confirmed that Wells Fargo brought him in as a contractor specifically for his design thinking background. He presented to all 17 business units and had exposure to the Office of the CEO; neither statement establishes adoption by every unit, a direct CEO presentation, or executive sponsorship. The four previously stalled initiatives reaching pilots within three months remain his firsthand practitioner account. The case describes participating teams and keeps workflow testing distinct from model evaluation or pilot approval. One conceptual workbook illustration explains the five areas of work without reproducing proprietary bank materials.

- [ ] **CS-09: Audit outcomes, ownership, and related reading across all eleven pieces.** Distinguish Matthew’s decisions from team contributions, measured outcomes from intended benefits, and shipped software from proposals or independent frameworks. Give numeric claims a measurement basis where one is available. Keep full product arcs in Case Studies, specific observed artifacts or workflow moments in Field Study blurbs, and broader syntheses in Essay descriptions. Do not manufacture a scene to make a piece fit its label. Link to named companion pieces and explain what each adds.

- [x] **CS-10: Align related writing with the established site links.** The case-study template now uses the existing `ContentRow` treatment with the title first and content type beneath, established spacing and hairlines, and the appropriate content-type accent. Link destinations are preserved and descriptions are omitted unless authored. The competing bespoke list/link styling was removed from `case-study.css`. This refinement accompanies the smaller, more compact Autodesk portal diagram.

## New case studies

- [ ] **CS-11 · Build a standalone SuperGroups case study.** Start with Matthew’s work as principal designer with Mark Weinstein in 1999, before Friendster. Explore how the team designed for families and private groups. Follow one interaction from choosing an audience to returning to a shared conversation. Identify what Matthew designed, what the team shipped, and what members experienced.
  - [Before We Called It Social](../src/pages/writing/before-we-called-it-social.md) describes SuperFamily.com, SuperFamilia.com, one-to-one and group communication, and work on a version for military families. Verify how far that version progressed.
  - [Red or Green](../src/pages/writing/red-or-green.md) places the work in Rio Rancho. The [Friendster field study](../src/pages/writing/field-studies/friendster.md) also names SuperFriends. Confirm which products and dates belong in the case and look for original screens, design notes, or release records.

## CA evidence and publication decisions

Matthew locked the CA revision and approved production publication with the stage illustration. These notes preserve the evidence boundaries for later edits.

- Keep the month tied to initial venture formation and scoping: initial funding, beginning hiring, problem framing, MVP definition, and rough effort estimates. Do not extend it to proven viability, completed hiring, or shipped software.
- Use the documented WhoZoo decision where an example helps: HR and M&A buyers wanted expertise discovery but rejected employee-email ingestion. That decision came from conversation before a demonstration. Do not invent a different venture incident or attribute this decision to a prototype.
- Matthew confirmed that his entire CA engagement was in the Accelerator. The locked draft supplies **August 2016–February 2019**; the directory uses **2016–2019**. Entrepreneur-in-Residence remains unconfirmed, so the case uses the established Principal Product Designer title.
- Matthew organized his five-person team primarily by incubation. Most designers were hired for individual startups; one dedicated designer floated across ventures alongside him. When an incubation paused, he reassigned its designer to another incubation or to the bench as a floater. Keep the reporting team distinct from the wider support network, and do not assume twelve simultaneous ventures or claim unmeasured staffing efficiencies.
- Matthew explicitly requested **official CA funding-stage terminology and a source link in the case study**. CA’s 2017 brochure defines Seed 1 as customer-problem fit, Seed 2 as problem-solution fit, Startup Series A as MVP development, Startup Series B as solution-product fit, and Startup Series C as product-market fit. The 2018 Analyst Day presentation shows the subsequent exit into the mainstream product organization. Do not retain a guessed multimillion-dollar threshold or describe Series B itself as the integration/sale decision.
- Jarvis is documented in CA’s May 30, 2018 Analyst Day presentation as having exited to CPO. Matthew remembers Waffle.io approaching the later decision; its exact investment stage remains a recollection. A June 2018 CA community announcement separately documents Waffle.io’s launched CA Agile Central integration, which does not establish completion of its funding/exit process.
- Matthew reports that the Accelerator was shut down after Broadcom acquired CA. Broadcom’s announcement verifies acquisition completion on November 5, 2018; it does not by itself verify the program shutdown date or individual venture outcomes. Keep those distinctions in sourcing.
- Separate Lean Canvas from the book list, as the revised Field Study already does. Preserve the Lean Lunch line.

### Official CA sources for the revision

- [CA Technologies Analyst Day, May 30, 2018](https://www.sec.gov/Archives/edgar/data/356028/000035602818000084/exhibit991analystdaypres.htm), slides 29–31: governance, funding-stage model, and Jarvis exit. [Slide 30](https://www.sec.gov/Archives/edgar/data/356028/000035602818000084/exhibit991analystdaypres030.jpg) is the funding diagram; [slide 31](https://www.sec.gov/Archives/edgar/data/356028/000035602818000084/exhibit991analystdaypres031.jpg) records Jarvis.
- [CA Accelerator: Leaning in with innovation](https://www.caforum.cz/soubor/ca-accelerator/), CA-authored 2017 brochure preserved by CA Forum, page 3: official stage definitions and monthly Angel team governance.
- [CA-authored 2018 presentation](https://www.caforum.cz/soubor/04-rd-what-we-are-and-what-we-do/), pages 11–13: stage criteria, investment committee governance, and product acquisition by CPO after later stages.
- [Broadcom acquisition completion announcement](https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-completes-acquisition-ca-technologies): November 5, 2018.
- [CA community announcement for June 18–22, 2018](https://community.broadcom.com/communities/community-home/digestviewer/viewthread?CommunityKey=f92efc9f-0875-4c00-ad19-f20b3185f059&GroupId=1195&MID=1162471): Waffle.io’s CA Agile Central integration had launched by this announcement. It does not establish the venture’s final funding stage.

## Language for the remaining revisions

Matthew asked for concrete phrasing in the Dremio review and subsequent case-study work. Avoid recurring abstractions such as “intersection” and “surface,” and remove em dashes from new case-study prose and captions. Name the actual screen, workflow, decision, or team interaction. Preserve canonical titles of linked publications unless a title change is separately approved.

## Dremio inspection illustration decisions

Matthew confirmed that this case combines his firsthand knowledge and design scope with verified public information about Dremio datasets. The two illustrations are conceptual reconstructions, not exact historical product screenshots.

- **Dataset inspection:** show the Space path, dataset name, Wiki note defining the row grain, ordinary topic tags, a separate Reflection availability area, and an illustrative preview grid. Do not introduce Certified or Curated Space approval badges. Reflection availability concerns performance; the query planner decides whether a query can use it.
- **Lineage comparison:** keep the selected dataset and an authorized downstream view constant across three panels. Change privileges on one upstream parent: SELECT, READ METADATA alone, and neither. In the third panel, omit the parent and its connector. Explain the omission outside the graph; do not add a Restricted source placeholder or ghost edge.
- Preserve the final locked wording: “The design problem was making those relationships useful within the visibility the system permitted” and “before writing queries or building reports.” Do not copy citation chips or trailing source labels into prose, captions, or illustration notes.

Technical references: [dataset and Reflection concepts](https://docs.dremio.com/current/what-is-dremio/key-concepts/), [lineage visibility](https://docs.dremio.com/current/data-products/govern/lineage/), and [object privileges](https://docs.dremio.com/current/security/rbac/privileges/). These references support the product semantics; Matthew’s firsthand account establishes his role and experience.

## Title and description consistency

The case-study collection reads the canonical title from frontmatter. The case layout also derives the H1, Pagefind title, and document metadata from it. These update together.

The following require a separate check:

- `src/pages/work.astro` has manual résumé link labels. The shorter label *Precomposing Velocity* resolves correctly; decide whether it should follow the full revised title. The Automation Anywhere, Wells Fargo, and early-career links now use *Auditing Confident Mistakes*, *The AI Sprint Kit*, and *Before We Called Them Design Systems*.
- `src/pages/work/case-studies.astro` has a separate `caseStudyDescriptions` map. Editing a manuscript’s description does not update that collection blurb.
- The Dremio, CA, Automation Anywhere, and Wells Fargo Field Studies contain manually written companion-case titles. `src/pages/writing/designing-under-constraint-autodesk.md` also names the Autodesk case directly.
- `relatedContent` labels, image lettering, captions, alt text, and existing PDF references need checking when their titles change. Preserve meaningful distinctions between an illustration, a reconstruction, and a shipped screen.
- All eleven manuscripts have `shortTitle`, but the current AtN case layout and collection do not consume it. Changing it alone will not change those displays.

Keep three or four useful tags, explicit 60-percent hairlines above H2s, and the established image-viewer behavior while editing content. These are preservation checks, not newly discovered defects.

## Manuscript queue

Titles below are a snapshot for identification. Stable routes identify the work as titles evolve. The Autodesk, both Dremio, CA Technologies, Automation Anywhere, Wells Fargo, HARMONIC, Santa Clara County, and early-career body refactors are complete; Audible remains in the body-refactor queue.

| Current title | Stable route |
| --- | --- |
| Which contract terms apply? | `/work/which-contract-terms-apply/` |
| Composing the Transition at Autodesk | `/work/autodesk-composing-the-transition/` |
| Moving the Edge at Dremio | `/work/dremio-enterprise-systems/` |
| Precomposing Velocity at CA Technologies | `/work/ca-technologies/` |
| Inspecting Data Before the Query | `/work/dremio/` |
| Auditing Confident Mistakes | `/work/automation-anywhere/` |
| The AI Sprint Kit | `/work/wells-fargo/` |
| H.A.R.M.O.N.I.C.: Middleware for Authorship, Consent, and Context | `/work/harmonic-framework/` |
| Observable Trust on the Vote Center Floor | `/work/santa-clara-county-registrar-of-voters/` |
| Before We Called Them Design Systems | `/work/designing-systems-before-they-were-called-systems/` |

## Case-study refactors completed

- [x] **Autodesk: Composing the Transition.** Matthew reopened and locked the expanded 2012–2013 case using recovered metrics and archival materials. It now identifies his Senior Manager role, the ten-person core team, personal research in Tokyo, Berlin, and Portland, the four-release plan over roughly 14 months, corrected `accounts.autodesk.com` / `account.autodesk.com` / `profile.autodesk.com` ownership history, executive relationships, and the June 2013 EIS collaboration commitments. Preserve the benchmark basis for 5.5 hours to 33 minutes in license provisioning and six hours to 75 minutes in daily portal administration; usable live telemetry arrived later because of instrumentation issues. Three original portal images illustrate products/services, cloud-credit usage, and user management, with captions limited to visible features. The retained compact portal model is conceptual. Preserve the recognition: the CEO named the group a top-performing team, and Matthew was one of the top three leaders to watch in 2013. Related writing remains *Designing Invisible Systems* and *Designing the Collaborative Surface*.

- [x] **Dremio: Moving the Edge.** Matthew locked the full revised case and directory blurb with three final phrasing edits. Preserve the signup-to-usable-workspace measurement, roughly six-month delivery timing, three-person design team, split AWS setup handoff, and all thirteen existing screenshots in sequence. The commit review and merge captions now describe the actual screens, including the commit-order conflict. Related reading remains *Before the Query Runs*.

- [x] **CA Technologies: Precomposing Velocity.** Matthew locked the revised case and directory blurb with the official funding-stage illustration. The case documents venture formation and scoping, a five-person team supporting 12 ventures over the engagement, designers assigned primarily by incubation, the dedicated floating designer, and the WhoZoo buyer decision. The adapted figure distinguishes approved stage advancement from monthly Persist, Pivot, or Pause decisions; it includes one attribution paragraph linking the company’s published models. Preserve the title and route, August 2016–February 2019 timeframe, Principal Product Designer role, four tags, and companion Field Study. The closing outcomes distinguish Jarvis’s exit to the product organization from Waffle.io’s shipped integration. Program closure follows Matthew’s firsthand account; the independent announcement verifies the November 2018 acquisition.

- [x] **Dremio: Inspecting Data Before the Query.** Matthew locked the revised title, full case, directory blurb, and two conceptual illustrations after the final citation cleanup and two phrasing edits. Preserve the stable `/work/dremio/` route, Principal UX Designer role, 2021–2022 timeframe, and four tags. The case explains how practitioners inspect dataset meaning, structure, documentation, and permitted dependencies. Related reading links to both *Before the Query Runs* and *Moving the Edge at Dremio*. The earlier onboarding and broad performance claims are not repeated here.

- [x] **Automation Anywhere: Auditing Confident Mistakes.** Matthew locked the full revision, directory blurb, and two conceptual illustrations, then authorized production publication. Preserve the stable `/work/automation-anywhere/` route, Principal UX Designer role, January 2020–September 2021 timeframe, and four tags. His firsthand account establishes sole IQ Bot UX ownership, the shipped operator validation queue and administrator cockpit, and IBM Watson certification while in the role. The case keeps record-level validation separate from investigations of accepted errors. Related reading remains *When the Bot Is Almost Sure*. The old Career case-study route redirects to the canonical Work route, and its listings and companion links use the revised title.

- [x] **Wells Fargo: The AI Sprint Kit.** Matthew locked the full revision and directory blurb, clarified the contract status and presentation reach, and approved publication with one illustration. Preserve the stable `/work/wells-fargo/` route, Lead Design Thinker role, July–November 2019 timeframe, and four tags. The single workbook diagram is a conceptual reconstruction of five areas of work. The shared-framing section remains prose because a second diagram repeated its explanation. The legacy Career route redirects to the canonical case; listings, résumé link, and companion Field Study now use the new title.

- [x] **HARMONIC: Middleware for Authorship, Consent, and Context.** Matthew locked the reduced-disclosure public case, directory blurb, full acronym expansion, and accurate historical provisional-application wording, then authorized production publication. Preserve the stable `/work/harmonic-framework/` route, independent Amid the Noise organization, Inventor & Principal Systems Architect role, 2025–2026 timeframe, and four approved tags. The public case describes architectural specifications and proposed human controls, with reference implementation and evaluation still ahead. One conceptual illustration explains people’s choices, the proposed middleware’s responsibilities, and model services. Keep the public description at that level. Related writing remains *The Reciprocal Intelligence Doctrine*. The legacy Career route redirects to the canonical Work case and its listing imports canonical metadata.

- [x] **Santa Clara County: Observable Trust on the Vote Center Floor.** Matthew locked the full revision, directory blurb, and one conceptual check-in illustration, then authorized production publication. Preserve the stable `/work/santa-clara-county-registrar-of-voters/` route, Vote Center Lead role, 2026 timeframe, and four approved tags. The case attributes the procedures and equipment to the county and the operational leadership, coordination, and assistance to Matthew and his team. One unhoused voter supplied information that located an existing voter record; other visitors were offered registration assistance or provisional voting as procedures allowed. Casting a provisional ballot does not establish that it has completed eligibility review or been counted. The voter’s description of being treated with dignity and the observers’ reactions are firsthand accounts. Keep the visitors identified as election observers, with no unconfirmed organizational affiliation or formal ranking. The shared assistance band in the illustration applies across both check-in paths; the two responsive assets are desktop and mobile versions of one figure. Related writing links to *The Poll Site Is a Decision System* and *Anecdotal Evidence*. The legacy Career case redirects to the canonical Work case.

- [x] **Early career: Before We Called Them Design Systems.** Matthew locked the full revision and directory blurb, then authorized production publication with twelve original archival images arranged in four figure groups. Preserve the stable `/work/designing-systems-before-they-were-called-systems/` route, Netscape · AOL · Friendster · Yahoo! · Evernote organization line, Product & Interaction Designer role, and four approved tags: Systems Design, Information Architecture, Product Ecosystems, and Interaction Design. The locked timeframe is **1997–2012 · Selected work**, with **1997–2012** in listings; the broader résumé period remains unchanged. Matthew confirmed that **My World** was the internal name for his My Yahoo! work. Distinguish the 2006 Stock Portfolio specification from later portal captures. The Evernote Food sheets are early concepts, while Hello was his end-to-end design work. Do not restore unverified Places launch claims, unmeasured engagement outcomes, or claims that formal component libraries did not yet exist. Related writing links to *Every Square Had an Owner*, *The Network Couldn't Hold*, and *Palette as Exploration*. The résumé and directory adopt the locked title and blurb; the legacy Career case redirects to the canonical route, and its listing imports canonical metadata.

### County case source checks

The locked prose is Matthew’s practitioner account. The following official sources informed the review of general procedure and terminology:

- [California Secretary of State: Same Day Voter Registration](https://www.sos.ca.gov/elections/voter-registration/same-day-reg/).
- [California Secretary of State: Provisional Voting](https://www.sos.ca.gov/elections/voter-registration/nvra/laws-standards/nvra-manual/chap-5), including eligibility review and separation from identifying envelopes.
- [California Secretary of State: Poll Worker Training Standards, Section 4](https://www.sos.ca.gov/elections/voting-resources/voting-california/help-strengthen-our-democracy/poll-worker-training-standards/section-four), including the limited identification requirements and nonprovisional instant-CVR option.
- [California Secretary of State: Election Observation Rights and Responsibilities](https://www.sos.ca.gov/administration/regulations/current-regulations/elections/election-observations-rights-and-responsibilities).

Do not restore the earlier blanket equipment-authentication claim, language counts, unrestricted-observation wording, or the withdrawn claim that nobody would be turned away. The diagram represents the encounters described, not every possible county voting procedure.

## Withdrawn case preserved for later use

Matthew withdrew **Designing Decision Systems Under Uncertainty** from the public portfolio on December 11, 2026. Preserve both the canonical Work manuscript and legacy Career manuscript with `draft: true`; their body content remains unchanged. Remove the résumé link and directory blurb, exclude the canonical route from the XML sitemap, and rely on the existing draft filters and noindex handling to keep both pages out of collection listings, tag pages, and site search. This is a reversible withdrawal, not authorization to delete the source or rewrite it. The public collection now contains ten active cases.

## Work-page changes completed in this pass

- [x] Narrow the Dremio card to the credentials screen and preserved setup handoff.
- [x] Replace the CA featured card with the Automation Anywhere Field Study, grounded in the accepted-error and reconciliation-alert workflow.
- [x] Replace the early-career generic archive link with *Every Square Had an Owner*.
- [x] Make the résumé’s inline space explicit and simplify contact markup to two direct links using `matthew@amidthenoise.com` and LinkedIn. The reported missing space and empty bullet were not reproducible in the live DOM.
- [x] Use regular-weight reading links with a continuous underline through the space before the arrow.

The featured selections now provide a wider range of subjects. They still overlap with employers in the résumé; the change does not create an employer-exclusive reading shelf.
