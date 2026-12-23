---
layout: "../../layouts/PublicationLayout.astro"
title: "The Moment a Data Model Touches Money"
subtitle: "How much authority should we give artificial intelligence?"
description: "At Wells Fargo in 2019, I used a Twix, a Diet Coke, and a software update to explain what a model could identify and how much authority we were prepared to give it."
pubDate: "2026-07-09"
heroImage: "/images/writing/the-moment-a-data-model-touches-money.webp"
heroAlt: "A wrapped Twix bar to the left of a silver Diet Coke can on an ivory background beside the essay title and subtitle."
tags: ["Signal", "Systems Thinking", "AI Governance"]
tier: "tier-1"
---

In 2019, while working at [Wells Fargo](/work/wells-fargo/), I sat in meetings in which executives expressed a willingness to eliminate the need for mortgage bankers altogether.

We were still trying to figure out what we could reliably accomplish with artificial intelligence.

There was a tremendous amount of enthusiasm surrounding AI at the time, accompanied by what I felt was a rather generous assessment of its capabilities. Opportunities to reduce operating expenses, accelerate decisions, eliminate positions, and gain a competitive advantage were understandably attractive to an organization the size of Wells Fargo. I was somewhat less enthusiastic about the apparent opportunity to dispense with some of the due diligence involved in lending people money.

We were barely a decade removed from the <a href="https://www.federalreservehistory.org/essays/subprime-mortgage-crisis" target="_blank" rel="noopener noreferrer">mortgage crisis</a>, and Wells Fargo was still dealing with the consequences of some rather spectacular <a href="https://www.consumerfinance.gov/archive/newsroom/consumer-financial-protection-bureau-fines-wells-fargo-100-million-widespread-illegal-practice-secretly-opening-unauthorized-accounts/" target="_blank" rel="noopener noreferrer">failures in corporate ethics</a>. I found some of the conversations we were having a little unnerving given the circumstances.

I also developed the distinct impression that a good number of the executives I encountered were unaccustomed to being told no.

My work within the AI Enterprise Solutions group involved identifying opportunities to apply machine learning and natural language processing to existing business problems. That work required understanding how people arrived at decisions, what information they used, where they exercised discretion, and what happened when they got something wrong.

One of the examples I enjoyed using involved a Twix and a Diet Coke.

If I walked into a Chevron station and purchased a Twix and a Diet Coke, there was a reasonable possibility my bank would categorize the transaction as a gasoline purchase. The merchant had been correctly identified, the amount was accurate, and the transaction had been processed successfully.

I hadn't bought a single drop of gasoline.

We encountered more interesting identification problems while examining ATM fraud. Restrictions on the use of personally identifiable information required us to explore what we could learn from other available data points, including the day of the week, weather conditions, and whether an ATM was located inside a secured lobby or mounted on an exterior wall. Some of the historical data we examined suggested an association between rainy weather and increased fraudulent activity.

There was quite a bit we could learn about the circumstances surrounding a transaction without knowing nearly as much about the individual conducting it as one might expect.

Mortgage lending presented a different set of considerations. A mortgage banker needed to understand why the system had arrived at a recommendation, examine the information that contributed to it, and retain the ability to override it when circumstances warranted further consideration.

I have seen firsthand how dramatically someone's financial circumstances can change over a relatively short period of time and how little the resulting financial records reveal about the circumstances that produced them. An interruption in employment, for example, tells you very little about someone's ability to earn a living.

An experienced mortgage banker has the opportunity to ask what happened.

The answer might very well reinforce the original recommendation. Either way, I have always felt that due diligence involves a great deal more than a comprehensive examination of the available data.

Getting people to understand what a model could identify was relatively straightforward. I generally had to spend a little more time explaining [how much authority they were proposing to give it](/writing/when-decisions-move-faster-than-responsibility/).

I spent some time explaining the distinctions between human-in-the-loop, human-on-the-loop, and autonomous decision-making. Depending on the audience, I generally started with a software update.

*Human-in-the-loop:* I need to update your computer. Is that okay?

*Human-on-the-loop:* I am about to update your computer. You have thirty seconds to stop me.

*Autonomous:* Your computer has been updated.

If I felt the distinction warranted a little more attention, I would change the example.

*We have an unidentified aircraft approaching. Do we have authorization to fire?*

*We have an unidentified aircraft approaching. We will fire in thirty seconds unless you intervene.*

*We shot down the aircraft.*

There is quite a bit of territory between an unidentified aircraft and a hostile one. I was interested in how much of that territory we were prepared to allow a machine to cover on our behalf.

I was equally interested in whether the person responsible for intervening had sufficient time, information, and authority to make an informed decision. Thirty seconds is a generous amount of time to decide whether I would like to postpone a software update.

Much of what I advocated for at Wells Fargo involved keeping people in the decision process while we developed and evaluated the models, with the possibility of moving toward supervised automation as individual applications demonstrated sufficient reliability. I wanted AI to help people make better decisions and leave them in a better position to defend the decisions they made.

Within three months, [four previously stalled initiatives had moved into pilot phases](/writing/field-studies/wells-fargo/) with documented evaluation criteria and opportunities for human review. I think we succeeded in changing the direction of some of those conversations. I honestly have no idea how much of that thinking survived my departure.

I remain fascinated by the enthusiasm with which we pursue the elimination of human judgment in industries where we have spent decades developing professional expertise.

If I were designing a mortgage application system today, I would be quite interested in knowing how frequently an experienced banker disagreed with the model, what the banker knew that the model had failed to account for, and how those mortgages subsequently performed.

I suspect I could learn a great deal from the very people we were so eager to get rid of.
