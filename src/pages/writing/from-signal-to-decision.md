---
layout: "../../layouts/PublicationLayout.astro"
title: "From Signal to Decision"
subtitle: "Carrying uncertainty to the point of action"
description: "A pilot dashboard shows how designers can distinguish confidence from coverage, match a decision to the evidence, and record what remains unresolved."
pubDate: "2026-06-30"
heroImage: "/images/writing/from-signal-to-decision.webp"
heroAlt: "A minimalist abstract surface with multiple structured paths, subtle interruptions, and dotted alternative routes, suggesting deliberate decision points rather than a single predetermined outcome."
tags: ["Signal", "Systems Thinking", "Decision Design"]
tier: "tier-1"
revised: true
---

Suppose I am designing a dashboard to help an organization decide whether to expand a pilot program. At first glance, the results look encouraging. Processing times have dropped, reported errors have declined, and staff participation has exceeded initial targets. What the dashboard does not immediately show is that the pilot excluded the two departments responsible for handling the organization's most complicated cases. I have no reason to dispute any of the numbers. What I have difficulty establishing is whether they answer the question the organization is asking.

That gap is where much of decision-support design either succeeds or quietly misleads. When a system aggregates results into clean performance metrics and pairs them with a single recommendation, it treats all apparent clarity as equal. The person looking at the screen sees strong numbers, assumes the underlying conditions were representative, and moves toward a commitment the evidence does not yet support. A well-designed decision-support system ought to do something more careful: it should help someone understand which actions the available evidence actually justifies, while preserving the uncertainty that survives the decision.

## What does the evidence support?

When an interface reduces confidence to a single indicator—a score, a status badge, or a green light—it treats certainty as if it were one-dimensional. In practice, evaluating whether to act on a recommendation involves at least three separate questions that frequently move independently of one another:

<dl class="pilot-pairs">
  <dt>Confidence</dt><dd>How strongly does the available evidence support the observed result?</dd>
  <dt>Coverage</dt><dd>Which populations, conditions, and operating environments does that evidence represent?</dd>
  <dt>Readiness to act</dt><dd>What level of commitment does the available evidence justify?</dd>
</dl>

Returning to the pilot dashboard makes that separation concrete. I may have considerable confidence in the improvements measured across the four participating departments while remaining uncertain about how well those results will translate to the two departments we have yet to evaluate. That same body of evidence can justify expanding the pilot into one of the two remaining departments while still falling short of what is needed to authorize an enterprise-wide rollout. When an interface collapses confidence, coverage, and readiness into a single green signal, it obscures the most important judgment the decision-maker has to make.

## How should the interface respond?

Surfacing every caveat in a dataset is not a solution; dumping raw disclaimers onto an interface simply trades premature certainty for noise. Nor is uncertainty automatically a reason to pause work. Sometimes delaying a response carries greater risk than acting with incomplete information, particularly when conditions are shifting quickly.

Once I understand where the uncertainty resides, I can begin making decisions about how the interface should respond to it. Sometimes a sentence is sufficient. Sometimes the person making the decision needs to acknowledge a limitation. Occasionally, the decision belongs with someone who has additional expertise or authority.

In practice, that means distinguishing between three design responses rather than treating friction as a blunt instrument:

- **Disclosure** makes a consequential limitation visible in context—such as noting directly beside a metric which departments or operating conditions were excluded from the sample.
- **Intervention** asks a reviewer to acknowledge or reconsider a specific boundary condition, giving someone an opportunity to examine the assumption before proceeding.
- **Escalation** routes a decision to additional expertise or authority when ambiguity crosses a threshold where routine automation should step back.

A system ought to be capable of using any of those responses without automatically bringing work to a halt. Often, the most helpful design pattern is making a reversible step—like extending a controlled trial—easy to authorize, while reserving heavier scrutiny for a commitment that would be costly or difficult to reverse.

## What changes on the screen?

You can see how much difference those choices make by comparing two ways of presenting the exact same pilot data:

<figure class="pilot-figure">
<div class="pilot-compare">
  <section class="pilot-panel">
    <h3>Conventional presentation</h3>
    <dl class="pilot-metrics">
      <div><dt>Processing time</dt><dd><span aria-hidden="true">↓</span><span class="pilot-sr">Down </span>28%</dd></div>
      <div><dt>Reported errors</dt><dd><span aria-hidden="true">↓</span><span class="pilot-sr">Down </span>16%</dd></div>
    </dl>
    <dl class="pilot-data">
      <dt>Evidence coverage</dt><dd>Not shown</dd>
      <dt>Untested conditions</dt><dd>Not shown</dd>
      <dt>Recommendation</dt><dd>Authorize organization-wide implementation</dd>
    </dl>
    <div class="pilot-controls">
      <div>Available actions · Illustrative controls</div>
      <span>Approve</span>
      <span>Reject</span>
    </div>
  </section>
  <section class="pilot-panel">
    <h3>Revised presentation</h3>
    <dl class="pilot-metrics">
      <div><dt>Processing time</dt><dd><span aria-hidden="true">↓</span><span class="pilot-sr">Down </span>28%</dd></div>
      <div><dt>Reported errors</dt><dd><span aria-hidden="true">↓</span><span class="pilot-sr">Down </span>16%</dd></div>
    </dl>
    <dl class="pilot-data">
      <dt>Evidence coverage</dt><dd>4 of 6 departments</dd>
      <dt>Untested conditions</dt><dd>Two highest-complexity departments</dd>
      <dt>Recommendation</dt><dd>Extend the pilot</dd>
    </dl>
    <div class="pilot-why"><strong>Why extend the pilot?</strong> The observed improvements justify further testing. Performance under higher-complexity conditions remains unverified.</div>
    <div class="pilot-controls">
      <div>Available actions · Illustrative controls</div>
      <span>Extend pilot</span>
      <span>Request analysis</span>
      <span>Defer decision</span>
      <span>Authorize full implementation (additional review required)</span>
    </div>
  </section>
</div>
<figcaption>Figure 1. Two decision interfaces showing identical illustrative performance measures.</figcaption>
</figure>

The conventional screen optimizes for closure. It presents clean gains, frames the decision as a binary choice, and nudges the reviewer toward approving a full expansion because rejecting strong numbers looks unreasonable. The revised screen leaves the performance metrics untouched while making their boundaries visible. By pairing the coverage gap with differentiated actions, it lets someone match the scale of their commitment to the reach of the evidence—advancing the work into one of the complex departments without pretending the larger question has already been settled.

Notice, too, how the revised interface handles reversibility. Rather than giving every option equal visual weight, it treats extending the pilot as the primary action, keeps further analysis and deferral easily reachable, and marks full implementation as requiring additional review. Even so, I am still making a design decision when I give greater prominence to extending the pilot. What I owe the person using the system is an intelligible explanation of why that option has been given priority and a reasonable way to challenge it.

One concern I frequently encounter in discussions about interface design is that making uncertainty explicit inevitably slows workflows down, clutters screens, and adds cognitive load. I am less convinced than I once was that this trade-off is unavoidable. Consider the difference between forcing a reviewer to piece together a pilot's exclusions from six buried appendix reports versus stating in one clear sentence on the main screen that two high-complexity departments were left out. The second design does not make the interface harder to use; it can save hours of reconstruction and support a faster, better-grounded decision.

I can add another chart to a dashboard fairly easily. Deciding whether the absence of two departments deserves more attention than a 28 percent improvement in processing time is a considerably more difficult design problem. It requires me to understand what someone is about to do with the information.

## What survives the decision?

Designing for uncertainty does not stop at the click. Once a decision is made, the interface also determines whether the reasoning behind it survives or disappears behind a status label. If the system records only that a pilot was extended, future readers lose sight of what was actually settled and what remained open to test. Preserving that context requires treating the record of the decision as part of the design:

<figure class="pilot-figure">
<div class="pilot-record">
  <h3><span>Decision recorded</span> Extend pilot</h3>
  <dl class="pilot-pairs">
  <dt>Scope</dt><dd>Include one additional department handling complex cases.</dd>
  <dt>Basis</dt><dd>Across the pilot population, processing time decreased by 28% and reported errors decreased by 16%.</dd>
  <dt>Unresolved</dt><dd>Whether those improvements persist under higher-complexity workloads.</dd>
  <dt>Reconsider when</dt><dd>Results from the expanded pilot become available.</dd>
  </dl>
</div>
<figcaption>Figure 2. An illustrative decision record preserving the scope, evidence, and unresolved conditions of the commitment.</figcaption>
</figure>

I am particularly interested in the last field. When the conditions for reconsidering a decision are recorded at the time it is made, revisiting that decision becomes part of the original agreement. A future reviewer no longer needs to reconstruct whether reconsideration was anticipated or whether changing course constitutes an admission of failure.

If I return to that pilot dashboard with these pieces in place, I may still recommend moving forward—and I can probably reach that decision more quickly once the limits of the evidence are sitting in plain view. What the system preserves is the distinction between confidence in the results observed so far and confidence that those results will hold under conditions we have yet to test. Six months later, when someone looks back at the record and asks why the organization expanded the pilot instead of authorizing a permanent rollout, the answer will still be there.

We knew enough to take the next step. I wanted the system to remember what we still didn't know when we took it.

<style>
.pilot-figure, .pilot-pairs {
  margin: 1.6rem 0 2rem;
  font: var(--type-support)/1.5 var(--font-ui);
  color: var(--text);
  overflow-wrap: anywhere;
  break-inside: avoid;
}
.pilot-pairs {
  display: grid;
  grid-template-columns: minmax(9rem, 26%) 1fr;
  border-block: 1px solid var(--line);
}
.pilot-pairs > * { margin: 0; padding: .8rem 0; }
.pilot-pairs > :nth-child(n+3) { border-top: 1px solid var(--line); }
.pilot-pairs dt { font-weight: 600; color: var(--title); padding-right: .7rem; }
.pilot-figure { container-type: inline-size; }
.pilot-figure figcaption { font-size: var(--type-caption); margin-top: .75rem; color: var(--secondary); }
.pilot-compare { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.pilot-panel, .pilot-record {
  background: white;
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent-slate);
  padding: 1.15rem;
}
.pilot-panel:last-child { border-top-color: #d3aa31; }
.pilot-figure h3 { margin: 0 0 1rem; font: 600 1.04rem/1.35 var(--font-ui); }
.pilot-metrics { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; margin: 0; }
.pilot-metrics div { background: var(--bg); padding: .65rem; }
.pilot-panel dt, .pilot-controls div { font-size: var(--type-label); color: var(--secondary); }
.pilot-panel dd { margin: 0; }
.pilot-metrics dd { font-size: 1.45rem; font-weight: 600; color: var(--title); }
.pilot-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.pilot-data { margin: 0; }
.pilot-data dt, .pilot-controls { border-top: 1px solid var(--line); padding-top: .65rem; margin-top: .8rem; }
.pilot-data dd:last-child { font-weight: 600; }
.pilot-why { margin-top: .6rem; font-size: var(--type-caption); }
.pilot-controls { display: flex; flex-wrap: wrap; gap: .45rem; }
.pilot-controls div { width: 100%; }
.pilot-controls span {
  font-size: var(--type-label);
  border: 1px solid var(--line);
  padding: .38rem .58rem;
  border-radius: 4px;
  font-weight: 500;
}
.pilot-controls span:first-of-type { background: var(--title); color: var(--bg); border-color: var(--title); }
.pilot-panel:last-child .pilot-controls span:first-of-type { background: #f4d56d; color: #111827; border-color: #dfbe4f; }
.pilot-panel:last-child .pilot-controls span:last-child { border-style: dashed; color: var(--secondary); }
html[data-contrast="high"] .pilot-controls span:first-of-type { background: #f4d56d; }
.pilot-record h3 { display: flex; gap: .7rem; flex-wrap: wrap; align-items: center; }
.pilot-record h3 span { font-size: var(--type-label); background: #f4d56d; padding: .24rem .5rem; }
.pilot-record .pilot-pairs { margin: 0; border-bottom: 0; }
@container (max-width: 41rem) {
  .pilot-compare { grid-template-columns: 1fr; }
}
@media (max-width: 36rem) {
  .pilot-pairs { grid-template-columns: 1fr; }
  .pilot-pairs dt { padding-bottom: .15rem; }
  .pilot-pairs dd:nth-child(n) { border: 0; padding-top: 0; }
  .pilot-panel, .pilot-record { padding: .85rem; }
}
</style>
