---
layout: "../../../layouts/PublicationLayout.astro"
title: "From Prompt Engineering to Hermeneutic Prompting"
subtitle: "How an open question survives revision and review"
description: "How an AI response can prompt someone to reconsider a request, and how an unresolved question can survive edits and reach the person approving the work."
pubDate: "2026-12-09"
heroImage: "/images/papers/hermeneutic-prompting/hero.webp"
heroAlt: "From Prompt Engineering to Hermeneutic Prompting. How an open question survives revision and review. A person pauses at a fork in a path through misty hills."
heroWidth: 1717
heroHeight: 916
---

<style>
.publication:has(.hp-figure) .publication-hero img {
  max-height: none;
  object-fit: contain;
}
.hp-figure, .hp-table { margin: 2rem 0; }
.hp-figure img { display: block; width: 100%; height: auto; }
.hp-figure figcaption, .hp-table caption {
  font: .94rem/1.55 var(--font-ui);
  text-align: left;
  padding: .75rem 0;
}
.hp-table { width: 100%; border-collapse: collapse; font: 1rem/1.55 var(--font-ui); }
.hp-table th, .hp-table td { text-align: left; padding: .75rem; border-bottom: 1px solid var(--line); vertical-align: top; }
.hp-table th:first-child { width: 32%; }
.hp-table thead { background: #eee8dc; color: #302e29; }
@media (max-width: 560px) {
  .hp-table thead { position: absolute; clip-path: inset(50%); }
  .hp-table tbody, .hp-table tr, .hp-table tbody th, .hp-table td { display: block; }
  .hp-table tbody th:first-child { width: auto; border: 0; padding: .85rem 0 .15rem; }
  .hp-table td { padding: 0 0 .85rem; }
}
.hp-references { overflow-wrap: anywhere; }
</style>

By Matthew McClendon

---

## Abstract

Reading an AI-generated answer can change a person’s understanding of what they asked. I use hermeneutic prompting to describe how someone working through a response comes to reconsider the assumptions or purpose of a request. A difficulty arises when the wording changes again. The question that made the revision necessary can disappear from view while it still matters to the person who will approve the work. Through a personal account and an illustrative design scenario, I propose a way to carry that question across revisions, including changes that divide one design element into several. I outline a study comparing how returning authors and incoming reviewers recognize unresolved judgments using version histories, ordinary comments, or linked question records.

---

## 1. The note I was considering sending

A client had complimented my work, and I was considering sharing what they said with my colleagues. I asked an AI assistant to help me draft a note. I also asked whether sending it was a good idea.

The draft was competent. Reading it helped me understand why I had asked the second question.

From the client, the compliment had been an expression of appreciation. From me, reporting it to my colleagues, the same compliment could sound like a request for recognition. Every fact could survive the retelling while the social meaning changed.

Tone could certainly change how my colleagues read the note. What I found myself wondering, even as I considered how to phrase it, was what I wanted them to do with the information. I could imagine a perfectly gracious way of passing along the compliment and still have trouble answering that question.

---

## 2. What changes when we read the answer?

Suppose I ask for a shorter note and judge the revision by whether it keeps the essential information. For that turn, I have a working criterion. I can compare drafts and decide which one serves it better. That is the sense in which I use *prompt optimization* here.

If I thought of the task as passing along information, accuracy seemed a reasonable way to judge the draft. Yet the very part I wanted to convey, the compliment, was what gave me pause. I could repeat it word for word and change what it was doing simply by becoming the person who repeated it. What would a more accurate account have fixed?

In Gadamer’s account, we bring an anticipation of meaning to what we read. It gives us a place to begin and can itself come under scrutiny as we read further (Malpas & Keane, 2026, §3.1). What interests me about the hermeneutic circle here is that I could return to precisely the same words and find a reason to question my original description of the occasion. Henrickson and Meroño-Peñuela (2025) bring this relation between a text and its larger context to the study of prompting.

I use *hermeneutic prompting* to describe the practice of working through that movement when a generated response gives the person a reason to revisit the question, its assumptions, or the purpose it serves.

An exchange can move between the two practices. If I decide that the purpose of writing is to recognize the team's work, I can ask for a revision and evaluate how well it serves that purpose. I might also decide that the note has no clear purpose and set it aside. In either case, a record of which wording I preferred would tell you very little about what I had worked out.

<figure class="hp-figure" id="figure-1">
  <a href="/images/papers/hermeneutic-prompting/figure-1.webp" aria-label="Open Figure 1 at full size"><img src="/images/papers/hermeneutic-prompting/figure-1.webp" width="2280" height="1230" alt="The note is clear. Prompt optimization asks how to shorten it while retaining essential details. Interpretive inquiry asks what sending it asks of colleagues and whether to send it." loading="lazy" decoding="async" /></a>
  <figcaption>Figure 1. Two ways to read the same draft. A revised purpose can prompt a fresh round of editing. It can also give the writer a reason to stop. <a href="/images/papers/hermeneutic-prompting/figure-1.webp">Open full-size figure</a>.</figcaption>
</figure>

There is a familiar objection here. A colleague could have written the draft, and I might have had precisely the same reaction. I might have had it reading my own first attempt.

Donald Schön's account of [design as a reflective conversation with the materials of a design situation](https://creativetech.mat.ucsb.edu/readings/Schon1992_Article_DesigningAsReflectiveConversat.pdf) describes how making and examining something can change what a practitioner sees as the problem. More recently, Mira Meresz and David Sammon have described an iterative human–AI interpretive practice in analysis and design modeling that they call [Visual Hermeneutic Prompting](https://research.ucc.ie/en/publications/visual-hermeneutic-prompting-an-ai-assisted-approach-for-analysis/).

Dorst and Cross (2001) describe how a designer’s understanding of a problem can develop alongside a possible solution. That account helps explain why the note could change my understanding of the assignment even if I never wrote a second prompt. The exchange had already given me a way to reconsider what I was doing.

A later draft could omit the compliment altogether. Someone reading it would have little reason to suspect that I was still deciding whether to send the note. The revision can remove the very thing that made a question visible. How might we keep that question available to the next person who needs to consider it?

---

## 3. What the response can establish

The note gave me something I could read from the position of a possible recipient. My familiarity with my colleagues and the circumstances gave me grounds for taking that reading seriously. How they would actually have received the note remained an open question.

There is a difference between encountering a plausible interpretation and having grounds to rely on it.

If the assistant had said my colleagues would welcome the note, I would still have needed to ask what supported that prediction. The same applies if it had advised me against sending it. A response can help me notice a possibility even when its explanation for that possibility is mistaken.

I can then look for evidence that bears on the interpretation. Sometimes that means returning to the record. Sometimes it means asking someone whose experience the exchange has left out.

Emily Bender and Alexander Koller's [distinction between linguistic form and meaning](https://aclanthology.org/2020.acl-main.463/) helps locate an important limit. The quality of the wording alone gives me little basis for inferring that the system has access to the particular circumstances that give the note its meaning.

An assistant with access to relevant records could supply grounds for some claims, and those grounds can be examined. Even then, the circumstances represented in the available material may be incomplete. A history of correspondence, for example, might tell me something about how my colleagues ordinarily communicate while revealing very little about how they would receive this particular message.

The usefulness of the exchange does not require me to settle whether the machine understands the situation in the same sense that I do. I do need to distinguish what the response has helped me consider from what I am subsequently entitled to conclude.

---

## 4. What, exactly, ended?

Consider an illustrative scenario from enterprise software design.

A designer is working on a screen that displays the status of a contract. The screen says *Expired*. The designer asks an assistant for a clearer word. It suggests *Ended*.

Read on its own, *Ended* is easy to understand. Put it on a screen that shows several versions of the same agreement and a question appears. Did the agreement end, or did a later version replace the one on screen?

A person trying to find out which terms currently apply may draw a different conclusion depending on which object the label describes.

The designer can now inspect the agreement's version history and the product's rules for determining which version governs. That inquiry might support two distinct statuses. It might reveal that the interface needs to show the agreement and its versions separately.

The word *Ended* helps the designer see the ambiguity. Determining which state applies requires information about the agreement and the system that represents it.

A request for a clearer word has become a question about the information architecture. Answering it may require a domain specialist and a look at how the system represents the agreement.

The distinction matters because the assistant could have performed the original assignment quite well.

I have paired this scenario with the personal account because they put pressure on the same distinction in different ways. In one, working out what the note would do requires an understanding of a relationship. In the other, working out what the label would convey requires knowing which object and which event the system is describing. Both requests could produce usable wording while leaving a material question about its use open.

---

## 5. When the draft moves on

Imagine the designer returns the next day. The new screen says *Inactive*. The transcript still contains the conversation about *Ended*, and the design file contains the latest wording. To know whether either label is appropriate, the designer has to recover the question about which thing ended and find out whether anyone answered it.

A conversational history can preserve every exchange involved in reaching that point. The person returning to the work may still have to reconstruct which questions remain open.

Sensecape supports exploration at several levels of detail (Suh et al., 2023). A reviewer joining later has a problem of coordination as well. Dourish and Bellotti (1992) examine how people become aware of one another’s work in a shared workspace. Here a reviewer can see a colleague’s edit and still have no idea what prompted it.

The Issue-Based Information System (IBIS) organizes deliberation around issues, positions, and arguments (Kunz & Rittel, 1970). Questions, Options, and Criteria (QOC) relates design questions to options and the criteria for comparing them (MacLean et al., 1991). Either could represent our doubt. The difficulty comes in recognizing that a request for a synonym has produced an issue worth carrying into review. What happens to that issue when the field it concerned disappears?

At that point I may have a question and very little to say about the alternatives. I would let the designer mark the field and write down the doubt. The interface could supply the attachment and an initial status of open, leaving room to add evidence as it becomes available. Table 1 shows the record after the designer has consulted two sources.

<table class="hp-table">
  <caption>Table 1. An illustrative question record associated with a design element.</caption>
  <thead><tr><th scope="col">Element</th><th scope="col">Illustrative entry</th></tr></thead>
  <tbody>
    <tr><th scope="row">Question</th><td>Does this status describe the agreement or an individual version of it?</td></tr>
    <tr><th scope="row">Associated draft element</th><td>Contract details screen, status field</td></tr>
    <tr><th scope="row">Evidence or rule consulted</th><td>Agreement version history and the rule governing effective dates</td></tr>
    <tr><th scope="row">Status</th><td>Open</td></tr>
  </tbody>
</table>

I would distinguish *open*, *settled*, *reopened*, and *dismissed*. A team can settle a question by consulting a rule or dismiss it because the relevant feature has been removed. The reason matters if the feature returns.

Reopening asks the same question again when its earlier disposition is in doubt. Reframing changes what we are asking. If a question splits, I would keep the original as history, link it to both successors, and let each carry its own status. Only the successors would count toward outstanding work.

Brush and Bargeron (2001) examined how to keep an annotation attached to the appropriate passage as a document changes. Consider what happens here if the designer replaces *Expired* with *Inactive*. The question still concerns the status field. An implementation that associates the question only with the original word could lose it at precisely the moment the designer begins working through the issue.

<figure class="hp-figure" id="figure-2">
  <a href="/images/papers/hermeneutic-prompting/figure-2.webp" aria-label="Open Figure 2 at full size"><img src="/images/papers/hermeneutic-prompting/figure-2.webp" width="2280" height="1230" alt="Expired becomes Ended, then Inactive. The version history confirms a successor. Whether the agreement is in force remains open pending a termination check." loading="lazy" decoding="async" /></a>
  <figcaption>Figure 2. One field becomes two. The proposed view links both questions to the wording that prompted them. Each can be reviewed separately. <a href="/images/papers/hermeneutic-prompting/figure-2.webp">Open full-size figure</a>.</figcaption>
</figure>

A useful test comes a week later. Someone discovers that the replacement version was withdrawn. The question about whether the earlier version was replaced can now be reopened. The question about whether the agreement remains in force was open all along.

A reviewer could reconstruct this history from a comment thread. In the proposed design, each successor would have its own attachment and evidence links, and the interface could list either separately while retaining the path back to the original question. My hypothesis is that this would help someone notice the open issue during review. A well-kept thread might work just as well.

An assistant could point to a heading that says “Agreement” above rows labeled “Version” and show both passages. That is a reason to check the scope of the label. The wording supplies no evidence that the agreement ended. I would let the designer decide whether to carry the question forward. Saving every possible ambiguity would give a reviewer a considerable amount of reading to do. If the field disappears, I would have the editor confirm where the question belongs.


### 5.1 Evaluating the proposal

I would test whether reviewers who inherit a revised design recognize an unresolved question more often with linked question records than with ordinary anchored comments. The hardest case is the split in Figure 2. A reviewer can find a perfectly good answer about one field and mistake it for an answer about both.

Product designers would revise matched contract screens over several sessions. Each would use version history and a transcript alone, the same tools with anchored comments, and the same tools with question records. I would rotate task and interface order across designers and give them practice with each. Comments would support replies, resolution, and reopening. Both annotation tools would allow the same evidence links.

After a week, designers would return to some cases. Practitioners who routinely review designs and were absent from the initial exchange would take over the remaining cases with access to the transcript. Domain specialists would identify which claims each file supports, including cases that lack a decisive record. A separate policy-writing task would test whether the finding travels. An editor divides a notice into eligibility and payment instructions. The policy establishes who qualifies but leaves the payment date open. I would report these results separately.

Before mentioning questions, I would ask participants what they would approve and why. The primary measure would be the proportion of contract handoffs with open issues in which reviewers identify the specific missing determination unaided. Two raters, blind to condition, would score explanations stripped of interface references. I would report delayed self-review separately and count unnecessary holds on settled cases.

A pause to check a termination clause may be time well spent. A pause to find the control for moving a comment is a cost of the interface. I would pair activity logs with brief participant accounts during replay, code evidence review and interface operations separately, and retain mixed or uncertain intervals. I would report time and interruptions for authors and reviewers separately, alongside missed concerns that nobody recorded.

Before data collection, teams would specify the smallest useful gain over comments. I would estimate the difference in recognition rates with a 95% confidence interval accounting for repeated reviewers and cases. An upper bound below that minimum would weigh against adoption here. An interval spanning it would leave the practical benefit uncertain.

---

## 6. Before anyone approves the work

If I sent you the note and asked whether it sounded all right, you could give me a careful answer and still miss the question I had been struggling with. I can do much the same thing to a colleague by sending a screen over for approval.

Imagine reviewing the two fields in Figure 2. The version history establishes that a successor replaced the earlier version. Suppose the designer has also marked the agreement active. Seeing the two entries together, you might reasonably assume somebody had checked both.

With the question still attached to the agreement, you have a reason to ask for the termination record. You can approve the description of the earlier version while withholding judgment on the agreement. You had the authority to do that all along.

In *The Reciprocal Intelligence Doctrine*, I asked what it takes for someone to exercise that authority responsibly. A difficulty I keep coming back to is how much a reviewer depends on the person who prepared the work to recognize that there is still something to decide.

Sometimes I am both people. I can put a draft away for a few days and come back to it quite prepared to fix a sentence I no longer like. Whether I remember why I put it away is another matter.

With the note, I would want to be able to recover the question I had worked my way around to asking.

What would my colleagues understand me to be asking of them by sending it?

That question could remain open even if there was nothing left to edit.

---

## References

<div class="hp-references">

Bender, E. M., & Koller, A. (2020). Climbing towards NLU: On meaning, form, and understanding in the age of data. *Proceedings of the 58th Annual Meeting of the Association for Computational Linguistics*, 5185–5198. [https://doi.org/10.18653/v1/2020.acl-main.463](https://doi.org/10.18653/v1/2020.acl-main.463)

Brush, A. J., & Bargeron, D. (2001). *Robustly anchoring annotations using keywords* (MSR-TR-2001-107). Microsoft Research. [Technical report](https://www.microsoft.com/en-us/research/publication/robustly-anchoring-annotations-using-keywords/)

Dorst, K., & Cross, N. (2001). Creativity in the design process: Co-evolution of problem–solution. *Design Studies, 22*(5), 425–437. [Article](https://www.sciencedirect.com/science/article/pii/S0142694X01000096)

Dourish, P., & Bellotti, V. (1992). Awareness and coordination in shared workspaces. *Proceedings of the 1992 ACM Conference on Computer-Supported Cooperative Work*, 107–114. [Article](https://doi.org/10.1145/143457.143468)

Henrickson, L., & Meroño-Peñuela, A. (2025). Prompting meaning: A hermeneutic approach to optimising prompt engineering with ChatGPT. *AI & Society, 40*, 903–918. [https://doi.org/10.1007/s00146-023-01752-8](https://doi.org/10.1007/s00146-023-01752-8)

Kunz, W., & Rittel, H. W. J. (1970). *Issues as elements of information systems* (Working Paper No. 131). University of California, Berkeley. [Working paper](https://escholarship.org/uc/item/5cj786v8)

MacLean, A., Young, R. M., Bellotti, V. M. E., & Moran, T. P. (1991). Questions, options, and criteria: Elements of design space analysis. *Human–Computer Interaction, 6*(3–4), 201–250. [Article](https://doi.org/10.1080/07370024.1991.9667168)

Malpas, J., & Keane, N. (2026). Hans-Georg Gadamer. *Stanford Encyclopedia of Philosophy*. [Section 3.1](https://plato.stanford.edu/entries/gadamer/)

McClendon, M. (2026, December 3). *The Reciprocal Intelligence Doctrine: Cognitive delegation, human judgment, and institutional responsibility*. Amid the Noise.

Meresz, M., & Sammon, D. (2026). Visual Hermeneutic Prompting: An AI-assisted approach for Analysis & Design modelling. *Journal of Decision Systems, 35*(1), Article 2673375. [https://doi.org/10.1080/12460125.2026.2673375](https://doi.org/10.1080/12460125.2026.2673375)

Schön, D. A. (1992). Designing as reflective conversation with the materials of a design situation. *Research in Engineering Design, 3*(3), 131–147. [https://doi.org/10.1007/BF01580516](https://doi.org/10.1007/BF01580516)

Suh, S., Min, B., Palani, S., & Xia, H. (2023). Sensecape: Enabling multilevel exploration and sensemaking with large language models. *Proceedings of the 36th Annual ACM Symposium on User Interface Software and Technology*, Article 1, 1–18. [https://doi.org/10.1145/3586183.3606756](https://doi.org/10.1145/3586183.3606756)

</div>
