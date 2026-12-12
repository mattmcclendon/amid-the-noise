---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Auditing Confident Mistakes"
shortTitle: "Auditing Confident Mistakes"
description: "At Automation Anywhere, I was the sole UX lead for IQ Bot, designing the operator validation queue and administrator cockpit we shipped for document processing. Operators needed to verify uncertain extractions against source documents; administrators needed to investigate wrong values the bot had already accepted."
listingDescription: "At Automation Anywhere, I led UX for IQ Bot, designing the operator validation queue and administrator cockpit we shipped. Operators needed to verify uncertain fields and line items against source documents, while administrators needed to investigate wrong values the bot had already accepted with confidence."
company: "Automation Anywhere"
role: "Principal UX Designer"
timeframe: "January 2020–September 2021"
group: "selected-work"
order: 30
tags: ["Enterprise AI", "Human-on-the-Loop", "Workflow Architecture", "Systems Design"]
relatedContent:
- title: When the Bot Is Almost Sure
  href: /writing/field-studies/automation-anywhere/
  type: Field study
---

---

## Owning IQ Bot UX

I joined Automation Anywhere in January 2020 as the company was expanding IQ Bot, its intelligent document processing product for extracting structured data from invoices, purchase orders, and business forms. The pandemic moved product, engineering, and data science teams into fully remote work soon afterward.

Alongside a small group of product managers, I owned the end-to-end UX of IQ Bot. I worked closely with the teams responsible for Control Room, Automation Anywhere’s central orchestration and governance platform, and ran UX reviews across data science, RPA, and cognitive products.

I needed to understand what the model’s confidence score did and did not establish. While in the role, I earned an IBM Watson certification and studied how training data, precision and recall, and confidence thresholds affected the workflows we were designing.

That knowledge helped me work through decisions with data scientists and platform engineers: which extraction problems required human review, what an operator needed to see before accepting a value, and how administrators could investigate errors that passed the initial checks.

---

## Where High-Volume Invoices Broke Extraction

We worked directly with enterprise customers processing large volumes of invoices across thousands of suppliers. Examining their production documents exposed recurring problems that affected both extraction and review.

- **Line items that wrapped or continued across pages.** Irregular table layouts could split quantities, unit prices, and line totals across extracted records. An operator needed to reconstruct the relationship between those values without losing their place in a multi-page invoice.
- **Vendor-specific labels and layouts.** Suppliers used different labels for the same business concept, such as `Customer Number` and `Customer ID`, or `Purchase Order`, `PO #`, and `Order Reference`. Those variations needed to map to a consistent output field. When a supplier changed its layout, IQ Bot could select the wrong value while still reporting high confidence.

Some failures were visible because a value was missing or flagged. Others produced plausible values that passed the configured checks. The two cases required different ways of finding and correcting the problem.

---

## The Operator Queue: Verifying Against the Source

Low-confidence fields or failed validation checks held a document for human review. Operators corrected the flagged values before the extracted record continued into downstream workflows. Documents that passed the configured checks could proceed without that review.

Inside the queue, operators needed to inspect exceptions quickly across long invoices and multi-page scans. When the extracted field list was disconnected from the corresponding location in the document, they had to search for each value before deciding whether it was correct.

I structured the validation interface around direct visual verification. Flagged fields and line-item entries stayed linked to their highlighted regions on the source document. The interface identified which values required attention and kept the relevant evidence close to the correction controls.

<figure class="case-study-figure case-study-figure--oversight">
  <img src="/images/work/case-studies/automation-anywhere/operator-validation.svg" alt="Conceptual operator validation view linking a flagged line-item value with 72 percent illustrative confidence to the highlighted region on its source invoice. The document remains awaiting validation while the operator edits or confirms the value." width="440" height="760" loading="lazy" decoding="async">
  <figcaption>Figure 1. An operator checks a flagged line-item value against its location in the source invoice before correcting or confirming it. Conceptual workflow reconstruction; values are illustrative.</figcaption>
</figure>

Keyboard navigation helped operators move through the flagged fields without repeatedly switching between the keyboard and pointer. Maintaining the connection to the source also helped them keep their place as they reviewed values across document pages.

IQ Bot could also learn from supported field-value corrections and apply them to later documents, allowing some recurring errors to be corrected without another manual review.

---

## The Administrator Cockpit: Catching Confident Errors

Straight-through processing measured how much work the automation handled without human validation. It did not establish whether every accepted value was correct. Raising the confidence threshold sent more documents to review, but a wrong value could still score high enough to pass.

A supplier’s internal reference code could be mapped into `Customer ID`, or a shipping subtotal could be extracted as the invoice total. If the value passed the initial checks, the document could bypass the operator queue entirely.

Administrators needed evidence beyond the confidence score. A downstream reconciliation discrepancy or an audit of an accepted record could reveal a value that had passed those checks. The next question was whether it represented an isolated mistake or a recurring problem across a supplier’s documents.

Working alongside Control Room workflows, I designed the administrator cockpit to connect those investigations with the broader behavior of document groups and learning instances. Administrators could compare straight-through processing with validation and correction patterns, identify fields that repeatedly required attention, and inspect accepted outputs against their source documents.

Grouping problems by field and document group helped administrators see where to investigate. A change in the pattern could prompt them to examine whether a supplier had changed an invoice layout or whether the existing training and validation settings needed attention.

<figure class="case-study-figure case-study-figure--oversight">
  <img src="/images/work/case-studies/automation-anywhere/accepted-record-investigation.svg" alt="Conceptual administrator investigation of a record accepted at 95 percent confidence against an illustrative 80 percent threshold. A reconciliation discrepancy or sampled audit leads to a source comparison that reveals a mismatch, then related failures grouped by field and document group." width="440" height="780" loading="lazy" decoding="async">
  <figcaption>Figure 2. A record can clear the confidence threshold and still contain a wrong value. A later discrepancy or sampled audit gives the administrator a reason to inspect it, compare it with the source, and investigate related failures. Conceptual workflow reconstruction; values are illustrative.</figcaption>
</figure>

The cockpit connected operational signals to records an administrator could examine. That connection mattered because a change in an aggregate metric could indicate a problem, but inspecting the underlying documents established what had actually gone wrong.

---

## Balancing Oversight Against Throughput

Running UX reviews across data science, RPA, and cognitive products meant keeping IQ Bot’s review workflows aligned with how customers managed automation in Control Room.

Operators needed enough evidence to resolve the current exception without unnecessary confirmation steps. Administrators needed to investigate patterns across many documents without being overwhelmed by raw model telemetry.

Those responsibilities shaped what each interface emphasized. The operator queue kept the source document, flagged value, and correction action together. The administrator cockpit connected processing patterns and discrepancies to the records and document groups that warranted investigation.

Changes to training or validation could affect how much work returned to the operator queue. Making that relationship understandable helped administrators consider the consequences of an adjustment alongside the errors they were trying to address.

---

## Outcome

We shipped the redesigned operator validation queue and administrator cockpit for IQ Bot, giving enterprise teams connected ways to review extraction exceptions and investigate errors discovered after acceptance.

Operators could verify uncertain fields and line items directly against source documents before releasing records downstream. Administrators could trace discrepancies to the fields and document groups that needed attention, then examine whether training or validation settings should change.

The work extended oversight beyond the exception queue. A record that had passed the initial checks could still be revisited, compared with its source, and investigated as part of a recurring production problem.
