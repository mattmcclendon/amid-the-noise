---
layout: "../../../layouts/PublicationLayout.astro"
title: "Who Owns the Decision?"
subtitle: "How Wells Fargo operationalized AI experimentation, trust, and decision governance across 17 business units"
description: "A practitioner field study on the AI Sprint Kit, cross-functional decision boundaries, and human oversight in regulated enterprise AI."
listingDescription: "At Wells Fargo, teams across 17 business units were exploring how machine learning could inform decisions, including when to escalate a customer concern. I designed the AI Sprint Kit to help product, data science, and compliance teams agree on who could act on a model’s signal, when human review was required, and how to test those decisions in a pilot."
company: "Wells Fargo"
pubDate: "2019-09-15"
revisionDate: "2026-12-09"
heroImage: "/images/writing/field-study-wells-fargo.webp"
heroAlt: "Abstract visualization of layered decision systems and governed AI workflows"
tags: ["AI Governance", "Decision Systems", "Enterprise AI", "Workshop Facilitation"]
tier: "tier-1"
---

---

## Context

In 2019, Wells Fargo's AI Enterprise Solutions organization faced a problem that had little to do with model capability.

The institution had talent. It had data. It had executive interest in artificial intelligence.

What it lacked was operational alignment.

Teams across fraud, operations, compliance, and customer service were exploring machine learning in parallel, often without shared language, governance structures, or clear ownership of risk. Some groups viewed AI as transformational. Others saw a potential regulatory liability.

Many initiatives stalled long before deployment.

The challenge was not simply designing AI systems.

**The challenge was designing organizational trust around them.**

My work focused on creating repeatable, human-centered approaches to AI experimentation that could function within a highly regulated institution without collapsing under ambiguity, fear, or procedural friction.

---

## A Note on Perspective

This field study draws on my direct work in Wells Fargo's AI Enterprise Solutions organization, including a design thinking playbook, workshop frameworks, alignment canvases, and AI-assisted workflow explorations.

It is a retrospective practitioner account, not a controlled experiment or a comprehensive corporate history. The operational outcomes described here reflect internal pilot tracking and observations rather than independently audited benchmarks. I distinguish design intent, observed changes, and broader organizational interpretation wherever the available evidence permits.

The inquiry connects to established ideas in human-computer interaction and organizational sensemaking, particularly distributed cognition, boundary objects, and calibrated trust: how shared artifacts can make different disciplines' assumptions visible, and how people decide when technical assistance deserves reliance.

---

## The Institutional Problem

Across 17 business units, teams faced recurring questions:

- Who owns model accountability?
- What level of interpretability is required?
- How should legal and compliance teams participate?
- Where must human judgment remain mandatory?
- What separates experimentation from production risk?

Many teams were not blocked primarily by technology.

They were blocked by uncertainty.

Without a shared operational framework, hesitation surfaced at every stage. Data scientists could develop prototypes while business leaders lacked confidence in the path to deployment. Compliance sometimes entered conversations late. Product discussions drifted into abstract ambition without clear hypotheses, governance boundaries, or measurable decision logic.

The organization did not need more AI enthusiasm.

**It needed systems capable of making AI legible.**

<figure class="publication-figure">
  <img src="/images/writing/wells-fargo-decision-boundaries.svg" alt="Conceptual contrast: data science, product, legal and operations pass work through fragmented handoffs, versus a shared framing layer that establishes scope, review checkpoints and escalation before a pilot." loading="lazy" />
  <figcaption><strong>Figure 1. Fragmented silos versus shared decision boundaries.</strong> Isolated handoffs stall when ownership and risk remain implicit. Shared checkpoints make responsibilities visible before experimentation.</figcaption>
</figure>

---

## Designing Trust Before Scale

The work began with a premise: AI adoption in regulated environments depends not only on model capability, but also on whether institutions can understand, govern, and intervene in the decision process.

This shifted the focus away from speculative product thinking and toward operational design.

Discovery sessions brought together stakeholders across legal, fraud, customer operations, compliance, product, and data governance. Rather than treating governance as a constraint to satisfy at the end, we brought it into the design process.

The goal was to reduce ambiguity before scaling experimentation.

One recurring example involved natural language processing to identify warning signals within large volumes of customer communications. The technical feasibility was not the only question.

Product teams saw opportunities to surface signals earlier. Compliance teams raised concerns about explanation and escalation. Data scientists could build models, but decision ownership was harder to establish.

The initiative spent months moving among stakeholders as questions about the boundary between automated assistance and human authority remained unresolved.

Once those questions were explicit, the conversation changed.

The question was no longer simply whether AI should be used.

It became **how the idea could be tested responsibly**.

Several principles shaped the work:

- Human override should be visible and intentional.
- Interpretability must be considered alongside predictive performance.
- Escalation paths should be designed before deployment.
- AI pilots should begin with testable hypotheses, not executive mandates.
- Shared language can reduce friction across organizational boundaries.

---

## The AI Sprint Kit

One of my principal contributions was designing the **AI Sprint Kit**, a structured framework within our design thinking playbook for discovering, framing, and evaluating AI opportunities across business units.

The goal was not simply to document potential applications of machine learning.

It was to change how conversations happened.

Many governance discussions began as presentation decks and ended as circular debates. Teams disagreed about risk, ownership, and feasibility without a common structure for making assumptions visible.

**The Sprint Kit changed the geometry of the room.**

Through shared canvases, stakeholder alignment maps, and hypothesis-driven exercises, I designed a process that brought technical feasibility, operational constraints, and governance questions into the same conversation.

Ownership became visible. Dependencies became visible. Escalation paths became visible.

Ambiguity became harder to hide.

A blank section on a canvas was no longer an abstract concern. It marked a specific gap in accountability, evidence, or decision-making. Participants could point to the assumption or checkpoint causing friction rather than disagreeing only in general terms.

The playbook organized the work around four connected components:

- **AI Framing Canvas:** Define the problem, expected model behavior, data readiness, operational dependencies, human checkpoints, and decision ownership.
- **Stakeholder Alignment Maps:** Clarify who owns data, decisions, escalation authority, compliance review, and post-launch accountability.
- **Scientific Method Playbook:** Turn ambitions into testable hypotheses, success criteria, and measurable experiments.
- **Trust and Feedback Loops:** Establish review checkpoints for interpretability, auditability, correction, and reflection after pilots.

<figure class="publication-figure">
  <img src="/images/writing/wells-fargo-ai-sprint-kit.svg" alt="Conceptual reconstruction of the AI Sprint Kit workflow: framing, stakeholder alignment, hypothesis-driven experimentation, and review connect in a loop that returns unresolved assumptions to the framing stage." loading="lazy" />
  <figcaption><strong>Figure 2. The AI Sprint Kit as a shared decision workflow.</strong> Structured canvases turned abstract debate into explicit questions of ownership, risk, and testability. Conceptual reconstruction, not an original Wells Fargo artifact.</figcaption>
</figure>

The framework helped teams connect executive expectations to engineering work and establish more deliberate routes toward experimentation.

Internal pilot tracking indicated that participating groups reduced the average time from concept to a testable initiative by approximately sixfold. That figure is an internally reported outcome, not an independently verified benchmark, and it should not be read as a claim about every business unit.

The more enduring change was a shared operational language for AI. Four shifts became visible in the way participating teams framed their work:

- **Risk** became something to define and test, rather than only avoid.
- **Governance** became an early design partnership, rather than solely a final approval gate.
- **Human oversight** became part of the workflow, rather than merely an emergency escalation.
- **AI pilots** became hypotheses to evaluate, rather than promises to deliver.

---

## Human-in-the-Loop Governance

Another area of focus was human oversight within AI-assisted workflows.

Rather than treating machine learning as an autonomous decision-maker, we explored its role as a support layer for human judgment.

This mattered in customer operations, where language, urgency, and compliance risk could converge in real time.

The NLP work examined how to turn unstructured customer communications, including support notes, chat transcripts, escalation reports, and service interactions, into usable signals.

Several interaction patterns were important:

- **Inline confidence indicators:** Make prediction confidence and sentiment signals inspectable rather than treating automated classifications as unquestionable facts.
- **Feedback and correction:** Allow frontline operators to validate, reject, or correct model outputs within their workflows.
- **Escalation signals:** Surface language patterns associated with compliance risk, retention concerns, or operational urgency so that staff can consider earlier intervention.

These patterns are best understood as the design of meaningful human checkpoints, not evidence that model predictions were themselves sufficient grounds for consequential decisions.

Internal workflow observations suggested reduced response lag for high-risk customer communications and greater confidence in triage priorities. The available account does not establish a controlled causal estimate or a generalizable performance benchmark.

The broader lesson was clear.

Trust does not emerge from automation alone.

**Trust emerges when people can understand how decisions are being shaped and retain meaningful authority within the system.**

I have written about some of the conversations surrounding mortgage lending and the delegation of decision-making authority in [*The Moment a Data Model Touches Money*](/writing/the-moment-a-data-model-touches-money/).

<figure class="publication-figure">
  <img src="/images/writing/wells-fargo-human-triage.svg" alt="Human-in-the-loop triage model: incoming customer communication produces inspectable risk and confidence signals; a frontline operator validates, corrects, or escalates a case to specialist review, with feedback returning to signal evaluation." loading="lazy" />
  <figcaption><strong>Figure 3. Human-in-the-loop triage and escalation.</strong> Inspectable signals and explicit review paths support human authority rather than turning operators into passive approvers. Conceptual workflow reconstruction.</figcaption>
</figure>

---

## Cross-Functional Alignment as System Design

One of the most important aspects of the engagement had little to do with interface screens.

The deeper challenge was aligning institutional incentives across groups that traditionally worked in isolation.

Legal teams evaluated exposure.

Data science teams optimized model performance.

Product groups prioritized delivery.

Operations teams focused on stability and escalation handling.

Without a shared framework, AI conversations could fragment along those boundaries.

The work introduced collaborative rituals and design artifacts that invited these groups into the same discussion earlier, with shared terms for the decisions they needed to make.

Some previously stalled machine learning initiatives were subsequently reevaluated and moved toward deployment as governance and interpretability expectations became clearer. That progression involved many teams and cannot be attributed to the Sprint Kit alone.

The change in posture was nevertheless significant.

Instead of ending at *“We cannot do this safely,”* teams could begin asking, *“How would we test this responsibly?”*

That distinction altered what was possible to discuss, evaluate, and authorize.

---

## Outcomes

Across the engagement, internal tracking and practitioner observation pointed to several outcomes:

- AI experimentation frameworks were introduced across an organization spanning 17 business units; the depth of adoption varied by initiative.
- Participating pilot groups moved more quickly from initial concept toward testable proposals, with an internally reported approximately sixfold improvement.
- Stakeholders gained clearer visibility into governance roles and decision checkpoints.
- Cross-functional collaboration improved as product, data science, operations, and compliance shared framing artifacts.
- Previously stalled initiatives could be reconsidered with more explicit requirements for testing and oversight.
- Customer-communication triage explorations suggested opportunities to reduce response lag while keeping consequential review with people.

These observations should not be confused with an audited institution-wide impact study. The clearer conclusion is that the work helped teams build a repeatable practice for governed experimentation.

The systems were not designed to remove human judgment.

**They were designed to support it under pressure.**

---

## Reflections

Large institutions rarely struggle because they lack intelligence.

They struggle when decision-making becomes fragmented across systems, incentives, and organizational boundaries.

AI can amplify that fragmentation if governance, accountability, and interpretability remain secondary concerns.

The work at Wells Fargo left a lasting mark on how I think about enterprise AI. The hardest problems were often organizational and human, even when the technical questions were substantial.

In probabilistic systems, plausible outputs can conceal uncertainty. Clear escalation rules, inspectable evidence, and genuine opportunities for correction help keep people from carrying unexamined risk or becoming passive rubber stamps.

The most important layer in enterprise AI is often not the model itself.

**It is the layer where human beings decide whether the system deserves trust.**

That layer must be designed deliberately.

Otherwise, even sophisticated systems can collapse under institutional uncertainty.

The future of enterprise AI will not be defined solely by capability. It will also depend on whether organizations can build systems in which people remain able to understand, question, and govern the decisions being made around them.

The lesson extends beyond banking. If institutions struggle to govern algorithms influencing financial decisions, they may face similar challenges as automated systems shape public services, civic infrastructure, and public trust.

---

## Conceptual Foundations

Two established research traditions help situate this work. Star and Griesemer's concept of *boundary objects* explains how a shared artifact can remain useful to groups with different responsibilities and interpretations. That lens is particularly relevant to the AI Sprint Kit's canvases and alignment maps. Lee and See's work on *appropriate reliance* clarifies why trust in automation should be calibrated to its capabilities and limits, rather than maximized indiscriminately. It informs the emphasis here on inspectable signals, correction, and human review.

These references provide conceptual context for the design approach. They do not independently substantiate the operational outcomes reported in this study.

- Star, Susan Leigh, and James R. Griesemer. (1989). [“Institutional Ecology, 'Translations' and Boundary Objects: Amateurs and Professionals in Berkeley's Museum of Vertebrate Zoology, 1907–39.”](https://doi.org/10.1177/030631289019003001) *Social Studies of Science*, 19(3), 387–420.
- Lee, John D., and Katrina A. See. (2004). [“Trust in Automation: Designing for Appropriate Reliance.”](https://doi.org/10.1518/hfes.46.1.50_30392) *Human Factors*, 46(1), 50–80.

---

## Related Work

- **Case study:** [The AI Sprint Kit](/work/wells-fargo/) follows the contract engagement, the playbook, and the initiatives that progressed into pilots.
- **Essay:** [*The Moment a Data Model Touches Money*](/writing/the-moment-a-data-model-touches-money/) examines the conversations I had with Wells Fargo executives about automation, due diligence, and the professional judgment of mortgage bankers.
