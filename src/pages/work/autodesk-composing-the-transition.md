---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Composing the Transition at Autodesk"
shortTitle: "Composing the Transition"
description: "As Autodesk introduced cloud services and consumable credits, I led a 10-person team designing a self-service account portal for licenses, user access, and credit purchases. I shifted delivery from a proposed single launch to four incremental releases. In benchmark testing, average license provisioning time fell from 5.5 hours to 33 minutes."
listingDescription: "Autodesk’s move into cloud services required an account portal that preserved existing licenses. I led a 10-person team, conducted customer research, and shifted delivery to four incremental releases. The portal brought licenses, user access, and credits together, cutting benchmark license provisioning time from 5.5 hours to 33 minutes."
company: "Autodesk"
role: "Senior Manager, User Experience"
timeframe: "2012–2013"
group: "selected-work"
order: 5
tags: ["Design Management", "Enterprise Systems", "Legacy Modernization", "Collaborative Systems"]
relatedContent:
- title: Transformation Without Amnesia
  href: /writing/designing-under-constraint-autodesk/
  type: Field study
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

We were building an account experience that could support Autodesk’s move from boxed desktop software toward cloud services, subscriptions, and consumable credits. Customers needed to manage the licenses they already held and buy credits under a business model Autodesk had not used before. The older services supporting their accounts had to keep working throughout that transition.

Years of product growth had left separate portals, entitlement rules, and ownership structures. Before we could decide which services to retire, we had to find what was still running and understand who depended on it.

I led a core team of ten: three information architects, three interaction designers, a visual designer, a user researcher, and two business analysts. Two of the information architects were senior practitioners with roughly 45 years of experience between them. While research and interaction design colleagues interviewed customers, the information architects mapped the systems and account relationships the portal needed to preserve.

---

## What CAD and BIM Managers Needed

When I arrived, the portal’s stated audience was “everyone.” We used customer interviews and card-sorting exercises to make that more specific. I traveled to Tokyo, Berlin, and Portland, OR, to conduct research; the wider team’s work also included Denver, Chicago, San Francisco, and Dubai.

The research clarified our primary users: CAD and BIM managers responsible for software access across their firms, alongside individuals managing their own licenses. Many of the managers were experienced architects or engineers who had taken on responsibility for administering pools of software seats.

Three findings shaped the work:

- **Administration was consuming time needed elsewhere.** Provisioning licenses and managing seats took time away from maintaining the shared standards, libraries, and practices those managers supported across their firms.
- **Software versions affected collaboration.** Teams working with outside firms had to coordinate compatible software releases and file formats. Managers needed to understand which versions a project required and keep their teams aligned.
- **Customers doubted promised improvements would arrive.** Years of frustration with the portal had made another large redesign difficult to take on faith. That finding would change how we planned the release.

---

## Finding Who Could Change What

The portal crossed product boundaries in a company where teams largely worked within their own verticals. I spent my first six weeks in one-on-ones with direct reports, peers, and stakeholders, learning what each group owned, what depended on its systems, and where my team needed another group’s participation to make a change.

Those conversations helped me build a network quickly. People sometimes assumed I had been at Autodesk for years. I loved the company’s work and also served as a docent at the Autodesk Gallery at One Market.

I encountered more resistance to new ideas there than in any other role. “We tried that before” came up often.

The program had executive attention. I had frequent calls with Carl Bass, Autodesk’s CEO at the time, and worked directly with Andrew Anagnost. Many of the services involved remained outside my team’s authority.

Even the portal’s address required an executive decision. My team owned `accounts.autodesk.com`, while another group used the singular `account.autodesk.com` for profile features. Moving the unified portal onto that address stalled over domain ownership until an EVP intervened. The profile experience moved to `profile.autodesk.com`, and `account.autodesk.com` became the home of the new account portal.

Mapping ownership alongside technical dependencies helped us locate disagreements. A question about what belonged on a page could lead to a decision about who controlled a service, how a subscription was defined, or which team would be responsible for changing it.

---

## Four Releases Instead of One

My executive sponsor initially wanted a single launch after a year of development. The interviews gave me a reason to question that plan: customers already doubted that the improvements we discussed would ship.

I recommended four incremental releases over roughly 14 months. The first took two months and focused on navigation, a visual refresh, and initial analytics instrumentation so customers would see meaningful improvements early.

Three subsequent four-month releases allowed us to work through deeper account and service dependencies. The later phases covered team management, directory integration, cloud subscriptions, and legacy-service retirement. Their order had to respect the systems still supporting active accounts.

Customer findings helped us decide which changes mattered first, while dependency mapping established when those changes could safely reach production.

---

## Making Collaboration Explicit

The release plan depended on design and engineering working together before decisions became difficult to change. In a June 2013 EIS all-hands presentation, I made specific commitments about that relationship: our UX team would include EIS colleagues in research readouts, involve them in brainstorming and vision work, and recognize success as shared work.

Those commitments made expectations about participation and credit explicit. Research needed to be available to the people making technical decisions, and their knowledge needed to influence the design while alternatives were still open.

The product benefited from that range of expertise. A visual designer recognized a common filtering pattern across separate product flows, allowing us to remove arbitrary differences without erasing meaningful distinctions. Architecture and engineering colleagues traced dependencies that affected release order. Support specialists helped us distinguish necessary business rules from workarounds customers had learned to tolerate.

My responsibility was to bring those contributions into decisions the whole team could examine, then keep the design and release plan consistent with what we learned.

---

## One Portal Across Existing Systems

We designed `account.autodesk.com` as the shared place where customers could manage licenses, assign user access, review cloud-credit usage, and purchase additional credits. Perpetual licenses, subscriptions, and consumable credits had to remain understandable within the same account experience.

The portal screens I presented in June 2013 show how we organized that work. Products and services brought seat counts and assigned users together with installation, download, and access actions. Usage reports showed credits consumed and remaining, with breakdowns by service and user. User management connected people to the products, services, and support benefits available to them.

<figure class="case-study-figure">
  <img src="/images/work/case-studies/autodesk-composing-the-transition/products-services-expanded.webp" alt="Archival Autodesk account portal showing free and subscription products and services, with the Green Building Studio description expanded in the list." width="1369" height="1342" loading="lazy" decoding="async" />
  <figcaption>Figure 1. Products and services in one account view. Expanding an entry kept its description alongside the other services and their access actions.</figcaption>
</figure>

<figure class="case-study-figure">
  <img src="/images/work/case-studies/autodesk-composing-the-transition/cloud-services-usage.webp" alt="Archival Cloud Services Usage screen showing an individual cloud-credit allowance, used and remaining credits, and a separate storage-capacity row." width="1369" height="1220" loading="lazy" decoding="async" />
  <figcaption>Figure 2. Cloud-service usage. The reporting area showed an individual user’s credit allocation and remaining balance alongside available storage.</figcaption>
</figure>

<figure class="case-study-figure">
  <img src="/images/work/case-studies/autodesk-composing-the-transition/user-management.webp" alt="Archival user-management screen with one record expanded to show assigned products, support benefits, a contract-manager role, and an Edit Access action. An existing red outline marks another user’s status indicator." width="1027" height="824" loading="lazy" decoding="async" />
  <figcaption>Figure 3. User management. The expanded record brought product and service assignments, support benefits, and the user’s contract role together, with an Edit Access action available from the list.</figcaption>
</figure>

A customer could work through those tasks without needing to identify which product group or licensing service maintained each record. Behind the interface, the information architecture work helped teams decide which services could be retired, which needed to be isolated, and which had to remain available until customers moved onto the new account model.

<figure class="case-study-figure case-study-figure--compact">
  <img src="/images/work/case-studies/autodesk-composing-the-transition/account-portal-model.svg" alt="Conceptual diagram: customers manage licenses and buy cloud credits through account.autodesk.com, which supports perpetual licenses, cloud subscriptions, and consumable credits." width="680" height="352" loading="lazy" decoding="async" />
  <figcaption>Figure 4. Conceptual view of the portal’s relationship to existing services. The account experience brought licenses, subscriptions, and credits together while the underlying systems continued to support active customers.</figcaption>
</figure>

---

## Outcome

Across four incremental releases over roughly 14 months, benchmark testing showed sharp reductions in the time required to administer software:

- **Average license provisioning time fell from 5.5 hours to 33 minutes.**
- **Average daily time managers spent in the portal fell from 6 hours to 75 minutes.**

Live customer telemetry arrived later in the rollout due to instrumentation issues, so early iterations relied heavily on direct customer feedback, which increased in volume and specificity as regular improvements shipped.

Internally, product, engineering, and support teams worked from a shared view of customer entitlements, and the inherited services gained a documented path to retirement. The CEO named our group a top-performing team, and I was named one of the top three leaders to watch in 2013.

The experience established a practice I carried into later enterprise work: trace the customer’s task through the services and owners it depends on before deciding what the interface should do. At Autodesk, that could mean following a license request through a product team’s entitlement rules, an unresolved ownership decision, or a production feature still running under someone’s desk.
