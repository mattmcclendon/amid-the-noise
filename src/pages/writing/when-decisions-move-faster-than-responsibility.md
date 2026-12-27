---
layout: "../../layouts/PublicationLayout.astro"
title: "When Decisions Move Faster Than Responsibility"
subtitle: "AI, settlement rails, and the part of the system that won’t disappear"
description: "As AI accelerates decisions and faster settlement rails move money in seconds, who investigates mistakes and carries the loss?"
pubDate: "2027-01-28"
heroImage: "/images/writing/when-decisions-move-faster-than-responsibility.webp"
heroAlt: "Abstract system diagram showing two opposing forces compressing toward a narrow center point, representing decision acceleration and settlement finality"
tags: ["Decision Systems", "AI", "Finance"]
tier: "tier-2"
---

The clearinghouse was never simply about speed. It exists because systems fail in ways that are not evenly distributed: trades cluster, risk compounds, and participants default at the same time. For decades, that division of labor held. Decisions happened upstream, settlement happened downstream, and the clearinghouse sat in the middle translating uncertainty into finality so the rest of the system could pretend it was stable.

I saw how consequential that middle actually is while working inside [Wells Fargo on enterprise AI governance](/work/wells-fargo/). One of the problems we encountered sounded deceptively simple on paper: correctly classifying transactions.

At the time, Wells Fargo was operating under a Federal Reserve asset cap following its highly publicized scandals. The institution was under considerable pressure to demonstrate that it understood and could govern its own operations.

I remember discussions about the volume of money moving between Asia and California through the clearing system. My recollection is that we could potentially have handled two or three times that volume if we could demonstrate a sufficiently reliable understanding of the transactions moving through it.

Suddenly, a model’s accuracy stopped being a technical metric and became an institutional permission slip.

Consider something as ordinary as buying breakfast at an IHOP operating inside a Best Western. The customer purchased pancakes. The transaction record might tell you they purchased lodging. Both the merchant information and the transaction could be technically valid while the resulting classification was wrong. Now imagine having to resolve that ambiguity across millions of transactions.

That is what happens when AI moves decision-making earlier in the lifecycle. Classification, fraud detection, anomaly detection, and routing increasingly happen before a transaction reaches settlement. Models can influence whether a payment proceeds, gets delayed, requires additional verification, or is stopped altogether. The shift is less about speed than about timing. By the time a transaction reaches the next institution, consequential decisions may already have been made about it.

At the same time, the back half of the system is flattening. Payment networks like RTP and FedNow can move money between financial institutions in seconds. Once settlement occurs, the original payment is final. Recovering money sent in error may require a separate transaction, cooperation between institutions, and an investigation into what happened.

The payment can be finished long before the problem is.

When both forces act at once, the middle doesn't disappear—it gets squeezed into a thinner, more volatile role. The responsibilities historically distributed among clearinghouses, financial institutions, payment networks, and operational teams do not vanish simply because a transaction happens faster. Someone still has to investigate exceptions, establish what happened, determine who has authority to intervene, and decide who ultimately carries the loss.

We have become extraordinarily good at compressing the time required to execute a decision. We have been considerably less successful at compressing the time required to understand its consequences.

AI accelerates decisions. Faster settlement accelerates consequences.

Responsibility still needs somewhere to live.
