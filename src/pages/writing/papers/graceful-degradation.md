---
layout: "../../../layouts/PublicationLayout.astro"
title: "Graceful Degradation"
subtitle: "Space Infrastructure, Civic Resilience, and the Governance of Failure"
description: "A power grid can remain stable while a family loses heat for days. From Winter Storm Uri to lunar microgrids, Matthew McClendon examines who decides which services survive a failure and who bears the cost."
pubDate: "2026-12-18"
calendarSlug: "papers/graceful-degradation"
relatedEssays: ["graceful-degradation", "when-decisions-move-faster-than-responsibility"]
heroImage: "/images/writing/graceful-degradation.webp"
heroAlt: "Abstract resilient infrastructure systems inspired by orbital engineering and distributed civic networks."
tags: ["Infrastructure", "Governance", "Systems Design"]
tier: "tier-1"
---

<nav class="gd-nav" id="contents" aria-label="Paper contents">
<strong>Contents</strong>
<a href="#abstract">Abstract</a>
<a href="#i-the-assumption-of-continuity">I. The Assumption of Continuity</a>
<a href="#ii-graceful-degradation">II. Graceful Degradation</a>
<a href="#iii-the-case-for-centralization">III. The Case for Centralization</a>
<a href="#iv-space-as-an-infrastructure-laboratory">IV. Space as an Infrastructure Laboratory</a>
<a href="#v-resilience-at-different-scales">V. Resilience at Different Scales</a>
<a href="#vi-the-governance-of-degradation">VI. The Governance of Degradation</a>
<a href="#vii-when-space-becomes-civic">VII. When Space Becomes Civic</a>
<a href="#viii-designing-for-survivability">VIII. Designing for Survivability</a>
<a href="#references">References</a>
</nav>

---

## Abstract

Large-scale electrical generation, national logistics networks, cloud computing, and globally integrated supply chains reward efficiency and coordination across immense distances. Their benefits are easiest to see on days when everything works.

When a single event disables several parts of a network at once, the scale at which we measure success matters <sup><a href="#ref-1" id="cite-1-1" aria-label="Reference 1">[1]</a></sup><sup><a href="#ref-2" id="cite-2-1" aria-label="Reference 2">[2]</a></sup>. **A system can degrade gracefully while the people depending on it experience catastrophe.** When infrastructure can no longer sustain every function, who determines what survives, for whom, and for how long?

Meanwhile, humanity’s return to cislunar space is forcing an unusually demanding application of resilience engineering into practice. Sustained lunar surface operations, orbital logistics, and deep-space support systems must endure isolation, delayed repair, constrained resources, and partial failure without immediate rescue <sup><a href="#ref-3" id="cite-3-1" aria-label="Reference 3">[3]</a></sup>.

Engineering resilience alone does not produce civic resilience. How long a system can remain standing under stress is one question. What it keeps alive, and who absorbs the interruption, are questions of governance.

---

## I. The Assumption of Continuity

About a decade ago, an ice storm knocked out power to my parents’ house in Altus, Oklahoma for ten days. An outage of that duration strips away the illusion that domestic conveniences operate independently. Heat, refrigeration, lighting, communications, and ordinary predictability all sit behind the same wire. When the line drops, the failure is not an abstract metric on a utility dashboard. It is a cold house and a calendar measured in days.

A regional grid gives a household access to generating plants hundreds of miles away. It also means that every one of those plants can be working perfectly and the house can still go dark when the last stretch of line comes down.

Utility planners have designed redundancy, fault isolation, and contingency procedures for generations. The difficulty comes when a single event disables several protections at once. The same cold front that drives up demand for heat can disable generating equipment and interrupt the supply of fuel to the plants still capable of running <sup><a href="#ref-1" id="cite-1-2" aria-label="Reference 1">[1]</a></sup><sup><a href="#ref-4" id="cite-4-1" aria-label="Reference 4">[4]</a></sup>.

---

## II. Graceful Degradation

**Redundancy** provides another way to perform a function. **Fault containment** limits how far a failure can propagate. **Graceful degradation** describes what a system can still do when it has lost part of its capacity. It gives up some functions to preserve the ones that matter most.

That distinction looks clean on a circuit diagram. It becomes considerably more complicated the moment real people inhabit the system.

During Winter Storm Uri in February 2021, the Electric Reliability Council of Texas (ERCOT) ordered utilities to disconnect enough customers to cut demand by as much as 20,000 megawatts. Some level of controlled load shedding continued for nearly three days. The scale and duration of the cuts made it difficult to rotate outages <sup><a href="#ref-4" id="cite-4-2" aria-label="Reference 4">[4]</a></sup>. At the scale of the interconnection, operators were attempting graceful degradation.

At the scale of an individual household without heat in sub-freezing temperatures, that same engineering intervention registered as complete infrastructure failure.

<figure class="gd-fig" id="figure-1">
<header><span>Figure 01</span>Same event, different outcomes by scale</header>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 310" role="img" aria-labelledby="gd-title-1 gd-desc-1">
<title id="gd-title-1">Same event, different outcomes by scale</title>
<desc id="gd-desc-1">Over the same interval, grid operation continues, neighborhood circuits experience uneven outages and one home has no electricity.</desc>
<text x="210" y="21" class="bold">During the storm</text><path d="M70 30V246 M350 30V246" class="dash"/><text x="210" y="55" class="bold">Interconnection</text><rect x="12" y="64" width="396" height="12" rx="5" class="dash"/><rect x="12" y="64" width="58" height="12" rx="5" class="ink"/><rect x="350" y="64" width="58" height="12" rx="5" class="ink"/><rect x="70" y="64" width="280" height="12" rx="5" class="ink"/><text x="210" y="96" class="">Grid remains stable as demand is cut</text><text x="210" y="133" class="bold">Neighborhood</text><rect x="12" y="142" width="396" height="12" rx="5" class="dash"/><rect x="12" y="142" width="58" height="12" rx="5" class="lav"/><rect x="350" y="142" width="58" height="12" rx="5" class="lav"/><rect x="70" y="142" width="44" height="12" rx="5" class="lav"/><rect x="160" y="142" width="30" height="12" rx="5" class="lav"/><rect x="290" y="142" width="60" height="12" rx="5" class="lav"/><text x="210" y="174" class="">Service interruptions vary by circuit</text><text x="210" y="211" class="bold">Household</text><rect x="12" y="220" width="396" height="12" rx="5" class="dash"/><rect x="12" y="220" width="58" height="12" rx="5" class="gold"/><rect x="350" y="220" width="58" height="12" rx="5" class="gold"/><text x="210" y="252" class="">One home loses service throughout</text><path d="M14 270H405l-7 -5 M405 270l-7 5" class=""/><text x="210" y="296" class="">Time · gaps indicate loss of service</text>
</svg>
<figcaption>Conceptual illustration informed by Winter Storm Uri. Graceful degradation depends on where you draw the boundary around the system.</figcaption>
</figure>

Apollo 13 offers an aerospace parallel. Following the oxygen tank explosion, the crew powered down the command module to preserve battery power for reentry. The lunar module, built to land two people on the Moon, became a lifeboat for three people returning to Earth <sup><a href="#ref-5" id="cite-5-1" aria-label="Reference 5">[5]</a></sup>. The landing was lost. The crew came home.

The people deciding what to shut down knew exactly whose lives they were trying to protect. How much does a grid operator know about the people on the other end of a circuit?

---

## III. The Case for Centralization

Centralization persists for legitimate reasons. Distributed systems introduce their own operational hazards: coordination overhead, interoperability failures, inconsistent maintenance, governance fragmentation, duplicated inefficiency, and synchronization complexity. Without shared standards and regional coordination, hyper-local infrastructure can become chaotic under stress.

Efficiency also matters morally and economically. Unnecessary duplication can make essential services less affordable for the very households least able to absorb higher utility bills. Shared capacity also offers protection. During the same February storm, operators in the Midwest and Great Plains drew power from other parts of the Eastern Interconnection to offset generation losses <sup><a href="#ref-4" id="cite-4-3" aria-label="Reference 4">[4]</a></sup>.

The design question is where to share capacity and where to provide an independent fallback. Resilience at one level of an architecture does not necessarily translate into resilience at another <sup><a href="#ref-2" id="cite-2-2" aria-label="Reference 2">[2]</a></sup>.

<figure class="gd-fig" id="figure-2">
<header><span>Figure 02</span>Layered resilience architecture</header>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 300" role="img" aria-labelledby="gd-title-2 gd-desc-2">
<title id="gd-title-2">Layered resilience architecture</title>
<desc id="gd-desc-2">Local backup sits above autonomous networks and a shared backbone. Interfaces allow coordination and fault isolation.</desc>
<rect x="8" y="10" width="404" height="67" rx="5" class="gold"/><text x="210" y="37" class="bold fixed">Local fallback</text><text x="210" y="61" class="fixed">Home batteries · Hospital reserves</text><path d="M92 77v39" class="dash"/><path d="M83 96h18" class="heavy"/><path d="M210 77v39" class="dash"/><path d="M201 96h18" class="heavy"/><path d="M328 77v39" class="dash"/><path d="M319 96h18" class="heavy"/><rect x="8" y="116" width="404" height="67" rx="5" class="lav"/><text x="210" y="143" class="bold fixed">Autonomous nodes</text><text x="210" y="167" class="fixed">Community microgrids · Lunar power networks</text><path d="M92 183v39" class="dash"/><path d="M83 202h18" class="heavy"/><path d="M210 183v39" class="dash"/><path d="M201 202h18" class="heavy"/><path d="M328 183v39" class="dash"/><path d="M319 202h18" class="heavy"/><rect x="8" y="222" width="404" height="67" rx="5" class="ink"/><text x="210" y="249" class="bold inv">Centralized backbone</text><text x="210" y="273" class="inv">Bulk generation · Regional transmission</text>
</svg>
<figcaption>Dashed lines show coordination across layers. Crossbars mark points where operators can isolate a fault.</figcaption>
</figure>

---

## IV. Space as an Infrastructure Laboratory

Off-world engineering does not invent infrastructure resilience, but it tests resilience principles under unforgiving constraints. A lunar surface operation cannot assume immediate external rescue, effortless resupply, or another regional grid waiting to absorb unexpected load. Every watt of power, kilogram of shielding, and hour of maintenance must be budgeted against delayed repair and physical isolation <sup><a href="#ref-3" id="cite-3-2" aria-label="Reference 3">[3]</a></sup>.

In April 2026, the Artemis II crew manually maneuvered Orion near its spent upper stage, testing how the spacecraft handled at close range <sup><a href="#ref-6" id="cite-6-1" aria-label="Reference 6">[6]</a></sup>. A few days earlier, NASA had announced its intention to pause Gateway in its existing form and shift resources toward sustained lunar surface operations <sup><a href="#ref-7" id="cite-7-1" aria-label="Reference 7">[7]</a></sup>.

What interests me most is a decision NASA engineers were already considering in 2022. They explored lunar power architectures in which local microgrids manage their own resources while a regional controller can redirect available power toward higher-priority loads <sup><a href="#ref-8" id="cite-8-1" aria-label="Reference 8">[8]</a></sup>. An occupied habitat receives priority because human life depends on it. When unoccupied, some of that capacity becomes available for other purposes.

Somewhere inside that power management architecture is a decision about what matters most. By the time an emergency occurs, the decision may already have been translated into software.

---

## V. Resilience at Different Scales

On Earth, a transmission corridor can carry power across a region during an emergency. A storm can also take that corridor out of service. Even activity on the Sun can induce damaging currents in terrestrial power grids <sup><a href="#ref-1" id="cite-1-3" aria-label="Reference 1">[1]</a></sup><sup><a href="#ref-9" id="cite-9-1" aria-label="Reference 9">[9]</a></sup>.

A microgrid equipped for independent operation can disconnect from the surrounding network and continue supplying selected loads. Engineers call this islanding. It requires controls that can manage the transition and enough local generation or stored energy to serve those loads <sup><a href="#ref-10" id="cite-10-1" aria-label="Reference 10">[10]</a></sup>.

<figure class="gd-fig" id="figure-3">
<header><span>Figure 03</span>Islanding a microgrid under stress</header>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 402" role="img" aria-labelledby="gd-title-3 gd-desc-3">
<title id="gd-title-3">Islanding a microgrid under stress</title>
<desc id="gd-desc-3">An open switch separates the neighborhood from the grid. Local generation and storage serve heating, medical devices, refrigeration and communications while other loads are disconnected.</desc>
<text x="210" y="23" class="bold">Regional grid</text><path d="M210 33V54l25 -18 M210 68V114" class="heavy"/><text x="295" y="64" class="">Switch open</text><circle cx="210" cy="237" r="156" class="dash"/><text x="210" y="136" class="bold">Islanded mode</text><path d="M113 184V291H307V184Z M210 184V291" class="heavy"/><rect x="36" y="167" width="154" height="34" rx="5" class="gold"/><text x="113" y="189" class="fixed">Heating</text><rect x="230" y="167" width="154" height="34" rx="5" class="gold"/><text x="307" y="189" class="fixed">Medical devices</text><rect x="36" y="274" width="154" height="34" rx="5" class="gold"/><text x="113" y="296" class="fixed">Refrigeration</text><rect x="230" y="274" width="154" height="34" rx="5" class="gold"/><text x="307" y="296" class="fixed">Communications</text><rect x="100" y="216" width="220" height="42" rx="5" class="gold"/><text x="210" y="243" class="fixed bold">Local power + storage</text><path d="M210 308V320 M210 336V344" class="dash"/><circle cx="210" cy="349" r="6" class="hollow"/><text x="210" y="376" class="">Other loads off</text>
</svg>
<figcaption>A neighborhood operating at reduced capacity is having a very different emergency from a neighborhood operating at zero.</figcaption>
</figure>

Before a community installs a microgrid, someone has to decide which buildings sit inside its boundary. Who pays for the backup capacity? What gets turned off when the battery begins to run low?

---

## VI. The Governance of Degradation

When capacity falls below total demand, graceful degradation ceases to be purely technical. It becomes an exercise in public authority. A system can execute its emergency load-shedding procedures exactly as designed and still produce an unacceptable human outcome.

I propose five governance responsibilities for institutions to address before a crisis arrives.

<table class="gd-table"><thead><tr><th scope="col">Responsibility</th><th scope="col">Core question</th></tr></thead>
<tbody>
<tr><th scope="row">Prioritization</th><td>Which services must remain operational when capacity drops?</td></tr>
<tr><th scope="row">Authority</th><td>Who is legally and operationally authorized to order reduced service?</td></tr>
<tr><th scope="row">Equity</th><td>Which populations or neighborhoods disproportionately absorb the interruption?</td></tr>
<tr><th scope="row">Duration</th><td>How long can reduced service remain tolerable before it becomes an emergency?</td></tr>
<tr><th scope="row">Accountability</th><td>Who reviews the decisions, trade-offs, and human consequences afterward?</td></tr>
</tbody></table>

In a study of Texas households after Winter Storm Uri, Black respondents, renters, and households with children reported longer interruptions <sup><a href="#ref-11" id="cite-11-1" aria-label="Reference 11">[11]</a></sup>. Even where outage durations are identical, their consequences can differ considerably depending on housing quality, medical dependencies, financial resources, and access to alternative shelter.

<figure class="gd-fig" id="figure-4">
<header><span>Figure 04</span>The governance of degradation</header>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 290" role="img" aria-labelledby="gd-title-4 gd-desc-4">
<title id="gd-title-4">The governance of degradation</title>
<desc id="gd-desc-4">Five responsibilities connect engineering capacity to human outcomes. The table above defines each responsibility.</desc>
<rect x="4" y="12" width="128" height="238" rx="5" class="ink"/><text x="68" y="43" class="bold inv">Engineering</text><path d="M20 60h96" class="divider"/><text x="68" y="94" class="inv">Redundancy</text><text x="68" y="128" class="inv">Fault isolation</text><text x="68" y="162" class="inv">Islanding</text><text x="68" y="196" class="inv">Load shedding</text><rect x="146" y="12" width="128" height="238" rx="5" class="lav"/><text x="210" y="43" class="bold fixed">Governance</text><path d="M162 60h96" class="divider"/><text x="210" y="94" class="fixed">Prioritization</text><text x="210" y="128" class="fixed">Authority</text><text x="210" y="162" class="fixed">Equity</text><text x="210" y="196" class="fixed">Duration</text><text x="210" y="230" class="fixed">Accountability</text><rect x="288" y="12" width="128" height="238" rx="5" class="gold"/><text x="352" y="43" class="bold fixed">Outcomes</text><path d="M304 60h96" class="divider"/><text x="352" y="94" class="fixed">Home heating</text><text x="352" y="128" class="fixed">Medical care</text><text x="352" y="162" class="fixed">Crew return</text><text x="352" y="196" class="fixed">Public trust</text><path d="M68 250V274H352V250 M210 250V274 M344 268l8 6 -8 6" class=""/>
</svg>
<figcaption>Engineering determines what can keep running. Governance determines who can count on it and for how long.</figcaption>
</figure>

---

## VII. When Space Becomes Civic

Public narratives about space still lean heavily on frontiers, destiny, and exploration. Eventually, infrastructure produces administration. Someone has to schedule maintenance, negotiate labor protections, settle disputes over resources, and decide how emergencies will be handled.

In other words, space gradually becomes civic.

Once mechanics rotate through surface facilities and maintenance crews keep power systems running as ordinary employment, off-world communities will have to answer the same five governance questions as any municipal utility. Who can override the priorities written into a controller when a crew working outside the habitat needs power to get home?

---

## VIII. Designing for Survivability

I keep returning to those ten days in Altus. Somewhere, an electrical system was being assessed, repaired, and restored according to engineering priorities, available resources, and operational constraints. My parents were living inside the consequences of those decisions.

A utility can measure restoration in megawatts, circuits, and customer outages. A household measures it differently. How cold is the house? How much food is left? How long can we stay here?

Any serious definition of infrastructure resilience must be capable of answering questions at both scales.

---

## References

<ol class="gd-refs">
<li id="ref-1">National Academies of Sciences, Engineering, and Medicine (2017). <a href="https://www.nationalacademies.org/read/24836/chapter/3">Enhancing the Resilience of the Nation’s Electricity System</a>. <a href="#cite-1-1" aria-label="Return to citation 1, occurrence 1">↩1</a> <a href="#cite-1-2" aria-label="Return to citation 1, occurrence 2">↩2</a> <a href="#cite-1-3" aria-label="Return to citation 1, occurrence 3">↩3</a></li>
<li id="ref-2">U.S. Department of Energy (2017). <a href="https://www.energy.gov/policy/quadrennial-energy-review-second-installment">Quadrennial Energy Review, second installment. Transforming the Nation’s Electricity System</a>. <a href="#cite-2-1" aria-label="Return to citation 2, occurrence 1">↩1</a> <a href="#cite-2-2" aria-label="Return to citation 2, occurrence 2">↩2</a></li>
<li id="ref-3">NASA (2023). <a href="https://ntrs.nasa.gov/citations/20230002706">Moon-to-Mars Architecture Definition Document</a>. <a href="#cite-3-1" aria-label="Return to citation 3, occurrence 1">↩1</a> <a href="#cite-3-2" aria-label="Return to citation 3, occurrence 2">↩2</a></li>
<li id="ref-4">FERC, NERC and regional entity staff (2021). <a href="https://www.ferc.gov/sites/default/files/2021-11/Cold%20Weather%20Report_%20November%202021.pdf#page=168">The February 2021 Cold Weather Outages in Texas and the South Central United States</a>. <a href="#cite-4-1" aria-label="Return to citation 4, occurrence 1">↩1</a> <a href="#cite-4-2" aria-label="Return to citation 4, occurrence 2">↩2</a> <a href="#cite-4-3" aria-label="Return to citation 4, occurrence 3">↩3</a></li>
<li id="ref-5">NASA. <a href="https://ntrs.nasa.gov/citations/19710003598">Apollo 13 Mission Report</a>. <a href="#cite-5-1" aria-label="Return to citation 5, occurrence 1">↩</a></li>
<li id="ref-6">NASA (April 1, 2026). <a href="https://www.nasa.gov/blogs/missions/2026/04/01/artemis-ii-flight-update-proximity-operations-complete-perigee-raise-burn-up-next/">Artemis II Flight Update: Proximity Operations Complete, Perigee Raise Burn Up Next</a>. <a href="#cite-6-1" aria-label="Return to citation 6, occurrence 1">↩</a></li>
<li id="ref-7">NASA (March 24, 2026). <a href="https://www.nasa.gov/news-release/nasa-unveils-initiatives-to-achieve-americas-national-space-policy/">NASA Unveils Initiatives to Achieve America’s National Space Policy</a>. <a href="#cite-7-1" aria-label="Return to citation 7, occurrence 1">↩</a></li>
<li id="ref-8">Jeffrey Csank and John H. Scott, NASA (2022), slide 34. <a href="https://ntrs.nasa.gov/citations/20220005893">Power and Energy for the Lunar Surface</a>. <a href="#cite-8-1" aria-label="Return to citation 8, occurrence 1">↩</a></li>
<li id="ref-9">NOAA Space Weather Prediction Center. <a href="https://www.swpc.noaa.gov/phenomena/geomagnetic-storms">Geomagnetic Storms</a>. <a href="#cite-9-1" aria-label="Return to citation 9, occurrence 1">↩</a></li>
<li id="ref-10">U.S. Department of Energy (2024). <a href="https://www.energy.gov/sites/default/files/2024-01/2024-01-18%20Microgrid%20Overview%20Fact%20Sheet.pdf">Microgrid Overview</a>. <a href="#cite-10-1" aria-label="Return to citation 10, occurrence 1">↩</a></li>
<li id="ref-11">Sara E. Grineski et al., American Journal of Public Health 113 (2023), 30–34. <a href="https://pubmed.ncbi.nlm.nih.gov/36356281/">Social Disparities in the Duration of Power and Piped Water Outages in Texas After Winter Storm Uri</a>. <a href="#cite-11-1" aria-label="Return to citation 11, occurrence 1">↩</a></li>
</ol>
<a href="#contents">Back to contents ↑</a>

<style>
.gd-nav,.gd-fig,.gd-table,.gd-refs{font: 1rem/1.5 var(--font-ui);margin:2rem 0}
.gd-nav{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:.45rem 1rem}
.gd-nav strong{grid-column:1/-1}
.gd-nav a{border-bottom:1px solid var(--line);padding:.35rem 0}
.publication-body:has(.gd-nav) :is(h2,[id]){scroll-margin-top:6rem}
.publication-body:has(.gd-nav) sup{font: .75em var(--font-ui);margin-inline:.09em}
.gd-fig{margin:2.25rem 0;border-top:2px solid var(--title);padding-top:1rem}
.gd-fig header{font:600 1.28rem/1.32 var(--font-display)}
.gd-fig header span{display:block;font:600 .82rem var(--font-ui);text-transform:uppercase;letter-spacing:.09em;margin-bottom:.4rem}
.gd-fig svg{display:block;width:100%;max-width:34rem;height:auto;margin:1rem auto;color:#252b33;fill:none;stroke:currentColor;stroke-width:1.3}
.gd-fig text{fill:currentColor;stroke:none;font:15px var(--font-ui);text-anchor:middle}
.gd-fig .bold{font-weight:700}
.gd-fig .fixed{fill:#252b33}
.gd-fig .inv{fill:white}
.gd-fig .ink{fill:#252b33}
.gd-fig .gold{fill:#ffe59b}
.gd-fig .lav{fill:#d3cce2}
.gd-fig .dash{stroke-dasharray:4 4}
.gd-fig .heavy{stroke-width:3}
.gd-fig .divider{stroke:#938e98}
.gd-fig .hollow{stroke:#88799e;stroke-width:3}
.gd-fig figcaption{font-size:1rem;line-height:1.5}
.gd-table{width:100%;border-collapse:collapse}
.gd-table :is(th,td){padding:.8rem .4rem;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}
.gd-refs li{margin-bottom:1rem;overflow-wrap:anywhere}
@media(max-width:520px){.gd-table{font-size:.9rem}.gd-table :is(th,td){padding:.6rem .2rem}}
@media screen and (prefers-color-scheme:dark){.gd-fig svg{background:#20252d;color:#f5f3ed;border-radius:.4rem}}
</style>
