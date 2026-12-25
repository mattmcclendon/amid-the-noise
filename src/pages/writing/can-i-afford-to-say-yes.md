---
layout: "../../layouts/PublicationLayout.astro"
title: "Can I Afford to Say Yes?"
subtitle: "What financial software needs to understand about opportunity."
description: "A $120,000 engagement leaves my hypothetical design consultancy with a $30,000 profit and a $15,000 cash shortfall. What would I want QuickBooks to tell me before I signed?"
pubDate: "2026-06-07"
revisionDate: "2026-12-24"
heroImage: "/images/writing/can-i-afford-to-say-yes.jpg"
heroAlt: "A navy fountain pen rests at the blank signature line of an agreement beside the essay title."
tags: ["Signal", "Systems Thinking", "Decision Design"]
tier: "tier-1"
---

I have always found it interesting that landing the largest customer in the history of a small business could be the event that puts it out of business.

During my time at the [CA Technologies Accelerator](/work/ca-technologies/), we had founders courting enterprise customers whose annual technology budgets exceeded the valuations of some of the companies we were attempting to build.

Getting one of those organizations interested in your software was an accomplishment. Getting through procurement, satisfying information security requirements, accommodating the customer's existing technology infrastructure and delivering something they could actually deploy was an expensive proposition.

There was also the possibility that, by the time you had finished accommodating your first customer, you had exhausted most of the money you had been given to determine whether there was a market for your product.

We took those circumstances into consideration when determining [how much runway to give a startup](/writing/the-other-return-on-investment/).

I have used QuickBooks to manage expenses associated with my consulting work, and I have spent some time thinking about what I would want from the product if I were responsible for the financial health of a small company contemplating a similar opportunity.

Suppose I own a small design consultancy and have been offered a $120,000 engagement. I estimate that I can complete the work in ninety days for $90,000, including the cost of bringing in a couple of people whose expertise I need for the project.

I have $75,000 available to finance the engagement. My existing business is covering its operating expenses, and for purposes of this exercise, we will give me the extraordinary good fortune of having estimated the cost of the work correctly.

The customer has agreed to pay me within thirty days of accepting the completed work.

Assuming I spend $30,000 a month delivering the project, I will run out of money approximately two weeks before I finish it. I will subsequently have the pleasure of waiting another month to collect the $120,000.

On paper, I have made $30,000.

I would have found it useful to discover the $15,000 problem while we were negotiating the contract.

<figure id="cash-plan" aria-labelledby="cash-heading">
<figcaption id="cash-heading">Figure 1. Financing a profitable engagement</figcaption>
<div id="cash-presets" hidden>
<button type="button" aria-pressed="true">Original agreement</button>
<button type="button" aria-pressed="false">25% upfront</button>
<button type="button" aria-pressed="false">Delayed customer acceptance</button>
</div>
<div id="cash-summary" aria-live="polite" aria-atomic="true">
<div>Project profit<strong>$30,000</strong></div>
<div>Financing required<strong>$15,000</strong></div>
</div>
<div id="cash-chart" hidden>
<div class="cash-key">Projected cash balance <span>Shortfall</span></div>
<div id="cash-plot">
<svg viewBox="0 0 600 180" preserveAspectRatio="none" aria-hidden="true">
<path id="cash-area" fill="#f7d7c8"></path>
<path id="cash-zero" stroke="#687584" stroke-dasharray="4 4"></path>
<path id="cash-end" stroke="#99a5ae" stroke-dasharray="2 4"></path>
<path id="cash-line" stroke="#194e61" fill="none" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>
</svg>
<span id="cash-top"></span><span id="cash-baseline">$0</span><span id="cash-bottom"></span>
</div>
<div class="cash-axis"><span>Day 0</span><span></span><span></span></div>
<div id="cash-note" aria-live="polite"></div>
</div>
<div id="cash-detail">
<div>Lowest balance <b>−$15,000</b></div>
<div>Cash runs out <b>Day 75</b></div>
<div>Client accepts <b>Day 90</b></div>
<div>Balance paid <b>Day 120</b></div>
</div>
<div id="cash-controls" hidden>
<label>Contract value <b></b><input type="range" min="30000" max="300000" step="5000" value="120000"></label>
<label>Available cash <b></b><input type="range" min="0" max="200000" step="5000" value="75000"></label>
<label>Monthly delivery costs <b></b><input type="range" min="5000" max="75000" step="1000" value="30000"></label>
<label>Project duration <b></b><input type="range" min="30" max="180" step="30" value="90"></label>
<label>Payment at signing <b></b><input type="range" min="0" max="100" step="5" value="0"></label>
<label>Acceptance delay <b></b><input type="range" min="0" max="60" step="1" value="0"></label>
<label>Terms after acceptance <b></b><input type="range" min="0" max="90" step="5" value="30"></label>
</div>
<noscript>Contract value $120,000. Starting cash $75,000. Monthly costs $30,000 over 90 days. No upfront payment. The client pays 30 days after acceptance.</noscript>
<small>Illustrative figures. Costs accrue evenly over 30-day months and stop at delivery. The client pays any remaining balance on the due date. The projection assumes other operations break even and excludes financing costs and taxes.</small>
</figure>
<style>
#cash-plan{margin:2.5rem 0;padding:clamp(.85rem,3vw,1.6rem);border:1px solid #ced7dc;border-radius:14px;background:#fff;color:#172d3e;font: .92rem/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums}
#cash-heading{font:600 1.35rem/1.3 Georgia,serif;margin-bottom:1rem}
#cash-presets:not([hidden]){display:flex;flex-wrap:wrap;gap:.45rem}
#cash-plan button{font:inherit;font-size:.84rem;cursor:pointer;background:white;color:inherit;padding:.6rem .8rem;border:1px solid #a7b5bd;border-radius:1.5rem}
#cash-plan button[aria-pressed=true]{background:#194e61;color:white;border-color:#194e61}
#cash-plan :focus-visible{outline:3px solid #aa5526;outline-offset:3px}
#cash-summary,#cash-detail,#cash-controls:not([hidden]){display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:.6rem 1.4rem;margin:1.1rem 0}
#cash-summary{background:#edf4f5;border-radius:9px;padding:.9rem;grid-template-columns:repeat(2,minmax(0,1fr));font-size:.85rem}
#cash-summary strong{display:block;font-size:clamp(1.13rem,4.5vw,1.85rem);color:#194e61}
#cash-summary strong.deficit{color:#993c17}
#cash-plan b{float:right;margin-left:.45rem}
#cash-plan input{width:100%;display:block;cursor:pointer;accent-color:#194e61;height:30px;margin:0}
#cash-plan small{display:block;font-size:.8rem;color:#475968}
#cash-detail{border-bottom:1px solid #ced7dc;padding-bottom:1rem}
#cash-plot{margin:1rem .4rem 0 3.9rem;height:165px;position:relative}
#cash-plot svg{display:block;width:100%;height:100%}
#cash-plot span{position:absolute;right:calc(100% + .5rem);transform:translateY(-50%);white-space:nowrap;font-size:.72rem}
#cash-top{top:0}#cash-bottom{top:100%}
#cash-plan .cash-axis,#cash-plan .cash-key{display:flex;justify-content:space-between;gap:.5rem;font-size:.78rem}
#cash-plan .cash-axis{margin:.6rem 0 0 3.5rem}
#cash-note{margin-top:.85rem;font-size:.88rem}
#cash-plan .cash-key span:before{content:"";display:inline-block;width:.75rem;height:.75rem;background:#f7d7c8;margin-right:.3rem}
@media(max-width:450px){#cash-summary{grid-template-columns:1fr}#cash-summary strong{float:right}#cash-plan .cash-axis{margin-left:2rem}}
</style>
<script>
(() => {
  const box = document.getElementById('cash-plan');
  const el = name => box.querySelector('#cash-' + name);
  const inputs = [...box.querySelectorAll('input')];
  const buttons = [...box.querySelectorAll('button')];
  const initial = inputs.map(input => Number(input.defaultValue));
  const scenarios = [initial, initial.slice(), initial.slice()];
  scenarios[1][4] = 25;
  scenarios[2][5] = 21;
  const money = n => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');
  const day = n => 'Day ' + Number(n.toFixed(1));
  function update() {
    const values = inputs.map(input => Number(input.value));
    const [price, reserve, monthly, duration, percent, delay, terms] = values;
    const cost = monthly * (duration / 30);
    const profit = price - cost;
    const start = reserve + price * percent / 100;
    const low = start - cost;
    const accepted = duration + delay;
    const paid = percent === 100 ? 0 : accepted + terms;
    const empty = duration * start / cost;
    const final = reserve + profit;
    inputs.forEach((input,i) => {
      const value = values[i];
      const label = i < 3 ? money(value) : i === 4 ? value + '%' : value + (value === 1 ? ' day' : ' days');
      input.previousElementSibling.textContent = label;
      input.setAttribute('aria-valuetext', label);
    });
    buttons.forEach((button,i) => button.setAttribute('aria-pressed', String(scenarios[i].every((v,k) => v === values[k]))));
    const totals = el('summary').querySelectorAll('strong');
    totals[0].textContent = money(profit);
    totals[0].classList.toggle('deficit', profit < 0);
    totals[1].textContent = money(Math.max(0,-low));
    totals[1].classList.toggle('deficit', low < 0);
    const details = [money(low), low > 0 ? 'Never' : day(empty), day(accepted), paid ? day(paid) : 'Paid at signing'];
    el('detail').querySelectorAll('b').forEach((node,i) => node.textContent = details[i]);
    const last = Math.max(duration, paid);
    const end = Math.max(150, Math.ceil((last + 9) / 30) * 30);
    el('note').textContent = 'Delivery on day ' + duration + '. ' + (low >= 0
      ? 'No financing needed.'
      : final < 0 ? 'The project leaves a shortfall of ' + money(-final) + ' even after full payment.'
      : 'The cash shortfall lasts ' + Number((last - empty).toFixed(1)) + ' days.');
    const peak = Math.max(start,final,0);
    const scale = Math.max(peak,-low,1000);
    const max = Math.ceil(Math.max(peak*1.08,scale*.2)/1000)*1000;
    const min = Math.floor(Math.min(low*1.08,-scale*.2)/1000)*1000;
    const x = d => 600*d/end;
    const y = v => 180*(max-v)/(max-min);
    el('top').textContent = money(max/1000)+'k';
    el('bottom').textContent = money(min/1000)+'k';
    el('baseline').style.top = y(0)/1.8+'%';
    el('zero').setAttribute('d','M0 '+y(0)+' H600');
    el('end').setAttribute('d','M'+x(duration)+' 0 V180');
    el('line').setAttribute('d','M0 '+y(start)+' L'+x(duration)+' '+y(low)+' H'+x(last)+' V'+y(final)+' H600');
    el('area').setAttribute('d',low < 0 ? 'M'+x(empty)+' '+y(0)+' L'+x(duration)+' '+y(low)+' H'+x(last)+' V'+y(Math.min(final,0))+' H600 V'+y(0)+' Z' : '');
    const axis = box.querySelectorAll('.cash-axis span');
    axis[1].textContent = day(Math.round(end/2));
    axis[2].textContent = day(Math.round(end));
  }
  buttons.forEach((button,i) => button.addEventListener('click', () => {
    inputs.forEach((input,k) => input.value = scenarios[i][k]);
    update();
  }));
  box.addEventListener('input', update);
  update();
  for (const id of ['controls','presets','chart']) el(id).hidden = false;
})();
</script>

A 25 percent payment upon signing would change my circumstances considerably. I could complete the engagement, meet my obligations to the people I had hired and still have $15,000 available while I waited for the balance of the invoice.

I might also negotiate monthly progress payments, arrange financing or delay the start of the engagement until another customer had paid an outstanding invoice.

I would be interested in examining those alternatives while I still had the opportunity to negotiate them.

QuickBooks Online already provides some useful capabilities in this area. Its [cash flow planning tools](https://quickbooks.intuit.com/learn-support/en-us/help-article/cash-flow/use-cash-flow-page-quickbooks-online/L7IGtcEsJ_US_en_US) allow business owners to introduce hypothetical income and expenses into a forecast without affecting their books. Customers can also [adjust expected payment dates and establish cash thresholds](https://quickbooks.intuit.com/learn-support/en-us/help-article/budget-and-planning/monitor-cash-balance-customize-cash-flow-chart/L46e4318k_US_en_US).

What interests me as a designer is how much the business owner needs to understand about the mechanics of financial modeling before discovering which questions to ask.

I already know enough about the hypothetical engagement to recognize the problem. That gave me something of an unfair advantage when I sat down to design the illustration accompanying this essay.

Would someone who had never undertaken an engagement of that size think to model the consequences of a delayed customer acceptance? Would they understand the distinction between completing the work, receiving authorization to invoice and starting the thirty-day payment clock?

During a recent engagement with Audible, I worked on the [management of publishing agreements](/work/which-contract-terms-apply/). Some agreements had expiration dates that could be established when the contract was executed. Others depended on events that had yet to occur. Working through the implications of those distinctions with Product and Engineering raised questions about which dates should govern the calculation of royalties.

I have developed a healthy respect for the amount of business logic that can be concealed inside a date field.

Returning to my little consultancy, suppose the customer takes three weeks to approve the completed work. My thirty-day payment terms are still perfectly intact. I am simply going to be waiting fifty-one days for my money.

This is where I would be interested in exploring the application of artificial intelligence within QuickBooks.

Given access to a proposed statement of work, the software could identify the payment schedule, the conditions under which the customer was obligated to pay, and any provisions that might introduce uncertainty into the forecast. I would want to examine the relevant language in the agreement alongside the assumptions the software had made about it.

If I had previously worked with that customer, I would also be interested in how closely their historical payment behavior resembled the terms of the contracts they had signed.

An organization that routinely pays a thirty-day invoice in sixty-three days has provided me with some useful financial planning information.

There are limits to what I would expect the software to establish independently. It would have little reason to know that one of the designers I intended to hire had agreed to defer part of her compensation, that I was unwilling to extend a personal guarantee on a line of credit, or that accepting the engagement would prevent me from pursuing a more attractive opportunity in September.

I would want an opportunity to introduce those circumstances into the conversation.

One of the first research exercises I would undertake with Intuit would involve recruiting small business owners who had recently declined a substantial piece of business. I would be interested in seeing what they had available to them when they made that decision, including spreadsheets, correspondence, conversations with their accountants and whatever arithmetic had been performed on the backs of envelopes.

I would also want to speak with people who had accepted an engagement they subsequently regretted.

Somewhere between those two groups, I suspect we would discover a number of opportunities to improve the product that would be difficult to identify through an examination of transactions recorded in QuickBooks.

After all, the $120,000 engagement I decided to decline might never appear in my books.
