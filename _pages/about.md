---
permalink: /
author_profile: true
excerpt: "Yicheng Qiao builds Windows assistants and studies tool use, computer vision and formal proofs."
redirect_from:
  - /about/
  - /about.html
---

<style>
.yq-home { --ink: #172f42; --accent: #09645f; --rule: #d6e3e4; color: var(--ink); max-width: 50rem; }
.yq-home a { color: var(--accent); text-decoration: underline; text-underline-offset: .17em; }
.yq-home a:hover, .yq-home a:focus { color: #124d8f; }
.yq-home .kicker { font-size: .72em; font-weight: 700; text-transform: uppercase; letter-spacing: .13em; color: var(--accent); }
.yq-home h1 { color: var(--ink); font-size: clamp(2rem, 5vw, 3.2rem); letter-spacing: -.04em; line-height: 1.08; margin: .28em 0 .38em; }
.yq-home h2 { color: var(--ink); font-size: 1.3em; padding-bottom: .45em; border-bottom: 1px solid var(--rule); margin: 1.75em 0 .8em; }
.yq-home h3 { margin: 0 0 .35em; font-size: 1.05em; line-height: 1.35; }
.yq-home p { line-height: 1.6; margin: 0 0 .9em; }
.yq-home .links { display: flex; gap: .6em 1.4em; flex-wrap: wrap; font-size: .9em; font-weight: 600; }
.yq-home .work { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); gap: 1.3em; }
.yq-home .work section { padding: 1.1em 1.15em; background: #f0f6f5; border-top: 3px solid var(--accent); }
.yq-home .work p { font-size: .91em; margin: 0; }
.yq-home .note { font-size: .92em; }
</style>

<div class="yq-home">
  <div class="kicker">Desktop agents &amp; computer vision</div>
  <h1>Yicheng Qiao</h1>
  <p id="about-me">I build software that lets people control a desktop by voice. When someone says “change the title,” how can an assistant show them exactly which field it will edit?</p>
  <p class="note"><strong>Michigan State University (MSU)</strong> · Computer Science (AI) PhD program — quit</p>
  <nav class="links" aria-label="Research and code">
    <a href="https://github.com/YichengQiao">GitHub</a>
    <a href="https://scholar.google.com/citations?user=6En0pjMAAAAJ&amp;hl=en">Google Scholar</a>
    <a href="/assets/CV_Yicheng_Qiao.pdf">Curriculum vitae</a>
  </nav>
  <h2>Selected projects</h2>
  <div class="work">
    <section>
      <h3><a href="https://github.com/YichengQiao/AirPilot">AirPilot</a></h3>
      <p>A native Windows assistant. Pick a window, speak a request and check the highlighted control before approving the change.</p>
    </section>
    <section>
      <h3><a href="https://github.com/YichengQiao/agentic-data-factory">Agentic Data Factory</a></h3>
      <p>A research environment for replaying tool calls and testing how post-training changes an agent’s ability to recover from errors.</p>
    </section>
  </div>
  <h2>Open source</h2>
  <p><strong>DeskDive.</strong> Two windows can share a title. When Windows refused to activate a window by ID, a retry could bring the wrong one forward. My <a href="https://github.com/lymvista/DeskDive/pull/204">fix for window selection</a> checks that the title still points uniquely to the intended window.</p>
  <p><strong>SoduWork.</strong> A generated image could be ready while the app still reported failure. I <a href="https://github.com/mdiri-ai/SoduWork/pull/1589">fixed the save operation</a> for drives that reject hard links and <a href="https://github.com/mdiri-ai/SoduWork/pull/1574">fixed ZIP exports across filesystems</a>.</p>
  <p class="note"><a href="https://github.com/YichengQiao/YichengQiao#merged-contributions">Selected fixes and tests</a> · <a href="https://github.com/search?q=author%3AYichengQiao+is%3Apr+is%3Amerged&amp;type=pullrequests">All merged pull requests →</a></p>
  <h2 id="research-interest">Research</h2>
  <p>My background is in data science. I’m interested in how visual and numerical data can help us understand human movement and physical activity. My computer vision work also includes <a href="https://github.com/YichengQiao/SeMask-Mask2Former">semantic segmentation of aerial imagery</a>.</p>
  <p>In mathematics, I use Lean to check a <a href="https://github.com/YichengQiao/erdos307-lean">lower bound of 61 distinct primes for Erdős problem 307</a>. I also study <a href="https://github.com/YichengQiao/hypercube-c4-density">how many edges a hypercube can retain without a four-cycle</a>.</p>
  <p id="publications" class="note"><a href="https://scholar.google.com/citations?user=6En0pjMAAAAJ&amp;hl=en">Publications on Google Scholar →</a></p>
</div>
