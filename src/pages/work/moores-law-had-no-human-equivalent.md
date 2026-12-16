---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Moore’s Law Had No Human Equivalent"
description: "Exploring how machine learning could help semiconductor engineers manage the growing complexity of circuit design without compromising their confidence in the tools they depended on."
listingDescription: "Shrinking manufacturing geometries were producing chip verification logs faster than engineers could interpret them. I audited the Virtuoso suite and analyzed verification logs with the team to explore where machine learning could surface recurring failures. The concepts grouped related errors while preserving access to raw results and layout geometry, so engineers could spot exceptions without surrendering judgment."
company: "Cadence Design Systems"
role: "Director of User Experience"
timeframe: "2014–2016"
pubDate: "2026-04-25"
group: "selected-work"
order: 7
tags: ["Machine Learning", "Interaction Design", "Human-in-the-Loop", "Enterprise Systems"]
relatedContent:
- title: Modernizing Without Breaking Muscle Memory
  href: /writing/field-studies/cadence/
  type: Field study
- title: Designing Invisible Systems
  href: /writing/designing-invisible-systems/
  type: Essay
---

One of the things I learned at Cadence was that we were standing at the center of the rope in a game of tug-of-war between the foundries and the chip designers.

The foundries were continually advancing their ability to manufacture smaller, more densely populated circuits. The chip designers were looking for ways to take advantage of those advancements. Sitting between the two was an entire industry responsible for developing the software through which those ambitions could actually be realized.

I joined Cadence Design Systems in December 2014 as Director of User Experience. Earlier that year, Cadence had received [certification from TSMC for its 16-nanometer FinFET design tools](https://www.prnewswire.com/news-releases/cadence-digital-and-customanalog-tools-achieve-tsmc-v10-drm-certification-for-16nm-finfet-process-255323681.html), including several products within the Virtuoso suite. Work was already underway on 10-nanometer process technology.

Less than a year after I arrived, Cadence and imec would announce the [completion of the first 5-nanometer experimental test chip tapeout](https://www.prnewswire.com/news-releases/imec-and-cadence-complete-tapeout-of-first-5nm-test-chip-300155300.html).

We knew where the industry was headed. As manufacturing geometries continued to shrink, we expected the complexity of designing and verifying the resulting circuits to move in the opposite direction.

Moore’s Law had given the semiconductor industry a remarkably durable expectation of how quickly the number of transistors on an integrated circuit would increase.

There was no corresponding law governing how quickly a human being could understand the resulting complexity.

---

## The Center of the Rope

Before working at Cadence, I rarely thought about the relationship between the people who designed a chip and the people who manufactured it.

A foundry has to be able to manufacture a design consistently, across an enormous number of individual components, within the physical limitations of a particular manufacturing process. Those limitations find their way into the design environment through an extensive collection of rules governing what can be placed where, how close one element can be to another, and under what circumstances those relationships are permissible.

The chip designer has a different set of concerns. They may be trying to reduce power consumption, improve performance, accommodate additional functionality, or reduce the physical area occupied by a circuit. Frequently, an improvement in one area introduces a complication somewhere else.

Every advancement in manufacturing technology changes some portion of that negotiation.

Cadence developed the electronic design automation software through which much of it occurred. By the time a manufacturing constraint appeared on an engineer’s screen, a great deal of work had already gone into translating a physical limitation into something the software could represent, evaluate, and communicate.

That last part was of particular interest to me.

An engineer could be working in a two-dimensional representation of a structure whose physical relationships extended through multiple layers. As semiconductor technology advanced, the relationships we needed to communicate were becoming increasingly difficult to represent within the conventions of the existing design environment.

We had to find ways to extend those conventions while accounting for the investment our customers had already made in learning them.

---

## How Much More Could We Ask an Engineer to Hold in Their Head?

Virtuoso was an established product with a deeply experienced customer base. Some of the engineers using it had spent a substantial portion of their professional lives developing an understanding of both the software and the underlying discipline.

Much of what made them productive was difficult to appreciate by looking at a screenshot.

During a research session in Raleigh, I watched a circuit designer spend nearly an hour laying out a power loop by hand. He performed that task several times a week. When we discussed it, he told us he enjoyed doing it.

I wrote about that experience in [Modernizing Without Breaking Muscle Memory](/writing/field-studies/cadence/). It complicated some of my assumptions about where improvements to the software might be most valuable.

The amount of time someone spent doing something was relatively easy to measure. Understanding what they were accomplishing with that time required a better understanding of their work.

That distinction became important as my attention shifted toward machine learning.

We knew that the volume of information available to an engineer was going to continue to grow. We also knew that much of the value of an experienced engineer resided in their ability to recognize relationships within that information.

I was interested in whether we could help them recognize some of those relationships earlier.

---

## Looking Through the Error Logs

I spent a lot of time at Cadence going through verification logs with the team. We were looking for places where machine learning might give us a foothold in the product.

A verification log is an interesting artifact from a design perspective. It represents work the software has already performed on behalf of the engineer. Depending on what is being evaluated, the software can examine an enormous number of relationships within a design and identify conditions that warrant further investigation. Having identified those conditions, the software returns them to a human being.

Somewhere between receiving that information and deciding what to do about it, the engineer has to establish whether individual failures are related, whether a condition has occurred elsewhere, and whether addressing one underlying problem might resolve several of the errors being reported.

Consider a design in which a particular structure has been repeated throughout a circuit. A problem with that structure could produce hundreds of individual verification errors. An engineer familiar with the design might recognize the relationship after examining a handful of them.

Could we help them arrive at that recognition sooner?

Machine learning presented an opportunity to explore similarities across reported failures, identify recurring patterns, and call attention to conditions that departed from what the system had previously encountered.

There was also a more conventional software design question buried in that work. If a relationship could be established reliably through an existing rule, a query, or a straightforward change to the way information was organized, what would we gain by introducing machine learning?

The interesting opportunities were the ones where the relationship itself was difficult to articulate in advance.

<figure class="case-study-figure">
  <img src="/images/work/case-studies/cadence-patterns.svg" width="800" height="400" loading="lazy" decoding="async" alt="Sample spacing errors map to three copies of the same layout cell. A fourth error has a different geometry." />
  <figcaption><strong>Figure 1. From Verification Failures to a Possible Shared Cause.</strong> Conceptual reconstruction showing individual verification results, candidate groupings, and their relationship to repeated structures within a circuit layout.</figcaption>
</figure>

---

## The Cost of Being Wrong

One of my concerns was how easily we could undermine confidence in the product while attempting to improve it.

An engineer using a rule-based verification tool has a reasonable expectation that, given the same design, the same rules, and the same conditions, the software will produce a consistent result. We were exploring the introduction of capabilities whose usefulness would depend on how successfully they could infer relationships from available information.

Those two things could occupy the same interface.

The software might establish with certainty that two elements violated a minimum spacing requirement. Its assessment that several hundred similar violations shared a common cause would carry a different degree of certainty. How would an engineer know where one determination ended and the other began?

Imagine that the software identifies 400 errors as potentially related. If the relationship holds, we may have saved the engineer some real investigative work.

What happens if it holds for all but three of them?

From a user interface perspective, there is an obvious appeal to collapsing 400 individual errors into a single item requiring attention. The screen becomes easier to read, the list becomes more manageable, and the apparent workload drops almost immediately.

We may also have just buried the three errors that require an entirely different investigation.

I could imagine an engineer appreciating the ability to inspect a group of related failures, move between their locations in the layout, and examine the characteristics that caused the software to associate them. The usefulness of that grouping would depend, in part, on how easily the engineer could discover an exception to it.

That meant preserving access to the individual verification results, the physical geometry associated with each failure, and the basis for the suggested relationship. Ideally, the engineer could examine all three without having to reconstruct the investigation somewhere else in the application.

<figure class="case-study-figure">
  <img src="/images/work/case-studies/cadence-inspection.svg" width="800" height="400" loading="lazy" decoding="async" alt="A suggested group of 400 errors remains visible beside log entry 184 and a diagram of its 32 nm gap against a 40 nm minimum." />
  <figcaption><strong>Figure 2. Inspecting a Machine-Generated Association.</strong> Conceptual reconstruction showing a suggested grouping of verification failures alongside an original log entry and its corresponding circuit geometry. The engineer can inspect an individual result while retaining the context of the larger group.</figcaption>
</figure>

---

## Where the Intelligence Belonged

There were several places within that investigation where we could potentially introduce assistance. We could help an engineer recognize a recurring condition, locate similar failures elsewhere in a design, or identify an unusual result that might otherwise be difficult to distinguish in a lengthy report.

Each presented a slightly different relationship between the engineer and the software.

Grouping errors would influence how someone organized an investigation. Calling attention to an anomaly would influence where they directed their attention. Suggesting a probable cause would begin to influence their interpretation of what had happened.

By the time the software recommended a corrective action, it would be participating in an engineering decision.

Looking back, I find the distance between those capabilities interesting. They might occupy very little additional space on a screen. The amount of confidence we would be asking someone to place in the software would change substantially.

Our work was exploratory. My contribution was in examining the existing engineering workflows, investigating where machine learning might provide meaningful assistance, and considering how those capabilities could be introduced into a product whose users depended on the reliability of its results.

I left Cadence in 2016. I cannot tell you how much time an engineer ultimately saved as a result of those explorations. I can tell you that the experience changed the way I approached the design of intelligent systems.

I had arrived at Cadence thinking about how we might accommodate the increasing complexity of semiconductor design. I left with a much greater appreciation for the complexity we could introduce ourselves.

Every relationship the software inferred would give the engineer something else to evaluate. Under the right circumstances, that evaluation could require far less work than discovering the relationship independently.

Under the wrong circumstances, we would have given an engineer two problems to investigate.

The circuit, and our interpretation of it.
