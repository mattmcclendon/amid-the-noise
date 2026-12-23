---
layout: "../../layouts/PublicationLayout.astro"
title: "When Design Ships, It Becomes Policy"
subtitle: "The responsibility that comes with designing at speed."
description: "I can make a field required in seconds. Who gets to decide how many hours other people will spend filling it out?"
pubDate: "2026-05-14"
heroImage: "/images/writing/design-ships-policy-asterisk.jpg"
heroAlt: "A red three-dimensional asterisk, the symbol for a required field, beside the essay title and subtitle."
tags: ["Signal", "Systems Thinking", "UX"]
tier: "tier-1"
---

One of the advantages of having spent [three decades designing software](/writing/designing-invisible-systems/) is that I can become productive in an unfamiliar organization relatively quickly and with very little direction.

Give me access to the design system, the product, and whatever documentation is available, and I will generally make my way through most of it independently. I experiment with the things I don't quite understand, identify the people who can answer the questions I cannot resolve on my own, and get on with the business of designing software.

I have recently had opportunities to work with <a href="https://www.erinzingre.com/projects/meridian-marketing-efforts" target="_blank" rel="noopener noreferrer">Amazon’s Meridian design system</a> and experiment with <a href="https://help.figma.com/hc/en-us/articles/39241689698839-Get-started-with-Make-kits" target="_blank" rel="noopener noreferrer">Figma Make</a>. What has changed substantially is how quickly I can translate that familiarity into functioning software. I can point an AI agent at a design system and have a working interface in front of me in a matter of minutes.

What has changed very little is my responsibility for understanding the consequences of what I build.

For much of my professional life, a great deal happened between my completing a design and someone actually using the software. Engineers interpreted specifications, questioned assumptions, identified technical dependencies, and negotiated with me over what we could accomplish within the time available. Quality assurance teams had a delightful habit of discovering circumstances under which something I thought I had thoroughly considered would fail.

I have spent a good portion of my career trying to make that process more efficient. I am beginning to appreciate how much protection some of its inefficiencies afforded me.

Consider something as mundane as making a field required.

An organization has accumulated several hundred thousand digital assets that its employees have <a href="https://www.jmollet.com/amazon-journeys" target="_blank" rel="noopener noreferrer">difficulty locating</a> because the people uploading them have been inconsistent about supplying descriptive information. The design system already accommodates required fields, validation, error messaging, and the ability to prevent someone from proceeding until the necessary information has been supplied.

I could have a working solution to that problem in front of you before we finished discussing it.

I would still like to know whether the person uploading the asset possesses the information I have just made a condition of employment for the afternoon. Does that information exist at the time the asset is created? Is someone in another department responsible for supplying it? What happens when an employee needs to upload several hundred assets at once? Are we confident enough in the value of the information to justify the expense of collecting it?

There is also the matter of what people will put into a required field when they have absolutely no idea what the answer is. Anyone who has spent much time examining enterprise data has probably developed an appreciation for the versatility of *N/A*.

Somewhere in the process of improving search, I have established a new operational requirement for everyone responsible for contributing to the repository.

Every component on the screen could be used exactly as specified in the design system.

We tend to think of corporate policy as something written by people in legal, compliance, or operations. I have spent much of my career implementing policy through software, including policies that nobody had ever formally articulated. What information you are required to provide, what you are permitted to see, [whose approval you need](/writing/even-the-enterprise-has-down-days/), and what you can do when something goes wrong are all decisions somebody made about how an organization operates. For many people, the software is the only expression of those policies they will ever encounter.

One of the things I have always valued about [working with experienced engineers](/writing/papers/designing-the-collaborative-surface/) is their familiarity with the accumulated peculiarities of a product. Someone who has spent six years maintaining an application can frequently explain in thirty seconds why an apparently ridiculous accommodation exists. There is a decent chance they were involved in putting it there.

I have no desire to surrender access to that conversation simply because I have acquired the ability to implement a solution without their assistance.

There were also plenty of occasions when the distance between design and implementation worked against us. Requirements were misunderstood, interactions were simplified to accommodate delivery schedules, and decisions made during development occasionally came as a complete surprise to the person who designed the experience. I thoroughly enjoy being able to work directly with a functioning interface and eliminate some of that interpretation.

I see an equally valuable application for AI in the work that precedes implementation. Given access to the appropriate documentation, research, support histories, and operational data, I want to know what exceptions we have encountered previously, how frequently they occur, and what accommodations we have already made for them. That information could materially influence my decision to require the field in the first place.

The ability to generate working software quickly also gives us an opportunity to put competing approaches in front of the people who will have to live with them while we are still relatively inexpensive to persuade.

From a design leadership standpoint, I am far more concerned with [how we distribute decision authority](/writing/the-moment-a-data-model-touches-money/) than I am with how quickly we can generate interfaces. If we eliminate three opportunities for someone to challenge a consequential decision during development, we had better understand where that scrutiny is going to occur instead. The fact that I can implement a decision independently does very little to establish that I should have the authority to make it independently.

I can make a field required in a matter of seconds.

I would be interested in knowing how many hours of somebody else's life I just committed to filling it out.
