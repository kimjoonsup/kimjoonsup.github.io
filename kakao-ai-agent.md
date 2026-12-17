---
layout: page
title: Kakao–KIISE AI Agent Competition
permalink: /projects/kakao-ai-agent/
page_class: kakao-agent
---

<div class="agent-content" markdown="0">
  <p class="meta">Adaptive Push &amp; AutoReply · <span>2nd Place · December 2025</span></p>

  <section>
    <h2>Motivation</h2>
    <p>Messaging apps have made it easier than ever to stay connected. However, they have also introduced two everyday sources of fatigue.</p>
    <p><strong>Receiving messages.</strong> When trying to concentrate on an important task, frequent notifications can easily disrupt our focus. Muting a group chat may help, but it also creates the risk of missing something important. Even messages from the same person can vary significantly in urgency, and the people we want to hear from may change over time.</p>
    <p><strong>Sending messages.</strong> Many of our daily conversations involve routine replies, such as acknowledging an announcement, confirming a meeting, or exchanging greetings. Although we often know what we want to say, we still spend time typing and adjusting our tone depending on whom we are talking to.</p>
    <div class="examples">
    <figure>
    <button class="view" type="button" data-name="Receiving messages" data-width="768" aria-label="Enlarge Figure 1, notification example"><span class="screen court-alert" role="img" aria-label="An iPhone lock screen shows five notifications from the same tennis club chat. Only Yuna’s message about the switch from Court 2 to Court 5 is outlined in red."></span></button>
    <figcaption><span class="figure-no">Figure 1.</span> Out of the five messages, the one about the court is the only important one.</figcaption>
    </figure>
    <figure>
    <button class="view" type="button" data-name="Sending messages" data-width="768" aria-label="Enlarge Figure 2, birthday greeting example"><span class="screen right" role="img" aria-label="A fictional birthday chat. Jin writes Happy birthday, Mina! with a cake emoji. The unsent draft repeats his greeting without the emoji."></span></button>
    <figcaption><span class="figure-no">Figure 2.</span> The birthday greeting in the text box is almost identical to Jin’s message at the top of the chat. The only difference is a cake emoji.</figcaption>
    </figure>
    </div>
    <p>This made us wonder whether an AI assistant could learn <strong>which messages deserve our immediate attention</strong> and <strong>how we would naturally respond to routine conversations.</strong></p>
  </section>

  <section>
    <h2>Adaptive Push</h2>
    <h3>What We Built</h3>
    <p>We built Adaptive Push to learn which messages are worth interrupting you for. In the tennis club example, it could alert you to the court change while leaving the lunch discussion in the chat for you to read later.</p>
    <h3>How It Works</h3>
    <figure class="diagram"><button class="view" type="button" data-name="Adaptive Push" data-width="1641" aria-label="Enlarge the Adaptive Push diagram"><span class="visual"><img src="{{ '/assets/images/projects/AdaptivePush.drawio.png' | relative_url }}" width="1641" height="359" alt="The model combines message and sender information, estimates rewards for both actions, and updates its predictions based on the user’s reaction."></span></button></figure>
    <p>A neural contextual bandit combines information about the message and its sender to estimate the reward of each action, Push or No Push. The agent chooses an action and uses the user’s reaction to update its estimates as their preferences change.</p>
  </section>

  <section>
    <h2>AutoReply</h2>
    <h3>What We Built</h3>
    <p>AutoReply suggests three replies in the user’s own style when a brief response would fit the conversation. The user can send a suggestion, edit it, or write their own reply. When a message calls for personal judgment, the agent stays silent.</p>
    <h3>How It Works</h3>
    <figure class="diagram"><button class="view" type="button" data-name="AutoReply" data-width="1272" aria-label="Enlarge the AutoReply diagram"><span class="visual"><img src="{{ '/assets/images/projects/AutoReply.drawio.png' | relative_url }}" width="1272" height="757" alt="Past chats inform a writing profile. When a simple response is appropriate, Kanana combines the profile with the conversation to suggest three replies."><span class="translate" aria-hidden="true">Output: Three suggested replies</span></span></button></figure>
    <p>AutoReply uses Kanana, Kakao’s language model, to build a profile of how the user writes in each chat. When a new message arrives, the agent checks whether a simple reply is appropriate. If so, Kanana combines the recent conversation with the profile to draft three suggestions.</p>
  </section>
  <section class="demos" id="demos"><h2>Demos &amp; Slides</h2>
    <p><a href="https://www.youtube.com/watch?v=ecIr9xoDfac" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 4C2 4 1 4 1 12s1 8 11 8 11 0 11-8-1-8-11-8zm-2.2 4.4v7.2l6.4-3.6z"/></svg>Adaptive Push Demo (Korean)</a>
    <a href="https://www.youtube.com/watch?v=2JDUanRs5nQ" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 4C2 4 1 4 1 12s1 8 11 8 11 0 11-8-1-8-11-8zm-2.2 4.4v7.2l6.4-3.6z"/></svg>AutoReply Demo (Korean)</a>
    <a href="{{ '/assets/files/kakao-ai-agent.pptx' | relative_url }}" download="kakao-ai-agent.pptx" type="application/vnd.openxmlformats-officedocument.presentationml.presentation" title="Download PowerPoint (.pptx)"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M2 3h20v2h-1v11H13v1.5l4 3-1.2 1.6L12 19.25 8.2 22.1 7 20.5l4-3V16H3V5H2zm3 2v9h14V5zm2 4h2v4H7zm4-3h2v7h-2zm4 2h2v5h-2z"/></svg>Slides (Korean)</a></p></section>
  <a class="back" href="{{ '/projects/' | relative_url }}">← Back to Projects</a>

  <dialog class="dialog" id="kakao-viewer" aria-label="Figure viewer">
    <div class="tools"><b class="viewer-title"></b><div><button type="button" class="zoom">Zoom in</button><button type="button" class="close">Close</button></div></div>
    <div class="large"></div>
  </dialog>
</div>

<style>
.kakao-agent{--tone:#626c7c;--link:#3458cf;--line:#dbe0e8;--paper:#fff;--ink:#111216}
.kakao-agent .agent-content *{box-sizing:border-box}
.kakao-agent .meta{font-weight:700;margin-top:1.15em}
.kakao-agent h2,.kakao-agent h3{line-height:1.3;text-wrap:balance}
.kakao-agent h2{font-size:1.48em;margin:1.35em 0 .55em}
.kakao-agent h3{font-size:1.16em;margin:1.05em 0 .4em}
.kakao-agent p{margin:.8em 0;text-wrap:pretty}
.kakao-agent figure{margin:0}
.kakao-agent .agent-content a{color:var(--link);text-underline-offset:.16em}
.kakao-agent .agent-content :is(a,button):focus-visible{outline:3px solid var(--link);outline-offset:4px}
.kakao-agent .examples{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(1.4rem,3vw,2.65rem);max-width:43rem;margin:1.4em auto 1.45em}
.kakao-agent .examples figure{width:100%;min-width:0}
.kakao-agent .view{width:100%;display:block;cursor:zoom-in;border:0;margin:0;padding:0;font:inherit;color:inherit;background:transparent}
.kakao-agent .screen{aspect-ratio:3/4;display:block;width:100%;max-width:19.5rem;margin:0 auto;background:#bacddd url("{{ '/assets/images/projects/kakao-ai-agent-messages.webp' | relative_url }}") no-repeat left center/200.5% auto;border-radius:.62rem;box-shadow:0 0 0 1px #182f4f26}
.kakao-agent .screen.right{background-position:right center}
.kakao-agent .court-alert{position:relative;container-type:inline-size}
.kakao-agent .court-alert::after{content:"";position:absolute;pointer-events:none;inset:48.67% 1.82% 36.5% 2.04%;border:clamp(2px,.85cqw,4px) solid #ed2323;border-radius:4.6% / 22.3%}
.kakao-agent figcaption{margin:.68rem auto 0;color:var(--tone);font-size:max(.91em,.9rem);font-weight:400;line-height:1.43;font-style:italic;max-width:21rem;text-wrap:pretty}
.kakao-agent .figure-no{white-space:nowrap}
.kakao-agent .diagram{margin:1.1em 0 .88em}
.kakao-agent .visual{display:block;position:relative;container-type:inline-size;width:100%;background:white}
.kakao-agent .visual img{margin:0;border-radius:0;width:100%;height:auto;display:block}
.kakao-agent .translate{position:absolute;display:flex;align-items:center;justify-content:center;inset:92.6% 1.2% 1.02% 56%;background:repeating-linear-gradient(45deg,#dceaff 0 .31cqw,#fff .32cqw .62cqw);font:700 1.58cqw/1 Arial,sans-serif;color:#111}
.kakao-agent .demos{margin:1.85em 0 1em;padding-top:1.3em;border-top:1px solid var(--line)}
.kakao-agent .demos h2{margin:0 0 .35em}
.kakao-agent .demos p{display:flex;align-items:center;flex-wrap:wrap;gap:.35em 1.8em;margin:.45em 0 0}
.kakao-agent .demos a{display:inline-flex;gap:.45em;align-items:center;font-weight:bold;padding:.27em 0}
.kakao-agent .demos a svg{width:1.35em;height:1.35em;fill:currentColor;flex:none}
.kakao-agent .back{display:inline-block;margin:1.1rem 0 .6rem}
.kakao-agent .dialog{padding:0;border:0;border-radius:8px;width:fit-content;height:fit-content;max-height:94vh;max-width:96vw;background:var(--paper);color:var(--ink);margin:auto}
.kakao-agent .dialog::backdrop{background:#0d182abd}
.kakao-agent .tools{padding:.65rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:1rem}
.kakao-agent .tools button{font:inherit;border:none;padding:.24em .5em;cursor:pointer;color:var(--link);background:transparent;border-radius:3px}
.kakao-agent .tools div{display:flex;gap:.38rem}
.kakao-agent .large{max-height:77vh;max-width:95vw;overflow:auto;overscroll-behavior:contain;background:white}
.kakao-agent .large .screen{border-radius:0;max-width:none}
body:has(#kakao-viewer[open]){overflow:hidden}
@media(max-width:52rem){
  .kakao-agent{font-size:1rem}
  .kakao-agent h2{font-size:1.38em}
}
@media(max-width:46rem){
  .kakao-agent .demos p{flex-direction:column;align-items:flex-start;gap:0}
  .kakao-agent .demos a{min-height:2.75rem}
}
@media(max-width:40rem){
  .kakao-agent .examples{grid-template-columns:1fr;gap:1.4em;margin:1.35em auto 1.5em}
  .kakao-agent .screen{max-width:19.75rem}
  .kakao-agent figcaption{max-width:19.75rem;font-size:.93rem}
  .kakao-agent .meta{margin-top:.65em}
  .kakao-agent .meta span{white-space:nowrap}
  .kakao-agent .tools{font-size:.94rem;gap:.4rem}
}
@media(prefers-color-scheme:dark){
  .kakao-agent{--paper:#252935;--ink:#f7f8fc;--tone:#b1bbcd;--link:#acc4ff;--line:#424957}
}
</style>

<script>
(() => {
  const viewer = document.getElementById('kakao-viewer');
  const panel = viewer.querySelector('.large');
  const zoom = viewer.querySelector('.zoom');
  let expanded, width, aspect;
  function fit() {
    const fitted = Math.min(width, innerWidth * 0.935, innerHeight * 0.74 * aspect);
    panel.firstElementChild.style.width = (expanded ? width : Math.floor(fitted)) + 'px';
    panel.scrollTo(0, 0);
    zoom.textContent = expanded ? 'Fit to screen' : 'Zoom in';
  }
  for (const button of document.querySelectorAll('.kakao-agent .view')) {
    button.addEventListener('click', () => {
      expanded = false;
      width = Number(button.dataset.width);
      const image = button.firstElementChild;
      const bounds = image.getBoundingClientRect();
      aspect = bounds.width / bounds.height;
      panel.replaceChildren(image.cloneNode(true));
      viewer.querySelector('.viewer-title').textContent = button.dataset.name;
      viewer.showModal();
      fit();
    });
  }
  zoom.addEventListener('click', () => { expanded = !expanded; fit(); });
  viewer.querySelector('.close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  window.addEventListener('resize', () => { if (viewer.open) fit(); });
})();
</script>
