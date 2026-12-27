---
layout: "../../layouts/PublicationLayout.astro"
title: "When AI Is Wrong"
subtitle: "Structuring signal under uncertainty"
description: "AI systems rarely fail in obvious ways. This paper defines a simple operating model for structuring signal, interpretation, escalation, and response so decisions hold under real-world conditions."
pubDate: "2026-04-18"
heroImage: "/images/writing/when-ai-is-wrong.webp"
heroAlt: "Minimal abstract landscape showing a human figure observing signal converging into a central decision boundary, symbolizing AI systems under uncertainty"
tags: ["Signal", "Systems Thinking", "AI Governance"]
tier: "tier-1"
revised: true
---

Imagine a clinician reviewing an elevated-risk alert from a monitoring system. When the tool was new, she opened the chart and checked the readings that might confirm or complicate what it was telling her. After months of alerts that usually held up, she still reviews them, but she looks for a second reading less often. On a busy shift, it takes a fairly obvious discrepancy to make her go back through the chart.

The written procedure is the same as it was when the tool arrived. If you read it, you’d still come away with the impression that the clinician makes the call. You’d have to watch a shift to see how much of that call the alert now makes for her.

## Threshold Drift

The easiest version of this problem to see is a workflow where nobody has decided when a person should step in or who can stop the process. Ask two people when they would escalate the same case and you may get two different answers. But a team can agree on a rule, write it down, and still find that people invoke it less often over time. That’s what I mean by *threshold drift*. The amount of evidence it takes to make someone interrupt the workflow changes in practice, even when the procedure stays the same.

Some of that change may be reasonable. If a tool has earned trust, checking every output as though it were the first can waste time and pull attention away from cases that need it. And an experienced operator may have good reasons to look past an alert. What I’d want to know is whether the team could tell the difference between a check it had deliberately decided to use less often and one that had gradually become harder to fit into the day.

That difference can be difficult to see in the record. If the workflow records that a clinician reviewed the alert, the entry may look the same whether she reconciled conflicting readings or acknowledged a result that seemed plausible. Both can register as human review. They tell you different things about how much judgment the workflow is asking her to exercise.

## Designing for Governability

A confidence score can be useful. It can also leave the hardest question with the person who has the least time to answer it. If the score and the latest reading point in different directions, the operator needs enough context to see the discrepancy and decide what to do with it. When that means opening several screens and piecing together what happened, the cost of questioning the alert starts to matter as much as the alert itself.

At the point where a case may need intervention, I’d want the workflow to make four things clear.

- What changed, including any reading that conflicts with the alert.
- Why that change matters for the decision at hand.
- Which threshold was crossed and what still needs to be resolved.
- What should happen next and who has the authority to pause, override, or escalate the case.

If the clinician sees a reading that gives her reason to pause, what happens next depends on who can make that call. She may be able to stop the workflow herself. If she has to reach someone else, it matters how long that takes and where the case goes while she waits. On a busy shift, she’ll learn from what happens the first few times she tries. That experience will shape what she does with the next discrepancy.

A few months after rollout, I’d sit with her and go through some of the alerts she cleared. I’d ask which ones made her think about opening the chart, and what she was able to see before she moved on. She might tell me there was a check she could make right from the alert, or that by the time she got the second reading, she’d already had to deal with the next case. Those are different explanations for the same entry in the log.

That’s the conversation I’d want to have while the tool is still performing well. By the time a wrong answer forces a review, the team may have spent months settling into habits that nobody ever decided on.
