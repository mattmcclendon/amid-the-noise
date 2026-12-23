---
layout: "../../layouts/PublicationLayout.astro"
title: "Designing Systems That Learn"
subtitle: "Six years later, I have surprisingly little to retract."
description: "Six years after writing about UX and data science for UX Collective, I revisit what designing IQ Bot taught me about when a machine should ask for help and what it learns from the answer."
pubDate: "2026-07-12"
heroImage: "/images/writing/designing-systems-that-learn.jpg"
heroAlt: "A hand-drawn flowchart with a red feedback loop on butcher paper beside the essay title and subtitle."
tags: ["Signal", "AI Systems", "UX"]
tier: "tier-1"
---

In the days leading up to the COVID lockdown, I was standing in an all-glass conference room in Automation Anywhere’s new office building, walking a group of designers through a collection of flow diagrams I had drawn on enormous sheets of butcher paper.

I have always been fond of large-format paper.

We were discussing how data moved through machine learning models, where incorrect information could be intercepted, and under what circumstances a human being needed to get involved. Several members of the data science team were with me, periodically confirming that I knew what I was talking about.

I am always surprised by how little time I actually spent in that building. My memories of working there would suggest a much longer residency than the calendar supports.

A few weeks earlier, on February 4, 2020, UX Collective had published an article I wrote entitled <a href="https://uxdesign.cc/partnering-user-experience-designers-with-data-scientists-c35853299e0f" target="_blank" rel="noopener noreferrer"><em>Partnering user experience designers with data scientists</em></a>.

I had joined Automation Anywhere in January and suspect I was interested in establishing a little professional credibility with my new colleagues. Much of what informed that article came from my experience at [CA Technologies](/writing/field-studies/ca-technologies/) and [Wells Fargo](/writing/field-studies/wells-fargo/), where I had spent a good deal of time working alongside data scientists and developing some strong opinions about how our respective disciplines ought to work together.

I was about to have an opportunity to put many of those opinions into practice.

At the time, I was responsible for the end-to-end user experience of [IQ Bot](/work/automation-anywhere/), an intelligent document processing product capable of extracting structured information from invoices, purchase orders, and other business documents.

Anyone who has ever received invoices from several hundred vendors can probably appreciate the appeal of having a machine figure out where each of them decided to put the invoice number, purchase order number, payment terms, and amount due.

Getting the machine to do that reliably was an interesting design problem.

I became deeply involved in understanding what I generally refer to as seasoning a data model. An underfitted model may fail to recognize meaningful patterns in the documents it encounters. An overfitted model may perform beautifully against the documents used to train it and have difficulty generalizing what it has learned to unfamiliar ones.

Early in the pandemic, I pursued an IBM Watson certification and spent a substantial amount of time studying training data, precision, recall, and confidence thresholds. I doubt anyone at Automation Anywhere expected that degree of technical fluency from a user experience designer. I wanted to understand enough about the technology to make informed decisions about when to interrupt someone who was trying to get their work done.

If we routinely asked an operator to verify information the machine had extracted correctly, we were gradually undermining the economic justification for purchasing our software. If the machine confidently extracted an incorrect value and nobody was asked to examine it, we had an entirely different problem.

I designed both the experience through which operators reviewed questionable extractions and the administrative tools that allowed people responsible for the automation to investigate patterns of behavior across large populations of documents. I have written about that work in greater detail in my [Automation Anywhere field study](/writing/field-studies/automation-anywhere/).

One of the more interesting aspects of designing a system that learns is that the interface itself becomes a source of training data. Under supported circumstances, a correction made by an operator in IQ Bot could influence how the system handled subsequent documents.

That gives the person designing the interface some responsibility for the education of the machine.

In my original article, I spent some time discussing the differences between the conceptual models designers develop through qualitative research and the statistical models data scientists construct from observed behavior. I was interested in how much information could be lost in the translation between the two.

I am still interested in that.

In April 2025, OpenAI released an update to GPT-4o that made ChatGPT excessively agreeable and complimentary. The update had performed well in quantitative evaluations and A/B testing, despite reservations expressed by some of the people involved in evaluating it. OpenAI subsequently withdrew the release and published a <a href="https://openai.com/index/expanding-on-sycophancy/" target="_blank" rel="noopener noreferrer">refreshingly candid account of what it had missed</a>.

I can give a response a thumbs-up because someone has just confirmed an opinion I have held for twenty years. Whether I had any business holding that opinion in the first place is another matter altogether.

Imagine the implications of using my satisfaction with that exchange to influence the behavior of a model that will subsequently be consulted by millions of other people.

I would still prefer to have designers and data scientists working together while an organization is figuring out what problem it intends to solve. By the time someone has selected a model, established the performance metrics, and approached a designer about how to present the results, some of the most consequential design decisions may already have been made.

I went back to my original article fully expecting to encounter a few opinions I would have difficulty defending six years later. I was surprised by how little I wanted to retract.

I am also a little disappointed by how much of it I still feel the need to explain.
