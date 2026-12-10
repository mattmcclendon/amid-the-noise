---
layout: "../../../layouts/PublicationLayout.astro"
title: "When the Bot Is Almost Sure"
subtitle: "Designing and shipping human oversight at Automation Anywhere"
description: "When IQ Bot moved invoice extraction from fixed templates to probabilistic models, high-confidence errors became harder to catch than outright failures. I designed both sides of the oversight architecture: an operator queue that held unverified records out of downstream systems, and an administrator cockpit connected to Control Center alerts that surfaced recurring field failures for model tuning."
pubDate: "2020-10-15"
heroImage: "/images/writing/field-study-automation-anywhere.png"
heroAlt: "Abstract automation workflows intersecting with human oversight and adaptive systems"
tags: ["Field Studies", "AI Systems", "Enterprise Automation"]
tier: "tier-1"
---

Rule-based automation failed loudly. In early invoice-processing workflows, a script looked for a value in a fixed coordinate on a page. When a vendor changed a layout or a scan arrived skewed, the bot stopped and threw an exception. Operators knew immediately why it halted and which rule needed repair. Introducing machine learning into IQ Bot changed the failure mode. Bots could now extract fields from semi-structured invoices across thousands of vendor formats. They could also be wrong while reporting high confidence.

At Automation Anywhere, I designed the operator verification queue and the administrator cockpit we shipped for IQ Bot. An operator could hold an invoice and correct a field before it moved downstream. The harder design problem was giving an administrator enough evidence to investigate an invoice the bot had already accepted.

Early in the pandemic, I invested heavily in data science coursework and earned IBM Watson certification so I could design around how probabilistic models actually behave rather than treating confidence scores as guarantees. Raising the confidence threshold sent more invoices to review. A misread value could still score high enough to pass.

---

## Two Distances from the Work: In the Loop and On the Loop

Designing reliable human oversight meant separating two roles that act on extracted records from different distances:

An operator sits inside the loop on a single transaction. When an extraction falls below the confidence threshold or fails an immediate formatting rule, the invoice stops in a verification queue. Nothing moves forward without human confirmation. If the operator verifies or corrects the flagged fields, the record advances; if the record goes unverified, it stays excluded from downstream execution.

An administrator sits on the loop, supervising throughput across hundreds or thousands of invoices. In that layer, high-confidence records proceed into downstream systems so automation keeps moving, while system telemetry tracks where extraction accuracy starts to slip across fields and document groups.

<figure class="publication-figure">
  <img src="/images/writing/automation-anywhere-figure-1.svg" width="640" height="334" alt="Records below threshold or failing initial checks wait for verification. Accepted records proceed downstream. A later discrepancy alerts an administrator in Control Center." loading="lazy" />
  <figcaption><strong>Figure 1. Two Paths After Extraction.</strong> Workflow reconstruction.</figcaption>
</figure>

---

## The Operator Queue: Verifying Against Primary Evidence

At the transaction level, operators working under queue pressure did not need model weights or abstract explainability charts. They needed to confirm whether an extracted value matched the source invoice and clear exceptions quickly.

I structured the verification interface around three operational requirements:

- **Selective escalation over blanket review.** High-confidence extractions that passed initial structural checks processed automatically, routing only low-confidence or rule-failing records to human review. Compared with manual inspection across incoming invoices, selective escalation reduced manual intervention by 35 percent.

- **Source-to-output traceability.** Review screens linked every extracted field directly to its highlighted bounding region on the original invoice scan. Anchoring the model's output to primary visual evidence allowed operators to confirm or edit values in seconds without searching multi-page files.

- **Explicit confirmation gates.** Operators could accept, edit inline, or escalate a flagged record, with clear field-level status indicators showing what still required verification before the invoice could leave the queue.

<figure class="publication-figure">
  <img src="/images/writing/automation-anywhere-figure-2.svg" width="640" height="324" alt="Illustrative invoice with a source tax amount of 18.00, an extraction of 13.00, and the operator’s inline correction and confirmation control." loading="lazy" />
  <figcaption><strong>Figure 2. Evidence-Anchored Operator Verification.</strong> Workflow reconstruction.</figcaption>
</figure>

---

## The Administrator Cockpit: Catching What Cleared the Queue

An operator queue can only govern the records sent to it. When an extraction cleared the confidence threshold with an inaccurate value, it bypassed the queue and moved downstream.

Catching those errors required a second diagnostic loop built around post-threshold discrepancies. When an accepted invoice later failed a cross-field total check or triggered a downstream reconciliation discrepancy, the system generated a notification in Control Center. Clicking that alert took the administrator directly into an IQ Bot dashboard aggregating exceptions that required review.

Rather than forcing the administrator to inspect isolated invoices one by one, the dashboard grouped failures by field and document group. Seeing the same line-item or tax field fail repeatedly across a vendor layout turned isolated errors into a recognizable pattern. From that view, the administrator could inspect the underlying extraction behavior, adjust confidence thresholds, or update the document group's training rules without halting daily queue operations for everyone else.

<figure class="publication-figure">
  <img src="/images/writing/automation-anywhere-figure-3.svg" width="640" height="327" alt="A reconciliation discrepancy opens an alert. The IQ Bot dashboard groups exceptions by field and document group so an administrator can inspect recurring tax-field failures and adjust a threshold or training rule." loading="lazy" />
  <figcaption><strong>Figure 3. Control Center Alert to IQ Bot Exceptions Dashboard.</strong> Workflow reconstruction.</figcaption>
</figure>

In deterministic automation, the core engineering problem was keeping a script from breaking when an input layout shifted. In adaptive document extraction, the risk shifted to quiet drift: a model continuing to process invoices at high confidence while gradually misreading a field across an entire vendor group.

Separating single-record verification from supervisory telemetry gave each role clear authority. Operators protected transaction accuracy by gating low-confidence records before release. Administrators watched the aggregate behavior of records the bot had already accepted, using Control Center alerts and field-level exception patterns in the IQ Bot dashboard to catch what the model was sure about.

This field study supports [The Reciprocal Intelligence Doctrine](/writing/papers/the-reciprocal-intelligence-doctrine/). For workflow screens and interface architecture, read the case study: <a href="https://mattm.cc/case-studies/automation-anywhere/" target="_blank" rel="noopener noreferrer">Human-in-the-Loop Control</a>.
