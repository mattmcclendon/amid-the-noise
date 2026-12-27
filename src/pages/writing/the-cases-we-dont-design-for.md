---
layout: "../../layouts/PublicationLayout.astro"
title: "The Cases We Don’t Design For"
subtitle: "What happens when a person no longer fits the model."
description: "Modern systems excel at handling ordinary cases. The challenge begins when a person arrives carrying circumstances that do not fit neatly into a category."
pubDate: "2027-06-03"
heroImage: "/images/writing/the-cases-we-dont-design-for.webp"
heroAlt: "Rows of filing cabinets with a single drawer left open"
tags: ["Systems", "Governance", "Technology", "Society"]
tier: "tier-1"
---

I spent part of this week talking about stores that no longer exist. Foley’s, Fresh Choice, Robinsons-May, and the old Valley Fair before the expansions, before the luxury wing, before the place became something closer to a destination than a mall.

At first it felt like nostalgia. I remembered my first Foley’s credit card. I remembered shopping at Cottonwood Mall in Albuquerque. I remembered the Fresh Choice that occupied a corner of Valley Fair for only a short time before closing, leaving its sign hanging on the back of the building for years afterward.

The conversation drifted from department stores to online shopping, from online shopping to package delivery, and eventually to something I had not expected to miss about department stores.

Judgment.

The old department stores were not better because they sold better shirts. Most of them probably did not. What I occasionally miss is the existence of somebody who could look at a receipt, listen to a mildly complicated explanation, disappear into a back office for several minutes, and return having resolved something the original policy had apparently failed to anticipate.

Somewhere in the organization, somebody had been given permission to exercise judgment.

At the time, that felt ordinary.

Modern systems have become extraordinarily efficient at handling the ordinary case. We can open bank accounts from our phones, apply for mortgages without visiting a branch, purchase insurance in minutes, and submit employment applications to companies we have never physically entered.

Most of the time, I appreciate the convenience as much as anyone else.

The difficulty appears when a person no longer fits the model.

An applicant’s income arrives from unusual sources. A résumé contains an employment gap. A customer’s circumstances do not correspond to any of the available options in a dropdown menu. A file contains two pieces of apparently contradictory information, both of which happen to be accurate.

That last one recently became considerably more familiar to me.

---

I opened an account at a credit union I did not particularly need. I already belonged to a credit union, had access to local branches, and maintained checking and savings accounts that worked perfectly well. The application was driven more by curiosity than necessity.

The account was opened.

Then it was flagged.

An earlier inquiry involving my identity had raised concerns. That inquiry had been associated with an attempted fraud against me, which I had documented in a police report.

There was, however, a complication.

The activity had originated from my own internet connection.

The technical evidence was consistent with more than one interpretation. Establishing where a request originated was considerably easier than establishing who had made it.

An auditor called. We spent approximately thirty minutes discussing the circumstances, the documentation, and the earlier account inquiry. She had read my statement. She had seen the police report. She disagreed with portions of my interpretation, and we worked through the areas where the available evidence left room for uncertainty.

The credit union ultimately decided to close the account.

I can understand why an institution responsible for managing financial risk might reach that conclusion. I can also appreciate the extraordinary frustration of discovering that being the victim of attempted fraud can complicate your own access to financial services.

Both things can be true.

What interested me professionally was that human intervention had occurred. Documentation existed. Additional context had been considered. The outcome remained unfavorable.

The institution had resolved its uncertainty by declining to assume the risk. The circumstances that produced that uncertainty remained with me.

I had the luxury of examining the experience with some professional curiosity because I already had a functioning bank account.

I have spent considerably more time thinking about the person who doesn't.

---

I have spent much of my professional life on the other side of this arrangement. I have participated in design reviews involving exception handling, escalation paths, confidence thresholds, validation queues, and the operational cost of requiring human intervention.

I understand why exceptions are expensive.

I have occasionally been one.

At Automation Anywhere, I worked on precisely these kinds of problems. In [*Auditing Confident Mistakes*](/work/automation-anywhere/), I wrote about designing mechanisms that allowed people to investigate decisions an automated system had already classified as successful. A document could pass every configured confidence threshold and still contain an incorrectly extracted value.

Someone needed the ability to examine the original evidence, recognize the discrepancy, and do something about it.

I explored a related problem in [*Mars Broke the Model*](/writing/mars-broke-the-model/). Sometimes the anomaly is the most useful information a system produces. It may reveal an assumption that worked beautifully until reality presented a circumstance the designers had never considered.

There are perfectly legitimate reasons to constrain human discretion. Anyone who has encountered prejudice, favoritism, or an individual enjoying a small amount of institutional authority a little too enthusiastically understands the value of consistent rules.

The design challenge is deciding when a rule has reached the limits of its usefulness, who has the authority to recognize that moment, and what happens next.

There is another question I have become increasingly interested in.

At what point in the relationship should a human being enter the process?

---

As it happens, the credit union’s decision worked out remarkably well for me.

I waited a while and eventually established a relationship with a different financial institution. Opening my account involved going into a branch, sitting down with a banker, and having a conversation about my circumstances and what I wanted from a banking relationship.

I went from applying for a fairly ordinary credit union account to having what feels remarkably like a private banking relationship.

The branches I visit operate behind controlled-access doors. Someone has to buzz you into the building. Frequently, by the time I walk through the door, they already have my account pulled up.

They know me.

I find something wonderfully peculiar about having to request permission to enter a building where I am already recognized.

I have spent decades helping organizations eliminate unnecessary friction from customer experiences. Yet one of the most satisfying banking relationships I have ever established began with something the industry has spent considerable resources attempting to eliminate.

A trip to the bank.

We have become extraordinarily sophisticated at personalization. We collect preferences, analyze transaction histories, model behavior, resolve identities across platforms, and develop increasingly elaborate mechanisms for anticipating what somebody might need next.

At my bank, somebody looks through the glass and recognizes me.

There is a difference between authentication and recognition. Authentication establishes that I am who I claim to be. Recognition carries forward the experience of having known me before.

I wonder how frequently we have mistaken the former for the latter.

For most of my career, exception handling was something I encountered in workflow diagrams.

A decision diamond. A conditional branch. An escalation path leading to a rectangular box labeled *Manual Review*.

I have drawn that box more times than I can remember.

At one financial institution, I encountered the person inside that box after something went wrong.

At the other, she buzzes me in.
