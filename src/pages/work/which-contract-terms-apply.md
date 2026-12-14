---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Which contract terms apply?"
shortTitle: Contract Management
description: "An expired agreement could still appear active in Audible’s contract management system. I redesigned the list and detail views so Deal Operations could see which version was current and when its terms applied. Reviewing the proposed workflows with Product and Engineering raised a question about which date should govern royalty calculations."
listingDescription: "An expired agreement could still appear active in Audible’s contract system. I redesigned the list and detail views to distinguish the current record from the agreement in effect. The proposed workflows let Deal Operations inspect which terms applied and exposed a royalty question Product still needed to resolve: which date should govern the calculation?"
company: Audible via Punchcut
role: Senior Interaction Designer (Punchcut) / Principal UX Designer (Audible)
timeframe: July–December 2026
group: selected-work
order: 0
tags:
  - Contract lifecycle
  - Enterprise Systems
  - Workflow Design
relatedContent:
- title: After the Contract Is Signed
  href: /writing/field-studies/audible/
  type: Field study
---

---

## The Problem

The **Active** flag described the database record. A record could stay active long after the agreement expired. Someone reviewing a sale needed to know which terms applied on the day in question.

I owned the Q4 design work for contract lifecycle management during the migration. I compared agreements with fixed end dates to agreements whose terms depended on later events, such as a product release. For the latter, even a complete copy of the agreement might leave an operator with a question. When did the product actually launch?

That distinction shaped which dates the system could determine from the record and which ones an operator would need to verify.

<figure class="case-study-figure case-study-archive audible-gallery">
<div class="case-study-archive-lead">
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-pending-version.svg" aria-label="Enlarge North Street with a pending amendment" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-pending-version.svg" width="1440" height="1000" alt="North Street shows V2 in effect with a separate link to V3 pending approval." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
</a>
</div>
<div class="case-study-archive-supporting">
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-in-effect.svg" aria-label="Enlarge Before the amendment" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-in-effect.svg" width="1440" height="1000" alt="The contract record shows V2 in effect with no pending work." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Before the amendment</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-viewing-draft.svg" aria-label="Enlarge Reviewing V3" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-viewing-draft.svg" width="1440" height="1000" alt="A notice on V3 explains that V2 remains in effect and links back to it." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Reviewing V3</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-contract-history.svg" aria-label="Enlarge Comparing versions" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-contract-history.svg" width="1440" height="1000" alt="The history drawer shows all three versions alongside the contract." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Comparing versions</span>
</a>
</div>
<figcaption>North Street before and after an amendment enters review. The operator can open the pending version or compare it with earlier versions.</figcaption>
</figure>

---

## One Contract, Two Kinds of State

I separated **current version** from **agreement status** in the list and detail views. Current version identifies the record to open. Agreement status tells the operator whether the deal is in effect.

An agreement approved today with a start date next month is **Not Yet Effective**. An expired agreement can still be the most recent approved version on file.

<div class="case-study-table">
<table aria-label="Agreement status and versions">
<thead><tr><th scope="col">Agreement status</th><th scope="col">Current version</th><th scope="col">Pending work</th></tr></thead>
<tbody>
<tr><td>Not Yet Effective</td><td>V1</td><td>None</td></tr>
<tr><td>In Effect</td><td>V2</td><td>None</td></tr>
<tr><td>In Effect</td><td>V2</td><td>V3 pending approval</td></tr>
<tr><td>Expired</td><td>V3</td><td>None</td></tr>
</tbody>
</table>
</div>

Two people might open the same contract for entirely different reasons. One is checking the terms in effect today. The other wants to know whether an amendment has been approved. I put both versions in the header and gave the pending amendment its own link.

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/pending.svg" width="600" height="188" loading="lazy" alt="North Street shows V2 in effect from July 1 through December 31, 2026, with a separate link to V3 pending approval." />
<figcaption>North Street’s V2 remains in effect while V3 awaits approval.</figcaption>
</figure>

---

## When Expired Still Requires Attention

One of the scenarios we worked through involved an agreement that expired on December 31, 2026. The grace period ran from January 1 through March 1, 2027.

On January 4, what should an operator see?

I considered adding a status for agreements in a grace period. The trouble was that an operator would still need to know when the agreement expired and how much time was left.

I kept **Expired** in the header and put the grace period alongside the expiration date.

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/grace.svg" width="600" height="188" loading="lazy" alt="River House V3 expired December 31, 2026. Red text calls out the grace period through March 1, 2027." />
<figcaption>January 4, 2027. The operator can see both dates at a glance.</figcaption>
</figure>

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/ended.svg" width="600" height="188" loading="lazy" alt="River House V3 still shows Expired. The grace period ended March 1, 2027, in regular text." />
<figcaption>March 2, 2027. The emphasis drops away. The end date stays on the record.</figcaption>
</figure>

The dates answered one question. What Deal Operations could do during that window was still open for Product and Legal to resolve.

---

## Choosing the Entry Point

I first explored separate columns for current and draft versions. The two-column layout made both easy to find when a draft existed. It also reserved space for pending work on every row.

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/separate-version-columns.svg" width="680" height="206" loading="lazy" alt="Separate current and draft columns show two versions for North Street and one for River House." />
<figcaption>River House has an empty draft cell.</figcaption>
</figure>

I adapted a colleague’s list design to use a single **Versions** field. The current record kept a consistent place in the row. When another version was pending approval, its number and status appeared alongside it.

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/combined-versions-field.svg" width="680" height="206" loading="lazy" alt="A single Versions field shows North Street V2 current and V3 pending approval. River House has only V3 current." />
<figcaption>An operator can open North Street’s current terms or check the proposed change from the same row.</figcaption>
</figure>

---

## Recording a Change by Intent

Suppose an operator discovers that someone entered the wrong effective date during ingestion. Now suppose the parties signed an amendment changing that same date.

On screen, either change might come down to editing a single field. A colleague reviewing the history six months later would want to know which of those two things happened.

I gave operators a separate action for each, along with a way to record an early termination.

<div class="case-study-table">
<table aria-label="Contract actions and their effects">
<thead><tr><th scope="col">Action</th><th scope="col">When to use it</th><th scope="col">What it records</th></tr></thead>
<tbody>
<tr><td>Edit Contract</td><td>Someone entered a value incorrectly</td><td>A correction to the record</td></tr>
<tr><td>Create Amendment</td><td>The parties changed the terms</td><td>A change to the agreement with its own effective date</td></tr>
<tr><td>Record Termination</td><td>The agreement ended early</td><td>The date the termination took effect</td></tr>
</tbody>
</table>
</div>

<figure class="case-study-figure case-study-archive audible-gallery">
<div class="case-study-archive-lead">
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-contract-actions.svg" aria-label="Enlarge Contract actions" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-contract-actions.svg" width="1440" height="1000" alt="The contract menu offers Edit Contract, Create Amendment and Record Termination." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
</a>
</div>
<div class="case-study-archive-supporting">
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-record-termination.svg" aria-label="Enlarge Recording an early end" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-record-termination.svg" width="1440" height="1000" alt="The operator enters the date the termination took effect." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Recording an early end</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-draft-actions.svg" aria-label="Enlarge Actions on a draft" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-draft-actions.svg" width="1440" height="1000" alt="The V3 draft menu offers a return to V2, version history and draft deletion." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Actions on a draft</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/which-contract-terms-apply/screen-delete-draft.svg" aria-label="Enlarge Deleting V3" title="Enlarge image">
<img src="/images/work/case-studies/which-contract-terms-apply/screen-delete-draft.svg" width="1440" height="1000" alt="The confirmation identifies the draft being deleted and explains that V2 stays in effect." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Deleting V3</span>
</a>
</div>
<figcaption>The available actions depend on the version being viewed. Deleting the draft leaves the agreement in effect.</figcaption>
</figure>

Some agreements had no fixed end date. For those contracts, the termination date an operator supplied could be the first indication in the system of when the agreement ended.

---

## Reading the Record Later

In August 2026, an operator investigates a June sale. North Street’s contract header shows V2 in effect and V3 pending approval. Neither version covers June.

I put **View contract history** beneath the effective dates. The operator could open the history drawer, check the period each version covered and go directly to the earlier terms.

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/history.svg" width="578" height="642" loading="lazy" alt="North Street’s history drawer shows V3 pending, V2 in effect from July 1, 2026, and V1 covering January 1 through June 30, 2026." />
<figcaption>V1 is now inactive. It covered the day of the sale.</figcaption>
</figure>

---

## Which Date Governs the Calculation?

During the design review, Product, Engineering and I followed the same sale through royalty processing. An amendment had taken effect on July 1, between the sale in June and processing in August.

<figure class="case-study-figure case-study-figure--compact audible-detail">
<img src="/images/work/case-studies/which-contract-terms-apply/effective-terms-timeline.svg" width="680" height="244" loading="lazy" alt="The June 2026 sale falls under V1. Processing in August falls under V2 after the July 1 amendment." />
<figcaption>A lookup by sale date returns V1. A lookup by processing date returns V2.</figcaption>
</figure>

Both lookups return the terms in effect on the date supplied. Which date should the royalty calculation use?

Product took ownership of defining that rule. With the two versions and their effective dates in front of us, we could point to the exact terms each choice would return for the same sale.

*The wireframes are reconstructed from my mid-fidelity design work. The agreement names, dates and version histories are illustrative. The workflows reflect proposals developed during the engagement.*
