---
layout: project_page
custom_project_assets: true
permalink: /SunyaWM
redirect_from: /BuddhaWM
show_in_blog: true
description: "SunyaWM is an end-to-end relational world-action model that plans by bidirectional completion instead of search."
title: "SunyaWM: Dissolving Platonic Forms into Co-Arising State-Action Flow"
authors: "Taekhyun Park<sup>1</sup>, Minseop Kim<sup>2</sup>, Sunghyun Sim<sup>3</sup> and Hyerim Bae<sup>2†</sup>"
affiliations: "<sup>1</sup>Department of Data Science, The Graduate School of Data Science, Pusan National University, Busan, Republic of Korea<br><sup>2</sup>Department of Industrial Engineering, Pusan National University, Busan, Republic of Korea<br><sup>3</sup>Department of AI Convergence Engineering, Changwon National University, Changwon, Republic of Korea<br><sup>†</sup>Corresponding author"
paper: https://arxiv.org/abs/2612.38982
code: https://github.com/Thrillcrazyer/SunyaWM
huggingface: https://huggingface.co/collections/Thrillcrazyer/buddhawm-6b0ac44439c9b588b117a31e
---

<link rel="stylesheet" href="{{ '/assets/css/sunyawm.css' | relative_url }}">

<script>document.documentElement.classList.add("bwm");</script>
<span hidden data-bwm-base="{{ '/images/SunyaWM' | relative_url }}"></span>

<!-- Teaser -->
<div class="bwm-teaser">
  <div class="tagline">
    <h3><b>One model</b> that both predicts the world and plans in it, straight from pixels.</h3>
    <span class="pill"><i></i>ZERO-HINT · NO SEARCH · NO BACKPROP</span>
  </div>
  <video src="{{ '/images/SunyaWM/videos/hero_montage.mp4' | relative_url }}" poster="{{ '/images/SunyaWM/videos/hero_montage.jpg' | relative_url }}" autoplay muted loop playsinline aria-label="SunyaWM solving PushT, TwoRoom, Cube, Puzzle, Reacher and DrawerCleanup"></video>
  <div class="bwm-grid-tokens">Row <span class="w">W</span> (World):  [ <span class="w">W₀</span>   <span class="m">MASK</span>   <span class="w">W₂</span>   <span class="m">MASK</span>   <span class="w">W₄</span>   <span class="w">W₅</span> ]   ~ N(0, I)  via Siamese ViT + SIGReg
Row <span class="a">A</span> (Action): [ <span class="a">A₀</span>   <span class="a">A₁</span>   <span class="m">MASK</span>   <span class="a">A₃</span>   <span class="m">MASK</span>   <span class="a">A₅</span> ]   ~ N(0, I)  via StandardScaler</div>
</div>

<div class="bwm-stats">
  <div class="bwm-stat"><b data-count="90.8" data-suffix="%">90.8%</b><span>mean zero-hint success over seven settings; the strongest baseline, DINOv2 Diffuser, reaches 85.1%</span></div>
  <div class="bwm-stat"><b data-count="8" data-suffix="×">8×</b><span>lower effective rank than LeWM on Reacher, with better control (99.3% vs. 88.0%)</span></div>
  <div class="bwm-stat"><b data-count="9.4" data-prefix="+" data-suffix=" pp">+9.4 pp</b><span>above Fu's LeWAM even when it is given the oracle horizon hint and test-time BPTT (81.4%)</span></div>
  <div class="bwm-stat"><b data-count="15.3" data-prefix="+" data-suffix=" pp">+15.3 pp</b><span>over the best baseline on Puzzle 3×3 (96.0% vs. 80.7%), and +50.0 pp over zero-hint BPTT</span></div>
</div>

<!-- Abstract -->
<div class="columns is-centered has-text-centered" style="margin-top:3rem">
  <div class="column is-four-fifths">
    <h2>Abstract</h2>
    <div class="content has-text-justified">
Visual world models often assume a <em>Platonic</em> premise: recovering an action-independent state suffices for control, so static metrics like effective rank and linear decodability should track planning success. Instead, we uncover a <strong>Rank–Control Paradox</strong>: on Reacher, LeWM decodes kinematics nearly perfectly yet trails SunyaWM in zero-hint control despite having 8× higher effective rank. Guided by emptiness (<em>śūnyatā</em>) and dependent origination (<em>pratītyasamutpāda</em>), <strong>SunyaWM</strong> is an end-to-end relational world-action model that pairs isotropic Gaussian regularization (SIGReg) with 4-mode masked Rectified Flow and Mutual Phase-Coupled Attention, jointly inferring states and actions via reciprocal rotations. Planning becomes backprop-free trajectory completion and forward self-verification in one vector field, eliminating oracle horizon hints and test-time BPTT. Across six environments (seven settings) under matched budgets, zero-hint SunyaWM reaches 90.8% mean success, surpassing matched zero-hint (62.5%) and oracle-hinted (81.4%) Fu's LeWAM BPTT.
    </div>
  </div>
</div>

<!-- 39-second Video Overview -->
<div class="bwm-player" style="margin-top:2.2rem">
  <div class="bwm-row">
    <h4 style="margin:0">39-Second Video Overview</h4>
    <span class="mono" style="font-size:.78rem;color:var(--bwm-muted)">1080p · Audio &amp; Captions</span>
  </div>
  <div style="margin-top:12px">
    <video controls playsinline preload="metadata" poster="{{ '/images/SunyaWM/videos/sunyawm_poster.jpg' | relative_url }}" style="width:100%;min-width:0;aspect-ratio:16/9;display:block;border-radius:6px;background:#fff" aria-label="39-second overview video of SunyaWM">
      <source src="{{ '/images/SunyaWM/videos/sunyawm_39s_en.mp4' | relative_url }}" type="video/mp4">
      <track kind="captions" src="{{ '/images/SunyaWM/videos/sunyawm_39s_en.vtt' | relative_url }}" srclang="en" label="English">
    </video>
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
    <canvas class="bwm-scene" data-mode="0" aria-label="Animation: shadows on a cave wall are encoded into one fixed latent that copies the ideal form, then CEM rollouts search toward the goal"></canvas>
    <p>Pixels are shadows of an ideal state (<span class="skt">svabhāva</span>). The encoder tries to recover that form as one fixed latent, and CEM searches over forward rollouts whose errors compound step by step.</p>
  </div>
  <div class="bwm-duo-card sunya">
    <div class="bwm-duo-head"><span class="kicker">SunyaWM</span><h5>States and actions co-arise</h5></div>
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
    <span class="who">Fu's LeWAM<small>BPTT + horizon hint</small></span>
    <div class="tokens" id="bwm-tok-lewam"></div>
    <span class="stat mono" id="bwm-st-lewam"></span>
  </div>
  <div class="bwm-llm-row is-ours">
    <span class="who">SunyaWM<small>joint denoising</small></span>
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
  <p class="note"><b>LeWM</b> samples action sequences, rolls a one-step predictor forward from W₀, scores the last state against the goal and resamples (300 samples × 30 iterations), so errors compound along every rollout. <b>Fu's LeWAM</b> needs to be told how many steps remain (<span class="mono">h_norm</span>) and refines its actions by backpropagating through the rollout at test time. <b>SunyaWM</b> pins the current state and the goal at both ends and denoises every state and action in between at once, in one vector field with no search, no test-time backprop and no hint.</p>
</div>

<div class="bwm-philo">
  <div>
    <div class="bwm-concept s"><div class="han" aria-hidden="true">空</div><div><h5>Emptiness<small>Śūnyatā</small></h5><p>No state carries a standalone essence. SIGReg pulls visual latents toward an isotropic, rotation-invariant Gaussian: an open ground with no privileged axis, not a collapsed void.</p><span class="tag">→ SIGReg · N(0, I)</span></div></div>
    <div class="bwm-concept p"><div class="han" aria-hidden="true">緣起</div><div><h5>Dependent origination<small>Pratītyasamutpāda</small></h5><p>States and actions arise together. One bidirectional DiT denoises both rows, and attention rotates tokens by the actions that lie between them.</p><span class="tag">→ 4-mode Rectified Flow · Mutual Phase</span></div></div>
  </div>
  <div class="bwm-fig"><img src="{{ '/images/SunyaWM/concepts.png' | relative_url }}" alt="Lines pass through an open circle and connect six spheres, illustrating emptiness and dependent origination." loading="lazy"></div>
</div>

<blockquote class="bwm-quote">
  <p>Whatever is dependently co-arisen, that is explained to be emptiness.</p>
  <cite>Nāgārjuna, <em>Mūlamadhyamakakārikā</em> 24.18</cite>
</blockquote>

# The Rank–Control Paradox

<p class="lead">The Platonic premise makes two testable claims. We measure both: entropy effective rank and held-out linear probes of physical state on 4,000 validation frames per environment, against zero-hint goal-reaching success.</p>

<div class="bwm-pq">
  <div><span class="mono">P1</span><p>Does <b>static quality</b>, measured by effective rank or linear recovery of physical coordinates, track control success?</p></div>
  <div><span class="mono">P2</span><p>How strongly does a state's control value depend on <b>how states and actions are inferred</b>?</p></div>
</div>

<div class="bwm-paradox"><span class="mono">The Rank–Control Paradox</span><p>Higher effective rank or more accurate linear state decoding can accompany <b>lower</b> control success.</p></div>

<div class="bwm-two">
  <div class="bwm-panel">
    <div class="bwm-row"><h4>P1 · Static quality diverges from control</h4></div>
    <div class="bwm-row bwm-ctl">
      <div class="bwm-tabs" role="tablist" id="bwm-env-tabs"></div>
      <div class="bwm-seg" role="tablist" id="bwm-x-tabs"></div>
    </div>
    <svg class="chart" id="bwm-scatter" viewBox="0 0 520 330" role="img" aria-label="Effective rank or linear probe R² versus zero-hint success"></svg>
    <div class="bwm-legend" id="bwm-scatter-legend"></div>
    <p class="note" id="bwm-scatter-note"></p>
  </div>
  <div class="bwm-panel">
    <h4>P2 · Same weights, 6× control gap</h4>
    <p class="note" style="margin-top:4px">One frozen PushT checkpoint, 50 trials. Only the inference procedure changes.</p>
    <svg class="chart" id="bwm-same" viewBox="0 0 520 290" role="img" aria-label="Success by inference mode on identical weights"></svg>
    <p class="note">At the same five-step replanning interval, forward CEM reaches 16% while zero-hint bidirectional completion with forward verification reaches 96%.</p>
  </div>
</div>

<div class="bwm-kpis">
  <div><b data-count="0.574" data-prefix="R² ">R² 0.574</b><span>SunyaWM on Reacher, versus 0.923–0.998 for LeWM, Fu's LeWAM and DINO-WM. It still reaches <b>99.3%</b> success at rank 9.8.</span></div>
  <div><b data-count="4.8" data-suffix="×">4.8×</b><span>higher rank for Fu's LeWAM on Puzzle 3×3, yet its button probe fails (R² −0.020 vs. 0.518) and it trails by <b>34.0 pp</b>.</span></div>
  <div><b data-count="6" data-suffix="×">6×</b><span>control gap on identical frozen weights: forward CEM <b>16%</b> vs. joint completion with verification <b>96%</b>.</span></div>
</div>

## Controlled Interventions

<p class="lead">Cross-family comparisons change architecture, width and planner at once. Here one SunyaWM DiT stays fixed on PushT and only the encoder is swapped, frozen or unfrozen.</p>

<div class="bwm-two">
  <div class="bwm-panel">
    <div class="bwm-row"><h4>(a) Freeze vs. unfreeze</h4><div class="bwm-seg" role="tablist" id="bwm-frz-tabs"></div></div>
    <svg class="chart" id="bwm-frz" viewBox="0 0 520 320" role="img" aria-label="Effective rank versus verified success for frozen and unfrozen encoders"></svg>
    <div class="bwm-legend" id="bwm-frz-legend"></div>
    <p class="note" id="bwm-frz-note"></p>
  </div>
  <div class="bwm-panel">
    <h4>(b) Where does control live?</h4>
    <p class="note" style="margin-top:4px">Project each test latent onto the 6-D linear <b>state subspace</b> z<sub>∥</sub> (which keeps the probe's predictions), its <b>complement</b> z<sub>⊥</sub> (probe R² ≈ 0), or a matched random 6-D subspace.</p>
    <svg class="chart" id="bwm-sub" viewBox="0 0 520 300" role="img" aria-label="Success with full latent, complement, random subspace, and state subspace"></svg>
    <div class="bwm-legend" id="bwm-sub-legend"></div>
  </div>
</div>

<div class="bwm-findings">
  <div class="bwm-find"><span class="mono">Unfreeze the Oracle</span><p>Rank <b>94.7 → 14.6</b>, linear R² 0.978 → 0.823. Verified success <b>54.0% → 84.7%</b>, forward NMSE 10.8× lower.</p></div>
  <div class="bwm-find"><span class="mono">Add state supervision</span><p>Probe R² <b>0.696 → 0.989</b> at fixed rank. Unranked completion stays flat at <b>69.3%</b>; verified only 72.7 → 77.3%.</p></div>
  <div class="bwm-find"><span class="mono">Penalize low rank</span><p>Realized rank <b>9.8 → 72.1</b> under a rank target of 80. Verified success falls <b>58.0% → 39.3%</b>, peaking at 59.3% for a target of 20.</p></div>
  <div class="bwm-find"><span class="mono">Match the replan</span><p>Joint completion beats forward CEM on <b>12 / 12</b> checkpoints: median <b>+40 pp</b> at 5 steps, +29 pp at 25.</p></div>
</div>

## Which Probe Tracks Control?

<p class="lead">Twelve controlled PushT checkpoints, each scored by verified zero-hint success (3 seeds). Switch the x-axis: static measures scatter, while five-step forward retrieval lines up.</p>

<div class="bwm-panel bwm-wide">
  <div class="bwm-probe">
    <div class="bwm-probe-main">
      <div class="bwm-row bwm-ctl"><div class="bwm-seg" role="tablist" id="bwm-probe-tabs"></div><div class="bwm-rho" id="bwm-rho">ρ = <b>0.96</b></div></div>
      <svg class="chart" id="bwm-probe" viewBox="0 0 560 320" role="img" aria-label="Checkpoint probe metric versus verified success"></svg>
      <div class="bwm-legend" id="bwm-probe-legend"></div>
    </div>
    <div class="bwm-probe-side">
      <h4>Spearman ρ with success</h4>
      <p class="note" style="margin-top:4px">n = 12, 95% bootstrap CI. Sign flipped for error metrics so higher is better.</p>
      <svg class="chart" id="bwm-rhos" viewBox="0 0 320 300" role="img" aria-label="Spearman correlation of each metric with success"></svg>
    </div>
  </div>
</div>

<div class="bwm-sunya">
  <span class="bwm-han-big">空</span>
  <div>
    <h4>No standalone meaning <span class="skt">(śūnyatā)</span></h4>
    <p>For Nāgārjuna, <i>śūnyatā</i> is the absence of <i>svabhāva</i>, a standalone essence. Effective rank only measures how variance is spread. It is not a measure of <i>śūnyatā</i>, and lower rank is not better in itself: a frozen LeWM encoder reaches 90.7% at rank 90.5. What the interventions show is that stronger control can come with lower state R², and that one fixed representation behaves very differently across planners. The control value of <span class="mono">W<sub>t</sub></span> lives in the transitions that link states and actions <span class="skt">(pratītyasamutpāda)</span>.</p>
  </div>
</div>

<div class="bwm-steps bwm-mech">
  <div class="bwm-step"><h5>M1 · Actuated-axis concentration</h5><p>Multimodal action-flow gradients flow into the encoder and concentrate visual variance along controllable degrees of freedom, not static nuisance.</p></div>
  <div class="bwm-step"><h5>M2 · Isotropic conditioning</h5><p>SIGReg prevents collapse and anchors scale near unit variance while allowing a compact, task-aligned spectrum: rank 10.8 of 192 on PushT.</p></div>
  <div class="bwm-step"><h5>M3 · Boundary conditioning</h5><p>Pinning <span class="mono">(W<sub>0</sub>, W<sub>goal</sub>)</span> fixes both endpoints so interior states and actions co-evolve, which motivates Mutual Phase-Coupled Attention.</p></div>
</div>

# Method

<p class="lead">A Siamese ViT-Tiny encodes each frame into one 192-d token, and actions are standardized to the same Gaussian scale. A 6-layer bidirectional Rectified-Flow DiT denoises arbitrary masked mixtures of both rows, and its flow gradients train the encoder end to end.</p>

<div class="columns is-centered has-text-centered">
  <div class="column">
    <div class="bwm-fig"><img src="{{ '/images/SunyaWM/framework.png' | relative_url }}" alt="SunyaWM learns from a masked state–action grid, rotates attention using actions and verifies plans by forward prediction." loading="lazy"></div>
    <p><em><strong>Figure 1. How SunyaWM learns and plans.</strong> (a) A vision encoder and a bidirectional transformer learn to fill in missing states and actions together. (b) Each intervening action adds a rotation to the attention between states. (c) The same model generates candidate plans, replays their actions to check them, then executes the first actions and replans without test-time gradients.</em></p>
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
  <div class="bwm-step"><span class="n">2</span><h5>Verify</h5><p>Replay each candidate's actions forward from $W_0$ with the same network, with the goal withheld. Rank candidates by their closest approach to the goal, so no countdown is needed, and average the top four.</p></div>
  <div class="bwm-step"><span class="n">3</span><h5>Act</h5><p>Execute the first action block, shift the plan, and warm-start the next solve. No CEM search and no backprop through time.</p></div>
</div>

# Rollout Videos

<p class="lead">Each clip replays the same held-out episode for every method. All planners see only the current frame and the goal image, with no hint of how many steps remain. The baselines in these clips are the released LeWM and Fu's LeWAM checkpoints with the hint removed; the table below retrains every baseline at matched budgets.</p>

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

## Where Does the Encoder Look?

<p class="lead">Live spatial focus on the same held-out episode across every benchmark. LeWM and SunyaWM train the <em>exact same</em> ViT-Tiny from scratch, Fu's LeWAM uses ResNet-18 with 32 spatial-softmax keypoints, and DINO-WM uses frozen DINOv2-S. Switch between architecture-agnostic <b>Causal Occlusion</b> (how much masking each 14×14 patch shifts the world latent <span class="mono">W</span>) and <b>Native Attention</b> (last-layer ViT <span class="mono">[CLS]</span>→patch maps and LeWAM's 32 keypoints).</p>

<div class="bwm-player">
  <div class="bwm-row">
    <div class="bwm-tabs" role="tablist" id="bwm-focus-tabs"></div>
    <div class="bwm-ctrl">
      <button type="button" id="bwm-focus-occ" aria-pressed="true">Causal Occlusion</button>
      <button type="button" id="bwm-focus-attn" aria-pressed="false">Native Attention</button>
      <button type="button" id="bwm-focus-speed" aria-label="Playback speed">1×</button>
    </div>
  </div>
  <div class="vwrap"><video id="bwm-focus-video" muted loop playsinline autoplay preload="auto"></video></div>
  <div class="bwm-chips" id="bwm-focus-chips"></div>
  <p class="note" id="bwm-focus-note"></p>
</div>
<div class="bwm-gallery" id="bwm-focus-gallery"></div>

# Experiments

<p class="lead">Six environments, seven settings, three evaluation seeds (150 episodes per setting). Every baseline is retrained on SunyaWM's datasets, leakage-free splits and frame budgets. In the zero-hint setting a planner sees only the current and goal images; SunyaWM uses one fixed inference mode everywhere.</p>

<div class="bwm-panel" style="margin-top:1.6rem">
  <div class="bwm-row"><h4>Success by benchmark and method</h4><div class="bwm-seg" role="tablist" id="bwm-bars-tabs"></div></div>
  <svg class="chart" id="bwm-bars" viewBox="0 0 900 834" role="img" aria-label="Success by benchmark and method, zero-hint or with an oracle horizon hint"></svg>
  <div class="bwm-legend" id="bwm-bar-legend"></div>
</div>

<div class="bwm-kpis">
  <div><b data-count="90.8" data-suffix="%">90.8%</b><span>highest zero-hint mean, ahead of DINOv2 Diffuser (<b>85.1%</b>) and <b>+9.4 pp</b> above Fu's LeWAM with oracle hints, while running faster (54.6s vs. 78.2s per 50 episodes).</span></div>
  <div><b data-count="3.0" data-suffix="×">3.0×</b><span>faster than zero-hint BPTT on 100-step TwoRoom, which a 25-step grid still solves at <b>98.0%</b>. Without its countdown input, Fu's LeWAM falls to about 24% on Reacher.</span></div>
  <div><b data-count="47.3" data-suffix="%">47.3%</b><span>on 22-D bimanual DrawerCleanup, the one exception: zero-hint SunyaWM trails Diffuser (50.7%) and Fu's LeWAM Policy (<b>58.7%</b>). With the hint it leads, 61.3% vs. 56.7%.</span></div>
</div>

<div class="bwm-table wide">
  <table>
    <thead>
      <tr class="grp"><th></th><th colspan="7">Zero-hint (no countdown)</th><th colspan="2" class="sep">Oracle hint</th></tr>
      <tr><th>Benchmark (offset/budget)</th><th>LeWM (CEM)</th><th>Fu's LeWAM Policy</th><th>Fu's LeWAM Plan</th><th>Hegde's LeWAM</th><th>DINOv2 UWM</th><th>DINOv2 Diffuser</th><th>SunyaWM</th><th class="sep">Fu's LeWAM Plan</th><th>SunyaWM</th></tr>
    </thead>
    <tbody id="bwm-res-table"></tbody>
  </table>
</div>
<p class="note">Success rate (%), 3-seed mean ± population SD, with seconds per 50 episodes on one isolated L40S below. Highlighted: best zero-hint mean in each row. LeWM and Fu's LeWAM are retrained without <span class="mono">h_norm</span> for the zero-hint columns and with it for the oracle column. DINOv2 UWM and Diffuser use all 256 frozen DINOv2-S patches; Hegde's LeWAM uses noise-space steering. SunyaWM runs <span class="mono">verify_min</span> (zero-hint) or <span class="mono">verify</span> (oracle) with no test-time BPTT, and uses five tokens per frame on DrawerCleanup.</p>

## Out-of-Distribution Horizons

<p class="lead" style="text-align:left;margin-left:0">The goal always sits in the last slot of a fixed-length grid, so a longer task only means more receding-horizon replans. SunyaWM holds 98.0% on TwoRoom at 4× the training offset, where the same model with Static RoPE drops to 90.7%. PushT is harder: SunyaWM beats zero-hint Fu's LeWAM at 1.6× and 2.4× (82.0 / 50.0% vs. 70.0 / 41.3%), but the oracle-hinted BPTT planner still leads at 2.4× (86.0%).</p>

<div class="bwm-two">
  <div class="bwm-panel"><h4>PushT · 0.4× → 2.4×</h4><svg class="chart" id="bwm-ood-pusht" viewBox="0 0 520 320" role="img" aria-label="PushT OOD horizon success"></svg></div>
  <div class="bwm-panel"><h4>TwoRoom · 1× → 4×</h4><svg class="chart" id="bwm-ood-two" viewBox="0 0 520 320" role="img" aria-label="TwoRoom OOD horizon success"></svg></div>
</div>
<div class="bwm-legend" id="bwm-ood-legend" style="margin-top:12px"></div>
<p class="note">All curves are zero-hint, 3-seed means. SunyaWM uses one fixed planner per environment (<span class="mono">ar_refine</span> on PushT, <span class="mono">verify_min</span> on TwoRoom). LeWM is the released checkpoint. The dotted TwoRoom curve is SunyaWM trained with Static RoPE instead of Mutual Phase.</p>

## Component Ablations

<div class="bwm-kpis">
  <div><b data-count="7.3" data-prefix="+" data-suffix=" pp">+7.3 pp</b><span>from Mutual Phase over Static RoPE on 4× OOD TwoRoom (<b>90.7% → 98.0%</b>), with 3.3× lower SD across seeds. Short-horizon tasks already saturate under Static RoPE.</span></div>
  <div><b data-count="78" data-prefix="−" data-suffix=" pp">−78 pp</b><span>on Puzzle 3×3 when Q/K reciprocity is broken on frozen weights. Removing the state phase or reciprocity costs <b>21–78 pp</b> across tasks; zeroing the action phase costs only 0.7–4.7 pp.</span></div>
  <div><b data-count="14.0" data-prefix="+" data-suffix=" pp">+14.0 pp</b><span>for joint SIGReg over a DINO EMA teacher with five tokens on PushT (<b>57.3% vs. 43.3%</b>), at 6.8× lower effective rank (16.8 vs. 114.0).</span></div>
</div>

## Calibrated Imagination

<div class="columns is-centered has-text-centered">
  <div class="column">
    <div class="bwm-fig"><img src="{{ '/images/SunyaWM/latent_plan.png' | relative_url }}" alt="Predicted and executed PushT paths for SunyaWM and LeWM in episode 15, with goal distances across 50 episodes." loading="lazy"></div>
    <p><em><strong>Figure 2. Predicted and executed paths on PushT.</strong> In episode 15, (a) SunyaWM follows its predicted path closely, while (b) LeWM veers away from the goal. (c) Across 50 episodes, the median ratio of actual to predicted goal distance was 0.92 for SunyaWM and 9.3 for LeWM. A ratio near one means the prediction matched the outcome.</em></p>
  </div>
</div>

## BibTeX

<div class="bwm-bib">
<button type="button" id="bwm-copy">Copy</button>
<pre id="bwm-bibtex">@misc{park2026sunyawm,
  title         = {SunyaWM: Dissolving Platonic Forms into Co-Arising State-Action Flow},
  author        = {Park, Taekhyun and Kim, Minseop and Sim, Sunghyun and Bae, Hyerim},
  year          = {2026},
  eprint        = {2612.38982},
  archivePrefix = {arXiv},
  primaryClass  = {cs.CV},
  url           = {https://arxiv.org/abs/2612.38982}
}</pre>
</div>

<script src="{{ '/assets/js/sunyawm.js' | relative_url }}" defer></script>
