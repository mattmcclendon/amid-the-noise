---
layout: "../../layouts/CaseStudyLayout.astro"
title: "H.A.R.M.O.N.I.C.: Middleware for Authorship, Consent, and Context"
shortTitle: "HARMONIC"
description: "I developed HARMONIC as an independent middleware architecture for AI-assisted writing and conversation. Its specifications address how people retain authority over their meaning, approve records created from dialogue, and decide what information a system may retain or reuse."
listingDescription: "HARMONIC is my independent research into authorship, consent, and memory in AI-assisted work. I developed architectural specifications for writing and spoken intake, defining where people should review an interpretation, approve a record, and decide whether information can be retained or reused."
company: "Amid the Noise"
role: "Inventor & Principal Systems Architect"
timeframe: "2025–2026"
group: "systems-frameworks"
order: 10
tags: ["Augmentative Intelligence", "AI Architecture", "Consent & Governance", "Systems Design"]
relatedContent:
- title: The Reciprocal Intelligence Doctrine
  href: /writing/papers/the-reciprocal-intelligence-doctrine/
  type: Paper
---

---

## WHEN ASSISTANCE CHANGES THE WORK

A generated draft can read more smoothly while saying something its author did not intend. Changing “may” to “will,” for example, turns a qualified possibility into a commitment. The sentence can sound convincing while the author’s position has changed.

My work in enterprise automation and regulated systems had already made human oversight a recurring design concern. With HARMONIC, I extended that inquiry into writing and conversation: what should remain under a person’s control when software helps interpret, express, or remember what they mean?

I developed the work independently through Amid the Noise. I use *Augmentative Intelligence* to describe the relationship I wanted to support: software that expands a person’s capabilities while preserving their authority over the work. Making that useful required specifying where people could review an interpretation, approve its use, or limit what happened next.

---

## WHERE THE RESPONSIBILITY SITS

HARMONIC stands for **Human-Aligned Recursive Method for Ontological Narrative Integrity and Coherence**. I specified it as middleware between foundation-model services and the applications people use. That architectural choice placed questions about authorship, consent, context, and retention within the application’s responsibilities.

The model would supply language or speech capabilities. The surrounding system would need to establish the purpose of an interaction, what required review, and which uses of the resulting information were permitted.

This gave the work a consistent design question: **what must the person understand and control before the system proceeds?**

<figure class="case-study-figure case-study-figure--workbook">
  <img src="/images/work/case-studies/harmonic-framework/human-control.svg" alt="Conceptual view of the proposed HARMONIC architecture: people define purpose, authorship, review, and permission; HARMONIC middleware carries the application’s responsibility for respecting those choices; foundation-model services supply language and speech capabilities." width="440" height="456" loading="lazy" decoding="async">
  <figcaption>Figure 1. Conceptual scope of the proposed HARMONIC architecture. Human-defined purposes, review decisions, and retention choices guide how an application uses foundation-model capabilities.</figcaption>
</figure>

---

## PRESERVING THE AUTHOR’S INTENT

For writing, I treated an author’s intended meaning and voice as requirements that should survive assistance. Technical critique, civic writing, and creative work place different demands on language. An intervention that helps one kind of work can weaken another.

The specifications distinguish the purpose of the writing from the system’s tendency to produce a plausible continuation. They address how assistance should remain accountable to the author’s choices as a draft develops.

Familiar style alone cannot establish that a passage is accurate or expresses the author’s judgment. That distinction matters to the design: evaluating language and authorizing its use are separate responsibilities.

---

## APPROVING A RECORD AND PERMITTING REUSE

HARMONIC Listener extends the inquiry into spoken intake, where a conversation must eventually become a structured record.

People rarely describe their circumstances in the order a form expects. The proposed interaction model gives participants an opportunity to inspect, correct, or omit information before approving the resulting record.

The design also needs to distinguish three decisions: permission to capture the conversation, approval of the completed record, and permission to reuse corrections for future system learning. Each has a different consequence.

A person should be able to approve an accurate record while declining that additional reuse. Keeping those decisions separate makes the scope of approval understandable at the point where it matters.

---

## CONTEXT AND MEMORY NEED LIMITS

Interpretation depends on context, including the purpose of an exchange and the circumstances in which it occurs. The architecture treats that context as information that may be incomplete or require clarification.

Memory introduces a related problem. Carrying information forward can help someone continue their work, but continued usefulness does not establish permission to retain everything.

I included context and retention within the same design inquiry because they affect what a system can reasonably infer and carry into a later interaction. The specifications address the responsibilities around that continuity, including the need for limits people can understand.

---

## WHAT THE WORK PRODUCED

I conceived HARMONIC and developed its architecture independently through Amid the Noise.

**Patent pending** — On December 12, 2026, I filed two U.S. provisional patent applications as the named inventor. Each addresses a different part of human-in-the-loop AI governance.

- **HARMONIC Core (64/218,418)** addresses how a generative model follows an author’s voice, interprets context, and limits what it remembers through bounded memory stewardship.
- **HARMONIC Listener (64/218,420)** addresses cryptographic voiceprint consent, how a system distinguishes speakers in a three-way conversation, and how people govern the use of the resulting record.

HARMONIC is still at the specification stage. In a first proof of concept, I’d test whether writers notice when an assistant changes “may” to “will” and can restore the original wording without losing the other edits they want to keep.

*This case describes the design intent and proposed human controls. Internal methods, scoring models, and implementation specifications are omitted.*

---

## COLLABORATION

Have you ever caught a writing assistant changing what you meant, or read a summary that misrepresented what someone said? I’d like to know what tipped you off.

If you’d like to help build or test the first H.A.R.M.O.N.I.C. prototype, write to me at [matthew@amidthenoise.com](mailto:matthew@amidthenoise.com).
