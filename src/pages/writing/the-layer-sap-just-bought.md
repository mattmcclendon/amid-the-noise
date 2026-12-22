---
layout: "../../layouts/PublicationLayout.astro"
title: "The Layer SAP Just Bought"
subtitle: "What it took to get to the first query."
description: "At Dremio, the person evaluating the product often needed someone else to connect AWS. Working with the founder, I redesigned setup and cut the time from signup to a usable workspace by 75 percent."
pubDate: "2026-08-18"
revisionDate: "2026-12-22"
heroImage: "/images/writing/the-layer-sap-just-bought.webp"
heroAlt: "Black and bronze lines connect scattered data points and converge on a single node."
tags: ["Decision Systems", "Signal", "Systems"]
tier: "tier-1"
---

On July 6, [SAP completed its acquisition of Dremio](https://news.sap.com/2026/07/sap-completes-dremio-acquisition/).

When I joined Dremio in 2021 as a principal UX designer, we had an effective way of bringing a product evaluation to a dead stop. A data architect evaluating the product might know which data they wanted to query, yet get blocked right away because we were asking for AWS credentials controlled by someone else in the organization.

Working with Dremio’s founder, I redesigned that flow so the architect could set up a project, hand the administrator what was needed to connect AWS, and come back to find the project right where they left it. We cut the time from signup to a usable workspace by 75 percent.

In [*Moving the Edge at Dremio*](/work/dremio-enterprise-systems/), I wrote about how our three-person design team went from sorting out that onboarding snag to designing SQL authoring, versioning, and merge workflows in roughly six months. [*Before the Query Runs*](/writing/field-studies/dremio/) takes a closer look at how we divided that work across people with different permissions.

I also led the design of the tools that let an analyst look over a few rows of a table, read notes someone else had written about it, and trace where the data came from. That work is in [*Inspecting Data Before the Query*](/work/dremio/).

For a broader perspective on the problems we were working to solve, I would start with [*Designing Trust Inside Modern Data Infrastructure*](/writing/designing-trust-inside-modern-data-infrastructure/). It follows three Dremio customers, FactSet, NetApp, and TransUnion, through the decisions they made about which data they could trust and who should have access to it.
