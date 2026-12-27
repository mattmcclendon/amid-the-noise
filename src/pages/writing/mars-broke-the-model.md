---
layout: "../../layouts/PublicationLayout.astro"
title: "Mars Broke the Model"
subtitle: "Kepler, AI governance, and the discipline of observing reality honestly."
description: "A reflection on Johannes Kepler, orbital mechanics, and why trustworthy systems require humility before observed reality."
pubDate: "2027-03-07"
heroImage: "/images/writing/mars-broke-the-model.webp"
heroAlt: "Abstract editorial illustration inspired by orbital mechanics, AI governance, and observational systems thinking."
tags: ["AI", "GOVERNANCE", "SYSTEMS"]
tier: "tier-1"
---

Johannes Kepler had a problem with [eight arcminutes](https://faculty.fiu.edu/~simpsonc/universe10e_lecture_chap4_jan2015.pdf#page=18).

Eight sixtieths of a degree. Roughly a quarter of the apparent diameter of the full moon. Working with extraordinarily precise astronomical observations collected by Tycho Brahe, Kepler had developed a mathematical model of Mars that came remarkably close to explaining what astronomers observed in the sky.

Remarkably close was the problem.

Eight arcminutes separated the model’s predictions from the observed position of Mars. The discrepancy was small enough to rationalize, yet larger than the observational uncertainty Kepler was prepared to accept.

Kepler was hardly an impartial observer of this particular problem. He had spent years trying to understand the universe through geometric harmony, even attempting to explain planetary arrangements through [nested Platonic solids](https://plato.stanford.edu/entries/kepler/). He had theological, philosophical, and mathematical reasons to want the heavens to behave beautifully.

Mars was under no obligation to accommodate him.

Instead of forcing the observations to fit inherited theory, Kepler reshaped the theory until it matched observed behavior honestly. After years of calculations, Kepler arrived at an elliptical orbit for Mars, mathematically elegant in its own right. He hadn’t abandoned elegance altogether. He had abandoned his assumptions about what elegance was supposed to look like.

I keep coming back to that discipline because modern AI governance runs into the exact same temptation: the desire to preserve beautiful models even after reality begins exposing their weaknesses. Organizations love circles. Clean diagrams, neat ethical frameworks, simple oversight models, predictable taxonomies, confident positioning language.

I encountered a version of this problem while designing intelligent document processing workflows at Automation Anywhere, which I wrote about in [*Auditing Confident Mistakes*](/work/automation-anywhere/). An AI model could extract a value from an invoice, assign it a high confidence score, and send it downstream without requiring human intervention. If the supplier had changed the layout of the invoice, however, the model could confidently extract the wrong value.

The more interesting governance problem was how anyone would discover the mistake. The documents most likely to receive human attention were the ones the system already knew it was uncertain about. The confident mistakes could pass through without anyone looking at them.

If the model’s own confidence determines which results receive human scrutiny, how do you discover the mistakes it makes with confidence?

That was part of the reason I designed a separate administrative view alongside the operator validation queue. Administrators needed to investigate records that had already passed the system’s checks, compare extracted values against the original documents, and determine whether a discrepancy represented an isolated mistake or a recurring problem across an entire supplier’s invoices.

The distinction was important. Straight-through processing told us how much work the system completed without human intervention. It didn't tell us how much of that work was correct.

At first, institutions tend to treat these moments as anomalies: temporary deviations, implementation failures, public relations problems, outliers. Kepler understood something much more uncomfortable. Anomalies are sometimes evidence that the model itself is incomplete.

That mindset takes humility, especially because elegant systems create emotional attachment. People build careers around them, companies build valuations around them, and governments build policies around them. Once enough institutional momentum accumulates, correcting the model starts to feel psychologically threatening, even when the evidence is undeniable.

AI governance sits squarely inside that tension. There is enormous pressure to build stable narratives around systems that remain probabilistic, adaptive, and only partially understood. Companies want reassurance, regulators want definitional clarity, investors want predictability, and users want confidence.

That doesn't make governance impossible; it means governance has to stay observational rather than ideological. Someone has to examine the transactions the model considers successful. Someone has to compare the output against an independent source of evidence. Someone has to possess both the authority and the institutional protection to say that an apparently healthy system is producing unacceptable results.

I spend considerably less time these days wondering whether an AI system is capable of making mistakes.

I want to know who is looking for the eight arcminutes.
