---
layout: page
page_class: large-market-study
mathjax: true
title: "Matching Bandits in Large Markets"
permalink: /research/matching-bandits-large-markets/
---

**Work in Progress**

**Advisor:** [Prof. Min-hwan Oh](https://minoh.io)

<style>
article.large-market-study .market-comparison {
  display: table;
  width: 100%;
  table-layout: fixed;
  font-size: .96em;
}
article.large-market-study .market-comparison th,
article.large-market-study .market-comparison td {
  padding: .55em .8em;
  text-align: left;
  vertical-align: top;
  overflow-wrap: anywhere;
}
article.large-market-study .market-comparison th:first-child { width: 21%; }
article.large-market-study .payoff { margin: 1.15em 0; text-align: center; break-inside: avoid; }
article.large-market-study .payoff .katex-display { margin: .4em 0 0; }
article.large-market-study .katex-display { padding: .15em 0; }
@media (max-width: 36em) {
  article.large-market-study .market-comparison th,
  article.large-market-study .market-comparison td { padding: .45em .4em; }
  article.large-market-study .market-comparison th:first-child { width: 25%; }
  article.large-market-study .katex-display { font-size: .88em; }
}
</style>

<div markdown="0">
<section id="motivation">
  <h2>Motivation</h2>
  <h3>How many potential partners can we actually explore?</h3>
  <p>Imagine you’re a freelance designer on a platform with <strong>10,000 potential clients</strong>. You can browse hundreds of job postings in an afternoon. But if each project takes a month and you work on one at a time, you can work with <strong>at most 12 clients in a year</strong>.</p>

  \[ \underbrace{N}_{\text{Potential partners}} \gg \underbrace{T}_{\text{Available interactions}} \]

  <p>Your first project goes well, and the client offers you another. Do you accept or spend the next month trying a new collaboration? A prospective client faces a similar choice among designers.</p>
  <p>Trying a new collaboration takes time on both sides. A larger platform gives you more choices, but it doesn’t give you more months in the year.</p>
  <p><strong>How can participants learn their preferences and approach a stable matching when they can explore so few potential partners?</strong></p>
</section>

<section id="model">
  <h2>Model Formulation</h2>
  <h3>What makes a good match?</h3>
  <p>Why did your first project go so well? Perhaps the client gives every designer clear feedback. Or perhaps your style was a particularly good fit for this client’s brief.</p>
  <p>I model two components of a match. <strong>Individual quality</strong> stays the same across partners, while <strong>pair-specific fit</strong> depends on who works with whom.</p>

  <table class="market-comparison" aria-label="Examples of individual quality and pair-specific fit">
    <thead>
      <tr><th scope="col">Participant</th><th scope="col">Individual quality</th><th scope="col">Pair-specific fit</th></tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Freelancer \(i\)</th>
        <td>Technical skill and reliability \((u_i^*)\)</td>
        <td rowspan="2">How well the designer’s style suits the client’s brief \((\theta_{ij})\)</td>
      </tr>
      <tr>
        <th scope="row">Client \(j\)</th>
        <td>Clear feedback and prompt payment \((\gamma_j^*)\)</td>
      </tr>
    </tbody>
  </table>

  <p>Each participant’s expected reward combines the quality of their partner with the fit they share.</p>
  <div class="payoff">
    <strong>Freelancer \(i\)’s expected reward</strong>
    \[ u_{ij} = \underbrace{c_1\gamma_j^*}_{\text{Client quality}} + \underbrace{c_2\theta_{ij}}_{\text{Pair-specific fit}} \]
  </div>
  <div class="payoff">
    <strong>Client \(j\)’s expected reward</strong>
    \[ \gamma_{ij} = \underbrace{c_3u_i^*}_{\text{Freelancer quality}} + \underbrace{c_4\theta_{ij}}_{\text{Pair-specific fit}} \]
  </div>
  <p>The two sides may weigh the same fit score \(\theta_{ij}\) differently. The weights satisfy \(c_1+c_2=c_3+c_4=1\).</p>

  <h3>What can participants learn from a match?</h3>
  <p>After a project, both participants receive noisy feedback. Neither directly observes the partner’s quality or the pair’s fit.</p>
  \[ \text{Observed reward} = \text{Expected reward} + \text{Noise} \]
  <p>If the project went well because of the client’s clear feedback, another designer might benefit too. If it went well because of the fit, how much does that experience tell us about another pairing?</p>

  <h3>How large is the market?</h3>
  <p>I consider a fixed market with infinitely many participants on both sides. Each participant can match with at most one partner per round. Over \(T\) rounds, they can explore at most \(T\) distinct partners. Repeat collaborations reduce that number.</p>
  <p>I assume that highly compatible pairs occur often enough to make a limited search worthwhile. The challenge is deciding when to keep looking and when to return to a promising partner.</p>
</section>

<section id="current-research-direction">
  <h2>Current Research Direction</h2>
  <h3>What should be the benchmark?</h3>
  <p>A matching is stable if no freelancer and client would both prefer to work with each other over their current arrangements.</p>
  <p>To evaluate learning in the infinite market, I start with a full-information benchmark in finite markets. As these markets grow, what reward can a participant expect from a stable matching? I am investigating how closely someone who explores only a small fraction of the market can approach that limiting reward.</p>
  <p>I am exploring both centralized approaches, where the platform coordinates matches, and decentralized approaches, where participants make and respond to proposals directly.</p>
</section>
</div>

[← Back to Research]({{ "/research/" | relative_url }})
