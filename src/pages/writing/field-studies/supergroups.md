---
layout: "../../../layouts/PublicationLayout.astro"
title: "Before the Family Group Chat"
subtitle: "Designing a private social network in 1999."
description: "I hand-coded a refrigerator for SuperFamily in 1999. Rebuilding it from archived HTML made me wonder how many of our family websites had a membership of one."
company: "SuperGroups"
pubDate: "2026-12-28"
heroImage: "/images/writing/field-study-supergroups.webp"
heroAlt: "Before the Family Group Chat beside a beige CRT monitor displaying a mint green refrigerator with two yellow notes in a vintage browser."
tags: ["Field Studies", "Interaction Design", "Early Web"]
tier: "tier-1"
---

I can tell you precisely where I put a transparent GIF on a website more than twenty-six years ago. I wish I could say the same for the contents of the refrigerator.

In December 2026, while going through some of my old portfolio materials, I came across a handful of images from a company called SuperGroups. Most were landing pages. I was curious whether any of the software I had helped develop there had survived, including a feature of SuperFamily.com we called the fridge.

The Internet Archive had captured a public demonstration of the product in the spring of 2000. Much of the artwork was missing, although the HTML was in surprisingly good shape, and I recognized my work immediately.

<pre style="white-space:pre-wrap;overflow-wrap:anywhere"><code>&lt;TR&gt;&lt;TD&gt;&lt;img src="/tour/art/fridge/cleargif.gif" height=1 width=410&gt;&lt;/TD&gt;&lt;/TR&gt;</code></pre>

I wrote all of that HTML by hand. I never had much use for Dreamweaver. It was horrible with nested tables.

In 1999, I was living in Rio Rancho, New Mexico, and working for Mark Weinstein at SuperGroups in Albuquerque. I had fallen in love with Albuquerque passing through it as a teenager and welcomed the opportunity to spend some time there.

When people asked what I did for a living, my answer was straightforward.

*I write software on the web that helps connect people.*

We had a couple of visual designers and people responsible for the back end of the applications. I was responsible for interaction design and front-end development.

SuperFamily allowed people to establish private websites for their families. We also had a Spanish-language version called SuperFamilia and a product called SuperFriends that I had almost completely forgotten about until I came across it in the archive. According to [our own marketing materials](https://web.archive.org/web/20000302142531/http://www.superfamily.com/cgi-bin/index2.pl), SuperFriends was intended for groups of friends, sports teams, clubs and alumni organizations. I remember discussions about the suitability of SuperFamily for a PTA or a mothers’ group.

I suppose I was designing social networks. I don’t recall describing them that way at the time.

## How do you design something people have never used?

One of the luxuries of designing software today is the amount of borrowed learning available to us. I can introduce someone to a product they have never seen and make a long list of assumptions about what they already know how to do.

In 1999, we were still sorting out how a shopping cart should work on the internet.

With SuperFamily, we had the benefit of being able to look around the house. We were designing for anyone in the household, with the assumption that several of those people might be using the same computer.

I have [written previously about the refrigerator](/writing/before-we-called-it-social/) and its role as a communication device in the American household. There was also something I liked about making the experience of visiting a family website feel a little like coming home.

Our refrigerator was an old-fashioned, single-door model on which members of the family could leave notes for one another. I built the interactions directly in HTML and JavaScript. The door handle changed appearance when you moved your mouse over it. Clicking on it opened the refrigerator.

For the life of me, I cannot remember what was inside.

<figure class="publication-figure">
  <iframe src="/interactive/superfamily.html" title="Explore the reconstructed SuperFamily refrigerator" style="display:block;width:100%;border:0;height:1080px"></iframe>
  <figcaption><strong>Interactive Figure 1. The SuperFamily refrigerator.</strong> I reconstructed the artwork around the messages and HTML from the <a href="https://web.archive.org/web/20000525030751/http://www.superfamily.com/tour/html/fridge.html">May 25, 2000 product demonstration</a>. <a href="/interactive/superfamily.html" target="_blank" rel="noopener">Open the refrigerator in a separate window</a>.</figcaption>
</figure>

I remembered yellow Post-it notes. What I found in the source code was a series of messages in different colors, set in Comic Sans.

A visit to the [family membership page](https://web.archive.org/web/20000304111158/http://www.superfamily.com/tour/html/members.html) helped explain the colors. Along with uploading a photograph and inviting new members, you could select your own color. MaryAnne’s messages on the refrigerator were purple, which happened to be the color associated with her account in the demonstration.

I am colorblind, incidentally.

I also remember doing some research with prospective users, probably over the phone. Looking at the product today, I have a long list of questions of my own.

## Who establishes the household?

Mark had taken a deliberate philosophical position on privacy. As I recall, one person established the family and invited the other members by email. I don’t remember us spending much time discussing how someone might discover another family on SuperFamily.

Our demonstration household included MaryAnne, Elizabeth, Jenna, Louise, Maggie and Tom. A separate section of the membership page listed three people who had been invited to join.

Kevin, Melissa and William.

Looking at that screen today, I am almost more interested in those three people than I am in the six who were already there. Had this been an actual household, how long ago had MaryAnne invited them? Did they have internet access at home? Were they remotely interested in having a family website?

MaryAnne was what I would eventually come to describe as a supernode. Acquiring her as a customer potentially gave us access to an entire family, although much of the responsibility for acquiring the rest of that family fell to MaryAnne.

I would be interested in knowing how many of our family websites had a membership of one.

Today, one of the first things I’d want to measure is how frequently the second member of a household joined and how often that person came back.

Getting MaryAnne there in the first place presented another challenge.

We had a billboard on Interstate 25 just north of the Big I in Albuquerque.

I remember it sitting at an odd angle to the roadway with so much going on that I’m not sure what anybody doing seventy miles an hour was supposed to get out of it. I’m also curious how much of our prospective audience at the time was in Albuquerque.

Mark had relationships in New York and Los Angeles, and my exposure to the business side of the company was limited. I knew what was on the hood. I seldom had an opportunity to see what was underneath it.

One potential customer that made sense to me was the United States Department of Defense. I remember frequent conversations about providing a version of SuperFamily for military families with loved ones deployed overseas. I wasn’t involved in those discussions and have no idea how far they progressed.

Having grown up in [an Air Force town in Oklahoma](/writing/what-comes-home-with-you/), I appreciated the appeal of being able to see what was on the refrigerator at home from six thousand miles away.

## What if nobody opens the refrigerator?

There is an occupational hazard associated with revisiting software you designed twenty-six years ago. Given enough time, you can construct a perfectly logical explanation for a decision you have no recollection of making.

I found a page in the archive explaining [why SuperFamily was free](https://web.archive.org/web/20000304054150/http://www.superfamily.com/about/cgi/whyfree.pl). We were relying on advertising and corporate sponsorships, with the ability to deliver advertising based on a household’s ZIP code.

As I began piecing the refrigerator back together, it occurred to me that the outside of the appliance could have served as the family’s message board and an entry point to other parts of the product, while the inside could have supported a good portion of the business.

Imagine opening your refrigerator and finding coupons from a local grocery store or promotions from companies whose products might otherwise occupy those shelves.

It makes perfect sense to me.

I have absolutely no idea whether that was what we did.

The [surviving HTML for the open refrigerator](https://web.archive.org/web/20000408213054/http://www.superfamily.com/tour/html/fridgeopen.html) references a banner advertisement and a 500-by-593-pixel JPEG called *fridgeinterioropen.jpg*. I have yet to locate a surviving copy of the artwork.

Even assuming my reconstruction of the business model is accurate, we had given people a reason to visit the refrigerator. What reason had we given them to open it?

## Would I have invested in SuperFamily?

Years later, I sat on a governing board at [CA Technologies](/writing/the-other-return-on-investment/) evaluating early-stage companies and helping founders establish whether they had identified a problem important enough to sustain a business.

I would love to have had my twenty-six-year-old self come before that board. One of my first questions would have been whether he had established a SuperFamily website for his own family.

I hadn’t.

Here I was living in New Mexico with my parents back in Oklahoma. I had internet access, knew how to operate the software and, in the unlikely event I encountered a technical problem, had a pretty good idea where to find the people responsible for fixing it.

I’d love to hear what I had to say for myself.

I left SuperGroups in early 2000 for an opportunity at [idealab!](/writing/field-studies/idealab/). I lost track of the company shortly thereafter.

Within a few years, there was an abundance of companies trying to figure out how to connect people on the internet. Ryze, Friendster, Tribe.net, MySpace, Orkut, hi5 and Bebo come to mind. I was fond of Tribe.net.

I eventually became the first designer at [Friendster](/writing/field-studies/friendster/) and later contributed to conversations around Yahoo! 360°. By then, people had established preferences about how they used the internet. They had favorite search engines, email addresses they had maintained for years and increasingly well-established communities online. Universities had provided an especially fertile environment for some of those communities to develop.

I consider Mark Weinstein one of the pioneers of social networking. I think he was early, and having spent several years evaluating startups myself, I’m still unsure how I might have advised him to build a sustainable business around what he had recognized.

He also made an investment in my professional development that outlasted the company by decades.

Mark brought in a speaker to talk to us about W. Edwards Deming and the influence of his management philosophy on Toyota. The idea that someone working on an assembly line could be entrusted with the authority to stop it fascinated me. By the time I was [managing a design organization at Autodesk](/writing/inside-a-design-organization/), much of what I had learned in that presentation about empowering the people closest to the work had become instinctive.

I doubt Mark has any idea how often I have thought about that presentation.

If you had asked me what I would use to recreate SuperFamily today, my first inclination would have been to suggest a private Facebook Group, which I realize is an awfully 2015 answer to a question about 1999.

I think SuperFamily became the family group text.

I can now purchase a refrigerator with an internet connection and a touchscreen capable of displaying messages for members of my household. In 1999, I spent part of my professional life figuring out how to put a refrigerator on the internet.

I suspect I would still just text someone to wash the dishes.

---

*Historical note: This field study draws on my recollections of working at SuperGroups, surviving portfolio materials and public demonstration pages preserved by the Internet Archive between March and May 2000. The interactive reconstruction is based on recovered source code. Original graphical assets were unavailable.*
