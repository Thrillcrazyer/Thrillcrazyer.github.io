---
layout: project_page
permalink: /BuddhaWM
show_in_blog: true
description: "Buddha WM is an end-to-end relational world-action model that plans by bidirectional completion instead of search."
title: "Buddha WM: From Platonic Essence to Dependent Origination in World-Action Models"
authors: "Taekhyun Park<sup>1</sup> and Hyerim Bae<sup>2†</sup>"
affiliations: "<sup>1</sup>Department of Data Science, Pusan National University, Busan, South Korea, <br><sup>2</sup>Department of Industrial Engineering, Pusan National University, Busan, South Korea<br><sup>†</sup>Corresponding author"
# paper: https://arxiv.org/abs/XXXX.XXXXX
# code: https://github.com/Thrillcrazyer/BuddhaWM
---

<link rel="stylesheet" href="{{ '/assets/css/buddhawm.css' | relative_url }}">

<script>document.documentElement.classList.add("bwm");</script>
<span hidden data-bwm-base="{{ '/images/BuddhaWM' | relative_url }}"></span>

<!-- Teaser -->
<div class="bwm-teaser">
  <div class="tagline">
    <h3><b>One model</b> that both predicts the world and plans in it, straight from pixels.</h3>
    <span class="pill"><i></i>ZERO-HINT · NO SEARCH · NO BACKPROP</span>
  </div>
  <video src="{{ '/images/BuddhaWM/videos/hero_montage.mp4' | relative_url }}" poster="{{ '/images/BuddhaWM/videos/hero_montage.jpg' | relative_url }}" autoplay muted loop playsinline aria-label="Buddha WM solving PushT, TwoRoom, Cube, Puzzle, Reacher and DrawerCleanup"></video>
  <div class="bwm-grid-tokens">Row <span class="w">W</span> (World):  [ <span class="w">W₀</span>   <span class="m">MASK</span>   <span class="w">W₂</span>   <span class="m">MASK</span>   <span class="w">W₄</span>   <span class="w">W₅</span> ]   ~ N(0, I)  via Siamese ViT + SIGReg
Row <span class="a">A</span> (Action): [ <span class="a">A₀</span>   <span class="a">A₁</span>   <span class="m">MASK</span>   <span class="a">A₃</span>   <span class="m">MASK</span>   <span class="a">A₅</span> ]   ~ N(0, I)  via StandardScaler</div>
</div>

<div class="bwm-stats">
  <div class="bwm-stat"><b data-count="95.3" data-suffix="%">95.3%</b><span>PushT zero-hint success, best among all world models</span></div>
  <div class="bwm-stat"><b data-count="7.3" data-suffix="×">7.3×</b><span>lower effective rank than LeWM, with better control</span></div>
  <div class="bwm-stat"><b data-count="34" data-prefix="+" data-suffix=" pp">+34 pp</b><span>over LeWAM on Puzzle 3×3, beating even its oracle-hinted mode</span></div>
  <div class="bwm-stat"><b data-count="8.9" data-suffix="×">8.9×</b><span>faster than LeWM on long-horizon TwoRoom (98% vs 11%)</span></div>
</div>

<!-- Abstract -->
<div class="columns is-centered has-text-centered" style="margin-top:3rem">
  <div class="column is-four-fifths">
    <h2>Abstract</h2>
    <div class="content has-text-justified">
Visual world models largely rest on a <em>Platonic</em> premise: a world state exists in itself, prior to action, and the encoder's task is to recover it. If so, static measures of that recovery, effective rank and linear state decodability, should predict control. We show that this Platonic prediction fails in a <strong>Rank–Control Paradox</strong>, where the representation that keeps the most controls the worst, and the one that decodes state best loses to one that keeps far less. Guided by the Buddhist principles of emptiness (<em>śūnyatā</em>) and dependent origination (<em>pratītyasamutpāda</em>), we introduce <strong>Buddha WM</strong>, an end-to-end relational world-action model. Buddha WM reinterprets SIGReg as an essence-free, rotation-invariant Gaussian reference and pairs it with 4-mode masked Rectified Flow and Mutual Phase-Coupled Attention, so world states and actions co-arise through reciprocal unitary rotations. Without oracle horizon hints, Buddha WM, one model that both predicts the world and plans in it, achieves the best control on every benchmark we test while keeping far less effective rank than prior world models.
    </div>
  </div>
</div>

# Motivation

<div class="bwm-question">
  <span class="q-mark" aria-hidden="true">?</span>
  <p>Should a world model learn what the world <span class="q-is">is</span> in isolation,<br>or how the world <span class="q-resp">responds</span> to action?</p>
</div>

<div class="bwm-duo">
  <div class="bwm-duo-card plato">
    <div class="bwm-duo-head"><span class="kicker">Platonic WM</span><h5>State first, action later</h5></div>
    <canvas class="bwm-scene" data-mode="0" aria-label="Animation: shadows on a cave wall are encoded into one fixed latent, then CEM rollouts search toward the goal"></canvas>
    <p>Pixels are shadows of an ideal state (<span class="skt">svabhāva</span>). The encoder recovers one fixed latent, and CEM searches over forward rollouts whose errors compound step by step.</p>
  </div>
  <div class="bwm-duo-card buddha">
    <div class="bwm-duo-head"><span class="kicker">Buddha WM</span><h5>States and actions co-arise</h5></div>
    <canvas class="bwm-scene" data-mode="1" aria-label="Animation: current state and goal are pinned and every state and action in between is denoised together"></canvas>
    <p>The current frame and the goal are pinned as boundaries, and every world state and action in between is denoised together into one consistent bridge.</p>
  </div>
</div>

<div class="bwm-llm">
  <div class="bwm-llm-head">
    <span class="mono">Same two images, three ways to plan</span>
    <h4>Search, backprop, or one joint completion</h4>
  </div>
  <div class="bwm-llm-row">
    <span class="who">LeWM<small>CEM search</small></span>
    <div class="tokens" id="bwm-tok-lewm"></div>
    <span class="stat mono" id="bwm-st-lewm"></span>
  </div>
  <div class="bwm-llm-row">
    <span class="who">LeWAM<small>BPTT + horizon hint</small></span>
    <div class="tokens" id="bwm-tok-lewam"></div>
    <span class="stat mono" id="bwm-st-lewam"></span>
  </div>
  <div class="bwm-llm-row is-ours">
    <span class="who">Buddha WM<small>joint denoising</small></span>
    <div class="tokens" id="bwm-tok-wm"></div>
    <span class="stat mono" id="bwm-st-wm"></span>
  </div>
  <div class="bwm-legend-tok">
    <span><b class="bwm-tok pin">W</b>given</span>
    <span><b class="bwm-tok sample">a~</b>sampled</span>
    <span><b class="bwm-tok pred">W</b>predicted one step</span>
    <span><b class="bwm-tok grad">A</b>gradient update</span>
    <span><b class="bwm-tok noise">░░</b>noise, denoised jointly</span>
  </div>
  <p class="note"><b>LeWM</b> samples action sequences, rolls a one-step predictor forward from W₀, scores the last state against the goal and resamples (300 samples × 30 iterations), so errors compound along every rollout. <b>LeWAM</b> needs to be told how many steps remain (<span class="mono">h_norm</span>) and refines its actions by backpropagating through the rollout at test time. <b>Buddha WM</b> pins the current state and the goal at both ends and denoises every state and action in between at once, in one vector field with no search, no test-time backprop and no hint.</p>
</div>

<div class="bwm-philo">
  <div>
    <div class="bwm-concept s"><div class="han" aria-hidden="true">空</div><div><h5>Emptiness<small>Śūnyatā</small></h5><p>No state carries a standalone essence. SIGReg pulls visual latents toward an isotropic, rotation-invariant Gaussian: an open ground with no privileged axis, not a collapsed void.</p><span class="tag">→ SIGReg · N(0, I)</span></div></div>
    <div class="bwm-concept p"><div class="han" aria-hidden="true">緣起</div><div><h5>Dependent origination<small>Pratītyasamutpāda</small></h5><p>States and actions arise together. One bidirectional DiT denoises both rows, and attention rotates tokens by the actions that lie between them.</p><span class="tag">→ 4-mode Rectified Flow · Mutual Phase</span></div></div>
  </div>
  <div class="bwm-fig"><img src="{{ '/images/BuddhaWM/fig1_teaser_buddha.jpg' | relative_url }}" alt="Conceptual basis of Buddha WM: emptiness and dependent origination" loading="lazy"></div>
</div>

<blockquote class="bwm-quote">
  <p>Whatever is dependently co-arisen, that is explained to be emptiness.</p>
  <cite>Nāgārjuna, <em>Mūlamadhyamakakārikā</em> 24.18</cite>
</blockquote>

# The Rank–Control Paradox

<p class="lead">Across six benchmarks Buddha WM keeps an effective rank of only <b>9.4–11.6</b> out of 192 dimensions and decodes physical state worse than every baseline on 5 of 6 tasks. It still controls best. Hover the points for their numbers.</p>

<div class="bwm-paradox"><span class="mono">Paradox</span><p>Static representation quality, whether effective rank or linear decoding of physical state, does <b>not</b> predict control performance.</p></div>

<div class="bwm-two">
  <div class="bwm-panel">
    <div class="bwm-row"><h4>P1 · Rank vs. control</h4></div>
    <div class="bwm-tabs" role="tablist" id="bwm-env-tabs" style="margin-top:10px"></div>
    <svg class="chart" id="bwm-scatter" viewBox="0 0 520 330" role="img" aria-label="Effective rank versus zero-hint success"></svg>
    <div class="bwm-legend" id="bwm-scatter-legend"></div>
    <p class="note">Effective rank = exp(entropy of the singular-value spectrum) on 4,000 held-out frames. DINO-WM success from the LeWAM paper.</p>
  </div>
  <div class="bwm-panel">
    <h4>P2 · Same weights, 6× gap</h4>
    <p class="note" style="margin-top:4px">One frozen PushT checkpoint; only the inference procedure changes.</p>
    <svg class="chart" id="bwm-same" viewBox="0 0 520 290" role="img" aria-label="Success by inference mode on identical weights"></svg>
    <p class="note">Forward CEM reaches 16–52%. Bidirectional completion with forward self-verification reaches 96–98%. Control lives in how states and actions are inferred together, not in the frozen embedding.</p>
  </div>
</div>

# Method

<p class="lead">A Siamese ViT-Tiny encodes each frame into one 192-d token, and actions are standardized to the same Gaussian scale. A 6-layer bidirectional Rectified-Flow DiT denoises arbitrary masked mixtures of both rows, and its flow gradients train the encoder end to end.</p>

<div class="columns is-centered has-text-centered">
  <div class="column">
    <div class="bwm-fig"><img src="{{ '/images/BuddhaWM/fig3_framework.jpg' | relative_url }}" alt="Full Buddha WM architecture" loading="lazy"></div>
    <p><em>Figure 1: <strong>Full Buddha WM architecture.</strong> (a) SIGReg regularizes visual states $W$ toward $\mathcal{N}(0, I_D)$ while one bidirectional DiT, trained across 4 masking modes, backpropagates relational flow gradients into the encoder. (b) Mutual Phase-Coupled Attention places $W$ and $A$ on one phase circle. (c) Three backprop-free refinement loops share one vector field.</em></p>
  </div>
</div>

<div class="bwm-two">
  <div class="bwm-panel">
    <h4>4-mode masked Rectified Flow</h4>
    <p class="note" style="margin-top:4px">Choose a training mode. Dashed noisy cells are what the DiT must generate; press <b>Denoise</b> to watch the flow fill them in.</p>
    <div class="bwm-row" style="margin-top:12px">
      <div class="bwm-tabs" role="tablist" id="bwm-mode-tabs"></div>
      <button class="bwm-run" id="bwm-run" type="button">▶ Denoise</button>
    </div>
    <div class="bwm-mask" id="bwm-mask"></div>
    <p class="bwm-modedesc" id="bwm-mode-desc"></p>
  </div>
  <div class="bwm-panel">
    <h4>Mutual Phase-Coupled Attention</h4>
    <p class="note" style="margin-top:4px">World tokens <b style="color:var(--bwm-world)">W</b> and actions <b style="color:var(--bwm-saffron)">A</b> share one phase circle. Each action adds an extra turn, so attention between two states depends on the actions between them, not only on elapsed time. Drag the slider.</p>
    <canvas class="bwm-phase" id="bwm-phase" width="760" height="524" aria-label="Phase circle of world and action tokens"></canvas>
    <div class="bwm-slider"><label for="bwm-act">Action magnitude</label><input id="bwm-act" type="range" min="0" max="100" value="55"></div>
    <div class="bwm-eq">θ<sub>j</sub> − θ<sub>i</sub> = <span class="w">(j−i)·ω</span> + <span class="a">Σ<sub>s=i</sub><sup>j−1</sup> Δθ<sub>s</sub></span> + <span class="l">Δδθ<sup>(ℓ)</sup></span>   <span style="color:var(--bwm-muted)">time · actions between · per-layer</span></div>
  </div>
</div>

<div class="bwm-steps">
  <div class="bwm-step"><span class="n">1</span><h5>Bridge</h5><p>Pin the current frame $W_0$ and the goal $W_g$ as boundary conditions, and sample $S{=}32$ joint world–action plans in one batched ODE solve.</p></div>
  <div class="bwm-step"><span class="n">2</span><h5>Verify</h5><p>Replay each candidate action plan forward from $W_0$ with the same network and keep the one whose imagined end lands closest to the goal.</p></div>
  <div class="bwm-step"><span class="n">3</span><h5>Act</h5><p>Execute the first action block, shift the plan, and warm-start the next solve. No CEM search and no backprop through time.</p></div>
</div>

# Rollout Videos

<p class="lead">Each clip replays the same held-out episode for every method. All planners see only the current frame and the goal image, with no hint of how many steps remain.</p>

<div class="bwm-player">
  <div class="bwm-row">
    <div class="bwm-tabs" role="tablist" id="bwm-task-tabs"></div>
    <div class="bwm-ctrl">
      <button type="button" id="bwm-ep0" aria-pressed="true">Episode A</button>
      <button type="button" id="bwm-ep1" aria-pressed="false">Episode B</button>
      <button type="button" id="bwm-speed" aria-label="Playback speed">1×</button>
    </div>
  </div>
  <div class="vwrap"><video id="bwm-video" muted loop playsinline autoplay preload="auto"></video></div>
  <div class="bwm-chips" id="bwm-chips"></div>
  <p class="note" id="bwm-vnote"></p>
</div>
<div class="bwm-gallery" id="bwm-gallery"></div>

# Experiments

<p class="lead">Zero-hint success over three unseen seeds (150 episodes per task). The margin is widest where baselines rely on something Buddha WM does not need: long horizons, combinatorial structure, and high-dimensional bimanual actions.</p>

<div class="bwm-panel" style="margin-top:1.6rem">
  <svg class="chart" id="bwm-bars" viewBox="0 0 900 540" role="img" aria-label="Zero-hint success by benchmark and method"></svg>
  <div class="bwm-legend" id="bwm-bar-legend"></div>
</div>

<div class="bwm-table">
  <table>
    <thead><tr><th>Benchmark (offset/budget)</th><th>LeWM (CEM)</th><th>LeWAM Policy</th><th>LeWAM Plan (BPTT)</th><th>Buddha WM</th></tr></thead>
    <tbody id="bwm-res-table"></tbody>
  </table>
</div>
<p class="note">3-seed mean zero-hint SR (%), wall-clock seconds per 50 episodes on one L40S in parentheses. † 10-seed LeWM scores from the LeWAM paper. Buddha WM uses fixed <span class="mono">verify_min</span> with zero test-time BPTT.</p>

## Out-of-Distribution Horizons

<p class="lead" style="text-align:left;margin-left:0">The goal always sits in the last slot of a fixed-length grid, so a longer task only means more receding-horizon replans. The horizon never enters the model as an input it could fail to extrapolate.</p>

<div class="bwm-two">
  <div class="bwm-panel"><h4>PushT · 0.4× → 2.4×</h4><svg class="chart" id="bwm-ood-pusht" viewBox="0 0 520 320" role="img" aria-label="PushT OOD horizon success"></svg></div>
  <div class="bwm-panel"><h4>TwoRoom · 1× → 4×</h4><svg class="chart" id="bwm-ood-two" viewBox="0 0 520 320" role="img" aria-label="TwoRoom OOD horizon success"></svg></div>
</div>
<div class="bwm-legend" id="bwm-ood-legend" style="margin-top:12px"></div>

## Calibrated Imagination

<div class="columns is-centered has-text-centered">
  <div class="column">
    <div class="bwm-fig"><img src="{{ '/images/BuddhaWM/fig_latent_plan.jpg' | relative_url }}" alt="Imagined versus executed latent plans for LeWM and Buddha WM" loading="lazy"></div>
    <p><em>Figure 2: <strong>Imagination vs. reality.</strong> LeWM's CEM drives its imagined outcome onto the goal, yet in 93% of plans it ends farther away than imagined (9.3× at the median). Buddha WM, which only ranks 32 bridged plans by forward verification, reaches 0.92× of its imagined distance. In episode 15, LeWM imagines ending 0.008 from the goal and stops 0.475 away; Buddha WM imagines 0.042 and reaches 0.010.</em></p>
  </div>
</div>

## BibTeX

<div class="bwm-bib">
<button type="button" id="bwm-copy">Copy</button>
<pre id="bwm-bibtex">@article{park2026buddhawm,
  title   = {Buddha WM: From Platonic Essence to Dependent Origination
             in World-Action Models},
  author  = {Park, Taekhyun and Bae, Hyerim},
  year    = {2026}
}</pre>
</div>

<p class="bwm-fontcredit">Key sentences are set in 신라문화체 (Shilla Culture) © 경주시 Gyeongju City.</p>

<script src="{{ '/assets/js/buddhawm.js' | relative_url }}" defer></script>
