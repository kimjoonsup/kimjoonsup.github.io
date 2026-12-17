---
layout: study
page_class: two-sided-acceptance
title: "Learning to Match with Two-Sided Acceptance"
permalink: /research/two-sided-acceptance/
order: 1
status: "M.S. thesis in progress"
description: "How can a ride-hailing platform learn what riders want when it only observes their decisions after drivers accept?"
sections:
  - { id: "motivation", title: "Motivation" }
  - { id: "model", title: "Model Formulation" }
  - { id: "algorithm", title: "Algorithm" }
  - { id: "result", title: "Theoretical Result" }
---

<style>
article.two-sided-acceptance .math {font-family:Georgia,"Times New Roman",serif;font-style:italic;font-size:1.08em;white-space:nowrap}
article.two-sided-acceptance .wide {width:680px}
article.two-sided-acceptance .edge {width:605px}
article.two-sided-acceptance .prob {width:296px}
article.two-sided-acceptance .round {width:349px}
article.two-sided-acceptance .goal {width:234px}
article.two-sided-acceptance .algo {width:522px}
article.two-sided-acceptance .bound {width:385px}
article.two-sided-acceptance .sr-only {position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
article.two-sided-acceptance figure {max-width:100%;margin:1.25em auto;break-inside:avoid}
article.two-sided-acceptance figure img {display:block;height:auto;width:100%;margin:0 auto}
article.two-sided-acceptance .lead {font-weight:bold}
article.two-sided-acceptance .preference {max-width:46em;background:white;border-radius:4px}
article.two-sided-acceptance .preference-equation {width:23.5em;max-width:95%;margin:.5em auto 0}
article.two-sided-acceptance .preference + .preference {margin-top:1.85em}
article.two-sided-acceptance .notes {font-size:.93em;text-align:center}
@media print {
  body {display:block;padding:0;background:white}
  body>header,article.two-sided-acceptance>p:last-child {display:none}
  article.two-sided-acceptance {padding:0;box-shadow:none}
  h1,h2,h3 {break-after:avoid}
}
</style>

<div markdown="0">
<section id="motivation">
<h2>Motivation</h2>
<p>Imagine requesting a ride. A driver accepts, but the app shows that pickup is 12 minutes away. A bus heading to your destination is due in three minutes. Would you still wait for the driver?</p>
<figure class="wide"><img width="1451" height="345" alt="A driver receives a request. If the driver accepts, the rider can still decline." src="{{ '/assets/images/two-sided-acceptance/ride-request.png' | relative_url }}"></figure>
<p>A platform that prioritizes drivers who are likely to accept may overlook the rider’s willingness to wait. Learning what riders want is especially difficult because <strong>when a driver declines, the platform never observes the rider’s decision.</strong></p>
<p class="lead">How can a platform learn what both sides want while making as many mutually accepted matches as possible?</p>
<p>I model this problem as a matching bandit. My algorithm, ABUMA, learns from each side’s observed decisions and gives promising but uncertain pairs a chance to be matched.</p>
</section>

<section id="model">
<h2>Model Formulation</h2>
<h3>What can the platform learn about a person?</h3>
<p>A driver might report a preference for long trips. How strongly does that answer predict whether the driver will accept a particular request? The platform can observe the survey response, but it has to learn how that response translates into a decision.</p>
<figure class="preference" data-slide="10">
<img class="preference-diagram" width="1914" height="582" src="{{ '/assets/images/two-sided-acceptance/driver-preferences.png' | relative_url }}" alt="Driver i has preference feature xᵢ. The shared driver matrix Θᵤ* applies to both proposed pairs, with edge contexts eᵢ₁ and eᵢ₂ for riders 1 and 2.">
<img class="preference-equation" width="1546" height="156" src="{{ '/assets/images/two-sided-acceptance/driver-acceptance.png' | relative_url }}" alt="Driver acceptance probability, Sigmoid(xᵢᵀ Θᵤ* eᵢⱼ).">
</figure>
<figure class="preference" data-slide="11">
<img class="preference-diagram" width="1914" height="582" src="{{ '/assets/images/two-sided-acceptance/rider-preferences.png' | relative_url }}" alt="Rider j has preference feature xⱼ. The shared rider matrix Θₐ* applies to both proposed pairs, with edge contexts e₁ⱼ and e₂ⱼ for drivers 1 and 2.">
<img class="preference-equation" width="1546" height="156" src="{{ '/assets/images/two-sided-acceptance/rider-acceptance.png' | relative_url }}" alt="Rider acceptance probability, Sigmoid(xⱼᵀ Θₐ* eᵢⱼ).">
</figure>
<p>The platform observes each person’s features <span class="math">x</span> and learns how they relate to preferences <span class="math">θ</span>. Drivers share one unknown matrix <span class="math">Θ<sub>u</sub><sup>*</sup></span> and riders share another, <span class="math">Θ<sub>a</sub><sup>*</sup></span>. This lets the platform use previous participants’ responses to make predictions for someone it has never seen before.</p>
<h3>What depends on the pair?</h3>
<p>The same driver can be three minutes from one rider and twelve minutes from another. To describe a pickup, we need to know <em>both</em> people’s locations. We call this kind of pair-specific information the <strong>edge context</strong> <span class="math">e<sub>ij</sub></span>.</p>
<figure class="edge"><img width="1451" height="448" alt="The edge between driver i and rider j represents the pickup distance and estimated pickup time for that pair." src="{{ '/assets/images/two-sided-acceptance/edge-context.png' | relative_url }}"></figure>
<h3>How likely is each side to accept?</h3>
<p>Consider a long trip. Its length may make the request more appealing to a driver who prefers long trips. The rider, meanwhile, may care more about the wait for pickup. The model combines each person’s features with the context they evaluate, then uses the sigmoid function <span class="math">ℓ</span> to turn each score into a probability.</p>
<figure class="prob"><img width="961" height="315" alt="For pair i, j in round t, the driver’s acceptance probability is ℓ((xᵘᵢ,ₜ)ᵀ Θᵤ* eᵘᵢⱼ,ₜ) and the rider’s conditional acceptance probability is ℓ((xᵃⱼ,ₜ)ᵀ Θₐ* eᵃᵢⱼ,ₜ)." src="{{ '/assets/images/two-sided-acceptance/acceptance-probabilities.png' | relative_url }}"></figure>
<p>The first line gives the probability that the driver accepts. The second gives the probability that the rider accepts <strong>given that the driver has accepted</strong>. Multiplying the two gives the probability of a mutually accepted match.</p>
<h3>What does the platform actually observe?</h3>
<figure class="wide"><img width="1541" height="579" alt="If the driver declines, the rider’s response is unobserved. If the driver accepts, the rider can either accept or decline." src="{{ '/assets/images/two-sided-acceptance/sequential-feedback.png' | relative_url }}"></figure>
<p>Two proposals can both fail and still teach the platform different things. If the driver accepts and the rider declines, the platform learns from both responses. If the driver declines, it learns only about the driver.</p>
<h3>How does this scale to a market?</h3>
<p>In each round, the platform proposes a set of pairs <span class="math">M</span>. Each person can appear in at most one pair. In the example below, the platform proposes three pairs, observes three driver responses and two rider responses, and records one mutually accepted match.</p>
<figure class="round"><img width="921" height="851" alt="Three proposed pairs. One accepts on both sides, one rider declines, and one driver declines before the rider can respond. The reward is one." src="{{ '/assets/images/two-sided-acceptance/matching-round.png' | relative_url }}"></figure>
<p>For a proposed matching <span class="math">M</span>, the expected number of mutually accepted pairs is the sum of their individual success probabilities.</p>
<figure class="goal"><img width="771" height="250" alt="The expected reward fₜ(M) equals the sum over pairs e in M of pᵘₑ,ₜ times pᵃₑ,ₜ." src="{{ '/assets/images/two-sided-acceptance/expected-reward.png' | relative_url }}"></figure>
<p>The platform aims to maximize the total expected number of mutually accepted matches over time while learning these probabilities.</p>
</section>

<section id="algorithm">
<h2>Algorithm</h2>
<figure class="algo">
<img width="1551" height="1936" alt="Algorithm 1. Anytime Bilinear UCB Matching Algorithm (ABUMA)." src="{{ '/assets/images/two-sided-acceptance/abuma.png' | relative_url }}">
<figcaption class="sr-only">
Require: Known market-size bound N; dimensions dᵤ, dₐ; parameter bounds Sᵤ, Sₐ.
1: Initialize 𝒟₀ᵘ = 𝒟₀ᵃ = ∅.
2: for t = 1, 2, … do
3: Observe the current market and features.
4: Set the algorithm parameters according to the parameter choices below.
5: for k ∈ {u, a} do
6: Compute θ̂ₖ,ₜ using Eq. (24).
7: Construct Vₖ,ₜ using Eq. (25).
8: Compute p̂ᵏₑ,ₜ, ρᵏₑ,ₜ, Uᵏₑ,ₜ for every e ∈ Eₜ using Eq. (26).
9: end for
10: Compute wᵁᶜᴮₑ,ₜ for every e ∈ Eₜ using Eq. (27).
11: Solve Eq. (28) using the Hungarian algorithm to obtain Mₜ.
12: Recommend each pair in Mₜ.
13: Observe Yᵘₑ,ₜ for every e ∈ Mₜ.
14: Set Mₜ⁺ = {e ∈ Mₜ : Yᵘₑ,ₜ = 1}.
15: Observe Yᵃₑ,ₜ for every e ∈ Mₜ⁺.
16: Update 𝒟ₜᵘ, 𝒟ₜᵃ using Eq. (29).
17: end for
</figcaption>
</figure>
</section>

<section id="result" class="result">
<h2>Theoretical Result</h2>
<p>Under the model assumptions, ABUMA achieves the following expected cumulative regret bound relative to an oracle that knows both sides’ acceptance probabilities.</p>
<figure class="bound"><img width="1171" height="245" alt="Reg(T) = Õ subscript S of d times the square root of κNT plus Nd." src="{{ '/assets/images/two-sided-acceptance/regret-bound.png' | relative_url }}"></figure>
<p class="notes"><span class="math">d</span> = parameter dimension &nbsp;·&nbsp; <span class="math">N</span> = market size bound &nbsp;·&nbsp; <span class="math">T</span> = rounds &nbsp;·&nbsp; <span class="math">κ</span> = curvature factor</p>
</section>
</div>

[← Back to Research]({{ "/research/" | relative_url }})
