---
layout: "../../layouts/CaseStudyLayout.astro"
title: "The AI Sprint Kit"
shortTitle: "The AI Sprint Kit"
description: "Wells Fargo brought me in as a contractor specifically for my design thinking background. In its AI Enterprise Solutions group, I created the AI Sprint Kit, a digital and physical playbook that helped product, data science, legal, and compliance teams frame machine-learning proposals. Four previously stalled initiatives reached pilots within three months."
listingDescription: "Wells Fargo brought me in on contract for my design thinking background. I created the AI Sprint Kit, a digital and physical playbook that helped product, data science, legal, and compliance teams frame machine-learning proposals. Four stalled initiatives reached pilots within three months."
company: "Wells Fargo"
role: "Lead Design Thinker, AI Enterprise Solutions · Contract"
timeframe: "July–November 2019"
group: "selected-work"
order: 40
tags: ["Design Thinking", "AI Governance", "Regulated Systems", "Workshop Facilitation"]
relatedContent:
- title: Who Owns the Decision?
  href: /writing/field-studies/wells-fargo/
  type: Field study
- title: The Moment a Data Model Touches Money
  href: /writing/the-moment-a-data-model-touches-money/
  type: Essay
---

---

## Why Proposals Stalled Before Testing

A team could describe an interesting use for machine learning and still struggle to define what a controlled test would involve. Product managers, data scientists, and risk reviewers approached the proposal with different questions, and those questions often remained unresolved as the idea moved between teams.

The AI Enterprise Solutions group was exploring machine learning and natural-language processing across fraud detection, transaction classification, and internal operations. Proposals needed a clearer account of the operational problem, the data they would use, and the decisions a model might influence before reviewers could evaluate them.

I brought a design thinking practice built around understanding people’s work, framing problems, developing testable hypotheses, and examining rough workflows with the people who would use them. My task was to apply that practice with the specialists responsible for the bank’s data, models, and controls.

---

## Framing the Problem and Its Constraints

Early conversations showed that teams needed to establish the problem and its constraints together. A proposed use of AI could change substantially once we examined the available data or worked through an exception in the current workflow.

One initiative involved ATM fraud. Restrictions on personally identifiable information limited the customer data the team could use. We examined contextual signals such as the day of the week and whether an ATM was inside a secure lobby or on an exterior wall. In the historical data the team was examining, rainy conditions were associated with higher fraud activity. These were possible inputs to evaluate within the initiative’s data restrictions.

Another initiative concerned transaction classification. A purchase at a standalone Red Robin could be straightforward to categorize, while a meal at an IHOP operating inside a Best Western could appear under a hotel merchant code. The record available to the system did not always describe what the customer had actually purchased.

That ambiguity gave us concrete questions to resolve: which information could support a category, what should happen when the evidence conflicted, and when an uncertain result needed review. Working through those cases helped teams define what a model would need to do and where the workflow would still require human judgment.

---

## The AI Sprint Kit Playbook

I adapted my design thinking practice into a playbook teams could use together. The AI Sprint Kit connected problem framing and task analysis with questions about permitted data, pilot evidence, and human review. I produced it in both digital and physical formats.

The work covered five connected areas:

- **Operational task flow.** Document who makes the decision today, the steps they follow, and where ambiguity or exceptions arise.
- **Data and PII boundaries.** Identify the information available for the proposed use, its restrictions, and any additional signals that need evaluation with data and risk partners.
- **Testable hypothesis and pilot criteria.** State the improvement the team expects and the evidence that would support or challenge that expectation.
- **Human review and escalation.** Define how people handle uncertain or conflicting results, who can act, and when the pilot should pause or stop.
- **Low-fidelity workflow validation.** Use rough prototypes with operational staff to examine comprehension, task flow, and edge cases before committing to pilot development.

<figure class="case-study-figure case-study-figure--workbook">
  <img src="/images/work/case-studies/wells-fargo/ai-sprint-kit.svg" alt="Conceptual workbook showing five connected areas of the AI Sprint Kit: operational task, data restrictions, hypothesis and evidence, human review, and workflow testing." width="440" height="780" loading="lazy" decoding="async">
  <figcaption>Figure 1. Conceptual reconstruction of the kit’s five areas of work. Shared prompts helped teams connect the operational problem to permitted data, pilot evidence, and human review. Workflow prototypes gave them a way to test how those decisions would work in use.</figcaption>
</figure>

A team could return to an earlier question when a prototype or review exposed a gap. The kit kept assumptions and unresolved decisions available as different specialists joined the work. Testing a workflow helped us examine what people understood and how they would act; the pilot still needed its own criteria for evaluating model behavior.

---

## Working Across Silos in Live Sessions

During the engagement, I presented to all 17 business units and had exposure to the Office of the CEO.

In working sessions, product managers, data scientists, legal, compliance, and risk partners used the playbook to examine individual proposals together. Timeboxed activities gave participants a specific task, such as mapping a decision, identifying an assumption, or working through an ambiguous record.

Walking through the same example helped locate disagreements. A concern about risk might require the team to clarify which data it intended to use, who would act on a result, or how someone could correct a mistake. Those questions could be addressed while the proposal was still open to change.

The sessions gave reviewers something specific to assess and gave product and data science teams a clearer account of what they still needed to resolve before testing could begin.

---

## Outcome

Within three months, four previously stalled AI initiatives moved into pilot phases across fraud and operational workflows, with documented evaluation criteria and human-review checkpoints.

The AI Sprint Kit gave participating teams a repeatable way to frame proposals and prepare them for review. I left the digital and physical playbook with Wells Fargo at the end of the engagement so teams could continue using it with new initiatives.

---

## What I’d Do Differently

I would establish a shared working glossary in the first session. Legal, compliance, product, and data science could use words such as *risk*, *validation*, and *accountability* while referring to different responsibilities and kinds of evidence.

I would ask each group to explain those terms against the decision we were examining. For *validation*, that might mean distinguishing whether a person understood the proposed workflow from whether a model performed adequately. Writing those definitions alongside the task would give the team a clearer starting point for deciding which question needed an answer and who could provide it.

*The AI Sprint Kit remained proprietary to Wells Fargo. Internal templates and business-unit workflows are generalized here. The illustration is a conceptual reconstruction.*
