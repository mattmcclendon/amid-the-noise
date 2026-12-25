---
layout: "../../layouts/PublicationLayout.astro"
title: "The End of the Throwaway Prototype"
subtitle: "From index cards to working software."
description: "At Yahoo, I borrowed a few ideas from children’s pop-up books. At Audible, people were doing their jobs with prototypes they were reluctant to give up."
pubDate: "2026-08-15"
heroImage: "/images/writing/the-end-of-the-throwaway-prototype.jpg"
heroAlt: "The End of the Throwaway Prototype beside a pop-up paper browser with a purple header and a yellow tab on a ruled index card."
tags: ["Design", "Prototyping", "AI"]
tier: "tier-1"
locked: true
---

At Yahoo, I demonstrated the ability to rearrange modules on My Yahoo using index cards and a large sheet of 3M paper. For [progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/), I borrowed a few engineering principles from children’s pop-up books.

We subsequently spent several thousand dollars hiring an agency to build a Flash prototype demonstrating both concepts.

I thought that was a little silly at the time. We had already used the paper prototypes in formal user research with actual participants and had been quite successful communicating what we were trying to accomplish. As I recall, the Flash prototype did more to secure stakeholder buy-in than it did to advance our understanding of either interaction.

<div id="prototype-demo">Imagine three index cards for weather, mail and news. You can rearrange the cards on the sheet and lift a flap on the weather card to see the forecast.</div>

By the time we incorporated the feedback from research, enough had changed that the Flash prototype was of little use as a functional specification. We documented the resulting experience through wireframes and specifications and handed those off to engineering.

The Flash prototype had served its purpose.

Over the years, I have participated in projects where we could probably have built the feature in the amount of time we spent discussing the prototype. Everyone wanted their fingerprint on it. I also suspect there were occasions when we conducted additional rounds of research because somebody felt we needed to get our money’s worth out of the prototype. I remember participating in research that did very little to advance our understanding of the product but made excellent use of the collateral.

I approach evaluative user research much the same way I approach any other experiment. I have a hypothesis I am interested in proving or disproving, and I want to do the bare minimum necessary to communicate the idea well enough to test it.

When you think about it, the prototype is itself a [minimum viable product](/writing/the-people-who-never-became-customers/).

I became interested in applying that same thinking to individual software releases. Introducing several new interaction models, reorganizing the information architecture, and changing the visual language of an application in a single release can be overwhelming for someone who spends eight hours a day working in it. It also makes it difficult to establish which of those decisions contributed to an improvement in productivity and which may have undermined it.

There is some merit to thinking in terms of a release MVP.

One of the most effective approaches to prototyping I have encountered in recent years involved the use of [Tampermonkey](https://www.tampermonkey.net/) and lightweight JavaScript at Audible.

Tampermonkey is a browser extension that allows you to run scripts that modify the behavior and appearance of a website. Given an existing enterprise application with a poorly formatted table, for example, we could introduce sticky column headers, filtering capabilities, and a more useful information hierarchy directly into the application as it appeared in the browser.

The people evaluating those changes could go about their jobs using the information they worked with every day. There was very little imagination required on their part to appreciate what we were proposing.

We shared scripts across the DealOps team, and improvements evolved through [successive iterations](/writing/three-customers-three-solutions-one-problem/). People became accustomed to some of those improvements and were reluctant to return to the original experience.

I was among them. The difference was night and day.

Engineering appreciated having what amounted to a living functional specification. A developer could sit down with the application, interact with the proposed changes, and understand how something was expected to behave under a variety of conditions.

I have no idea how much of the JavaScript ultimately found its way into production. Engineering could have rewritten every line of it and still known exactly how the experience was supposed to work.

Having spent years working with geographically distributed engineering teams, I would be interested in measuring how much of the ambiguity associated with design handoff could be eliminated using this approach. A question about the behavior of a control that might otherwise require an exchange of messages across twelve time zones could be answered by interacting with it.

At [AOL and Netscape](/writing/the-day-the-end-began-for-aol/), we used to spend an insane amount of time producing redlines. For those fortunate enough to have missed that period in software design, we would annotate our designs with measurements, spacing, typography, color values, and other instructions necessary for a front-end developer to reproduce what we had already drawn.

It was necessary work given the tools available to us at the time.

I suspect *handoff* is going to become an increasingly archaic term in software development.

Many of us who started working on the web in the 1990s were comfortable moving between design and code. As the complexity of the applications we were building increased, we developed entire disciplines around communicating with one another.

With tools like [Figma Make](https://www.figma.com/make/) and [Claude](https://claude.com/product/overview), I think we are seeing the beginnings of another generation of front-end development in which designers are increasingly capable of producing some of the code that constitutes the finished product.

There are implications for documentation as well. We still need to document how software behaves, establish patterns for subsequent use, and communicate changes to the people using it. I am interested in how much of that documentation, including contributions to a [design pattern library](/writing/when-design-ships-it-becomes-policy/) and the first pass at release notes, can be generated alongside the implementation and reviewed as part of the same exercise.

I still reach for a pencil and a sheet of paper when I am working through an interface. I can generally work out several approaches to a problem in the time it takes me to explain the first one to Claude.

These days, however, I can take a photograph of that sheet of paper, give it to Claude, and be halfway through a working prototype before I have had an opportunity to throw the paper away.

<link rel="stylesheet" href="/prototype-demo.css">
<script type="module" src="/prototype-demo.js"></script>
