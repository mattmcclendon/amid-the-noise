---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Composing the Transition at Autodesk"
shortTitle: "Composing the Transition"
description: "As Autodesk introduced cloud services and consumable credits, I led the design of a self-service account portal where customers could manage licenses and buy credits. Delivering that experience required bringing product teams together and connecting the legacy systems that still supported existing accounts."
company: "Autodesk"
role: "Design & Development Lead"
timeframe: "2012"
group: "selected-work"
order: 5
tags: ["Design Management", "Enterprise Systems", "Legacy Modernization", "Collaborative Systems"]
relatedContent:
- title: Designing Invisible Systems
  href: /writing/designing-invisible-systems/
  type: Essay
- title: Designing the Collaborative Surface
  href: /writing/papers/designing-the-collaborative-surface/
  type: Paper
---

---

## The System We Inherited

Early in the project, we unplugged an old desktop computer tower sitting under one of my designers’ desks. A few days later, one of roughly three customers who still used a rarely touched portal feature reported an outage. That was how we discovered that the computer under the desk was running a live production feature.

We were working on Autodesk’s transition from boxed desktop software toward an account experience that could support cloud services, subscriptions, and consumable credits. Customers needed a way to manage their existing licenses and purchase credits under a business model Autodesk had not used before. The systems supporting those transactions had accumulated over years of product growth.

Different teams had built separate portals, licensing rules, and ownership structures. Each addressed a particular product or operational need, but no single group held a complete picture of how they fit together. Before we could establish a retirement plan for older services, we had to discover what was still running and who depended on it.

I had two senior information architects on the project, with roughly 45 years of experience between them, mapping the different systems the portal needed to bring together. Their work clarified the account and entitlement relationships the portal had to preserve, even as we changed how customers encountered them.

---

## Finding Who Could Change What

The organizational boundaries were as consequential as the technical ones. Autodesk operated in distinct product silos, and partnerships across those boundaries were uncommon. A unified account portal needed participation from teams that had largely developed their own ways of managing customers and licenses.

I spent my first six weeks in one-on-ones with my new direct reports, peers, and stakeholders across the company. Those conversations helped me understand what each group owned, what depended on their systems, and which decisions my team could influence without having formal authority over the systems involved.

Even the address of the new portal required an ownership decision. My team controlled `profile.autodesk.com`, while another group controlled `account.autodesk.com`. Moving from a narrow profile page to a full account experience brought that boundary straight into the project. The group holding the account domain was unwilling to relinquish it, and progress stalled until an EVP stepped in to make the call.

As we mapped decision ownership alongside the systems themselves, disagreements became easier to locate. A debate about what belonged on a page could turn out to be a dispute over who controlled a service, how a subscription was defined, or which team would carry the consequences of changing it.

---

## Working Across Disciplines

With a clearer view of the systems and their owners, we could bring different kinds of expertise into the same decisions. The information architects’ mapping helped establish the scope, while design, architecture, engineering, and support examined how the shared account experience would work.

Several contributions changed the direction of the product:

- **A common filtering pattern.** A visual designer compared filtering flows across products and recognized an underlying interaction pattern. We could remove arbitrary differences between screens while preserving distinctions that mattered to the products.
- **Dependencies that affected sequencing.** A system architect traced relationships between services, exposing buried business rules and changes that could affect unrelated systems if we introduced them in the wrong order.
- **Operational knowledge from support.** Support and customer-facing specialists helped distinguish complexity the business required from friction customers had learned to tolerate. Engineering clarified which services could change directly and which needed to remain available during the transition.

My responsibility was to bring those contributions into the shared design so that a decision made from one perspective could be examined from the others before it became difficult to change.

We also used Myers-Briggs as a provisional shorthand for discussing communication preferences. It helped people talk about differences such as needing time to synthesize or working through an idea aloud, without treating those labels as fixed descriptions of a person.

---

## One Portal Across Existing Systems

We designed `account.autodesk.com` as the shared place where customers could manage licenses, assign user access, and purchase cloud credits. The experience had to accommodate perpetual licenses alongside cloud subscriptions and consumable credits, while the systems behind those offerings continued to operate.

That coexistence shaped the design. A customer needed to understand what they held and what they could purchase without having to understand which product group or licensing service maintained the underlying record.

<figure class="case-study-figure case-study-figure--compact">
  <img src="/images/work/case-studies/autodesk-composing-the-transition/account-portal-model.svg" alt="Conceptual diagram: customers manage licenses and buy cloud credits through account.autodesk.com, which supports perpetual licenses, cloud subscriptions, and consumable credits." width="680" height="466" loading="lazy" decoding="async" />
  <figcaption>Figure 1. Conceptual view of the account portal. Customers could manage licenses and buy cloud credits through one experience while existing licensing services continued to support their accounts.</figcaption>
</figure>

The portal gave us a way to introduce the new account experience while working through the older services behind it. The mapping helped teams decide which services could be retired, which needed to be isolated, and which had to remain running until customers moved onto the new entitlement model.

The customer experience and the retirement plan depended on that mapping work. We needed enough knowledge to simplify the account experience while preserving the relationships that kept existing licenses usable.

---

## Outcome

We delivered a self-service portal where customers could manage their software licenses and purchase credits for cloud services, making Autodesk’s new credit model usable alongside the perpetual licenses customers already held.

The six weeks invested in relationships helped architectural and product decisions move across organizational boundaries. Product, engineering, and support teams worked from a shared view of customer entitlements, and the legacy services gained a documented path to retirement.

The CEO named our group a top-performing team, and I was named one of the top three leaders to watch in 2013.

The experience established a practice I carried into later enterprise work: trace the customer’s task through the services and owners it depends on before deciding what the interface should do. At Autodesk, that meant understanding everything from product-level licensing rules to a production feature still running under someone’s desk.
