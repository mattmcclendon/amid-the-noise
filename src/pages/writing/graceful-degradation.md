---
layout: "../../layouts/PublicationLayout.astro"
title: "Ten Days in Altus"
subtitle: "What an Oklahoma ice storm taught me about keeping a house warm."
description: "An ice storm left my parents without electricity for ten days. I keep coming back to the question Apollo 13’s crew faced. When we cannot keep everything running, what do we refuse to let stop?"
pubDate: "2027-03-23"
heroImage: "/images/writing/ten-days-in-altus.webp"
heroAlt: "An illustration of an unlit brick house beneath ice-coated power lines on a quiet Oklahoma street at dusk."
tags: ["Infrastructure", "Resilience", "Systems Design"]
tier: "tier-1"
---

About a decade ago, an ice storm knocked out power to my parents’ house in Altus, Oklahoma. They were without electricity for ten days.

Ten days is a surprisingly long time to discover how many apparently independent conveniences in a house depend on the same wire. Heat, refrigeration, lighting, communication, and much of the ordinary predictability of daily life suddenly become variations of the same problem.

Two weeks ago, I wrote about the danger of constructing an identity around a [*single point of failure*](/writing/single-point-of-failure/). An ice storm in southwestern Oklahoma demonstrated the engineering principle considerably more literally.

Much of our modern infrastructure was optimized around assumptions about continuity that are becoming increasingly difficult to maintain. The twentieth century rewarded concentration because it produced cheaper energy, faster logistics, tighter coordination, and lower operational costs. That model worked well until correlated failures became harder to contain. Wildfires now threaten transmission corridors, heat events strain regional grids, and a single disruption in a tightly coupled supply chain can ripple across continents within hours.

The problem is less technological fragility than architectural dependency. Engineers have designed redundancy and contingency measures for generations, yet those protections are increasingly tested by conditions outside their original assumptions.

Space engineering offers a particularly demanding application of those same resilience principles. A lunar habitat cannot simply go offline while waiting for repair crews, and a deep-space mission cannot depend on uninterrupted rescue capacity. When the margin for total failure is effectively zero, systems have to do more than prevent breakdowns. They have to preserve essential capability even after something breaks.

In systems design, we call this graceful degradation. When a system can no longer perform every function, it retains the ability to perform the ones that matter most.

[Apollo 13](https://ntrs.nasa.gov/citations/19710003598) provides an extraordinary example. Following the oxygen tank explosion, the crew powered down the command module to preserve the electrical capacity they would eventually need for reentry. The lunar module, designed to land two people on the Moon, became a lifeboat for three people trying to return to Earth. Almost everything the mission had originally been designed to accomplish was abandoned.

The crew came home.

That distinction is beginning to matter just as much on Earth. Imagine a neighborhood [microgrid](https://www.energy.gov/sites/prod/files/2020/08/f77/financing-microgrids.pdf#page=10) capable of disconnecting from a failing regional grid and operating temporarily on local generation and battery storage. There might not be enough electricity to run every appliance in every house, yet there could still be enough to maintain refrigeration, essential heating, communications, and medical equipment. A neighborhood operating at reduced capacity is having a very different emergency from a neighborhood operating at zero.

The interesting possibility is that humanity’s return to space may help us reconsider how we design infrastructure here on Earth. A lunar settlement will have to answer a question that increasingly matters to communities thousands of miles from any launchpad.

When we cannot keep everything running, what do we refuse to let stop?

I think about those ten days in Altus. I doubt my parents needed a perfectly functioning electrical grid.

They needed a warm house.

---

*I explore these decisions in the web paper [Graceful Degradation: Space Infrastructure, Civic Resilience, and the Governance of Failure](/writing/papers/graceful-degradation/).*
