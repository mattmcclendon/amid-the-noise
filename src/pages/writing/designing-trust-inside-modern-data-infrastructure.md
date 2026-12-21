---
layout: "../../layouts/PublicationLayout.astro"
title: "Designing Trust Inside Modern Data Infrastructure"
subtitle: "What three Dremio customers reveal about designing for trust."
contentType: "Field Study"
context: "Comparative field study"
description: "What FactSet, NetApp, and TransUnion taught me about designing for trust, from the time it takes to answer a question to deciding which data should travel at all."
pubDate: "2026-09-15"
heroImage: "/images/writing/designing-trust-inside-modern-data-infrastructure.webp"
heroAlt: "Abstract layered data structures resolving into clear pathways"
tags: ["FIELD STUDY", "DECISION SYSTEMS", "ENTERPRISE SYSTEMS"]
tier: "tier-1"
---

<link rel="stylesheet" href="/trust-study.css">

I developed my own informal classification of data scientists fairly early in my career. There were the elite and there was the Wild West. I could generally tell who belonged to which group without ever opening my mouth during a meeting.

The moment one of the elite started asking questions about the broader implications of what we were proposing, someone from the Wild West would shift in their seat and start talking about red tape.

I encountered both at CA Technologies during a period when enthusiasm for data science frequently translated into a fairly indiscriminate philosophy of collection. If we could capture something, we probably should. We could always figure out what to do with it later.

My responsibility in those conversations was largely the storytelling. I owned the experience we were designing, which meant I needed to explain what someone was trying to accomplish, what they needed to understand, and what information would help them make a decision. Occasionally, that meant asking for additional data.

Fortunately, I worked alongside some exceptionally talented data scientists who helped shape my respect for personally identifiable information (PII). They understood the depth and breadth of the problem we were solving, including the consequences of accumulating years of information that might eventually become available to somebody who had no business possessing it.

---

## How much information do you actually need?

That question became central to my work at Wells Fargo.

Some of the applications were fairly conventional interaction design problems. I needed a mortgage banker to understand why a system had reached a particular decision, examine the information that contributed to it, and potentially override that decision when circumstances warranted.

Other applications were considerably less obvious.

ATM fraud was something we spent a great deal of time examining. One of the more interesting challenges was determining how much we could understand about fraudulent activity without knowing the identity of the person against whom the fraud had been committed. That made the analysis considerably more difficult on occasion. We did it anyway.

Time of day, weather conditions, and the characteristics of individual banking locations could all contribute to our understanding of fraudulent activity. Suppose we discovered that outdoor ATMs in certain urban environments experienced a dramatic increase in fraud whenever it rained. The eventual product of all that sophisticated analysis might be a security guard standing outside in a poncho.

<figure class="trust-study">
<section><h3>Designing for data minimization</h3>Does weather correlate with reported fraud at exterior ATMs in urban environments?<table aria-label="Source record and analytical dataset"><thead>
<tr><th scope=col>Available field</th><th scope=col>Source value</th><th scope=col>Analytical dataset</th></tr></thead><tbody>
<tr class="off"><th scope=row>Customer name</th><td>Sample Customer</td><td>Excluded</td></tr>
<tr class="off"><th scope=row>Account number</th><td>•••• 4821</td><td>Excluded</td></tr>
<tr class="off"><th scope=row>Card number</th><td>•••• 0194</td><td>Excluded</td></tr>
<tr class="on"><th scope=row>Transaction time</th><td>21:43:17</td><td>21:00–22:00</td></tr>
<tr class="on"><th scope=row>Location type</th><td>Urban</td><td>Urban</td></tr>
<tr class="on"><th scope=row>ATM placement</th><td>Exterior</td><td>Exterior</td></tr>
<tr class="on"><th scope=row>Weather</th><td>Rain</td><td>Rain</td></tr>
<tr class="on"><th scope=row>Fraud reported</th><td>Yes</td><td>Yes</td></tr></tbody></table></section>
<figcaption>Figure 1. A simplified example of selecting and generalizing information for a specific analytical purpose. Synthetic data, independent of Wells Fargo’s production systems. Assessing relative fraud rates would also require corresponding transaction volumes.</figcaption>
</figure>

I particularly enjoyed that aspect of the work. Sometimes the most useful thing we could produce was a change in policy that required no additional software whatsoever.

---

## Designing the tools themselves

When I joined [Dremio](/writing/field-studies/dremio/), I was genuinely excited about the opportunity to incorporate some of what I had learned into the tools people used to discover, organize, query, and share enterprise data.

Looking back at three of Dremio’s customers, I am struck by how differently those responsibilities manifest themselves across industries.

---

## FactSet and the value of an uninterrupted thought

[FactSet](https://www.dremio.com/customers/factset/) provides financial information and analytical tools to investment professionals. Dremio documented a reduction in data access time from ten minutes to under thirty seconds for one of FactSet’s applications.

There is a meaningful difference between waiting ten minutes for an answer and waiting thirty seconds. At ten minutes, I have probably wandered off to do something else. At thirty seconds, I am still thinking about the question. I can change an assumption, examine an unexpected result, and pursue another line of inquiry while the original reasoning is still fresh.

Query performance is an interaction design consideration.

---

## NetApp and the limits of self-service

[NetApp](https://www.dremio.com/customers/netapp/) was working with enormous volumes of product telemetry used to support predictive maintenance and customer service. Dremio reported that queries previously requiring forty-five minutes could be completed in approximately two.

What interested me equally was the opportunity for people outside the data engineering organization to explore that information independently.

Self-service analytics becomes a fairly generous description of a product if someone still has to find an engineer to explain which dataset to use, what a particular field means, or whether the results can be trusted. A great deal of the design work inside a data platform involves making those relationships understandable to someone who did not build them.

---

## TransUnion and the responsibility of access

[TransUnion](https://www.dremio.com/customers/transunion/) brought me back to many of the questions I had encountered at Wells Fargo. Its use of Dremio involved providing access to information across a regulated, geographically distributed environment while maintaining complex permissions and entitlements.

I have long been uncomfortable with how casually our industry uses the word *anonymized*. Removing someone's name from a record offers limited reassurance when a combination of the remaining information can still establish who they are.

One of the most intellectually satisfying problems in data science, at least from my perspective, is determining precisely which information will give someone the insight they need while exposing as little about an individual as possible.

---

## A little farther upstream

I have become increasingly interested in the decisions made before information ever reaches an analyst's screen. It is one of the reasons I find [Fivetran](https://www.fivetran.com/) such a fascinating company.

Consider something as ordinary as configuring a connection between two enterprise data environments. Someone decides which tables and columns should be synchronized, which should be excluded, and which contain information requiring additional protection.

Fivetran also provides [controls for handling changes to the source schema](https://fivetran.com/docs/core-concepts/features/data-blocking-column-hashing/config). Administrators can determine how newly discovered tables and columns should be handled as the source evolves.

That last detail particularly interests me.

What happens when somebody adds a column containing sensitive personal information to a source database six months after the original connection was configured? Did the person establishing that connection understand what would happen under those circumstances? What would they reasonably expect the software to do?

<figure class="trust-study">
<section><small>DESIGN EXPLORATION · SIMULATED DATA<br>Retail Banking → Analytics Warehouse / <code>atm_transactions</code></small>
<h3>A new column requires your attention</h3>
<code>customer_email</code> was added after this connection was configured. It may contain personally identifiable information. The existing analysis does not require customer contact information.
<fieldset id=choices><legend>How should this column be handled?</legend>
<label><input type=radio name=mode value=Exclude checked> <b>Exclude</b> · Keep this column out of the destination.</label>
<label><input type=radio name=mode value=Hash> <b>Hash</b> · Replace each email with a consistent hash.</label>
<label><input type=radio name=mode value=Include> <b>Include</b> · Copy the original values after authorization.</label></fieldset>
<small id=sync>Approved columns continue syncing. The new column is on hold.</small>
<aside aria-live=polite><b id=heading>Destination preview</b>
<details><summary>5 approved columns · unchanged</summary><code>transaction_hour = 21<br>location_type = Urban<br>terminal_type = Exterior<br>weather_condition = Rain<br>fraud_reported = Yes</code></details>
<br><code id=value></code><div id=effect></div></aside>
<div id=approval hidden><label><input id=check type=checkbox> Simulate authorization for a separate purpose requiring this field.</label></div>
<button id=review>Review impact</button><button id=apply disabled>Apply decision</button><button id=reset>Reset</button>
<output id=log aria-live=polite></output></section>
<figcaption>Figure 2. An independent design exploration inspired by Fivetran’s schema change handling and column protection capabilities. The review workflow is illustrative and does not represent the current Fivetran interface or an engagement with the company.</figcaption>
</figure>

There are several design problems hiding inside that relatively small interaction. Who receives the notification? Who has sufficient authority to approve the change? How much information does that person need to make an informed decision? What happens to the rest of the synchronization process while somebody is deciding? What record of that decision will be available to the person investigating it two years later?

I could happily spend an afternoon working through the interaction design of that single decision.

I have spent a fair amount of my career designing experiences around the information available to people.

I would thoroughly enjoy spending the next part of it designing the experiences that determine how that information gets there.

<script defer src="/trust-study.js"></script>
