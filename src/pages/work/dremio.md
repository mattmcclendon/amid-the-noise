---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Inspecting Data Before the Query"
shortTitle: "Inspecting Data Before the Query"
description: "At Dremio, finding a table did not tell an analyst what it represented or whether it was appropriate for their work. I led UX strategy across dataset previews, documentation, permissions, and lineage, helping practitioners inspect that context before building analysis on top of it."
listingDescription: "At Dremio, finding a table did not explain what its rows represented or whether it suited an analyst’s question. I led UX strategy across dataset previews, documentation, permissions, and lineage, helping practitioners inspect meaning, structure, and dependencies before building analysis on top of the data."
company: "Dremio"
role: "Principal UX Designer"
timeframe: "2021–2022"
group: "selected-work"
order: 20
tags: ["Enterprise UX", "Data Systems", "Workflow Architecture", "Data Governance"]
relatedContent:
- title: Before the Query Runs
  href: /writing/field-studies/dremio/
  type: Field study
- title: Moving the Edge at Dremio
  href: /work/dremio-enterprise-systems/
  type: Case study
---

---

## When a Table Name Wasn’t Enough

An analyst could find a dataset in Dremio’s catalog and still need a data engineer to explain what its rows represented, how it had been prepared, or whether another team already maintained a view suited to the same question.

Dremio brought together data from object storage, cloud warehouses, and relational databases. Analysts needed ways to explore that data without filing a ticket for every question. Data engineering and governance teams needed to preserve permissions, established business definitions, and the dependencies supporting existing reports and applications.

The difficulty was deciding what to use once the data was available. A familiar table name could conceal an unfamiliar structure. A dataset might contain the right fields but apply a different definition of a business metric. Access to a view did not necessarily give someone visibility into everything behind it.

I focused on the information practitioners needed while making that choice: what a dataset contained, how it had been prepared, and what they were permitted to inspect or query.

---

## Distinguishing Source Tables from Business Views

Dremio’s dataset model included both **Physical Datasets**, representing tables or files in connected sources, and **Virtual Datasets**, saved SQL views derived from those sources or other views. Shared **Spaces** organized virtual datasets around a department, project, or business purpose.

Those distinctions mattered to the person choosing a dataset. A physical table might expose the source records an engineer needed to investigate. A prepared business view could already contain the joins, filters, and definitions an analyst needed for reporting.

I worked on making that relationship easier to follow as practitioners browsed and selected data. Organizing prepared views into recognizable Spaces gave analysts a route to work other teams had already done, while preserving access to source datasets for people who needed it.

A Space’s location and name supplied context, but evaluating a dataset still required inspecting its contents and documentation. The browsing experience needed to lead naturally into that closer examination.

---

## Keeping Context with the Preview

Once someone opened a dataset, I wanted them to be able to examine its structure and meaning together.

The preview exposed sample rows and column types. Alongside that inspection, **Wikis** provided Markdown documentation about the dataset, while **Tags** helped identify subjects, domains, or sensitivity labels. A Wiki could explain what one row represented, how a metric was defined, or what a practitioner needed to know before using the data.

Bringing those details into the dataset workflow connected the technical structure to its intended use. Someone could compare a column name with its definition and inspect sample values while deciding whether the dataset answered their question.

Acceleration information served a different purpose. **Reflections**, Dremio’s precomputed representations of data, could improve query performance. Showing their status helped practitioners understand what acceleration was available, while the query planner determined whether a particular query could use it. An available Reflection did not establish that the dataset’s business definitions were appropriate for the analysis.

<figure class="case-study-figure case-study-figure--inspection">
  <img src="/images/work/case-studies/dremio-inspecting-data/dataset-inspection.svg" alt="Conceptual dataset inspection view for monthly revenue, showing its Space path, documentation, topic tags, separate Reflection availability, column types, and illustrative sample rows." width="440" height="640" loading="lazy" decoding="async">
  <figcaption>Figure 1. Conceptual reconstruction of the dataset inspection workflow. The dataset path, column structure, sample rows, documentation, tags, and acceleration information answer different questions about how the data can be used.</figcaption>
</figure>

---

## Showing Dependencies Within Permission Limits

Inspecting a dataset also meant understanding its relationships. An analyst might need to trace where its values came from. Someone considering a change needed to see which other views depended on it.

The lineage graph placed upstream sources and parent datasets to the left of the selected dataset, with downstream child datasets to the right. That arrangement helped practitioners follow the work already embedded in a view and examine the consequences of changing it.

Visibility depended on the user’s privileges for each related dataset. With `SELECT`, a practitioner could see the permitted dataset and its relationships. With `READ METADATA` alone, they could inspect limited structural information without gaining access to the data itself. Datasets for which they held neither privilege remained absent from the graph.

The design problem was making those relationships useful within the visibility the system permitted. Access to the selected dataset could not be presented as blanket access to every source or view connected to it.

<figure class="case-study-figure case-study-figure--inspection">
  <img src="/images/work/case-studies/dremio-inspecting-data/lineage-visibility.svg" alt="Three conceptual lineage views with the same selected dataset and authorized downstream view. SELECT shows the permitted parent dataset, READ METADATA shows limited parent information, and neither privilege omits the parent and its connector." width="440" height="640" loading="lazy" decoding="async">
  <figcaption>Figure 2. Conceptual comparison of lineage visibility as privileges on a related dataset change. Query access, metadata access, and no access produce different views of the relationship. A dataset without either required privilege is omitted.</figcaption>
</figure>

---

## Working Within the Existing Platform

These workflows had to operate across large datasets and established customer pipelines. Improving inspection could not require practitioners to load an entire dataset, disrupt existing analysis, or bypass the permissions administrators had configured.

The product also served people with different levels of technical fluency. Analysts needed enough context to choose a dataset without reconstructing its history themselves. Engineers still needed direct access to source tables, SQL, and detailed metadata.

I kept those needs connected through the dataset workflow. Practitioners could begin with a preview and documentation, then examine definitions or dependencies when the question required more detail. The available information and actions continued to follow the platform’s access rules.

---

## Outcome

The resulting workflows gave practitioners a clearer basis for choosing data. They could inspect its structure, read documented definitions, and trace the dependencies visible to them before writing queries or building reports.

That brought routine inspection into the product and made questions requiring engineering help more specific. A practitioner could point to a column, a definition, or a dependency instead of asking someone else to validate the dataset on their behalf.

The work made it easier to choose a dataset for a particular purpose and recognize when that choice still needed a conversation.
