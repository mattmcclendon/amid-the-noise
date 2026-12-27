---
layout: "../../../layouts/PublicationLayout.astro"
title: "Modernizing Without Breaking Muscle Memory"
subtitle: "Expert workflows, in-canvas diagnostics, and early machine learning exploration in Cadence Virtuoso"
description: "Engineers using Cadence Virtuoso could work from memory until a constraint check sent them away from the layout and into a separate form. I helped define interaction standards across the Virtuoso tools and explored how to bring diagnostic information back to the circuit element an engineer was inspecting."
company: "Cadence Design Systems"
pubDate: "2015-06-15"
heroImage: "/images/writing/field-study-cadence.webp"
heroAlt: "Abstract semiconductor visualization with layered circuit structures and spatial design systems"
tags: ["Field Studies", "Complex Systems", "Enterprise Tooling", "Design Systems"]
---

Some of the engineers we worked with still preferred IC5141, an older version of Cadence Virtuoso. After years in the tool, they knew where to reach for the next command without looking. During an onsite research session at a Cadence office in Raleigh, North Carolina, I watched a circuit designer spend nearly an hour laying out a power loop by hand. He did that several times a week. He told us he liked doing it.

Checking a constraint asked something different of an engineer. The value they needed was in a separate form. The circuit element it described was back on the canvas. To verify one parameter, they had to remember where they had been looking, find the value in a nested dialog, then return to the layout and reconstruct the relationship between the value and the geometry.

As we worked on IC6, those observations helped me decide where a change to the interface could do some good. Moving a familiar command could interrupt a sequence an engineer had spent years mastering. Bringing a constraint value back to the element it described could spare that same engineer a trip through a dialog. A practiced user made both kinds of work look fluent. We had to pay attention to what that fluency was doing for them.

---

## What an Engineer Could Carry from One Tool to the Next

The Virtuoso product groups had developed different ways of working with UX. A team might bring us an individual screen to review, even when the interaction on that screen was one an engineer would encounter across several tools. A change that made sense within one product group could give an engineer another convention to learn elsewhere.

I helped define how the groups engaged with UX, authored Human Interface Guidelines, and worked with engineering teams to align our roadmaps. Overlays and embedded assistants gave the guidelines a practical test. Once an engineer learned how to inspect a selected element in one tool, how much of that knowledge would still serve them when they opened the next one?

That question gave teams something specific to review together. Two tools could expose different properties and still let an engineer reach for them in a familiar way.

<figure class="publication-figure">
  <img src="/images/writing/cadence-cross-tool-inspection.svg" width="626" height="279" alt="Two tools expose different properties through the same inspect gesture beside the selected element. Both follow shared Human Interface Guidelines." loading="lazy" />
  <figcaption><strong>Figure 1. Carrying an Inspection Habit Across Tools.</strong> Conceptual reconstruction of the shared inspection behavior.</figcaption>
</figure>

---

## Bringing the Constraint Back to the Canvas

Where a value appeared mattered because location was part of its meaning. An engineer checking a constraint needed to see which element it applied to and how that element related to the geometry around it. As designs extended across layers, there was more of that relationship to reconstruct after closing a form.

We explored three ways to keep diagnostic information attached to the work:

- **In-canvas glyphs** could mark the circuit element that needed attention. The indicator would hold its place while the engineer inspected the surrounding layout.
- **Contextual overlays** could reveal a constraint or parameter beside that marker. The engineer could read the value while the relevant geometry was still in view.
- **Selection-aware assistants** could keep a panel open during a longer investigation. Its contents would follow the current selection while the engineer continued working directly on the layout.

<figure class="publication-figure">
  <img src="/images/writing/cadence-constraint-in-context.svg" width="626" height="291" alt="Identical circuit geometry and a minimum spacing value appear in both panels. A detached form separates the value from the element on the left. A glyph anchors an overlay to that element on the right." loading="lazy" />
  <figcaption><strong>Figure 2. One Constraint, Two Ways to Inspect It.</strong> Reconstruction of the interaction models explored. Values are illustrative.</figcaption>
</figure>

The glyph and overlay did different jobs. A marker could tell an engineer where to look. The value beside it could help them decide whether anything needed to change. Keeping both in view mattered most at that moment of judgment, when the engineer wanted to inspect the circuit and still had a hand in the work.

---

## Exploring Machine Learning for Verification Errors

Verification logs raised a related question at a different scale. When similar errors appeared throughout a large log, how much inspection did an engineer have to do before they could recognize a recurring pattern?

We explored whether machine learning could group similar failures in verification logs and telemetry, or surface an anomaly worth investigating. The useful result we had in mind was a narrower place to begin looking. An engineer would still need to inspect the underlying errors, return to the relevant geometry, and decide whether the apparent pattern explained anything about the circuit. Any change to the layout would remain theirs to make.

<figure class="publication-figure">
  <img src="/images/writing/cadence-exploratory-verification.svg" width="626" height="352" alt="A proposed clustering step identifies a candidate pattern in verification logs and telemetry. The engineer checks the underlying errors alongside the layout and decides where to investigate." loading="lazy" />
  <figcaption><strong>Figure 3. Exploratory Model for Investigating Recurring Verification Errors.</strong></figcaption>
</figure>

I still think about that hour in Raleigh. Timing the power-loop task told me how long it took. Hearing the designer say he liked doing it by hand changed what I made of that hour. The constraint check gave us a more useful place to intervene. We could bring the engineer one piece of information at the point they needed it and leave the circuit in their hands.
