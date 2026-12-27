---
layout: "../../layouts/PublicationLayout.astro"
title: "Designing for Domain Competence"
subtitle: "What a deadline needs to know."
description: "A disputed deadline shows why designers need to understand the evidence and judgment behind a contract rule."
pubDate: "2026-12-18"
heroImage: "/images/writing/designing-for-domain-competence.webp?v=2"
heroAlt: "Overlapping amber and graphite planes on a warm paper background, beside the essay title and subtitle."
tags: ["Systems Thinking", "Decision Making", "Workflows"]
tier: "tier-1"
---

I was hired to design contract workflows, and I had to get fluent quickly. The people using the software had spent years working with agreements. I needed to understand how they read a clause, what they went looking for when the clause depended on something outside the contract, and when they asked someone else to make the call.

I started by putting several agreements side by side. I marked what I could answer directly from the text, what depended on a later event, and where I needed help interpreting a term. A fixed end date was easy to carry into a record. A date tied to an event sent me looking for the work that happened after the agreement was signed. Where would someone find out that the event had happened? Who could verify it? What would a reviewer have to go on six months later?

Those questions got better once I had a case in front of the team. I shared my contract analysis alongside mid-fidelity workflows so people could see what I thought a term meant and how I’d translated it into the design. When I work through a case with an operator, I like to ask, “What would you open next?” The answer might be another record, the original agreement, or a message from a colleague. That next move tells me what the person trusts and where they need help. It can send me back to the contract with a question I couldn’t have asked on the first reading.

## Which Date Starts the Clock?

On April 3, a buyer reports a defect in a shipment. The system says the review window closed yesterday. The buyer forwards an email showing they still have a day left. The box arrived on March 3. The buyer accepted it on March 5. The contract gives the buyer 30 days from acceptance; the software started counting from delivery.

That example is fictional, though its shape comes straight from enterprise contract work.

| Date used | Review window closes |
|---|---|
| **March 3 · Delivery** | April 2 |
| **March 5 · Acceptance** | April 4 |

## When Acceptance Is Partial

Fixing the date on that shipment is the easy part. On the next one, delivery is confirmed and the buyer has accepted eight of ten items. An operator can show evidence of both events. Whether partial acceptance starts the clock depends on what the agreement says the buyer can review and when.

A plain *Acceptance date* box forces whoever types into it to settle that question silently. Worse, once the system computes a deadline, a tentative guess looks just as final and exact as a settled rule.

That’s when I want a rough prototype in front of the team. I’d put both shipments side by side and ask an operator to show us the evidence they’d use in each case and where they’d stop. Engineering can tell us which events the system can distinguish. Product can work with whoever has authority to interpret the agreement. On the second shipment, the workflow could let the operator record what the buyer accepted while the deadline remains open. The person closest to the evidence can keep working while the person who owns the interpretation makes the call.

Back on April 3, the reviewer can see the delivery date, the acceptance date, and which one started the clock. If they disagree with the deadline, they know which fact or rule to challenge.

Reading contracts taught me the vocabulary. Working through real cases showed me where that vocabulary breaks down. I know I’ve learned enough to design the workflow when I can trace an answer with the people doing the work and give both them and anyone reviewing the record months later a clear way to question it.
