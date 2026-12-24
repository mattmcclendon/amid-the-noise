---
layout: "../../layouts/PublicationLayout.astro"
title: "Most Software Was Never Designed to Decide"
subtitle: "Who owns the consequences?"
description: "A bank can lift an account restriction in seconds. Who takes care of the returned rent payment, the fees and the tenant’s payment history?"
pubDate: "2026-06-04"
heroImage: "/images/writing/most-software-was-never-designed-to-decide.jpg"
heroAlt: "A row of navy dominoes falling toward an upright red double-three domino beside the essay title."
tags: ["Signal", "Systems Thinking", "Decision Design"]
tier: "tier-1"
---

In 2019, while working at [Wells Fargo](/work/wells-fargo/), I found myself explaining the difference between three approaches to artificial intelligence using a software update.

*I need to update your computer. Is that okay?*

*I am going to update your computer in thirty seconds unless you tell me otherwise.*

*Your computer has been updated.*

Most people understood the distinction immediately. Introducing the same three scenarios into a conversation about mortgage lending generally produced a much more interesting discussion.

I was working on understanding where artificial intelligence could be introduced into the mortgage banking experience. There was plenty of enthusiasm for autonomous decision-making at the time, and I was advocating for an approach that would allow us to develop some confidence in the quality of those decisions before surrendering the opportunity to intervene.

A mortgage banker needed to understand [how the system had arrived at a recommendation](/writing/the-moment-a-data-model-touches-money/), examine the information that contributed to it, and have the authority to override it when circumstances warranted doing so.

I have subsequently become interested in how much of my attention was directed toward the person making the decision and how little I can recall devoting to the experience of the person attempting to get that decision reversed.

Much of the enterprise software I worked on early in my career was designed around the assumption that a human being would eventually examine the information we had assembled and exercise some professional judgment. We invested a great deal of effort in determining what information that person needed, how it should be organized, and at what point in the workflow it would be useful.

Introducing [recommendations](/writing/quickbooks-works-exactly-as-designed/) into those experiences seemed like a perfectly reasonable progression. If we knew enough about the circumstances surrounding a transaction to anticipate what an experienced employee would do with it, we could save that employee some time.

We could subsequently save them even more time by performing the action ourselves and bringing the exceptions to their attention.

At [Automation Anywhere](/work/automation-anywhere/), I worked on IQ Bot, an intelligent document processing product. Understanding [the circumstances under which a model was likely to make a mistake](/writing/designing-systems-that-learn/) was an important part of determining when to interrupt someone and ask them to review its work. There were legitimate economic consequences associated with asking people to repeatedly validate information the software had extracted correctly.

There are also economic consequences associated with failing to interrupt someone. Those expenses can show up on an entirely different set of books.

Consider a customer traveling on business who attempts to access a bank account from a new device. The combination of an unfamiliar location, an unrecognized device, and an unusual transaction raises enough concern for the bank to temporarily restrict access to the account.

The customer's payroll deposit arrives that evening. An automatic rent payment is returned the following morning. By the time the customer has established their identity and regained access to the account, they may owe a late fee, have incurred a returned payment charge, and have some explaining to do with their landlord.

I would be interested in knowing how many of those consequences were visible to the team responsible for evaluating the performance of the fraud detection system.

I would also like to know when the bank considered the problem resolved.

From a product design standpoint, there is quite a difference between providing an employee with the ability to remove a restriction from an account and giving that employee the information and authority necessary to address everything that happened while the restriction was in place.

The distinction becomes more interesting when several organizations are involved. The bank can restore access to the account. The property management company controls the tenant's payment history and the assessment of late fees. A third-party payment processor may have its own policies regarding returned transactions. The customer is likely the only person familiar with the entire sequence of events.

We have effectively given that individual responsibility for coordinating the recovery of a distributed financial system.

<figure id="recovery-clock" aria-labelledby="rc-title">
<figcaption id="rc-title">Figure 1. The cost of reversing a decision</figcaption>
<div id="rc-control" hidden>
<label for="rc-hour">Time until the bank restores access</label>
<strong id="rc-value">72 hours</strong>
<input type="range" id="rc-hour" min="1" max="72" value="72" step="1" aria-describedby="rc-help">
<div id="rc-help">Move the slider to compare shorter restrictions. Try restoring access before rent is due at hour 12.</div>
</div>
<div id="rc-events">
<div><b>0 h</b><span>Bank restricts the account</span></div>
<div data-hour="6"><b>6 h</b><span>Payroll deposit arrives</span></div>
<div data-hour="12"><b>12 h</b><span>Rent payment returned</span><em>Unresolved</em></div>
<div data-hour="24"><b>24 h</b><span>Processor charges a return fee</span><em>Unresolved</em></div>
<div data-hour="48"><b>48 h</b><span>Property manager charges a late fee</span><em>Unresolved</em></div>
<div id="rc-restored"><b>72 h</b><span>Bank restores access</span></div>
</div>
<div id="rc-results" aria-live="polite" aria-atomic="true">
<div><strong>3</strong>Organizations involved in recovery</div>
<div><strong>3</strong>Unresolved issues after access returns</div>
<div><strong>75 min</strong>Estimated customer effort</div>
</div>
<small>Illustrative scenario. The restriction blocks outgoing payments only. Each event occurs if access is still restricted at that hour, just before restoration. Assume 15 minutes with the bank, 30 to resubmit rent and correct the payment record, and 15 per fee dispute. Estimates exclude waiting time.</small>
<button type="button" hidden>Reset to 72 hours</button>
</figure>
<style>
#recovery-clock{margin:2.5rem 0;padding:clamp(1rem,4vw,2rem);border:1px solid color-mix(in srgb,currentColor 22%,transparent);border-radius:14px;color:var(--text);font:1rem/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums}
#rc-title{font:600 1.35rem/1.25 Georgia,serif;margin-bottom:1.3rem}
#rc-control:not([hidden]){display:grid;grid-template-columns:1fr auto;gap:.4rem 1rem}
#rc-hour,#rc-help{grid-column:1/-1}
#rc-hour{width:100%;margin:0;height:32px;cursor:pointer;accent-color:var(--accent)}
#rc-help,#recovery-clock small{font-size:.86rem;display:block}
#rc-events{margin:1.5rem 0;display:flex;flex-direction:column}
#rc-events>div{display:grid;grid-template-columns:3rem 1fr auto;gap:.25rem 1.4rem;position:relative;padding:.65rem 0;align-items:baseline;font-size:.94rem}
#rc-events b{text-align:right}
#rc-events>div:before,#rc-events>div:after{content:"";position:absolute;left:3.7rem;background:currentColor;transform:translateX(-50%)}
#rc-events>div:before{top:0;bottom:0;width:1px;opacity:.3}
#rc-events>div:first-child:before{top:1.33rem}
#rc-events>div:last-child:before{height:1.33rem}
#rc-events>div:after{top:1.06rem;width:.55rem;height:.55rem;border-radius:50%}
#rc-events em{font:600 .8rem/1.5 system-ui;color:inherit}
#rc-events .rc-open:after{background:#d45830}
#rc-events .rc-clear:after{background:#339683}
#rc-restored{font-weight:700}
#rc-results{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:1rem;margin-bottom:1rem;background:color-mix(in srgb,currentColor 6%,transparent);padding:1.2rem;border-radius:8px;font-size:.87rem}
#rc-results strong{display:block;font-size:1.55rem}
#recovery-clock button{margin-top:.75rem;padding:.6rem 0;text-decoration:underline;text-underline-offset:4px;background:none;border:0;color:inherit;cursor:pointer;font:inherit}
@media(max-width:600px){#rc-events>div{grid-template-columns:3rem 1fr}#rc-events em{grid-column:2}}
</style>
<script>
(() => {
  const figure = document.getElementById('recovery-clock');
  const slider = figure.querySelector('input');
  const reset = figure.querySelector('button');
  const timeline = document.getElementById('rc-events');
  const restored = document.getElementById('rc-restored');
  const events = [...timeline.querySelectorAll('[data-hour]')];
  const totals = figure.querySelectorAll('#rc-results strong');
  function render() {
    const hours = Number(slider.value);
    const duration = hours + (hours === 1 ? ' hour' : ' hours');
    slider.setAttribute('aria-valuetext', duration);
    document.getElementById('rc-value').textContent = duration;
    restored.querySelector('b').textContent = hours + ' h';
    timeline.insertBefore(restored, events.find(row => Number(row.dataset.hour) > hours) || null);
    let issues = 0;
    let minutes = 15;
    const organizations = new Set(['bank']);
    for (const row of events) {
      const status = row.querySelector('em');
      if (!status) continue;
      const threshold = Number(row.dataset.hour);
      const open = hours >= threshold;
      row.className = open ? 'rc-open' : 'rc-clear';
      status.textContent = open ? 'Unresolved' : 'Avoided';
      if (!open) continue;
      issues++;
      organizations.add(threshold === 24 ? 'processor' : 'property manager');
      minutes += threshold === 12 ? 30 : 15;
    }
    totals[0].textContent = organizations.size;
    totals[1].textContent = issues;
    totals[2].textContent = minutes + ' min';
  }
  slider.addEventListener('input', render);
  reset.addEventListener('click', () => {
    slider.value = slider.defaultValue;
    render();
  });
  render();
  reset.hidden = false;
  document.getElementById('rc-control').hidden = false;
})();
</script>

I doubt I would have described the problem that way fifteen years ago.

If I were undertaking a redesign of that experience today, I would want to spend some time with the people responsible for resolving disputed decisions. I would want to see the systems they had access to, the information available to them about the original decision, how frequently they encountered circumstances outside their authority, and what happened to the customer while they waited for someone else to intervene.

I would be especially interested in examining cases in which the organization had ultimately determined that the customer was right.

How long did it take to reach that conclusion? How many people were involved? What did the customer have to provide that the organization already possessed? How much of the damage could the organization actually undo?

Those answers would influence my recommendations about which decisions I was comfortable automating in the first place.

There are circumstances in which allowing a machine to act immediately is precisely what I would want my bank to do. I would be rather disappointed to discover that someone had spent the afternoon emptying my checking account while a fraud analyst worked through a backlog of suspicious transactions.

I would, however, expect the bank to have invested some of that same ingenuity in getting me back into my account if it happened to be wrong.

I have spent a good portion of my career helping organizations reduce the amount of time required to make a decision. I would be curious to go back and calculate how much time we saved the people who had to challenge one.
