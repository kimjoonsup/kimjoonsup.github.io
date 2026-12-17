---
layout: page
title: "Signal-Free Flow"
permalink: /projects/signal-free-flow/
page_class: signal-flow
---

<div class="sf-wrap" markdown="0">
  <div class="sf-meta">
    <span>Reinforcement Learning · Team project · June 2026</span>
    <a class="sf-pdf" href="{{ '/assets/files/signal-free-flow-poster.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Poster (PDF)</a>
  </div>

  <section class="sf-intro" aria-labelledby="motivation">
    <h2 id="motivation">Motivation</h2>
    <p>Traffic lights help prevent accidents by regulating when vehicles enter an intersection. However, fixed-time signals follow a predetermined schedule, often forcing vehicles to wait unnecessarily even when there is no conflicting traffic.</p>
    <p>This made us wonder whether, if every vehicle could observe its surroundings and adapt to the movements of nearby vehicles, we could reduce unnecessary waiting time while also avoiding collisions.</p>
    <p>Taking this idea a step further, we wondered whether a centralized controller could use reinforcement learning to coordinate the movements of all vehicles approaching an intersection. By accounting for each vehicle’s destination and anticipating its future actions, could such a controller replace conventional traffic lights and prevent congestion from building up?</p>
    <p>This question motivated our project.</p>
  </section>

  <section aria-labelledby="approach">
    <h2 id="approach">Approach</h2>
    <p>We simulated a four-way intersection with one incoming lane on each approach. Every 0.2 seconds, each vehicle uses its speed, intended route, and nearby traffic to choose whether to brake, maintain speed, or accelerate. All vehicles share the same policy.</p>

    <h3 id="behavior-cloning-warm-start">Behavior cloning</h3>
    <p>We collected 6,000 observation–action pairs from a rule-based driver that maintains a safe following distance and yields to vehicles with priority. We trained the policy for four epochs to imitate those decisions across three traffic levels.</p>
    <figure class="sf-method">
      <a href="{{ '/assets/images/projects/behavior-cloning-warm-start.png' | relative_url }}" target="_blank" rel="noopener" aria-label="Open the behavior cloning diagram at full size">
        <img src="{{ '/assets/images/projects/behavior-cloning-warm-start.png' | relative_url }}" alt="Behavior cloning pairs each traffic observation with the rule-based driver’s action to train the initial policy." width="2034" height="826" loading="lazy">
      </a>
    </figure>

    <h3 id="ppo-fine-tuning-with-a-safety-shield">PPO fine-tuning</h3>
    <p>We then fine-tuned the policy with Proximal Policy Optimization (PPO) over 80 episodes, gradually increasing traffic. The reward encouraged vehicles to complete their trips with less waiting. During training and evaluation, a safety shield adjusted actions when a car needed to leave more space or yield.</p>
    <figure class="sf-method">
      <a href="{{ '/assets/images/projects/ppo-safety-shield.png' | relative_url }}" target="_blank" rel="noopener" aria-label="Open the PPO training diagram at full size">
        <img src="{{ '/assets/images/projects/ppo-safety-shield.png' | relative_url }}" alt="The actor proposes an action. The shield can change it before execution. The simulator’s reward and the critic’s value estimate inform the PPO update." width="1568" height="510" loading="lazy">
      </a>
    </figure>
  </section>

  <section aria-labelledby="results">
    <h2 id="results">How much time did cars save?</h2>
    <p>Compared with a fixed-time signal, our controller reduced average delay by <strong>80% in light traffic, 69% in moderate traffic, and 38% in heavy traffic.</strong></p>
    <figure class="sf-results">
      <table aria-label="Average delay per completed trip, in seconds">
        <caption>Average delay per completed trip (seconds)</caption>
        <thead><tr><th scope="col">Traffic</th><th scope="col">Fixed signal</th><th scope="col">Rules only</th><th scope="col">PPO + shield</th></tr></thead>
        <tbody>
          <tr><th scope="row">Light</th>
            <td>39.9<span aria-hidden="true" class="sf-bar"><i style="width:61.360%"></i></span></td>
            <td>17.2<span aria-hidden="true" class="sf-bar"><i style="width:26.445%"></i></span></td>
            <td>7.9<span aria-hidden="true" class="sf-bar"><i style="width:12.175%"></i></span></td>
          </tr>
          <tr><th scope="row">Moderate</th>
            <td>62.9<span aria-hidden="true" class="sf-bar"><i style="width:96.704%"></i></span></td>
            <td>33.4<span aria-hidden="true" class="sf-bar"><i style="width:51.353%"></i></span></td>
            <td>19.8<span aria-hidden="true" class="sf-bar"><i style="width:30.410%"></i></span></td>
          </tr>
          <tr><th scope="row">Heavy</th>
            <td>51.4<span aria-hidden="true" class="sf-bar"><i style="width:79.154%"></i></span></td>
            <td>39.5<span aria-hidden="true" class="sf-bar"><i style="width:60.776%"></i></span></td>
            <td>32.0<span aria-hidden="true" class="sf-bar"><i style="width:49.190%"></i></span></td>
          </tr>
        </tbody>
      </table>
      <figcaption>For each completed trip, we measured delay as travel time minus the time needed to cover the route at maximum speed. Each value averages three 220-second simulations.</figcaption>
    </figure>
    <p>In heavy traffic, our controller handled the equivalent of <strong>420 vehicles per hour</strong>, compared with 322 for the rule-based driver and 125 for the fixed-time signal.</p>
  </section>

  <section class="sf-poster" aria-labelledby="project-poster">
    <h2 id="project-poster">Project Poster</h2>
    <figure>
      <a class="sf-pdf sf-poster-preview" href="{{ '/assets/files/signal-free-flow-poster.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="Open the full Signal-Free Flow poster as a PDF in a new tab">
        <img src="{{ '/assets/images/projects/signal-free-flow-poster-full.png' | relative_url }}" width="1800" height="2400" loading="lazy" decoding="async" alt="Signal-Free Flow research poster showing the intersection design, driver training, and traffic flow results.">
      </a>
      <figcaption><a class="sf-pdf" href="{{ '/assets/files/signal-free-flow-poster.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">View full poster (PDF)</a></figcaption>
    </figure>
  </section>

  <div class="sf-credit">
    <p>Joonsup Kim, Kyo Won Jin, Sanghoon Yu, and Sunghwan Park</p>
    <a href="{{ '/projects/' | relative_url }}">Back to Projects</a>
  </div>
</div>

<style>
/* Keep all project styling local to the Jekyll page. */
article.signal-flow{
  --sf-blue:#204fc5; --sf-ink:#172235; --sf-quiet:#536175;
  --sf-line:#d6dee8; --sf-table:#f2f5fa;
  --sf-signal:#bfcada; --sf-rule:#548b8b; --sf-ppo:#2b61da;
  color:var(--sf-ink); font-size:clamp(1.03rem, .94rem + .24vw, 1.18rem);
  line-height:1.56; overflow-wrap:break-word;
}
@media(prefers-color-scheme:dark){
  article.signal-flow{
    --sf-ink:#f2f4fa; --sf-blue:#98bcff; --sf-quiet:#c0cbda;
    --sf-line:#454c5e; --sf-table:#32394b;
    --sf-signal:#7d8ca4; --sf-rule:#69b5a9; --sf-ppo:#83a9ff;
  }
}
.signal-flow > header h1{font-size:clamp(2.15rem,4vw,2.85rem);line-height:1.1;letter-spacing:-.035em}
.sf-wrap a{color:var(--sf-blue);text-underline-offset:.15em}
.sf-wrap p{margin:.72em 0 0}
.sf-wrap .sf-meta,.sf-wrap .sf-credit{font-size:.94rem;color:var(--sf-quiet)}
.sf-meta{display:flex;align-items:baseline;justify-content:space-between;gap:.25rem 1rem;flex-wrap:wrap;margin:.48rem 0 0}
.sf-meta a,.sf-credit a{font-weight:bold}
.sf-wrap h2,.sf-wrap h3{color:var(--sf-ink);letter-spacing:-.018em;line-height:1.2;text-wrap:balance}
.sf-wrap h2{font-size:clamp(1.57rem,1.13rem + 1vw,1.95rem);margin:0 0 .4em}
.sf-wrap h3{font-size:1.26em;margin:1.15em 0 .3em}
.sf-wrap section,.sf-credit{margin-top:1.55em;border-top:1px solid var(--sf-line);padding-top:1.35em}
.sf-wrap .sf-intro{margin-top:1.5em;padding-top:0;border-top:none}
.sf-wrap figure{margin:1.18em 0 0}
.sf-wrap figcaption{font-size:.93rem;color:var(--sf-quiet);line-height:1.44;margin:.66rem 0 0;text-wrap:pretty}
.sf-method a{display:block;background:white;border-radius:.4em;border:1px solid var(--sf-line);padding:clamp(.35rem,1.2vw,.95rem)}
.sf-method img{display:block;max-width:100%;width:100%;height:auto;margin:0}
.sf-wrap .sf-method{margin-top:.95em}
.sf-wrap table{display:table;table-layout:fixed;overflow:visible;width:100%;margin:.8em 0 0;font-size:1rem;line-height:1.3;border-radius:0;border-collapse:collapse;font-variant-numeric:tabular-nums}
.sf-wrap caption{text-align:left;font-size:1.1rem;font-weight:bold;line-height:1.3;margin-bottom:.6rem}
.sf-wrap td,.sf-wrap th{border:0;border-bottom:1px solid var(--sf-line);padding:.55em .5em .6em;vertical-align:bottom;text-align:left}
.sf-wrap th:first-child{width:17%;padding-left:0}
.sf-wrap td,.sf-wrap th:not(:first-child){padding-right:.3em;padding-left:.3em}
.sf-wrap thead,.sf-wrap tr:hover{background:none}
.sf-wrap thead th{font-size:.94rem;color:var(--sf-quiet);font-weight:normal}
.sf-wrap tbody th{vertical-align:middle;font-size:.96rem}
.sf-wrap tbody td:last-child{font-weight:bold;color:var(--sf-blue)}
.sf-wrap .sf-bar{display:block;height:.51rem;margin:.28rem 0 0;background:var(--sf-table);border-radius:.06rem;overflow:hidden}
.sf-bar i{display:block;height:100%;background:var(--sf-signal)}
.sf-wrap td:nth-child(3) i{background:var(--sf-rule)}
.sf-wrap td:last-child i{background:var(--sf-ppo)}
.sf-wrap .sf-poster figure{margin:.9em 0 0}
.sf-poster-preview{display:block;box-sizing:border-box;width:100%;background:#fff;border:1px solid var(--sf-line);border-radius:.35rem;overflow:hidden}
.sf-poster-preview img{display:block;width:100%;max-width:100%;height:auto;margin:0;border-radius:0}
.sf-poster-preview:hover{border-color:var(--sf-blue)}
.sf-pdf:focus-visible{outline:2px solid var(--sf-blue);outline-offset:4px}
.sf-wrap .sf-poster figcaption{font-size:1rem;text-align:center;font-weight:bold}
.sf-wrap .sf-credit{margin-bottom:1em}
.sf-credit p{margin:0 0 .68em}
@media(max-width:36em){
  article.signal-flow{padding:1.4rem 1.15rem 2rem}
  .sf-wrap .sf-meta,.sf-wrap .sf-credit,.sf-wrap figcaption{font-size:.9rem}
  .sf-wrap th:first-child{width:23%}
  .sf-wrap thead th,.sf-wrap tbody th{font-size:.875rem}
  .sf-wrap td,.sf-wrap th:not(:first-child){padding-left:.22em;padding-right:.22em}
}
@media print{body>header nav{display:none}.sf-wrap figure{break-inside:avoid}.sf-wrap h2,.sf-wrap h3{break-after:avoid}.sf-wrap{print-color-adjust:exact}}

</style>
