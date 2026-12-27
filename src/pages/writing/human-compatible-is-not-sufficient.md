---
layout: "../../layouts/PublicationLayout.astro"
title: "Human Compatible Is Not Sufficient"
subtitle: "Alignment breaks at the point of use"
description: "Alignment is necessary, but it does not survive contact with real systems without governance, interpretation, and human judgment."
pubDate: "2026-04-30"
heroImage: "/images/writing/human-compatible-is-not-sufficient.webp"
heroAlt: "Operator observing AI system dashboards with warning signals and fluctuating data visualizations in a dark environment"
tags: ["Signal", "Systems Thinking", "Governance"]
tier: "tier-1"
revised: true
---

In Stuart Russell’s off-switch example, a machine has to decide whether to let a person turn it off. If the machine is certain it knows what it should accomplish, being switched off gets in the way. Give it reason to doubt whether it has understood what the person wants, and the decision to stop it can tell it something about the task. That uncertainty gives the machine a reason to defer. [Russell’s account of the off-switch example](https://link.springer.com/chapter/10.1007/978-3-030-86144-5_3)

That’s the part of *Human Compatible* I keep coming back to. Russell treats the machine’s understanding of what people want as something it should be prepared to revise. I’m interested in what has to happen on the other side of that exchange. Before a person can correct a system, they have to see why they might want to, and they need a way to do it while the decision is still open.

Imagine an accounts payable reviewer looking at a recommendation to release a payment. The system matched the invoice to a purchase order. The reviewer sees that the amounts agree, but the record that would show whether the rest of the order arrived is on another screen. It’s the end of the day, and a payment that misses the cutoff will sit until the next run. She approves it.

What should the system learn from that approval? She may have checked the receiving record and found everything in order. She may ordinarily want to see that record but know the supplier needs to be paid today. She may have assumed someone else already checked. If the workflow records only the approval, all three explanations leave the same trace.

Russell discusses both changing preferences and the difficulty of inferring what people want from what they do. At the point of use, there’s a further complication. The system can help produce the behavior it observes. If approving takes one click and holding a payment means leaving the queue to find someone with authority, the record will reflect the difference in effort. A system that learns from that record may take repeated approvals as evidence that reviewers are comfortable with less scrutiny. [Russell’s discussion of changing preferences](https://www.turing.ac.uk/blog/three-plus-questions-turing-lecturer-stuart-russell)

There are good reasons to keep routine payments moving. Asking for a written justification on every invoice would give reviewers another step to get through, and eventually the justifications might tell you as little as the approvals do. I’d start with the cases where the evidence is incomplete. Can the reviewer see what the system matched and what it was unable to verify? Can she hold this payment without holding up the rest of the batch? If someone authorizes an exception, can the record preserve the reason so it doesn’t become the precedent for the next case?

What I take from Russell’s off switch is that a person’s intervention can change the machine’s understanding of what it should do. In an invoice queue, that might mean holding a single payment. I’d want to watch someone try it just before cutoff. If she has to let the payment through to keep the rest of the batch moving, the system has learned something about the queue. It still has very little to go on about what she thought should happen to that invoice.
