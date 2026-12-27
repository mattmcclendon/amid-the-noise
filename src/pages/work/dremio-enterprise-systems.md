---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Moving the Edge at Dremio"
shortTitle: "Moving the Edge"
description: "Working with Dremio’s founder, I redesigned the path from signup to a usable workspace, reducing the time it took by 75 percent. That work helped our three-person design team build the domain knowledge to ship SQL, versioning, and merge workflows."
listingDescription: "Working with Dremio’s founder, I redesigned onboarding and reduced the time from signup to a usable workspace by 75 percent. Our three-person design team built on that work to ship SQL authoring, versioned data, and merge workflows within roughly six months."
company: "Dremio"
role: "Principal UX Designer"
timeframe: "2021–2022"
group: "selected-work"
order: 10
tags: ["Data Systems", "Enterprise UX", "Workflow Architecture", "Design Leadership"]
relatedContent:
- title: Before the Query Runs
  href: /writing/field-studies/dremio/
  type: Field study
---

---

## Entering an Unfamiliar Domain

I joined Dremio without deep fluency in distributed query engines. I brought experience in enterprise systems and interaction design, but needed to learn how data architects, engineers, and analysts worked with cloud storage, SQL, repositories, and versioned tables.

First-time setup gave me a concrete place to start. I could help resolve a customer problem while learning the relationships behind it: what belonged to an organization, what a project contained, how cloud infrastructure connected, and who had permission to configure it.

I led a three-person design team and worked directly with engineers, product leaders, and data practitioners to understand those dependencies. Each workflow we completed gave us enough knowledge to take on the next.

---

## When Setup Required Two People

The early setup flow assumed that the person evaluating Dremio could also configure the cloud infrastructure. In many enterprise teams, those responsibilities belonged to different people. A data architect knew which datasets they wanted to query, while an AWS administrator held the permissions needed to connect them.

That distinction became a problem at the screen asking for cloud credentials. Someone could begin evaluating the product, then reach a step they had no authority to complete.

Working with the founder, I redesigned onboarding around that handoff. The flow began by establishing the organization and project, then introduced the infrastructure requirements in sequence.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/1-01-create-project.webp" alt="Dremio project creation screen with a persistent onboarding sequence" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 1. Project creation established the workspace and showed the remaining setup steps.</figcaption>
</figure>

When an administrator needed to complete the AWS configuration, the flow preserved the pending organization and project. It provided the specific prerequisites needed for the handoff so the administrator could configure access and the practitioner could resume in a connected workspace.

Allowing setup to continue across two people without losing completed work removed the main drop-off point.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/1-02-connect-aws.webp" alt="Guided AWS connection setup in Dremio" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 2. AWS setup supported direct configuration or a handoff to an administrator with the necessary permissions.</figcaption>
</figure>

Inviting collaborators followed the infrastructure setup. By that point, the project had a connection to its data, and the person setting it up could bring teammates into a working environment.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/1-03-invite-users.webp" alt="Dremio invitation screen for adding project collaborators" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 3. The invitation step let users add collaborators after connecting the project.</figcaption>
</figure>

Working through this sequence also helped our design team understand the product. Permissions and project ownership had direct consequences for what a person could do next. We carried that knowledge into the repository, SQL, and versioning work that followed.

---

## Using Git Concepts for Data Work

Branches, commits, histories, and merges gave engineering, product, and design a common vocabulary. We could discuss how someone worked separately from a shared branch, recorded a change, inspected its history, and brought that work back together.

Those concepts were useful, but the interface still needed to make sense to analysts who were not Git experts. A person trying to answer a business question needed to know which data they were using and what their next action would change.

We also had to distinguish a merge the system could perform from a change someone had reason to accept. Two branches could merge without a schema or row conflict while still changing the numbers feeding a downstream report. The absence of a technical conflict did not explain the consequence of the change.

That made branch context, change history, and review steps central to the design.

---

## Knowing Where Your Changes Belong

Before editing a table or running a query, a practitioner needed to know which repository and branch held their work. I kept that context visible so users could distinguish their working branch from the shared main branch as they moved through the product.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/02-01-repository-navigation.webp" alt="Dremio repository navigation with visible branch context" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 4. Repository and branch context stayed visible while users navigated their data.</figcaption>
</figure>

History needed to help people understand what had happened. We organized commits around authorship, timing, affected datasets, and notes so a teammate could inspect a change without reconstructing it from system logs.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/2-03-commit-history.webp" alt="Commit history for a Dremio data repository" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 5. Commit history showed who made a change, when it was recorded, and which datasets it affected.</figcaption>
</figure>

Ahead-and-behind indicators showed how a working branch differed from the shared branch. Users could see when their branch contained changes that had not been merged and when other work had been added elsewhere.

Those indicators provided a reason to inspect the differences before taking the next step.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/02-02-change-context.webp" alt="Dremio branch comparison showing change context and divergence" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 6. Branch status showed changes ahead of or behind the shared branch.</figcaption>
</figure>

The commit flow created a deliberate review point. Users could inspect the affected datasets, review schema and file changes, and add a description before recording the commit in the branch history. More detailed information remained available when the change required closer examination.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/02-06-commit-detail.webp" alt="Dremio commit review screen showing dataset, schema, and file changes" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 7. The commit screen let users review affected datasets, schema changes, and file changes before recording a commit.</figcaption>
</figure>

---

## Keeping Queries and Results Together

SQL work involves repeated movement between finding a table, writing a query, running it, checking the output, and adjusting the query. Separating those steps across screens made it harder to keep track of the question someone was trying to answer.

As our team’s understanding of the domain grew, we extended the design into SQL authoring and job monitoring.

The job view brought execution history together so users could inspect query status, duration, and previous runs.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/3-01-job-monitoring-dashboard.webp" alt="Dremio job monitoring dashboard showing query status and history" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 8. Job history gave users a place to review query execution and compare previous runs.</figcaption>
</figure>

The SQL workspace kept dataset navigation, the editor, execution controls, and results together. Someone could find a table, use it in a query, and inspect the output while keeping their repository and branch context in view.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/3-02-sql-runner.webp" alt="Dremio SQL workspace combining data navigation and query authoring" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 9. Dataset navigation and SQL authoring shared one workspace.</figcaption>
</figure>

Results appeared directly beneath the editor. Users could compare the query with its output, revise it, and run it again without leaving the workspace.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/3-03-query-results.webp" alt="Query results displayed beneath the SQL editor in Dremio" loading="lazy" decoding="async" width="2912" height="2079">
  <figcaption>Figure 10. Results appeared beneath the query so users could inspect the output while revising their SQL.</figcaption>
</figure>

---

## When a Merge Required a Decision

The merge workflow needed to show what would be combined before the user committed to the action. We placed the source and destination branches alongside their commit histories so someone could inspect how the two lines of work related.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/4-01-merge-ready.webp" alt="Dremio merge screen comparing a source branch with the main branch" loading="lazy" decoding="async" width="2912" height="2431">
  <figcaption>Figure 11. The merge view showed the source and destination branches with their commit histories before changes were combined.</figcaption>
</figure>

The conflict shown here concerned the order of commits. The system could not determine the correct sequence, so the interface explained the problem and disabled the merge until the user resolved it.

That gave the practitioner a specific task to complete. They needed to decide how the commits should be ordered before the branches could be combined.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/4-02-merge-conflict.webp" alt="Dremio merge screen identifying an unresolved commit-order conflict" loading="lazy" decoding="async" width="2912" height="2431">
  <figcaption>Figure 12. When the system could not determine the correct commit order, it identified the conflict and blocked the merge.</figcaption>
</figure>

The resolution view let users reorder commits while keeping both histories visible. A drag handle and insertion marker showed where a commit would move, allowing the user to review the proposed sequence before completing the merge.

<figure class="case-study-figure case-study-figure--wide">
  <img src="/images/work/case-studies/dremio/4-03-merge-reorder.webp" alt="Dremio conflict resolution showing a commit being reordered between branch histories" loading="lazy" decoding="async" width="2912" height="2431">
  <figcaption>Figure 13. Users could reorder conflicting commits while keeping both branch histories in view.</figcaption>
</figure>

The interaction kept the unresolved decision visible. Automation could proceed once the practitioner had supplied the ordering the system could not determine on its own.

---

## Outcome

The onboarding redesign reduced the time from signup to a usable workspace by **75 percent**. Preserving the project through the AWS handoff addressed a problem that began with an incorrect assumption about who could complete setup.

Within roughly **six months**, our three-person design team had shipped SQL authoring, versioned data, and merge workflows. Practitioners could see where they were working, inspect changes before recording them, keep queries and results together, and resolve commit-order conflicts before merging.

Starting with onboarding gave me a practical way into a domain I did not yet know deeply. The work became more specialized as we progressed, and each design decision required a more precise understanding of the system. I built that understanding by working through real product problems with the people who knew what the software needed to do.
