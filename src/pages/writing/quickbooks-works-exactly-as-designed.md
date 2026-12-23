---
layout: "../../layouts/PublicationLayout.astro"
title: "QuickBooks Works Exactly as Designed. That’s the Problem."
subtitle: "When approving a transaction becomes easier than reviewing it."
description: "QuickBooks can correctly categorize a $1,800 print shop expense. Will I remember to bill the client?"
pubDate: "2026-06-02"
revisionDate: "2026-12-23"
heroImage: "/images/writing/quickbooks-works-exactly-as-designed.jpg"
heroAlt: "A print shop invoice with $1,800 circled in green beside the essay title."
tags: ["Signal", "Systems Thinking", "Decision Design"]
tier: "tier-1"
---

*Originally published in June 2026. Revised December 23, 2026 to incorporate financial and operational data presented at Intuit’s September 2026 Investor Day, along with a closer examination of QuickBooks Online’s automated transaction review capabilities.*

I have used QuickBooks to manage expenses associated with my consulting work. I have also spent several years designing software intended to relieve people of the responsibility of examining every financial transaction or business document that crosses their desks.

Those two experiences have left me with a question I would love to ask someone at Intuit.

How many people are actually reviewing the transactions they approve?

In September 2026, during its [Investor Day presentation](https://investors.intuit.com/_assets/_ec6fa3d84099c818e3499aef167549b7/intuit/db/919/10407/file/ID_FY27_PRINT_FINAL-rev2.pdf#page=71), Intuit reported that its artificial intelligence was recommending categories for 400 million transactions a month, representing more than 90 percent of its transaction volume.

I would dearly love to get my hands on that telemetry.

QuickBooks Online has developed a pretty sophisticated approach to transaction categorization. Its [Ready to post](https://quickbooks.intuit.com/learn-support/en-us/help-article/account-management/use-ready-post-quickbooks-online/L9jzjf8Xe_US_en_US) functionality examines previously categorized transactions, evaluates the strength of the available evidence, and takes into consideration the posting policies established by the business. Transactions that satisfy those requirements can be presented together for review and approval.

When you elect to review that group of transactions, QuickBooks conveniently selects all of them for you.

I understand exactly why someone would design it that way. I have spent much of my career looking for opportunities to eliminate precisely that kind of repetitive work.

I am also interested in what happens to the quality of the review once you have eliminated most of the work associated with approving something.

Suppose I have a consulting practice and routinely use a local printing company to produce large-format materials for workshops, research sessions, and client presentations. QuickBooks has several years of evidence suggesting that purchases from this establishment belong in a specific expense category.

One afternoon, I spend $1,800 having materials produced for a client who has agreed to reimburse me for the expense.

The vendor is familiar, the transaction is legitimate, and the suggested expense category may be entirely appropriate. Whether I need to associate that expense with a specific customer and subsequently recover the money is another matter. The agreement establishing that obligation may be sitting in an email, a statement of work, or somewhere in the middle of a conversation I had three weeks earlier.

QuickBooks Online Plus and Advanced already provide the ability to [identify billable expenses and associate them with customer invoices](https://quickbooks.intuit.com/learn-support/en-us/help-article/manage-customers/enter-billable-expenses/L37dCZU5O_US_en_US).

I still have to remember that somebody owes me $1,800.

At [Automation Anywhere](https://amidthenoise.com/work/automation-anywhere/), I was responsible for the user experience of IQ Bot, an intelligent document processing product. We spent a good deal of time working through the economic consequences of asking people to examine information a machine had already extracted from a document.

If an operator routinely encountered forty documents requiring review and discovered that thirty-nine of them were perfectly fine, I would have been interested in how much attention the fortieth document was receiving.

I would have been even more interested in how that behavior changed six months into the job.

There is some interesting arithmetic involved in designing experiences at Intuit’s scale. Using the transaction volume disclosed in its investor presentation, a change of one-tenth of one percentage point in the proportion of transactions requiring additional review would affect 400,000 transactions a month. At an assumed thirty seconds per review, that represents approximately 3,333 hours of human effort.

A single percentage point represents more than 33,000 hours.

<figure id="qb-review" aria-labelledby="qb-caption">
<figcaption id="qb-caption"><strong>Figure 1. The economics of human intervention</strong></figcaption>
<div class="qb-base">400,000,000 monthly transactions receiving AI recommendations</div>
<div id="qb-controls" hidden>
<div class="qb-grid">
<label>Additional review rate <b id="qb-rate-label">0.1 percentage points</b>
<input id="qb-rate" type="range" min="0" max="2" step="0.05" value="0.1"></label>
<label>Time per additional review <b id="qb-time-label">30 seconds</b>
<input id="qb-time" type="range" min="5" max="180" step="5" value="30"></label>
</div>
<button type="button">Reset assumptions</button>
</div>
<div id="qb-defaults">Additional review rate of 0.1 percentage points at 30 seconds per review.</div>
<div class="qb-grid qb-results" aria-live="polite" aria-atomic="true">
<div><strong>400,000</strong>Additional monthly reviews</div>
<div><strong>3,333</strong>Monthly hours of human effort</div>
<div><strong>40,000</strong>Annual hours of human effort</div>
</div>
<small>Source: Intuit Investor Day, September 17, 2026. Transaction volume is reported by Intuit. Review rates and durations are illustrative assumptions.</small>
</figure>
<style>
#qb-review{margin:2.5rem 0;padding:clamp(1rem,4vw,2rem);border:1px solid color-mix(in srgb,currentColor 23%,transparent);border-radius:12px;font:1rem/1.5 system-ui,sans-serif;color:var(--text);font-variant-numeric:tabular-nums}
#qb-review figcaption{font:1.35rem/1.25 Georgia,serif}
#qb-review .qb-base{margin:.75rem 0 1.5rem}
#qb-review .qb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,13rem),1fr));gap:1rem}
#qb-review b,#qb-review strong{display:block}
#qb-review input{display:block;width:100%;height:36px;accent-color:var(--accent);cursor:pointer;margin:0}
#qb-review button{background:none;border:0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:4px;cursor:pointer;padding:.65rem 0}
#qb-review .qb-results{grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));margin:1rem 0;padding:1.2rem;background:color-mix(in srgb,currentColor 5%,transparent);border-radius:8px;font-size:.9rem}
#qb-review .qb-results strong{font-size:clamp(1.45rem,3vw,1.85rem)}
#qb-review small{display:block;font-size:.85rem}
</style>
<script>
(() => {
  const figure = document.getElementById('qb-review');
  const [rate, time] = figure.querySelectorAll('input');
  const results = figure.querySelectorAll('.qb-results strong');
  const format = new Intl.NumberFormat('en-US', {maximumFractionDigits:0});
  function render() {
    const points = Number(rate.value);
    const seconds = Number(time.value);
    const reviews = Math.round(400000000 * points / 100);
    const hours = reviews * seconds / 3600;
    for (const [control, label] of [[rate, points + ' percentage point' + (points === 1 ? '' : 's')], [time, seconds + ' seconds']]) {
      control.setAttribute('aria-valuetext', label);
      document.getElementById(control.id + '-label').textContent = label;
    }
    [reviews, hours, hours * 12].forEach((value, i) => results[i].textContent = format.format(value));
  }
  figure.addEventListener('input', render);
  figure.querySelector('button').addEventListener('click', () => {
    rate.value = rate.defaultValue;
    time.value = time.defaultValue;
    render();
  });
  render();
  document.getElementById('qb-defaults').hidden = true;
  document.getElementById('qb-controls').hidden = false;
})();
</script>

I would want to understand the cost of that intervention alongside the cost of allowing an incorrect or incomplete transaction to proceed. The two are unlikely to bear much resemblance to one another across different industries, transaction values, and business models.

Before opening Figma, I would ask for the five most persistent problems customers were still experiencing with the product. I would expect an organization of Intuit’s size and maturity to have a wealth of existing research, customer support histories, product telemetry, and accounting expertise available to inform that conversation.

I would also spend some time getting to know the people responsible for the existing experience, including those who had proposed improvements that never made it onto the roadmap. I have inherited enough products to know that some of the most useful research in an organization is sitting in presentations nobody has opened in eighteen months.

I would want to know how frequently customers accepted recommendations without modification, how often they subsequently corrected those transactions, what accountants discovered when they reviewed their clients’ books, and how much time elapsed between an error being introduced and somebody discovering it.

I would also want to spend some time watching people reconcile their accounts.

There are limitations to what I can learn from knowing that someone approved forty transactions in eleven seconds. I would like to know whether they had already examined those transactions elsewhere, recognized every one of them, trusted the software implicitly, or were simply trying to finish their bookkeeping before picking up their children from school.

That information would influence how I prioritized the product roadmap, where I committed design and engineering resources, what additional research I commissioned, and whether I had the right people available to undertake the work.

By the end of my first hundred days, I would expect to have a defensible set of priorities, an understanding of what it would cost to pursue them, and several improvements already in customers’ hands. I would also expect to have established how we intended to determine whether those improvements had accomplished anything.

One of the things I learned working on [financial decision systems at Wells Fargo](https://amidthenoise.com/writing/the-moment-a-data-model-touches-money/) was how easily an organization could establish that a decision had been made while knowing very little about the quality of the judgment exercised in making it.

There is a similar problem in evaluating the success of an automated bookkeeping experience. A high acceptance rate, a reduction in time spent categorizing transactions, and fewer interruptions during reconciliation would all look pretty good in a quarterly product review.

I would be curious to know how many of those customers remembered to send the $1,800 invoice.
