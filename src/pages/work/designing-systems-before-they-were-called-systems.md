---
layout: "../../layouts/CaseStudyLayout.astro"
title: "Before We Called Them Design Systems"
shortTitle: "Before We Called Them Design Systems"
description: "At Netscape, AOL, Friendster, Yahoo!, and Evernote, I designed interfaces for personalized portals, social networks, and mobile applications. These archival specifications and sketches document the shared rules behind those experiences, from replacing a module on a homepage to distinguishing a saved idea from a recorded meal."
listingDescription: "From AOL's modular portals to Evernote's mobile concepts, I defined how interfaces behaved as content and context changed. Archival specifications, screens, and sketches show the decisions behind reusable layouts, profile states, personalization, and capture workflows, including where consistency depended on the larger product."
company: "Netscape · AOL · Friendster · Yahoo! · Evernote"
role: "Product & Interaction Designer"
timeframe: "1997–2012 · Selected work"
listingTimeframe: "1997–2012"
group: "systems-frameworks"
order: 40
tags: ["Systems Design", "Information Architecture", "Product Ecosystems", "Interaction Design"]
relatedContent:
- title: Every Square Had an Owner
  href: /writing/field-studies/stanford-improv/
  type: Field study
- title: The Network Couldn't Hold
  href: /writing/field-studies/friendster/
  type: Field study
- title: Palette as Exploration
  href: /writing/field-studies/evernote-research/
  type: Field study
---

---

## AOL AND NETSCAPE: DEFINING WHAT COULD CHANGE

My work on My Netscape and My AOL involved giving people control over the information on their personal homepage. Supporting that choice meant specifying which parts of the interface stayed predictable as the content changed.

An AOL QuickView specification in my archive shows six modules arranged in two rows. Weather, maps, games, and other content share a recognizable heading and editing control. The redlines define dimensions, typography, and spacing across the arrangement.

The companion dialog records what happens when someone adds content to that layout: they choose an existing module to remove. Adding something new required a decision about what it would replace. That behavior belonged in the specification alongside the pixel measurements.

Inside AOL Communicator Mail, the problem involved fitting live web content into an existing desktop application. I specified the spacing, scrolling boundaries, and room for additional modules so portal content could sit beneath the mail interface. The details reached down to four-pixel gaps, while also accounting for content that continued beyond the visible window.

These documents show the form this work took in my practice then. We spelled out shared rules in annotated screens and interaction flows, making room for variation without asking each module to invent its own conventions.

<figure class="case-study-figure case-study-archive">
<div class="case-study-archive-lead">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/aol-quickview-layout.webp" aria-label="Enlarge AOL QuickView layout specification" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/aol-quickview-layout.webp" width="807" height="479" alt="AOL QuickView specification showing six content modules with repeated headings and Edit controls, annotated dimensions, and spacing rules." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
</a>
</div>
<div class="case-study-archive-supporting">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/aol-quickview-replacement.webp" aria-label="Enlarge QuickView replacement dialog" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/aol-quickview-replacement.webp" width="740" height="360" alt="AOL QuickView add-module dialog asks the user to choose existing content to remove, with redline measurements and button asset names." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">QuickView replacement dialog</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/aol-communicator-mail.webp" aria-label="Enlarge Communicator Mail integration" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/aol-communicator-mail.webp" width="830" height="863" alt="AOL Communicator Mail with My AOL news, portfolio, and weather modules below the mail interface, annotated with spacing and scrollbar rules." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Communicator Mail integration</span>
</a>
</div>
<figcaption>Figure 1. Archival AOL specifications define repeated module structure, the replacement choice required to add content to the QuickView layout, and the placement of web modules inside a desktop mail client.</figcaption>
</figure>

---

## FRIENDSTER: KEEPING RELATIONSHIPS UNDERSTANDABLE

At Friendster, I worked on interfaces for profiles, people search, and navigating relationships. The same person could appear as a detailed profile, a search result, or a member of someone else’s friend list. Each view needed enough context to help someone recognize the person and understand what they could do next.

The archived search screen shows a repeated card structure with names, locations, limited-profile labels, and actions for connecting or opening a profile. The profile screen brings identity details, photographs, editing controls, and a visible friend network together.

Those patterns depended on the platform returning consistent information. Refreshing a page could return a different friend count. Someone could recognize every control and still be uncertain about the relationship state the page displayed.

That experience widened what I looked for in an interface review. Consistent presentation established an expectation about the information underneath it. When the system could not maintain that expectation, the design problem extended beyond the screen.

<figure class="case-study-figure case-study-archive">
<div class="case-study-archive-lead">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/friendster-search.webp" aria-label="Enlarge Friendster people search" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/friendster-search.webp" width="879" height="463" alt="Friendster people-search cards show names, locations, limited-profile labels, and different actions beside Name, School, and Hometown search tabs." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
</a>
</div>
<div class="case-study-archive-supporting">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/friendster-profile.webp" aria-label="Enlarge Friendster profile" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/friendster-profile.webp" width="1003" height="648" alt="Friendster profile groups identity details, photographs, editing controls, and a grid of friends." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Friendster profile</span>
</a>
</div>
<figcaption>Figure 2. Archival Friendster screens show how identity and relationship information appeared in search results and a full profile, including limited-profile labels and different available actions.</figcaption>
</figure>

---

## MY YAHOO!: A PAGE THE USER COULD REARRANGE

Yahoo brought me in to redesign My Yahoo! partly because I had worked on My Netscape and My AOL. On a personalized homepage, the user could decide that weather deserved more space than finance, or move a news module beside something entirely different. A module’s heading and controls still needed to make sense in its new position.

My 2006 Stock Portfolio specification for this work, internally called My World, shows how detailed those interaction rules became. I specified inline watchlist editing, adding a symbol directly to a list, reordering quotes by dragging, and looking up a symbol without leaving the page. The design used rollover charts to show more market detail within the module’s limited space.

Later My Yahoo! captures in my archive show content selection, tabs, and RSS feeds, along with a sign-in prompt explaining that changes might be lost unless the visitor saved them through an account. Those screens provide context for the broader portal. Personalization involved both changing a page and understanding what would persist when someone returned.

The portfolio needed its own financial controls while remaining part of a homepage the user could keep rearranging. That required working through the behavior inside a module and the conventions it shared with its neighbors.

<figure class="case-study-figure case-study-archive">
<div class="case-study-archive-lead">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/yahoo-stock-portfolio.webp" aria-label="Enlarge My World Stock Portfolio specification" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/yahoo-stock-portfolio.webp" width="1172" height="744" alt="Stock Portfolio specification labeled My World shows quote lists, market charts, and annotations for inline editing, symbol lookup, and drag-and-drop ordering." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
</a>
</div>
<div class="case-study-archive-supporting">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/yahoo-home.webp" aria-label="Enlarge Later My Yahoo! homepage" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/yahoo-home.webp" width="1049" height="646" alt="My Yahoo! homepage capture shows weather, news, and mail modules below page tabs and a sign-in warning about saving changes." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Later My Yahoo! homepage</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/yahoo-add-content.webp" aria-label="Enlarge My Yahoo! Add Content" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/yahoo-add-content.webp" width="1050" height="646" alt="My Yahoo! Add Content panel presents content search, categories, module choices, RSS feeds, and a completion button above the personalized page." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">My Yahoo! Add Content</span>
</a>
</div>
<figcaption>Figure 3. The 2006 Stock Portfolio specification uses My World, the internal name for the My Yahoo! work. Its annotations define editing, reordering, symbol lookup, and chart behavior. Later portal captures provide context for module arrangement and content selection.</figcaption>
</figure>

---

## EVERNOTE: SEPARATING IDEAS, PLANS, AND MEMORIES

At Evernote, companion apps let us work through focused questions about capture and memory. I designed Hello end to end and contributed early concepts and sketches to Food.

My 2012 Food storyboards followed an idea from something a person wanted to try to something they had planned or experienced. I explored a notebook metaphor with different visual treatments for those states:

- **Inspiration** used an organized grid for browsing recipes and ideas.
- **Saved ideas** appeared as loose clippings that could remain in Someday or receive a scheduled date.
- **Meal memories** used scrapbook-like pages combining photographs, notes, and place information.

The distinctions did practical work. A date badge could separate a planned meal from an idea someone had merely saved. A calendar connected scheduled items to a day. The sketches explored flipping a clipping to reveal its fields, opening drawers for places and tags, and touching part of a meal record to edit it.

I used the storyboards to work through the order of those actions while the interaction model was still open. A page flip affected where fields appeared; a scheduled date changed how the same clipping appeared elsewhere. Drawing the sequence let me examine those relationships together.

Working across companion products also made the question of consistency more demanding. A familiar pattern could help someone carry knowledge from one app into another, while a different task might need a different treatment. In Food, making every page look identical would have obscured the distinction between an idea, a plan, and a memory.

<figure class="case-study-figure case-study-archive">
<div class="case-study-archive-lead">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/evernote-food-page-states.webp" aria-label="Enlarge Evernote Food page states" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/evernote-food-page-states.webp" width="1109" height="1440" alt="Evernote Food concept sketches distinguish organized inspiration, loose Someday clippings, and meal memories, with calendar dates and touch-to-edit behavior." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
</a>
</div>
<div class="case-study-archive-supporting">
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/evernote-food-opening.webp" aria-label="Enlarge Opening and clipping" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/evernote-food-opening.webp" width="1109" height="1440" alt="Evernote Food storyboard explores notebook navigation, browsing inspiration, flipping a card to reveal fields, and clipping or sharing an idea." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Opening and clipping</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/evernote-food-scheduling.webp" aria-label="Enlarge Scheduling and content creation" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/evernote-food-scheduling.webp" width="1109" height="1440" alt="Evernote Food concept sheet explores scheduling a clipped idea, adding photos and text, section navigation, and a long meal record." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Scheduling and content creation</span>
</a>
<a class="case-study-image-link" href="/images/work/case-studies/systems-foundations/evernote-food-search.webp" aria-label="Enlarge Search, places, and tags" title="Enlarge image">
<img src="/images/work/case-studies/systems-foundations/evernote-food-search.webp" width="1109" height="1440" alt="Evernote Food sketches show search in inspiration, clippings, and memories, with overlays for places and tags." loading="lazy" decoding="async" />
<span class="case-study-image-action" aria-hidden="true" data-pagefind-ignore><svg viewBox="0 0 24 24" width="18" height="18" fill="none" focusable="false"><path d="M8 3H3v5m13-5h5v5m0 8v5h-5m-8 0H3v-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" /></svg></span>
<span class="case-study-archive-label">Search, places, and tags</span>
</a>
</div>
<figcaption>Figure 4. Early Evernote Food concept sketches explore distinctions between inspiration, saved ideas, scheduled meals, and meal records. The supporting sheets work through navigation, clipping, search, and contextual editing.</figcaption>
</figure>

---

## WHAT CARRIED FORWARD

Looking through this archive, I can trace a habit that remains part of my work: following an interface decision beyond the screen where it first appears. A new module affects an existing layout. A profile depends on relationship data. A saved item needs a recognizable place when someone returns to it.

I brought that attention into the account portal at Autodesk and into later data-platform and automation work. The questions became larger, but I still needed to understand which rules people could rely on and what had to happen elsewhere for those rules to hold.

The old QuickView dialog makes that responsibility concrete. Before a new module could appear, someone had to decide what it would replace. The design included that consequence, down to the choice the person would have to make.
