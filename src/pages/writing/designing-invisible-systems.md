---
layout: "../../layouts/PublicationLayout.astro"
title: "Designing Invisible Systems"
subtitle: "A career spent translating complexity into human judgment"
description: "From social identity systems and ambient memory to semiconductor tooling and infrastructure topology, a reflection on three decades spent designing interfaces for systems most people never see."
pubDate: "2026-05-10"
heroImage: "/images/writing/designing-invisible-systems.webp"
heroAlt: "Abstract network structures and system diagrams fading into layered interface fragments against a soft neutral background."
tags: ["Systems Design", "Infrastructure", "AI Systems", "Information Architecture"]
tier: "tier-1"
revised: true
---

One screen from Cisco OnPlus still stays with me. It showed a DSL line approaching capacity and put the connection metrics alongside an upgrade recommendation. A small business could still have a working connection when the warning appeared. That gave the person responsible for the network a chance to look at the readings and decide whether the business was getting close to outgrowing the line.

<figure class="artifact-figure artifact-figure--wide">
  <img src="/images/writing/cisco-onplus-dsl-recommendation.webp" alt="Cisco OnPlus DSL recommendation modal showing connection capacity, performance metrics, and upgrade guidance." />
  <figcaption>Cisco OnPlus DSL recommendation. The warning shows connection metrics and upgrade guidance.</figcaption>
</figure>

The topology view helped with a different part of the job. A small-business network might include routers, switches, printers, and access points that an administrator rarely saw together. OnPlus showed where those devices sat in relation to one another and which were reporting problems. If a device was having trouble, the administrator could see what else depended on it before deciding where to look.

<figure class="artifact-figure artifact-figure--wide">
  <img src="/images/writing/cisco-onplus-network-topology.webp" alt="Cisco OnPlus network topology visualization showing clients, health status, and connected systems." />
  <figcaption>Cisco OnPlus topology view showing network devices, connections, and health status.</figcaption>
</figure>

What makes that DSL screen worth returning to is how it framed the decision. Once the software suggests an upgrade, the person reading it needs enough of the underlying evidence to decide whether the suggestion fits. A connection nearing capacity is a reason to look. Whether it calls for an upgrade depends on what the business needs from that line.

## What the screen holds together

An older screenshot of AOL QuickView shows weather, maps, and personalized information in separate modules on one page. Each item could have lived somewhere on its own. Putting them together let someone glance across them without having to remember where to look for each one.

<figure class="artifact-figure artifact-figure--wide">
  <img src="/images/writing/aol-quickview-modular-dashboard.webp" alt="Early AOL QuickView dashboard showing modular widgets for weather, trends, maps, and personalized information surfaces." />
  <figcaption>AOL QuickView dashboard with modules for weather, maps, and personalized information.</figcaption>
</figure>

At Evernote Hello, we were trying to keep a different kind of information together. A contact record could tell you someone’s name and where they worked. If you’d met them briefly at a conference, the detail that brought them back to mind might be where you were standing or who introduced you. Hello treated the encounter as something worth keeping in its own right. A name could sit alongside the place, the time, a note, or a photo from the meeting.

<figure class="artifact-figure artifact-figure--portrait">
  <img src="/images/writing/evernote-hello-encounter-memory.webp" alt="Evernote Hello mobile encounter screen showing a person, location, notes, audio, and photos." />
  <figcaption>Evernote Hello encounter view with a person, location, notes, and media.</figcaption>
</figure>

A detail that seems incidental when you record it can be the thing that helps you remember why you wanted to follow up. We could give those details a place to stay together. The person coming back to them would know which one mattered.

## What the user needs to see

At Autodesk, the move from boxed software to cloud services changed what people needed to know to get back to their work. When the application lived on a computer, it was natural to think first about that machine and the files on it. As accounts, subscriptions, storage, and shared permissions became part of the service, access could depend on arrangements a person rarely had occasion to inspect. The account dashboard brought some of those arrangements into view. Its value became clearest when someone needed to find out why they could no longer get to a tool or a file they’d used before.

<figure class="artifact-figure artifact-figure--wide">
  <img src="/images/writing/autodesk-cloud-services-dashboard.webp" alt="Autodesk cloud services dashboard showing products, services, storage, subscriptions, and access controls." />
  <figcaption>Autodesk cloud dashboard showing products, storage, subscriptions, and access controls.</figcaption>
</figure>

At Cadence, there were good reasons for a screen to be dense. Someone working in Virtuoso might need to move between a schematic and a simulation plot to understand where an unexpected result came from. A summary could help them find where to look. The underlying detail was what let them decide whether the result made sense.

<figure class="artifact-figure artifact-figure--wide artifact-figure--dark">
  <img src="/images/writing/cadence-virtuoso-schematic-editor.webp" alt="Cadence Virtuoso schematic editor showing a dense semiconductor schematic and simulation plots." />
  <figcaption>Cadence Virtuoso schematic editor with a circuit schematic and simulation plots.</figcaption>
</figure>

I used to think of these as moves between industries. Looking at the screenshots together, I can see a question I kept coming back to. How much of the system does a person need to see to make the decision in front of them? At Evernote, preserving a small detail might help someone remember an entire encounter. At Cadence, the detail might be the evidence an engineer needs to question a result. How much belongs on the screen depends on what that person is there to do.

I think about the DSL warning now when I look at an AI interface that recommends a next step. The recommendation may be enough to get my attention. If I’m going to act on it, I want to be able to get back to what prompted it. The part of that OnPlus screen I’d keep is the reading beside the recommendation. It gave the person who knew the business somewhere to begin.

<style>
.artifact-figure {
  margin: 3.5rem auto;
  max-width: 920px;
}

.artifact-figure--wide {
  max-width: 980px;
}

.artifact-figure--portrait {
  max-width: 520px;
}

.artifact-figure img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
  background: #f8f7f4;
}

.artifact-figure--dark img {
  background: #111;
}

.artifact-figure figcaption {
  margin-top: 0.85rem;
  font-size: 0.92rem;
  line-height: 1.45;
  color: var(--muted, #6f6a61);
  text-align: center;
}
</style>
