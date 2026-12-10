---
layout: "../../../layouts/PublicationLayout.astro"
title: "Before the Query Runs"
subtitle: "Split permissions, versioned data, and shared language inside a cloud lakehouse"
description: "At Dremio, the person who wanted to query the data rarely held the permissions to connect it. Designing for that handoff shaped how we approached branches, SQL authoring, and changes to live tables."
pubDate: "2022-01-01"
heroImage: "/images/writing/field-study-dremio.png"
heroAlt: "Abstract semantic data structures resolving into navigable pathways"
tags: ["Field Studies", "Collaborative Systems", "Enterprise Design"]
tier: "tier-1"
---

For most of the enterprise teams I worked with, getting started with Dremio took at least two people. The data architect evaluating the product knew which datasets they wanted to query. The cloud administrator held the AWS permissions required to connect them. The early setup flow treated both jobs as if they belonged to one person, and that assumption broke at the exact screen asking for cloud credentials.

A cloud data lakehouse brings people with different forms of authority into the same environment. Cloud administrators govern IAM boundaries and security policies. Data engineers manage schemas, repositories, and lineage. Analysts write SQL against live tables under deadline pressure. Expose those layers raw, and the product becomes impenetrable to everyone except its builders. Hide them behind an oversimplified wizard, and enterprise configuration stalls the moment security teams review it.

I joined Dremio without deep fluency in SQL, lakehouse storage engines, or versioned data repositories. For the first few months, I still noticed the steps that experienced users took for granted. Insiders know how to step around a broken handoff or translate internal jargon on the fly. A newcomer hits the seam directly. Soon a designer is explaining the system through the exact vocabulary that once obscured it. The practical work was capturing where orientation broke before familiarity made those rough edges invisible.

---

## Onboarding as System Architecture

My first substantial work focused on the first-time experience. Rather than serving as a surface tutorial, onboarding functioned as a compressed map of Dremio's conceptual model. Designing it forced the team to decide what someone needed to understand first, which dependencies could stay latent, and how the product held state across a split setup.

Moving from signup to a live analytical workspace required creating an organization, naming a project, provisioning cloud storage, configuring cross-account AWS IAM roles, and inviting collaborators. That sequence established the core grammar behind every specialized workflow that followed: project, cloud source, permissions, and workspace.

When the practitioner hit the AWS credential boundary without an administrative role, the design problem was keeping their work intact while someone else finished the infrastructure step. Rather than forcing the evaluator to abandon setup or share raw credentials, the redesigned flow preserved the pending organization and project context, surfaced the specific AWS prerequisites needed for the handoff, and let the practitioner step directly into a connected workspace once the administrator completed the cloud configuration.

<figure class="publication-figure">
  <img src="/images/writing/dremio-figure-1.svg" width="640" height="388" alt="The practitioner creates an organization and project. Setup holds both while the cloud administrator configures the AWS role, then the practitioner resumes in the connected workspace." loading="lazy" />
  <figcaption><strong>Figure 1. Split-Authority Onboarding Handoff.</strong></figcaption>
</figure>

---

## Shared Vernacular and Where the Git Analogy Breaks

As the work moved from onboarding into daily data workflows, the central problem shifted from permissions to shared language. A data engineer can trace the downstream consequence of a schema change with precision, yet that knowledge stays trapped if it remains locked in database dialect. A designer can see that users lose their sense of location inside a repository, yet that observation goes nowhere if it never reaches the team defining the underlying model.

Borrowing vocabulary from Git gave engineering, product, and design a common surface. Branches, commits, histories, and merges supplied an intelligible model for isolated work, lineage, and convergence. Engineers could apply those terms with technical rigor. Designers could use them to structure state, location, and consequence. Data practitioners could test where the model held and where it failed.

Working through those edge cases made the limits of the analogy clear. Source control was built for code, where two edits can merge cleanly at the text level and still break a program at runtime. Data repositories carry a different failure mode. A data branch can merge without a single schema or row conflict while changing the numbers feeding a downstream executive report. A clean merge tells us the branches can be combined. It tells the analyst very little about why next Monday's report will show a different number.

<figure class="publication-figure">
  <img src="/images/writing/dremio-figure-2.svg" width="640" height="288" alt="A text merge leads to tests and runtime verification. A schema and table merge leads to human inspection of the impact on downstream reports." loading="lazy" />
  <figcaption><strong>Figure 2. Where the Git Analogy Diverges.</strong></figcaption>
</figure>

---

## Designing Specialized Surfaces Without Becoming the Specialist

With that distinction established, the design work focused on three operational problems:

- **Location before capability in versioned data.** Before changing a table, a practitioner needed to see which repository and branch held their work, how that branch diverged from the shared baseline, and whether their view was current. History needed to read as verifiable evidence of authorship, timing, and affected objects rather than a generic activity feed. Commits required a deliberate review point so someone could inspect changes before recording them in the branch history.

- **Spatial continuity in SQL authoring.** Analysts move rapidly between browsing catalogs, writing queries, running jobs, inspecting output, and diagnosing errors. Splitting those steps across disconnected screens forces people to rebuild context while holding a hypothesis in working memory. Structuring the SQL editor as a unified workspace kept catalog navigation, query authoring, execution status, and results inside one continuous field so system state stayed visible while queries ran.

- **Clear boundaries around conflict resolution.** Where independent changes could be reconciled deterministically, automation belonged in the background. Where schemas or table states collided, the interaction model required halting automatic resolution, explaining the exact conflict, preserving both versions intact, and returning the decision to an informed practitioner.

<figure class="publication-figure">
  <img src="/images/writing/dremio-figure-3.svg" width="640" height="300" alt="The repository and branch stay in view as the analyst selects a table, runs a query, inspects its results, and returns to the catalog." loading="lazy" />
  <figcaption><strong>Figure 3. The SQL Operational Cockpit.</strong></figcaption>
</figure>

Solving those problems took enough domain fluency to understand what each action risked, direct access to engineers and data practitioners to test edge cases, and steady focus on human requirements: orientation, continuity, recovery, and accountability.

---

## What Stayed from the Work

Within six months, the work had expanded from cloud onboarding into SQL authoring, versioned repositories, job monitoring, and merge workflows. Domain expertise remained essential throughout; progress came from structuring the product so different forms of expertise could act on the same problem without flattening each other.

At the credential screen, the design question had been who could take the next step. By the time we were working on merges, we also had to ask who would have to account for what changed.

This field study supports [Designing the Collaborative Surface](/writing/papers/designing-the-collaborative-surface/). For product screens, workflow architecture, and measured onboarding outcomes, read the case study: <a href="https://mattm.cc/case-studies/dremio-enterprise-systems/" target="_blank" rel="noopener noreferrer">Moving the Edge at Dremio</a>.
