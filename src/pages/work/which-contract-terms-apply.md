---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Which contract terms apply?"
shortTitle: Contract Management
description: "An expired agreement could appear active. I redesigned Audible’s contract workflows to show which version governed and when its terms applied."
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

An expired agreement could still appear **Active** in Audible’s contract management system. The label described the database record. Deal Operations needed to know whether the agreement was in effect and which version contained the terms that applied.

I owned the Q4 design work for contract lifecycle management during the migration. I compared agreements with fixed end dates to agreements whose terms depended on later events, such as a product release. A fixed date could establish when an agreement expired. An event-based term required evidence that the event had occurred. That distinction shaped what the system could determine from the record and what an operator needed to verify.

---

## One Contract, Two Kinds of State

I separated **current version** from **agreement status** in the list and detail views. Current version identifies the record to open. Agreement status tells the operator whether the deal is in effect.

The distinction matters even when approval is settled. An agreement approved today with a start date next month is **Not yet effective**. The system can identify the current record before the agreement takes effect and after it expires.

<div class="case-study-table">
<table aria-label="Illustrative contract status matrix">
  <caption>V3 can be pending approval while V2 still governs. V4 can remain current after expiration. Record termination captures when an agreement ends early, even if it had no fixed end date.</caption>
  <thead>
    <tr><th scope="col">Agreement status</th><th scope="col">Current version</th><th scope="col">Pending work</th></tr>
  </thead>
  <tbody>
    <tr><td>Not yet effective</td><td>V1</td><td>None</td></tr>
    <tr><td>In effect</td><td>V2</td><td>None</td></tr>
    <tr><td>In effect</td><td>V2</td><td>V3 pending approval</td></tr>
    <tr><td>Expired</td><td>V4</td><td>None</td></tr>
  </tbody>
</table>
</div>

A fixed end date can establish expiration. For early termination, the operator records the date on which the termination took effect.

---

## Choosing the Entry Point

I first explored separate columns for current and draft versions. The two-column layout made both easy to find when a draft existed. It also reserved space for pending work on every row.

<figure class="case-study-figure case-study-figure--compact">
  <img src="/images/work/case-studies/which-contract-terms-apply/separate-version-columns.svg" width="680" height="206" loading="lazy" alt="A comparison table with separate current- and draft-version columns for North Street and River House.">
  <figcaption>In the two-column layout, River House has an empty draft cell.</figcaption>
</figure>

I adapted a colleague’s list design to use a single **Versions** field. The current record kept a consistent place in the row. When another version was pending approval, its number and status appeared alongside it. An operator checking the current terms could open V2. Someone tracking the proposed change could find V3 from the same row.

<figure class="case-study-figure case-study-figure--compact">
  <img src="/images/work/case-studies/which-contract-terms-apply/combined-versions-field.svg" width="680" height="206" loading="lazy" alt="A comparison table with one Versions field per agreement and details shown only where there is pending work.">
  <figcaption>North Street shows V2 as current and V3 as pending approval in one field.</figcaption>
</figure>

---

## Recording a Change by Intent

Correcting a transcription error and recording an amendment can change the same value on screen. They represent different events in the history of the agreement. I gave operators a separate action for each.

<div class="case-study-table">
<table aria-label="Agreement actions and their effects">
  <caption>Each action preserves the reason the value changed.</caption>
  <thead>
    <tr><th scope="col">Action</th><th scope="col">When to use it</th><th scope="col">What it records</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Edit</th><td>A value was entered incorrectly</td><td>A correction that brings the record into line with the agreement</td></tr>
    <tr><th scope="row">Create amendment</th><td>The parties changed the terms</td><td>A change to the agreement with its own effective date</td></tr>
  </tbody>
</table>
</div>

I also made **Record termination** a separate action so operators could record an early end to the agreement and specify when it took effect.

---

## Reading the Record Later

Suppose an amendment takes effect on **July 1**. In August, an operator investigating a June sale needs to find the terms that were in effect in June. The current record is a reasonable place to start. From there, the operator needs a way to inspect the earlier version and see the period it covered.

<figure class="case-study-figure case-study-figure--compact">
  <img src="/images/work/case-studies/which-contract-terms-apply/effective-terms-timeline.svg" width="680" height="244" loading="lazy" alt="Timeline showing that the June sale date returns V1, while the August processing date returns V2 after the July 1 amendment.">
  <figcaption>The June sale date points to V1. The August processing date points to V2, which took effect July 1.</figcaption>
</figure>

When I shared the contract analysis and mid-fidelity workflows with Product and Engineering, the version model brought a business rule into focus. For a June sale processed in August, a lookup by **sale date** returns V1. A lookup by **processing date** returns V2. Both lookups return the terms in effect on the date supplied. The royalty calculation still needs a rule for which date to use.

Product took ownership of defining that rule. The proposed workflow gave Deal Operations a way to inspect either version and see when its terms applied, so a reviewer could explain why a June sale pointed to different terms depending on the date used. That gives Deal Operations a traceable basis for reviewing a calculation and gives Product and Engineering a shared model for deciding which date should govern.
