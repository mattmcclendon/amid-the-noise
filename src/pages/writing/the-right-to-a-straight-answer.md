---
layout: "../../layouts/PublicationLayout.astro"
title: "The Right to a Straight Answer"
subtitle: "The information families shouldn’t have to chase."
description: "At Muriel Wright, I helped people arrange jail visits and send money to loved ones. Even with nearly thirty years in software design, I struggled to get a straight answer."
pubDate: "2025-07-31"
heroImage: "/images/writing/the-right-to-a-straight-answer.jpg"
heroAlt: "Three blue waiting room seats with a folded tan jacket on one end, beside the essay title and subtitle."
tags: ["Civic Systems","UX","Accountability"]
tier: "tier-1"
---

<link rel="stylesheet" href="/custody-status.css">

I learned how to put money on someone’s books while I was at [Muriel Wright](/writing/the-first-calm-room/).

I was there voluntarily, in residential treatment for addiction, and had very little experience with the criminal justice system. Several of the people I spent those ninety days with had friends or family members at Elmwood Correctional Facility or the Main Jail in San Jose. One of the complaints I heard most often was how difficult it was to get a straight answer about anything.

I helped some of them figure out how to put money into a commissary account or arrange a visit. As a designer, I was fascinated. I had never had occasion to use either service, and I could hear the stress in people’s voices as they explained what they were trying to do.

I kept thinking about someone sitting in a cold cell, possibly frightened, possibly hungry, who might appreciate a few creature comforts. Sitting beside me was someone who wanted to provide them.

By then I had spent nearly thirty years designing software, and [I was having trouble figuring some of this out myself](/writing/designer-welfare-office/).

Even after we figured out how to send the money, when would it be available to spend? Would the person know who sent it? How would we know they had received it?

Having worked on [financial software](/writing/the-moment-a-data-model-touches-money/), I appreciate the distinction between confirming that you’ve taken $50 out of my account and telling me my friend can spend it.

My AA sponsor once waited about three hours to visit a mutual friend. I heard similar stories from people who had [scheduled a visit](https://files.santaclaracounty.gov/exjcpb1666/2025-04/jail-reform-recommendations-interim-report-7-april-2025.pdf?VersionId=YLU.vcrC20_Ia4g.bF30hhdhfq9kdZOw#page=26), arrived on time, and sat for hours with very little information about whether they were going to see anyone that day.

I imagine running a jail involves complications I know very little about. I could say the same thing about running an airport. I still expect somebody to tell me when my flight is delayed.

I have heard enough variations of “They shouldn’t have been doing it in the first place” to wonder how much of that attitude finds its way into decisions about what information to make available and to whom. I have no way of knowing what motivated the people who made those decisions. From where I sat, the overwhelming impression was that nobody cared.

Some of the people in jail are awaiting trial. Someone who relapsed and got picked up for a DUI may have an AA sponsor trying to get in to see them. And frankly, I have very little interest in establishing what someone was convicted of before deciding whether their mother deserves accurate information about visiting them.

If Santa Clara County hired me to work on this, I would set up shop in the visitation areas at both facilities. I would also spend some time in the offices of local bail bondsmen.

My first question would be “What do you know?”

Do you know where your loved one is? Have they been booked? Do you know whether they’re eligible for release or when they’re due in court? Who told you, and how confident are you that the information is still accurate?

I would ask the people behind the counter to show me what they could see from their side. If they can’t get a straight answer either, [who has to make the second trip](/writing/the-cost-of-being-legible/)?

I suspect I would borrow quite a bit from Amazon. Once I place an order, I can see what has happened to it, when it happened, and when I can expect it to arrive. If the delivery date changes, Amazon lets me know.

If I’m sitting in a waiting room and nobody knows when visits will resume, I’d be happy to hear from someone who can tell me whether I can go get lunch without losing my place in line.

<figure class="custody-status">
<figcaption>Figure 1 · A custody record for an authorized family member</figcaption>
<fieldset>
<legend>Choose a time to see what the family knows</legend>
<div class="custody-head"><b>Where is Alex?</b><span>Fictional example</span></div>
<div>Thursday, July 31 · Select a time to follow the transfer.</div>
<input type="radio" name="custody-time" id="custody-0" aria-controls="record-0"><label for="custody-0">8:10 am<span>Booked</span></label><input type="radio" name="custody-time" id="custody-1" aria-controls="record-1" checked><label for="custody-1">10:20 am<span>Transfer</span></label><input type="radio" name="custody-time" id="custody-2" aria-controls="record-2"><label for="custody-2">11:12 am<span>Arrival</span></label><input type="radio" name="custody-time" id="custody-3" aria-controls="record-3"><label for="custody-3">12:40 pm<span>Housing</span></label>
<section id="record-0" aria-label="Booking complete">
<div class="custody-location"><small>Last confirmed at 8:10 am</small><strong>Central Intake</strong><b>Booking complete</b>. Central Intake confirmed Alex is here at 8:10 am. No housing assignment yet.</div>
<dl>
<dt>Who has custody?</dt><dd>Central Intake · Booking desk</dd>
<dt>Court appearance</dt><dd>No hearing time confirmed.</dd>
<dt>Next update</dt><dd>Check back at 10:30 am for a housing update.</dd>
</dl>
</section>
<section id="record-1" aria-label="Transfer in progress">
<div class="custody-location"><small>Last confirmed at 10:20 am</small><strong>In transit from Central Intake</strong><b>Transfer in progress</b>. Alex left Central Intake at 10:20 am. North Valley is the planned destination. Arrival has not been confirmed.</div>
<dl>
<dt>Who has custody?</dt><dd>County Transport · Transfer desk</dd>
<dt>Court appearance</dt><dd>No hearing time confirmed.</dd>
<dt>Next update</dt><dd>The transfer desk will update this record by 11:30 am, even if Alex is still in transit.</dd>
</dl>
</section>
<section id="record-2" aria-label="Arrival confirmed">
<div class="custody-location"><small>Last confirmed at 11:12 am</small><strong>North Valley</strong><b>Arrival confirmed</b>. North Valley confirmed Alex arrived at 11:12 am and took over custody from County Transport.</div>
<dl>
<dt>Who has custody?</dt><dd>North Valley · Intake desk</dd>
<dt>Court appearance</dt><dd>No hearing time confirmed.</dd>
<dt>Next update</dt><dd>The intake desk will confirm the housing assignment by 1:00 pm.</dd>
</dl>
</section>
<section id="record-3" aria-label="Housing confirmed">
<div class="custody-location"><small>Last confirmed at 12:40 pm</small><strong>North Valley</strong><b>Housing confirmed</b>. Alex is being held at North Valley pending a first court appearance.</div>
<dl>
<dt>Who has custody?</dt><dd>North Valley · Family information desk</dd>
<dt>Court appearance</dt><dd>Friday, August 1 at 9:00 am · County Courthouse, Room 2.</dd>
<dt>Next update</dt><dd>The family information desk will update this record after the hearing or sooner if Alex moves.</dd>
</dl>
</section>
</fieldset>
<small>This design uses fictional people, facilities and procedures. It shows what a family could see without disclosing a transport route or a cell number.</small>
</figure>

There are good reasons to restrict access to information about minors or to withhold someone’s location when disclosing it could put them in danger. I’ve spent years designing software in which different people are entitled to see different things. As far as I’m concerned, the minute the government takes someone into custody, it assumes responsibility for knowing where that person is and being able to account for them. That includes the time between leaving one facility and arriving at another.

In July 2025, the City of Cupertino [reported spending or committing $62,250](https://www.cupertino.gov/files/assets/city/v/1/departments/documents/city-council/council-informational-memos/2025/07-july-24-2025-fourth-quarter-update-for-year-two-of-the-fy-23-25-city-work-program.pdf#page=6) to a program involving fifteen Flock Safety license plate readers monitored by the Santa Clara County Sheriff’s Office.

I find it fascinating how technologically sophisticated we are willing to become when we want to establish the whereabouts of someone we suspect of committing a crime, and how difficult it can be to establish that same person’s whereabouts once we have taken them into custody.

In June 2025, [The Guardian](https://www.theguardian.com/us-news/2025/jun/21/los-angeles-ice-immigration-raids-impact) reported on a woman who watched immigration agents take her father into custody during a workplace raid in Los Angeles. She spent hours refreshing the [ICE detainee locator](https://locator.ice.gov/odls/) and went days without knowing where he was. Local community organizers eventually helped her find him.

More than a week after his arrest, she was finally able to put money on his books so he could call her.
