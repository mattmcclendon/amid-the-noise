---
layout: "../../layouts/PublicationLayout.astro"
title: "Transformation Without Amnesia"
company: "Autodesk"
contentType: "Field Study"
listingDescription: "When we unplugged an old computer under a designer’s desk at Autodesk, a licensing feature went down for three customers. We had to map who owned each system and who depended on it before retiring anything behind the portal."
subtitle: "Modernizing inherited systems without pretending their history can be erased"
description: "What Autodesk taught me about collective legibility, institutional memory, and changing complex systems without asking customers to absorb the costs of the transition."
pubDate: "2026-07-23"
heroImage: "/images/writing/field-study-autodesk.webp"
heroAlt: "Autodesk's origami-era identity beside fine architectural lines resolving from a tangled legacy system into an ordered cloud platform"
tags: ["Systems Thinking", "Legacy Systems", "Organizational Design"]
tier: "tier-1"
---

Organizations often talk about modernization as though the old system were just an obstacle sitting in the way of the new one. Platforms get retired, applications get sunset, technical debt gets cleared, and users get migrated. In planning diagrams, the future sits on one side, the past on the other, and a clean arrow connects them, usually drawn by someone who won’t be awake when the cutover fails.

Real systems are harder to separate from their history. The platforms an organization inherits carry decisions, workarounds, customer promises, and internal compromises that accumulated over years. Some of those choices still matter. Others survived simply because no one remembers why they were made. Usually you cannot tell which is which until someone tries to remove one.

At Autodesk, some of that institutional memory was sitting underneath one of my designers’ desks. Early in the project, we unplugged an old desktop computer tower. A few days later, a customer reported that a feature of the licensing portal had stopped working. As it turned out, the computer was running a production service that roughly three customers still depended on.

We had discovered a dependency by interrupting it.

That was the environment I walked into in 2012, as the company moved from selling desktop software one release at a time toward ongoing services built around identity, entitlement, cloud access, subscriptions, and consumable credits.

The existing licensing portal was widely disliked, and with good reason. Customers hit different interfaces and incompatible models of ownership depending on the product. Internally, teams worked across systems that each held part of the truth, and licensing decisions moved across organizational boundaries where the people involved could only see their own piece of the path.

Calling the project a portal redesign would have missed the real problem.

---

## The Interface Was Telling the Truth

Inconsistent interfaces are often treated as evidence of inadequate design governance. Sometimes they are. They can also be remarkably accurate portraits of the organizations that produced them.

Different product histories had produced different licensing rules, and teams had built local fixes around their own responsibilities. Legacy services had picked up dependencies that reached well beyond their original purpose. A record might live in one system, the authority to change it in another, and the customer escalation that finally forced a decision somewhere else entirely.

The interface did not invent that disorder. It disclosed it.

<figure class="field-study-figure">
  <img src="/images/writing/autodesk-portal.svg" width="800" height="420" loading="lazy" decoding="async" alt="Assigning a license draws on product records, the team directory, and licensing rules. Support reconciles conflicts." />
  <figcaption><strong>Figure 1. The Lived System Behind a Single Portal.</strong> Conceptual reconstruction. One customer request could cross several systems and organizational boundaries before someone had the authority to resolve it.</figcaption>
</figure>

A visual redesign could have masked some of those symptoms temporarily, but it would not have resolved who owned what, reconciled incompatible definitions, or told us which dependency had to move before another could safely change.

We started by mapping who owned each system, who could change it, and who could block a change without formally owning the decision.

We looked at where licensing authority actually lived and where it was merely recorded after the fact. We investigated which support practices were compensating for gaps in the product and which technical dependencies had become permanent simply because teams had learned to work around them.

Formal diagrams showed how services connected. Talking through the lived system showed how work actually moved through people and history.

<figure class="field-study-figure">
  <img src="/images/writing/autodesk-authority.svg" width="800" height="420" loading="lazy" decoding="async" alt="A service team maintains a record, a product team authorizes changes, and a downstream team still needs the service." />
  <figcaption><strong>Figure 2. Who Could Change What.</strong> Conceptual reconstruction. A team that depended on a service could delay its retirement without owning the system or approving the change.</figcaption>
</figure>

---

## No One Could See the Whole System

One of the difficulties we encountered at Autodesk was that everyone we spoke with understood something about the system that someone else needed to know. Very few people understood how those individual pieces of knowledge fit together.

Architects saw dependencies whose effects never surfaced in the interface. Visual designers spotted shared interaction patterns underneath workflows that looked unrelated. Product and business leaders understood how subscriptions and cloud licensing were changing the commercial relationship with customers. Support teams knew which kinds of complexity customers could handle and which ones had just become normalized inside the company.

Finding the most senior person in the room and asking for a ruling would have solved only part of the problem. Authority can settle an argument, but it cannot supply the missing perspective.

Even getting everyone into the same room was only a start. What mattered was whether something one person knew could change a decision someone else was about to make.

One of our visual designers recognized a common filtering pattern across several product workflows. Once we could see those workflows together, we could ask which differences reflected actual licensing rules and which ones came down to how separate teams had designed their screens. That gave us a way to simplify the experience without losing distinctions that mattered to customers.

---

## Modernization Is a Sequencing Problem

Clean-sheet redesigns are appealing because they let you design the future without dealing with the present. On paper, the new model is coherent and every user starts on the same day with no history and no work already in progress.

Customers do not get to start on a clean sheet. They had bought licenses under older models, and internal teams still relied on services that could not disappear just because a new portal was ready. Subscriptions had to run alongside legacy structures. Cloud credits and consumable services needed to make sense without destabilizing the products and entitlements already carrying the business.

We designed the new licensing portal to give customers and internal teams one place to manage access, licenses, subscriptions, and credits. Behind it, some legacy services kept running while the new platform gradually absorbed their work.

We shipped in four releases over roughly 14 months. The first gave customers better navigation while we worked through the dependencies behind their accounts. For each service we wanted to retire, we needed to know who still relied on it and what had to be in place before we could turn it off.

We had already tried unplugging it.

<figure class="field-study-figure">
  <img src="/images/writing/autodesk-continuity.svg" width="800" height="444" loading="lazy" decoding="async" alt="The portal stays available while unused services retire, existing licenses transfer, and subscriptions and credits come online." />
  <figcaption><strong>Figure 3. Preserving Continuity Through Transition.</strong> Conceptual reconstruction. The portal could support new subscriptions while older services continued to honor existing licenses.</figcaption>
</figure>

---

## The Ethics of Transition

Organizations create the conditions that make their systems hard to change. Customers rarely do. When a transition goes poorly, a user loses access, a support agent has to improvise an explanation, or an administrator reconstructs entitlements by hand. Sometimes we ask customers to understand the difference between two internal systems the company itself never reconciled.

There is something fundamentally unfair about asking customers to absorb the consequences of decisions they had no part in making.

Keeping an old service running while its responsibilities move elsewhere can look untidy from inside a transformation program. For the customer, it can mean opening the software on Monday morning and getting back to work.

Preserving continuity means understanding a system well enough to tell what deserves to survive from what has merely survived until now.

That is transformation without amnesia.

---

## Collective Legibility

Customers could manage licenses and access in one place. Internally, product, engineering, and support teams could see the same account information when a customer called. Autodesk could introduce new commercial models while continuing to honor the terms under which people had already purchased their software.

What stayed with me was how a system no one fully understood became clear enough for a large group of people to change together.

I think of that condition as collective legibility.

We usually talk about legibility as a property of an interface, but in complex organizations it is just as much a property of the work itself. People need to see how a local decision affects the wider system, where authority actually sits, what history a constraint carries, and what another discipline is trying to protect when it pushes back on a seemingly obvious fix.

Without that visibility, change turns into a contest between partial views. With it, disagreement becomes useful because everyone is finally looking at the same system.

That experience is a big part of why I focus on collaborative surfaces. At Autodesk, a map of the services alone would have told us very little about the three customers who still depended on the computer under the desk. Someone had to be able to connect what was running on that machine to what those customers were doing.

Legibility cannot eliminate conflict, confer authority, or make every dependency negotiable. Its value is more practical. The organization gains a chance to understand what it is changing before asking customers to live with the result.

---

## Related Reading

- [Composing the Transition at Autodesk](/work/autodesk-composing-the-transition/) · Case study
- [Designing the Collaborative Surface](/writing/papers/designing-the-collaborative-surface/) · Paper
