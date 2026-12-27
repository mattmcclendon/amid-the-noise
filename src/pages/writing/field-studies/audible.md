---
layout: "../../../layouts/PublicationLayout.astro"
title: "After the Contract Is Signed"
pubDate: "2026-12-03"
subtitle: "What services contracts ask of a system built to record agreements."
description: "A field study on Audible’s services contracts discovery and how procurement, finance, and contract systems can share the work after signing."
listingDescription: "A signed services contract records what a provider agreed to deliver. How does the person approving payment know the work arrived? At Audible, I explored how procurement, finance, and contract systems could carry that evidence from one team to the next."
company: "Audible via Punchcut"
heroImage: "/images/writing/field-study-audible.webp"
heroAlt: "Audible Field Study cover with a small Punchcut logo and amber geometric forms on an ivory background."
tags: ["Field Study", "Systems Thinking", "Workflows"]
tier: "tier-1"
---

One of the questions I took into Services Contracts discovery at Audible was what Legal still had to track outside the contract system. I was studying what it would take to support agreements for work such as narration, production, or translation. It made sense to start by asking what information the system needed to capture. Asking where people went to find out what had happened since signing turned out to be just as important.

An agreement might cover more than one service or title. A provider could be involved in several pieces of work, and some of the information people needed for follow-up was recorded as free text or held elsewhere. A note can be perfectly adequate when you already know which contract to open. It’s much harder to use that same note to sort out which commitments need attention this week. The information may be there, but someone still has to go looking for it.

<figure class="field-study-figure">
  <img src="/images/writing/field-study-audible/contract-lookup-and-weekly-triage.webp?v=2" width="960" height="430" alt="One agreement can be read in context. Weekly triage requires checking free-text notes and a separate tracker across multiple agreements." loading="lazy" decoding="async" />
  <figcaption>When the question spans agreements, the reviewer has to find and compare the notes across records.</figcaption>
</figure>

I came away thinking that adding services would test what we meant by a contract system. We already had reasons to care about what an agreement authorized, which titles it covered, and when those rights applied. Services brought another set of questions into view: What did someone agree to do? Who would know when it happened? What work could go ahead once it did?

---

## What happens between signing and payment?

Construction gives me a way to see the difference more clearly. The [AIA’s instructions for applying for payment](https://help.aiacontracts.com/hc/en-us/articles/1500009308242-instructions-g702-1992-application-and-certificate-for-payment) describe a workflow in which a contractor reports completed work, previous payments, and the amount being requested. An architect reviews the application and certifies an amount for payment. The contract establishes what was agreed; the application gives the parties a way to deal with what has happened since.

The distinction I’d borrow from construction is between what the parties agreed to and what people subsequently report, verify, and act on. In a rights workflow, the question might be whether a title can go live in a given territory today. In a services workflow, it might be whether a delivery has been acknowledged and whether the next person has what they need to act. Those questions can arise on the same title and point to different agreements, people, and evidence.

We later narrowed part of the discovery to advances. That put a finer point on the distinction. I could see why it would be useful to know an advance was specified in an agreement, whether a payment had been made, and what someone would need to see to reconcile it later. A single field could make the advance easy to enter while leaving those later questions open.

<figure class="field-study-figure">
  <img src="/images/writing/field-study-audible/agreed-terms-and-post-signature-work.webp?v=2" width="960" height="430" alt="Agreed terms sit above separate tracks for work evidence and payments. An illustrative advance is paid before work is reported and verified." loading="lazy" decoding="async" />
  <figcaption>The agreed terms give people a starting point. Evidence and payments can arrive on different schedules.</figcaption>
</figure>

---

## What would we actually need to build?

Once I could see the work after signing, I started wondering how much of it already belonged in procurement or finance. [Oracle Fusion Cloud Procurement, for example](https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/ssproc26a/26A-ssproc-wn-f41605.htm), supports confirming completed work against a progress payment schedule and sending it for approval. That capability makes it worth testing what an existing system could handle before planning a new workflow from the ground up.

I’d give that test the same attention as a design review. Could an existing tool handle a delivery confirmation and get it to the person who approves payment? Could it carry a reference back to the agreement and the titles involved? The answers would tell us where configuration was enough and where an integration or a focused design investment might be warranted. For Deal Operations, I’d spend design time on the connection between the agreement, the service, and the title if that was the part people still had to reconstruct themselves.

---

## Where I’d start

I’d pick one service and trace it past signature with the people who touch it. Start with what the agreement says, then follow the next piece of information as it arrives. Who needs it next, and if it arrives before the contract record is ready, how does it find its way back? Comparing a missed or delayed handoff with one that goes smoothly tells us which parts of the record earn their place.

From there, I’d prototype one workflow across the systems that would handle it. A new agreement could establish the service, the titles it covers, the provider, and any terms known at signing. Later, a delivery could be confirmed in the system that handles that work. The contract view could show which commitments are still open, link to the evidence, and tell the reviewer who has the next decision. If payment is relevant, its status could come from Finance and appear alongside the work it relates to.

<figure class="field-study-figure">
  <img src="/images/writing/field-study-audible/cross-system-contract-handoff.webp?v=2" width="960" height="430" alt="A contract record supplies service, title, provider, and terms. Work systems hold delivery, approval, and payment status. The reviewer sees open commitments, an evidence link, and the next decision owner." loading="lazy" decoding="async" />
  <figcaption>A proposed reviewer view brings together what someone needs to act, with links back to the systems that hold the evidence.</figcaption>
</figure>

That would give us a way to test a modest first release. Could someone find the commitments that need attention without opening every agreement? Could the next person tell what had been reported and what still needed checking? I’d want to see that sequence work before asking Deal Operations to change where it does the work.[^1]

I still think about the question I started with. If Legal keeps a record elsewhere after we add services, I want to know what that record lets them do. It may be the right place for that work. It may also show us the next handoff the contract system needs to support.

*Cover marks from [Audible’s media kit](https://www.audible.com/press/corporate) and [Punchcut](https://punchcut.com/).*

[^1]: I often felt like we were reinventing the wheel. I kept wondering how much of the follow-up we were describing could already be handled by an off-the-shelf product. I would have liked to try one with a real agreement and the people who work on it.
