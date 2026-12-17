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
  article.large-market-study .limit-equation .katex-display { font-size: min(.95em, 3.45vw); }
}
</style>

<div markdown="0">
<section id="motivation">
  <h2>Motivation</h2>
  <p>Imagine you’re a freelance designer on a platform with <strong>10,000 potential clients</strong>. You can browse hundreds of job postings in an afternoon. But if each project takes a month and you work on one at a time, you can work with <strong>at most 12 clients in a year</strong>.</p>

  \[ \underbrace{N}_{\text{Potential partners}} \gg \underbrace{T}_{\text{Available interactions}} \]

  <p>One of the challenges that distinguishes matching platforms from conventional recommendation systems is the scarcity of feedback. A news or video recommendation system can learn an individual’s preferences through thousands of interactions, observing which articles they read or which videos they watch.</p>
  <p>In matching markets, however, it is often impractical for an individual to participate in thousands of matches. A freelancer, for instance, may need to spend an entire month completing a project before learning how well they work with a particular client.</p>
  <p>Motivated by this observation, I study matching markets in which the number of potential partners far exceeds the number of available interactions. In such markets, participants cannot explore every potential partner even once.</p>
  <p><strong>How can we design matching algorithms that help participants find sufficiently good matches while exploring only a small fraction of the market?</strong></p>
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

<section id="theoretical-benchmark">
  <h2>Theoretical Benchmark</h2>
  <h3>What constitutes a good match in an infinite market?</h3>
  <p>A natural benchmark in matching markets is a stable matching under full information. A matching is stable if no two participants would mutually prefer to leave their current partners and match with each other.</p>
  <p>To establish a benchmark for an infinite market, I first investigate how individual rewards under stable matchings behave as finite markets grow arbitrarily large.</p>
  <p>Consider a finite market with \(N\) freelancers and \(M\) clients. Let \(\rho=M/N\) denote the market size ratio, and consider a freelancer with individual quality \(a\).</p>

  <h3>Theorem. Convergence of Stable Matching Rewards</h3>
  <p>Under the model assumptions, I show that as \(N\to\infty\) with a fixed market size ratio \(\rho\geq 1\), the expected reward of a freelancer under the full-information stable matching converges to</p>

  \[ \mathbb{E}\left[u_{i,\mu^*(i)}\mid u_i^*=a\right] \longrightarrow v_\rho(a), \]

  <p>where</p>

  <div class="limit-equation">
    \[
      \boxed{
        v_\rho(a) =
        \underbrace{c_1 Q_\gamma\left(1-\frac{1-F_u(a)}{\rho}\right)}_{\substack{\text{Partner quality}\\\text{contribution}}}
        +
        \underbrace{c_2}_{\substack{\text{Pair-specific fit}\\\text{contribution}}}
      }
    \]
  </div>

  <p>Here, \(F_u\) denotes the distribution function of freelancer quality, and \(Q_\gamma\) denotes the quantile function of client quality.</p>

  <h3>Interpretation</h3>
  <p>To understand this result, consider a balanced market with an equal number of freelancers and clients (\(\rho=1\)). The limiting reward simplifies to</p>

  \[ v_1(a)=c_1 Q_\gamma(F_u(a))+c_2. \]

  <p>For example, a freelancer at the 70th percentile of the freelancer quality distribution can expect a limiting reward equivalent to matching with a client at the 70th percentile of the client quality distribution, with perfect pair-specific fit.</p>
  <p>As the market grows, participants have more opportunities to find highly compatible partners among those with similar relative rankings.</p>
  <p><strong>I use this limiting reward as the benchmark for evaluating learning algorithms in infinitely large matching markets.</strong></p>
</section>

<section id="ongoing-work">
  <h2>Ongoing Work</h2>
  <p>I am currently developing centralized and decentralized matching algorithms that aim to approach this benchmark using only a limited number of interactions and noisy feedback from both sides.</p>
</section>
</div>

[← Back to Research]({{ "/research/" | relative_url }})
