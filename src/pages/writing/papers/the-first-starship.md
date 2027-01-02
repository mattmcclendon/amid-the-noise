---
layout: "../../../layouts/PublicationLayout.astro"
supportingPaperId: "starship"
unlisted: true
title: "The First Starship"
description: "A five-act ocean conservation exhibition concept with an illustrated visitor walkthrough and interactive webpaper."
pubDate: "2027-01-01"
tags: ["Thought Experiments", "Science", "Systems Design"]
tier: "tier-1"
heroImage: "/images/papers/the-first-starship/orbit.webp"
heroAlt: "Earth seen from orbit dissolves into a forest of giant kelp and a school of silver fish."
heroWidth: 1672
heroHeight: 941
relatedEssays: ["hidden-architecture-of-civilization", "the-ocean-connects-us"]
---

<section id="walkthrough" aria-label="Exhibition walkthrough">
<div class="walk-kicker">An exhibition proposal by Matthew McClendon</div>
<p>I’d like to invite a family to the Monterey Bay Aquarium to take a trip into space. By the time they leave, I’d like the child who came to fly the ship to be looking down at the curb on Cannery Row.</p>
<div class="walk-tools" hidden>
<nav aria-label="Choose an act"></nav>
<button class="walk-mode" type="button">One act at a time</button>
</div>
<section id="departure" data-act="Permission to Launch">
<h2 tabindex="-1"><span>I</span> Permission to Launch</h2>
<img loading="eager" width="1440" height="810" src="/images/papers/the-first-starship/departure.webp" alt="A child and an adult at a low console face an enormous image of Earth. A turquoise line curves along the floor." />
<p>We come around a bend into a dark room. There’s Earth, almost floor to ceiling, with the Pacific facing us. You can hear a fan turning somewhere behind you. If you rest your hand on the rail, you can feel it.</p>
<p>There’s one big button within reach of the smallest person in the family. It says <em>Launch</em>. I think we can count on somebody pushing it.</p>
<p>The fan winds down. A voice asks, “Before we leave, who’s coming with us?” The same question lights up along the rail. Give them a moment to count themselves. Then a line of light runs from under their hands across the floor and right into Monterey Bay on that enormous globe.</p>
<p>We follow it. We hear the surge of water around the corner.</p>
</section>
<section id="discovery" data-act="The Living Ocean">
<h2 tabindex="-1"><span>II</span> The Living Ocean</h2>
<img loading="lazy" width="1440" height="810" src="/images/papers/the-first-starship/discovery.webp" alt="A handwheel and a magnifying port stand in front of a projected kelp forest with an orange fish." />
<p>Now we’re looking through a kelp forest. There’s an orange fish in there somewhere. One of us can turn a wheel to clear the water on the wall. The other can look through a magnifier to see what the filter catches.</p>
<p>I’d put those two stations just far enough apart that you have to tell each other what you see. The better my view of the fish gets, the more little creatures turn up in your eyepiece. With a soft click, a second turn brings up a close view of a mussel drawing those same particles in.</p>
<p>“Can you put its dinner back?”</p>
<figure class="fs" id="filter">
<div class="scene"><img src="/images/papers/the-first-starship/kelp.webp" alt="Light falling through a stand of giant kelp." /><canvas width="900" height="506" aria-hidden="true"></canvas><b>Monterey Bay · Kelp forest</b></div>
<figcaption>
<label>Change the filtration <output>Light</output><input type="range" min="0" max="100" value="25" /></label>
<div class="ends"><span>More particles</span><span>Clearer view</span></div>
<div role="status"></div>
<small>Illustration of a trade-off. The particles and filter settings are hypothetical.</small>
</figcaption>
</figure>
<p>When the wheel turns the other way, the water clouds up again. This time I want to watch the children who worked so hard to get it clear.</p>
<details class="lab"><summary>How much oxygen does the ocean use?</summary>
<figure class="fs" id="oxygen">
<div class="scene"><img loading="lazy" src="/images/papers/the-first-starship/diatom.webp" alt="An imagined microscope view of the fine pores in a circular diatom shell." /><b>Phytoplankton · Diatom</b></div>
<figcaption>
<strong>For every 100 units of oxygen produced on Earth, roughly 50 are made in the ocean. How many of those 50 does ocean life use?</strong>
<div class="options"><button>Very few</button><button>About 25</button><button>Nearly 50</button></div>
<div class="track" aria-hidden="true"><i></i></div>
<div role="status">Make a prediction to compare production and consumption.</div>
</figcaption>
</figure>
</details>
<p>One bright speck slips past the mussel and starts to fall. The line along the rail goes with it.</p>
</section>
<section id="complexity" data-act="Beyond the Reach of Sunlight">
<h2 tabindex="-1"><span>III</span> Beyond the Reach of Sunlight</h2>
<img loading="lazy" width="1440" height="810" src="/images/papers/the-first-starship/complexity.webp" alt="A trail of marine snow leads visitors down a projected ocean wall to a deep-sea vent community." />
<p>The floor stays level. The surface of the ocean rises above our heads. The surge fades until we can hear the quiet clicks of a tracking instrument. Each click lights a point on the rail. Run your hand along it and you can follow that flake of marine snow into the dark.</p>
<figure class="fs" id="descent">
<div class="scene"><img loading="lazy" src="/images/papers/the-first-starship/vent.webp" alt="A cluster of red-plumed tube worms beside a dark hydrothermal vent." /><canvas width="900" height="506" aria-hidden="true"></canvas><b>Pacific Ocean · Illustrative dive</b></div>
<figcaption>
<label>Follow a flake of marine snow <output>0 m</output><input type="range" min="0" max="2500" step="50" value="0" /></label>
<div class="ends"><span>Surface</span><span>Vent field</span></div>
<div role="status"></div>
<small>A composite journey. Most flakes will never make this entire trip. The last view assumes a submersible’s lights.</small>
</figcaption>
</figure>
<p>At the bottom, a light comes on over a cluster of tube worms. We’ve just spent a whole room following dinner down from the surface. Now we’ve found an animal with no mouth.</p>
<p>Lift a panel in the rail and you can feel a model of the worm in cross section. A projection enlarges the bacteria inside it. They make food using chemical energy. I’d give families a chance to go back up the trail and see which parts of their explanation still hold. Where does the oxygen come from?</p>
<p>At the far end of the rail, that little tracking sound turns into the click of a switch. We’ve reached the ship.</p>
</section>
<section id="responsibility" data-act="Who Counts as Crew?">
<h2 tabindex="-1"><span>IV</span> Who Counts as Crew?</h2>
<img loading="lazy" width="1440" height="810" src="/images/papers/the-first-starship/responsibility.webp" alt="Visitors move illuminated power tokens around a round table with a specimen tank at its center." />
<p>There’s a round table with nine glowing disks. Each disk supplies one unit of power. A family finds three trays, one each for the grow lights, water recovery, and waste treatment. With three disks in each tray, the fan from the first room comes back up to speed.</p>
<p>In the middle of the table, in plain sight the whole time, is a little tank. Tap it and you hear the ship’s biologist. The words light up on the rim.</p>
<p>“I’ve got a living colony in here. Where do I plug it in?”</p>
<figure id="power" aria-labelledby="power-title">
<figcaption>
<strong id="power-title">Which two systems can spare power?</strong>
<span>The microbes in the tank need two disks to survive. Take one disk from each of two systems. Tap a disk or drag it to the tank.</span>
</figcaption>
<div class="board">
<svg class="wiring" viewBox="0 0 600 500" preserveAspectRatio="none" aria-hidden="true">
<ellipse cx="300" cy="250" rx="290" ry="242" fill="none" stroke="#c7ad83" stroke-width="6"/>
<ellipse cx="300" cy="250" rx="281" ry="233" fill="none" stroke="#a48757"/>
<g fill="none" stroke="#4c8894" stroke-width="3"><path d="M300 100V220"/><path d="M125 375L300 267"/><path d="M475 375L300 267"/></g>
</svg>
<button class="station" type="button"><strong>Grow lights</strong><span class="sockets" aria-hidden="true"><i></i><i></i><i></i></span><span class="effect">Full light for crops</span></button>
<button class="station" type="button"><strong>Water recovery</strong><span class="sockets" aria-hidden="true"><i></i><i></i><i></i></span><span class="effect">Showers available</span></button>
<button class="station" type="button"><strong>Waste treatment</strong><span class="sockets" aria-hidden="true"><i></i><i></i><i></i></span><span class="effect">All waste treated</span></button>
<div class="tank">
<svg viewBox="0 0 124 88" aria-hidden="true">
<defs>
<linearGradient id="tankGlass"><stop stop-color="#2a7f8a"/><stop offset=".12" stop-color="#b0fffa"/><stop offset=".23" stop-color="#2cabc0"/><stop offset=".74" stop-color="#167891"/><stop offset=".92" stop-color="#45dcd1"/><stop offset="1" stop-color="#357684"/></linearGradient>
<linearGradient id="tankWater" x2="0" y2="1"><stop stop-color="#1dd5ce" stop-opacity="0"/><stop offset="1" stop-color="#00233f"/></linearGradient>
</defs>
<ellipse cx="62" cy="75" rx="55" ry="12" fill="#050f1b" stroke="#88afac" stroke-width="2"/>
<path id="tankWall" d="M13 14V73A49 10 0 0 0 111 73V14Z" fill="url(#tankGlass)"/>
<path d="M13 14V73A49 10 0 0 0 111 73V14Z" fill="url(#tankWater)"/>
<ellipse cx="62" cy="14" rx="49" ry="11" fill="#66eeda" stroke="#d9fffb" stroke-width="2"/>
<ellipse cx="62" cy="14" rx="41" ry="7" fill="#0b8ca1"/>
<g fill="#e6fff0"><circle cx="35" cy="40" r="2"/><circle cx="76" cy="34" r="1.6"/><circle cx="48" cy="68" r="2"/><circle cx="87" cy="59" r="2.4"/><circle cx="51" cy="31" r="1"/><circle cx="70" cy="63" r="1.6"/></g>
<path d="M38 58l6 -6M56 41l5 6M84 45l6 -3M58 60l4 -3" stroke="#c0ffb8" stroke-width="5" stroke-linecap="round"/>
</svg>
<strong>Research tank</strong>
<span class="sockets" aria-hidden="true"><i class="empty"></i><i class="empty"></i></span>
<span class="need">Needs 2 disks</span>
</div>
</div>
<div class="outcome"><span role="status" aria-live="polite" aria-atomic="true">What can the crew give up for the trip home?</span><button id="restart" type="button">Start over</button></div>
<small>Each system keeps two disks. The third powers longer growing days, showers, or extra waste treatment. These trade-offs are fictional.</small>
<noscript>With two disks, the crew gets shorter growing days, gives up showers, or stores untreated waste. Which two changes would you accept?</noscript>
</figure>
<p>I’d like to hear the conversation when somebody reaches for the disk that powers the shower. Does anyone offer to give up some light in the greenhouse instead?</p>
<p>I designed the table. Before the family ever got there, I’d set aside power for a shower and left the tank out. I’d like to try it again with two disks already under the tank and see whether anybody moves them.</p>
<details class="lab"><summary>How much water would you pack for the voyage?</summary>
<figure class="fs" id="water">
<figcaption>
<b>Flight experiment · Water reserve</b>
<strong>Assume the crew uses 100 liters each day. How much replacement water should we pack?</strong>
<svg viewBox="0 0 340 200" role="img" aria-label="Daily water flow from the cabin through collection and recovery, with two separate losses" class="flow">
<defs><pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#468096"/></pattern></defs>
<rect width="340" height="200" fill="url(#dots)"/>
<g stroke="#8de7d5" stroke-width="2" fill="none">
<path d="M50 74V38Q50 24 64 24H276Q290 24 290 38V75M44 65L50 74L56 65"/>
<path d="M50 104H283M103 99L110 104L103 109M223 99L230 104L223 109"/>
<path d="M105 105V145L100 139M105 145L110 139M226 105V145L221 139M226 145L231 139" stroke="#ffc393"/>
</g>
<g fill="#103344" stroke="#6594a3"><rect x="8" y="76" width="84" height="55" rx="8"/><rect x="125" y="76" width="90" height="55" rx="8"/><rect x="242" y="76" width="90" height="55" rx="8"/></g>
<g fill="white" font-size="12" text-anchor="middle">
<text x="50" y="98">Cabin</text><text x="50" y="116">100 L</text>
<text x="170" y="98">Collected</text><text x="170" y="116" id="collected">100 L</text>
<text x="287" y="98">Recovered</text><text x="287" y="116" id="recovered">98 L</text>
<text x="170" y="47" fill="#8de7d5">Back to the crew</text>
<g fill="#ffc393"><text x="105" y="163">Uncollected</text><text x="105" y="181" id="missed">0 L</text>
<text x="226" y="163">Unrecovered</text><text x="226" y="181" id="lost">2 L</text></g></g>
</svg>
<label>Days away <output></output><input type="range" min="1" max="1000" value="180" /></label>
<label>Water reaching the processor <output></output><input type="range" min="50" max="100" value="100" /></label>
<label>Recovery from collected water <output></output><input type="range" min="80" max="100" value="98" /></label>
<div class="track" aria-hidden="true"><i></i></div>
<div role="status"></div>
<small>Daily replacement = 100 liters × (1 − fraction collected × fraction recovered). Constant demand, no resupply or other water sources. Excludes the initial fill. These are illustrative inputs, not station operating data.</small>
<button>Reset water experiment</button>
</figcaption>
</figure>
</details>
</section>
<section id="homecoming" data-act="Homecoming">
<h2 tabindex="-1"><span>V</span> Homecoming</h2>
<img loading="lazy" width="1440" height="810" src="/images/papers/the-first-starship/homecoming.webp" alt="Visitors trace a shoreline model at a broad window overlooking sunlit Monterey Bay." />
<p>For the last room, I’d ask you for a window. If we can route visitors to a view of the bay, I’d turn off every projection here. The fan fades out. We hear a recording of waves breaking against the rocks below the building. For the first time in the exhibition, the light in the room depends on the weather in Monterey.</p>
<p>At the sill there’s a raised map of the streets outside. Find the Aquarium. Press a fingertip to a storm drain and the line we’ve followed since launch lights up again. Now it traces a route rain can take from a curb to the bay. Slide a little model of a loose wrapper along the gutter. Where would it be easiest to stop it?</p>
<p>We started with a child pushing a button to leave Earth. I’d like to end with that same child taking somebody by the hand on the way out and saying,</p>
<p class="last-words">“Let’s go find that drain.”</p>
</section>
<div class="walk-steps" hidden><button type="button">← Back</button><button type="button">Next →</button></div>

</section>

<div id="starship">
<p>I’d start with the last room. What I want to know is whether the child who pressed Launch can follow that line of light once it leaves the building.</p>
<p>I’d prototype the shoreline map with your team. Give a few families the map, walk outside with them and ask where they think the next rain will take a wrapper. If they can trace the route and tell us what they could do about it before the rain comes, we’ve got a reason to build the ship.</p>
<p>Departure, discovery, complexity, responsibility, and homecoming describe the changes I hope to see in a family’s conversation. I’d listen for them at the filter wheel, too. Does the person looking for the fish ask the person at the magnifier what the filter caught? If both visitors walk away pleased with the clear water, I’d change the station and try again.</p>
<div class="walk-note">Independent concept by Matthew McClendon, unaffiliated with Monterey Bay Aquarium. Illustrations generated with AI. The rooms and sound cues are proposed. The shoreline view and drainage route would need site verification. <a href="https://blog.marinedebris.noaa.gov/new-era-trash-talk-florida-universities-collaborate-address-marine-debris">How runoff carries litter to the ocean</a>.</div>
<h2 class="paper-label" id="supporting-paper">Supporting Paper</h2>
<nav aria-label="Paper contents"><a href="#bay">01 The bay</a><a href="#breath">02 A breath</a><a href="#dark">03 The descent</a><a href="#ship">04 The ship</a><a href="#crew">05 The crew</a></nav>


</div>

Making the water clear enough to see across the Kelp Forest at Monterey Bay Aquarium presented a small problem for some of the animals living in it. The filters could catch their dinner.

In [the Aquarium’s account of its first 35 years](https://www.montereybayaquarium.org/globalassets/mba/pdf/join-and-give/aquarium-the-first-35-years.pdf#page=9), the people who built the exhibit describe what they wanted to bring in from the bay. Along with the seawater came plankton for the animals that filtered their meals out of it, and larvae and spores that could settle in and make a home there. All of that made it rather difficult to see across the tank. During visiting hours, they filtered the water.

I’ve spent a fair amount of time writing about *Star Trek*. If you put me on the bridge of a starship and told me the filters were working perfectly, I doubt it would occur to me to ask what was supposed to get through.

<h2 id="bay">01 &nbsp; How much of the bay fits inside the building?</h2>


Try [the filter wheel](#filter) again. I can imagine bringing a child up to the window and asking her to find the orange fish. While she’s looking, I’ve got my face up against the same window, trying to see whether I can find it before she does. It would take a fairly unusual set of circumstances for either of us to turn around and ask to see the plumbing.

The [Aquarium’s description of the Kelp Forest](https://www.montereybayaquarium.org/visit/exhibits/kelp-forest/) puts a number on one part of that plumbing. The pumps can move as much as 2,000 gallons of seawater a minute through the exhibit. A surge machine moves the water back and forth so the kelp can grow.

Those are two different jobs. You could move the same water back and forth all afternoon without bringing a single new organism into the exhibit. You could also deliver a fairly impressive volume of seawater without reproducing the motion of a wave.

Suppose we wanted to take the forest with us.

I’d start by listing what we’d need to bring aboard. How much water, how many fish, how much space for the kelp to grow? At some point someone would have to account for everything that came through the pipe yesterday, including the things nobody had a reason to count. The bay has been making deliveries.

<h2 id="breath">02 &nbsp; How much air can we take?</h2>

There’s a lovely bit of arithmetic you can do with an audience. Ask everybody to take a breath, then another one, and tell them they owe one of those breaths to the ocean.

If you tried the [oxygen question](#oxygen), you’ve seen the complication in the second half of [NOAA’s explanation of where our oxygen comes from](https://oceanservice.noaa.gov/facts/ocean-oxygen.html).


The ocean consumes roughly as much oxygen as it produces. Animals breathe, and microbes use oxygen as they break down organic matter. The oxygen available to you and me accumulated over hundreds of millions of years. Counting what the ocean produces in a year tells us very little about how long the air in a sealed room will last.

I’d still bring the diatom. I’d also want to know who was going to eat it, what would happen to the part that didn’t get eaten and how much oxygen I’d have to put in the budget for decomposition.

One way to follow that last question is to let the diatom sink.

<h2 id="dark">03 &nbsp; Dinner falls out of the sky</h2>


The flake you followed on the [descent](#descent) is a bit of [marine snow](https://oceanexplorer.noaa.gov/ocean-fact/marinesnow/). It may include part of a dead animal, bits of plankton and fecal matter. I’m trying to imagine the reception I’d get from a group of schoolchildren if I waited until they were admiring the snow to tell them that last part.

There’s a useful complication here for anyone drawing a diagram of a self-sufficient habitat. If I draw a box around an animal eating that flake a mile below the surface, it’s easy to leave the sun out of the picture. The energy in its dinner may have entered the food web in daylight, a mile above the top of my drawing.

At some hydrothermal vents, [giant tube worms](https://oceanexplorer.noaa.gov/wp-content/uploads/2025/04/vent-food-web.pdf#page=10) get their food from bacteria living inside them. The bacteria use energy released by chemical reactions involving hydrogen sulfide to make organic matter. That gives us another way for energy to enter a food web. The bacteria also need oxygen. Even here I have to be careful about where I draw the top of the box.

When the Cassini spacecraft flew through material erupting from [Enceladus](https://science.nasa.gov/saturn/moons/enceladus/), one of Saturn’s moons, it sampled an ocean without having to drill through the ice. The evidence suggests hydrothermal activity on the seafloor. We have a reason to ask what chemistry might sustain life there. We have yet to find an organism in that ocean.

I find the symmetry of those two investigations appealing. With one ocean we’re trying to work out what lives in it from the little bit that escapes. With the other we’re trying to decide how little we can take with us and still live.

<h2 id="ship">04 &nbsp; Where does the other two percent go?</h2>

In 2023, [NASA reported a demonstration of 98 percent water recovery](https://www.nasa.gov/missions/station/iss-research/nasas-2023-space-station-achievements/) for water collected in the U.S. segment of the International Space Station. The word I’d underline is *collected*. Before that percentage can tell me how much water to load aboard a ship, I need to know which water makes it back to the equipment.


In the [water experiment](#water), leave the processor alone and let five liters a day go somewhere the equipment can’t reach. On a 180-day trip the replacement supply goes from 360 liters to 1,242. I’d be inclined to go looking for those five liters before asking anybody to improve the processor.

On the station, [some of that work begins with humidity in the cabin](https://www.nasa.gov/reference/environmental-control-and-life-support-systems-eclss/). Exhale against a cold window and you can see part of the water collection problem for yourself.

What I’d like to borrow from the ocean is the habit of following a material past the point where I’ve finished using it. A filter designer can tell me what came out of the water. A biologist might be able to tell me who could make a meal of it. Both answers belong on the same drawing.

The European Space Agency’s [MELiSSA project](https://www.esa.int/ga/articles/closed-loop-concept) takes inspiration from a lake. Its researchers are studying how to use light and living organisms to recover food, oxygen and water from material a crew discards. At a [pilot plant in Spain](https://www.esa.int/media/life-supporting-pilot-plant), one of the crews consisted of three rats. Algae in a lighted reactor helped supply their oxygen.

A lake is a sensible place to start. My enthusiasm for the kelp forest would make an awfully poor argument for putting a surge machine on a spacecraft. What travels well is the question the exhibit raises about the water passing through it. Which exchanges do we need to reproduce, and which can we afford to leave behind?

<h2 id="crew">05 &nbsp; Who did you count as crew?</h2>

On the [table in the fourth gallery](#power), I gave the crew all nine disks. Before anyone in the family touched a thing, I’d made a decision about which lives mattered aboard that ship.

I wonder how much of the discussion around the table depends on where I put those disks. If the research tank starts out empty, someone has to make a case for giving up a shower. If the tank already has power, someone has to make a case for taking it away.

I’d try both arrangements with different families and listen to the reasons they give each other. If the children spend their time figuring out how to move a disk, I’ve learned something about the table. I still haven’t learned who they count as crew.

In [*Graceful Degradation*](/writing/papers/graceful-degradation/), I was interested in who gets to decide which services survive a failure. The harder question for me here comes much earlier, when somebody sits down to draw the ship and decides which living things qualify for service in the first place.

There’s a limit to how far I’m willing to take the idea of Earth as our first starship. The moment I call the ocean a life-support system, I’ve given it a job and put us on the receiving end of the arrangement. A great deal of what goes on in Monterey Bay would be of very little use to a crew on its way to Saturn. I’d hate to have to make a case for keeping any of it on that basis.

I keep coming back to the child looking for the orange fish. I’d still help her find it. Then I’d like to be there when somebody opens the pipe and lets in the water that makes it harder to see.

<a class="walk-invite" href="#walkthrough">Return to the exhibition <span>↑</span></a>
<aside class="fs-credit">The interactive models are conceptual and have not been evaluated with visitors.</aside>

<style>
.site-main:has(#walkthrough){padding-top:clamp(18px,2.5vw,38px)}
.publication-doc:has(#starship) .publication-hero{position:relative;margin:0 0 24px;container-type:inline-size}
.publication-doc:has(#starship) .publication-hero img{padding:0;border:0;max-height:none;aspect-ratio:2.48;object-position:center 42%}
.publication-doc:has(#starship) .publication-hero h1{position:absolute;top:50%;transform:translateY(-50%);left:6%;width:4.42em;font:italic 8.4cqw/.98 Georgia,serif;letter-spacing:-.048em;color:white;text-shadow:0 1px 12px #001322;text-wrap:initial}
.publication-doc:has(#starship) .publication-body,.publication-doc:has(#starship) .publication-header{margin-inline:auto;max-width:46rem}
.publication-doc:has(#starship) .publication-body.exhibition-body{max-width:none}
.publication-doc:has(#starship) .publication-header{border-top:1px solid var(--line);padding-top:36px}
.publication-doc:has(#starship) .publication-header h2{font:normal clamp(28px,4vw,42px)/1.15 Georgia,serif;letter-spacing:-.035em;text-transform:none;margin:0 0 10px}
@media(max-width:640px){.publication-doc:has(#starship) .publication-hero img{aspect-ratio:16/9}.publication-doc:has(#starship) .publication-hero h1{font-size:9.6cqw}}
#starship nav{display:flex;flex-wrap:wrap;gap:14px clamp(20px,3vw,32px);border-block:1px solid var(--line);padding:20px 0;margin-bottom:32px;font-size:14px}
.fs{background:#041826;color:#f7fbff;margin:2em 0;overflow:hidden;border-radius:10px;font:16px/1.55 system-ui,sans-serif;--sea:#8de7d5}
.fs .scene{position:relative;aspect-ratio:16/9;background:#00111f;overflow:hidden}
.fs .scene img,.fs canvas{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
.fs b{display:block;font:12px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em;color:var(--sea);margin-bottom:12px}
.fs .scene b{position:absolute;bottom:0;left:0;background:#031422d9;padding:6px 12px;margin:0}
.fs figcaption{padding:clamp(16px,3vw,30px);text-align:left;color:inherit;font:inherit}
.fs label,.fs strong{display:block;color:#fff;font-weight:550}
.fs output{float:right;color:var(--sea);font-variant-numeric:tabular-nums}
.fs input{display:block;clear:both;width:100%;margin:0;height:38px;accent-color:var(--sea);cursor:pointer}
.fs .ends,.fs .options,#walkthrough #power{container-type:inline-size;max-width:46rem;margin:32px auto;background:#061a28;border-radius:14px;color:#f4fafc;overflow:hidden;font:16px/1.45 system-ui,sans-serif;scroll-margin-top:12px}
#power figcaption{padding:clamp(16px,4cqw,28px) 5% 0;color:#d9e7ec;text-align:left;font:inherit}
#power figcaption strong{display:block;font:600 clamp(19px,3.7cqw,24px)/1.25 system-ui;color:#fff;margin-bottom:8px}
#power .board{position:relative;max-width:580px;margin:12px auto 0;aspect-ratio:6/5;background:radial-gradient(ellipse closest-side,#104352,#0a293d 78%,#071d2c 94%,transparent 99%);--disk:clamp(27px,7.4cqw,42px)}
#power .wiring{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#power .station,#power .tank{position:absolute;display:grid;justify-items:center;align-content:center;transform:translate(-50%,-50%);gap:7px;box-sizing:border-box;border:1px solid #547684;background:linear-gradient(#163d50,#092334);border-radius:16px;color:#fff;padding:12px 0;width:32%;box-shadow:0 4px 10px #0005;font:14px/1.25 system-ui}
#power .station{cursor:pointer;left:50%;top:17%}
#power .station:nth-of-type(2){left:18%;top:72%}
#power .station:nth-of-type(3){left:82%;top:72%}
#power .station strong,#power .tank strong{font-size:16px;color:white}
#power .station:hover,#power .station:focus-visible{border-color:#ffe5a0;background:#204c5e}
#power button:focus-visible{outline:3px solid #ffdb85;outline-offset:3px}
#power .effect{color:#cae4ec}
#power .reduced .effect{color:#ffda90}
#power .sockets{display:flex;gap:clamp(5px,1.5cqw,12px);padding:4px 0;user-select:none}
#power .sockets i,#power .moving-disk{display:block;box-sizing:border-box;width:var(--disk);height:var(--disk);border-radius:50%;background:radial-gradient(circle at 42% 36%,#ffffeb 0%,#ffe79b 35%,#ffc350 64%,#c77b1b 85%);border:2px solid #ffefa7;box-shadow:0 3px #ab6010,0 0 8px #ffb02bd9,0 0 20px #ffb83e60}
#power .sockets i.empty{background:#021522;border:2px dashed #90adba;box-shadow:inset 0 3px 5px #000a}
#power .station:not(.reduced):not([aria-disabled=true]) i{cursor:grab;touch-action:none}
#power .station[aria-disabled=true]{cursor:default}
#power .tank{left:50%;top:53%;width:29%;background:#05202e;border-color:#58a6ab;gap:4px;pointer-events:none}
#power .tank svg{width:46%;max-height:61px}
#power .tank .need{color:#9df0e2;font-weight:600}
#power .ready .tank,#power .over-tank .tank{box-shadow:0 0 25px #48e8d654;border-color:#8af9eb}
#power .moving-disk{position:fixed;z-index:10;pointer-events:none;transform:translate(-50%,-50%)}
#power .outcome{margin:12px 5% 0;padding-top:16px;border-top:1px solid #ffffff30;display:flex;align-items:center;gap:14px;justify-content:space-between;color:#a3f1e6;font-size:15px}
#power #restart{padding:10px 12px;white-space:nowrap;border:1px solid #63848f;color:white;background:#0c3042;border-radius:6px;cursor:pointer;font:14px system-ui}
#power #restart:hover{background:#1e4a60}
#power small{display:block;margin:12px 5% 20px;color:#b0c5cd;font-size:13px}
@media(min-width:370px) and (max-width:620px){#starship nav{display:grid;grid-template-columns:repeat(3,max-content);column-gap:22px}}
#starship .paper-label{font:600 13px/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase;margin:52px 0 20px;scroll-margin-top:32px}
@container (max-width:540px){
  #power .board{height:clamp(410px,115cqw,480px);aspect-ratio:auto}
  #power .station{width:46%;padding:9px 0;gap:5px;top:16%}
  #power .station:nth-of-type(2){left:25%;top:82%}
  #power .station:nth-of-type(3){left:75%;top:82%}
  #power .tank{width:42%;top:48%;padding:7px 0}
  #power .tank svg{height:42px}
  #power .station strong,#power .tank strong{font-size:14px}
  #power .effect,#power .need{font-size:12px}
  #power .outcome{font-size:14px}
  #power figcaption{font-size:15px}
}
@media print{#power{break-inside:avoid;print-color-adjust:exact}}
#descent img{opacity:0}

.walk-invite,.walk-tools,.walk-steps{display:flex;align-items:center;justify-content:space-between;gap:12px}
.walk-invite{padding:16px 0;border-block:1px solid var(--line)}
#walkthrough [hidden]{display:none}
#walkthrough,#starship,#walkthrough section,.fs{scroll-margin-top:20px}
#walkthrough :is(p,.walk-kicker,.walk-tools,.walk-steps,h2,.fs,.lab){max-width:46rem;margin-inline:auto}
#walkthrough .walk-kicker{font:italic 16px/1.5 Georgia,serif;color:var(--secondary);margin-bottom:12px}
#walkthrough>p{font:normal clamp(20px,2vw,25px)/1.48 Georgia,serif;letter-spacing:-.015em;margin-bottom:20px}
#walkthrough h2{font:normal clamp(26px,3.25vw,40px)/1.15 Georgia,serif;text-transform:none;letter-spacing:-.035em;margin-block:52px 20px}
#walkthrough h2 span{color:var(--secondary);font-style:italic;margin-right:.3em}
#walkthrough h2:focus{outline:none}
#walkthrough section>img{display:block;width:100%;height:auto;margin:0 0 clamp(18px,3vw,38px)}
#walkthrough .last-words{font:italic clamp(26px,3vw,38px)/1.35 Georgia,serif;margin-block:28px 104px}
#walkthrough .lab{border-block:1px solid var(--line);margin-block:22px 32px}
.lab summary{cursor:pointer;font-weight:550;padding:14px 0}
.walk-tools,.walk-steps{border-block:1px solid var(--line);padding:4px 0}
.walk-tools nav{display:flex;gap:4px}
.walk-tools button,.walk-steps button{background:transparent;border:none;cursor:pointer;padding:10px;color:var(--text);font:15px/1.5 Georgia,serif}
.walk-tools nav button{min-width:40px}
.walk-tools button:hover,.walk-steps button:hover,.walk-tools [aria-current]{color:white;background:#062333;border-radius:4px}
.walk-tools .walk-mode{font:14px system-ui}
.walk-steps button:last-child{margin-left:auto}
.walk-steps{margin-bottom:64px}
.walk-note,.fs-credit{font:14px/1.6 system-ui;color:var(--secondary);margin:28px 0}
@media(max-width:560px){.fs{font-size:15px}.fs .scene b{font-size:10px}.walk-tools{flex-wrap:wrap;gap:0}.walk-tools nav{gap:0}.walk-tools nav button{min-width:34px;padding-inline:6px}.walk-tools .walk-mode{font-size:12px;padding-inline:4px}#walkthrough h2{margin-block:30px 14px}}
@media print{#walkthrough section[hidden]{display:block}#walkthrough .walk-tools,#walkthrough .walk-steps,.walk-invite{display:none}#walkthrough section{break-before:page}#walkthrough section>img{max-height:32vh;object-fit:contain}}

</style>
<script>
(()=>{
  const el = id => document.getElementById(id);
  const report = (box,text) => box.querySelector('[role=status]').textContent=text;
  function scene(id,draw){
    const box=el(id), input=box.querySelector('input'), ctx=box.querySelector('canvas').getContext('2d');
    function update(){
      ctx.clearRect(0,0,900,506);
      draw(box,ctx,Number(input.value),box.querySelector('output'));
      input.setAttribute('aria-valuetext',box.querySelector('output').textContent);
    }
    input.addEventListener('input',update);
    update();
  }
  function particles(ctx,count,drift){
    for(let i=1;i<=count;i++){
      ctx.fillStyle='rgba(231,255,240,'+(.12+i%7*.08)+')';
      ctx.beginPath();
      ctx.arc((i*137.63+Math.sin(i)*70+900)%900,(i*97.35+drift*(i%3+1)+Math.cos(i)*80+506)%506,.45+i%5*.47,0,2*Math.PI);
      ctx.fill();
    }
  }
  scene('filter',(box,ctx,n,out)=>{
    out.value=n<34?'Light':n<68?'Moderate':'Heavy';
    ctx.fillStyle='rgba(18,74,73,'+(.87*(1-n/100))+')';
    ctx.fillRect(0,0,900,506);
    particles(ctx,(100-n)*18,0);
    report(box,n<34?'More food drifts past the filter feeders. Can you find the orange fish?':n<68?'You can see farther. Some of the food has been caught upstream.':'The fish is easy to spot. The filter has also caught much of the drifting food.');
  });
  const oxygen=el('oxygen');
  oxygen.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
    oxygen.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    oxygen.querySelector('i').style.width='100%';
    report(oxygen,(i===2?'That’s close. ':'More than that. ')+'Ocean life consumes roughly the entire 50. The full bar represents approximately 50 units used.');
  });
  scene('descent',(box,ctx,n,out)=>{
    out.value=n.toLocaleString('en-US')+' m';
    const reveal=Math.max(0,(n-1900)/600);
    box.querySelector('img').style.opacity=reveal;
    const g=ctx.createLinearGradient(0,0,0,506);
    g.addColorStop(0,'#51c9db');g.addColorStop(1,'#002944');
    ctx.globalAlpha=Math.max(0,1-n/1000);ctx.fillStyle=g;ctx.fillRect(0,0,900,506);ctx.globalAlpha=1;
    particles(ctx,360-n/9,n*.21);
    const x=450+Math.sin(n/190)*63,y=70+n*.135;
    ctx.strokeStyle='#abeadf';ctx.beginPath();ctx.arc(x,y,26,0,2*Math.PI);ctx.stroke();
    for(let j=0;j<25;j++){ctx.fillStyle='#fff8de';ctx.fillRect(x+Math.sin(j*7)*j/2,y+Math.cos(j*5)*j/2,3,3)}
    report(box,n<200?'Sunlit water. Fragments stick together and begin to sink.':n<1000?'Twilight. Animals intercept some flakes, and microbes break them down.':n<2000?'Dark water. The food drifting past you still carries energy captured in sunlight.':'As you approach the bottom, the lights begin to pick out tube worms. Their bacteria can make food using chemical energy right here.');
  });
  const water=el('water'), ranges=[...water.querySelectorAll('input')];
  function recalc(){
    const [days,c,r]=ranges.map((input,i)=>{
      input.parentElement.querySelector('output').value=input.value+(i?'%':'');
      return Number(input.value);
    });
    const recovered=c*r/100;
    const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
    for(const [key,n] of Object.entries({collected:c,recovered,missed:100-c,lost:c-recovered})){
      el(key).textContent=fmt(n)+' L';
    }
    water.querySelector('i').style.width=recovered+'%';
    report(water,fmt(recovered)+' L return each day. Pack '+fmt((100-recovered)*days)+' L of replacement water for the trip.');
  }
  ranges.forEach(input=>input.oninput=recalc);
  water.querySelector('button').onclick=()=>{ranges.forEach(input=>input.value=input.defaultValue);recalc()};
  recalc();
  const power=el('power');
  const board=power.querySelector('.board');
  const tank=board.querySelector('.tank');
  const stations=[...board.querySelectorAll('.station')];
  const tankSlots=[...tank.querySelectorAll('i')];
  const fullService=stations.map(station=>station.querySelector('.effect').textContent);
  const reducedService=['Less light for crops','No showers','Some waste stored'];
  // Each entry records the crew tray that supplied that particular tank disk.
  const sources=[];
  function renderPower(){
    const count=sources.length;
    tankSlots.forEach((slot,i)=>slot.classList.toggle('empty',i>=count));
    board.classList.toggle('ready',count===2);
    const need=['Needs 2 disks','Needs 1 more disk','Tank powered'][count];
    tank.querySelector('.need').textContent=need;
    stations.forEach((tray,i)=>{
      const reduced=sources.includes(i);
      const name=tray.querySelector('strong').textContent;
      const effect=reduced?reducedService[i]:fullService[i];
      tray.classList.toggle('reduced',reduced);
      tray.querySelector('.effect').textContent=effect;
      tray.setAttribute('aria-disabled',String(!reduced && count===2));
      const action=reduced?'Return the disk from the tank':count===2?'Tank full':'Give one disk to the tank';
      tray.setAttribute('aria-label',name+', '+(reduced?2:3)+' disks. '+effect+'. '+action+'.');
    });
    const messages=[
      'What can the crew give up for the trip home?',
      'Choose a second system. Tap an empty space to take a disk back.',
      'The microbes can survive the trip. Tap an empty space to change your choice.'
    ];
    report(power,[...sources.map(i=>reducedService[i]),messages[count]].join('. '));
  }
  function transfer(i,disk,suppressFlight=false){
    const tray=stations[i],slot=sources.indexOf(i);
    if(slot===-1 && sources.length===2)return;
    const source=slot===-1?disk:tankSlots[slot];
    const dest=slot===-1?tankSlots[sources.length]:tray.querySelector('.empty');
    const a=source.getBoundingClientRect(),b=dest.getBoundingClientRect();
    if(slot===-1){
      sources.push(i);
      source.classList.add('empty');
    }else{
      sources.splice(slot,1);
      dest.classList.remove('empty');
    }
    renderPower();
    if(!suppressFlight && !matchMedia('(prefers-reduced-motion: reduce)').matches){
      dest.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)'},{transform:'none'}],{duration:290,easing:'ease-out'});
    }
  }
  stations.forEach((tray,i)=>{
    let drag=null, suppressClick=false;
    tray.onclick=e=>{
      if(suppressClick && e.detail){suppressClick=false;return}
      transfer(i,e.target.matches('i')?e.target:tray.querySelector('i:last-child'));
    };
    tray.onpointerdown=e=>{
      suppressClick=false;
      if(!e.isPrimary || e.button!==0 || !e.target.matches('i') || sources.includes(i) || sources.length===2)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,disk:e.target};
      e.target.setPointerCapture(e.pointerId);
    };
    function overTank(e){
      const r=tank.getBoundingClientRect();
      return e.clientX>=r.left-8 && e.clientX<=r.right+8 && e.clientY>=r.top-8 && e.clientY<=r.bottom+8;
    }
    tray.onpointermove=e=>{
      if(!drag || drag.id!==e.pointerId)return;
      if(!drag.ghost){
        if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
        drag.ghost=document.createElement('i');
        drag.ghost.className='moving-disk';
        board.append(drag.ghost);
        drag.disk.classList.add('empty');
      }
      drag.ghost.style.left=e.clientX+'px';
      drag.ghost.style.top=e.clientY+'px';
      board.classList.toggle('over-tank',overTank(e));
    };
    tray.onpointerup=tray.onpointercancel=tray.onlostpointercapture=e=>{
      if(!drag || drag.id!==e.pointerId)return;
      if(drag.ghost){
        suppressClick=true;
        drag.ghost.remove();
        drag.disk.classList.remove('empty');
        board.classList.remove('over-tank');
        if(e.type==='pointerup' && overTank(e))transfer(i,drag.disk,true);
      }
      drag=null;
    };
  });
  el('restart').onclick=()=>{
    sources.length=0;
    board.querySelectorAll('.station i').forEach(disk=>disk.classList.remove('empty'));
    renderPower();
  };
  renderPower();
  const walk=el('walkthrough');
  const acts=[...walk.querySelectorAll('[data-act]')];
  const tools=walk.querySelector('.walk-tools'), steps=walk.querySelector('.walk-steps');
  const mode=tools.querySelector('.walk-mode');
  const [previous,next]=steps.querySelectorAll('button');
  const actButtons=acts.map((act,i)=>{
    const button=document.createElement('button');
    button.type='button';
    button.textContent=act.querySelector('h2 span').textContent;
    button.title=act.dataset.act;
    button.setAttribute('aria-label',act.dataset.act);
    button.setAttribute('aria-controls',act.id);
    button.onclick=()=>showAct(i,steps.hidden,true);
    tools.querySelector('nav').append(button);
    return button;
  });
  let current=0;
  function showAct(index,all,focus){
    current=index;
    acts.forEach((act,i)=>{
      act.hidden=!all && i!==index;
      if(!all && i===index)actButtons[i].setAttribute('aria-current','step');
      else actButtons[i].removeAttribute('aria-current');
    });
    mode.textContent=all?'One act at a time':'Read all five acts';
    steps.hidden=all;
    previous.hidden=index===0;
    next.textContent=index===acts.length-1?'Return to Act I ↑':acts[index+1].dataset.act+' →';
    if(focus){
      acts[index].querySelector('h2').focus({preventScroll:true});
      acts[index].scrollIntoView({block:'start'});
    }
  }
  mode.onclick=()=>showAct(current,!steps.hidden,true);
  previous.onclick=()=>showAct(current-1,false,true);
  next.onclick=()=>showAct((current+1)%acts.length,false,true);
  tools.hidden=false;
  showAct(0,true,false);
  function revealExperiment(){
    const target=el(location.hash.slice(1));
    const act=target?.closest('[data-act]');
    if(!act)return;
    if(act.hidden)showAct(acts.indexOf(act),false,false);
    const lab=target.closest('details');
    if(lab)lab.open=true;
    target.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',revealExperiment);
  revealExperiment();
})();
</script>
