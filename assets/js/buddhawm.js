/* Buddha WM project page interactions. Vanilla JS, no dependencies. */
(function () {
  "use strict";
  const BASE = (document.querySelector("[data-bwm-base]") || {}).dataset?.bwmBase || "/images/BuddhaWM";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const C = {
    buddha: css("--bwm-saffron"), lewam: css("--bwm-lewam"), lewm: css("--bwm-lewm"), rose: css("--bwm-rose"),
    world: css("--bwm-world"), uwm: "#2f4fb3", diff: "#c44fb6", hegde: "#2e9e5b", ink: css("--bwm-ink"), ink2: css("--bwm-ink-2"), line: css("--bwm-line"), muted: css("--bwm-muted"),
  };
  const NS = "http://www.w3.org/2000/svg";
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const $ = (id) => document.getElementById(id);

  const tip = document.createElement("div"); tip.className = "bwm-tip"; tip.setAttribute("role", "status"); document.body.appendChild(tip);
  const showTip = (ev, html) => { tip.innerHTML = html; tip.style.opacity = 1; tip.style.left = Math.min(ev.clientX + 14, innerWidth - 270) + "px"; tip.style.top = ev.clientY + 14 + "px"; };
  const hideTip = () => (tip.style.opacity = 0);
  const hover = (node, html) => { node.style.cursor = "pointer"; node.addEventListener("pointermove", (e) => showTip(e, html)); node.addEventListener("pointerleave", hideTip); };
  const legend = (id, items) => { const n = $(id); if (n) n.innerHTML = items.map(([t, c]) => `<span><i style="background:${c}"></i>${t}</span>`).join(""); };
  const onVisible = (node, fn, th) => {
    if (reduce || !("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: th || 0.25 });
    io.observe(node);
  };
  // charts are drawn in real pixels (viewBox = rendered width) so text stays legible on phones
  const fitW = (svg, min, max) => Math.round(Math.max(min, Math.min(max, svg.getBoundingClientRect().width || max)));
  const redraws = [];
  let lastVW = innerWidth;
  addEventListener("resize", () => { clearTimeout(redraws.t); redraws.t = setTimeout(() => { if (Math.abs(innerWidth - lastVW) < 24) return; lastVW = innerWidth; redraws.forEach((f) => f(true)); }, 200); });

  function makeTabs(id, items, onSelect) {
    const root = $(id); if (!root) return; root.innerHTML = "";
    const btns = items.map((it) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "bwm-tab"; b.setAttribute("role", "tab"); b.innerHTML = it.label;
      b.onclick = () => { btns.forEach((x) => x.setAttribute("aria-selected", "false")); b.setAttribute("aria-selected", "true"); onSelect(it); };
      root.appendChild(b); return b;
    });
    btns[0].click();
  }

  /* ---------------- teaser orbits ---------------- */
  (function () {
    const cv = $("bwm-orbits"); if (!cv) return; const ctx = cv.getContext("2d");
    let W, H;
    const stars = Array.from({ length: 120 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + 0.2, p: Math.random() * 6 }));
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    addEventListener("resize", size); size();
    const orb = [{ tilt: -0.5, col: "143,179,255", sp: 0.00032 }, { tilt: 0.5, col: "245,189,92", sp: -0.0004 }];
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) { ctx.fillStyle = `rgba(233,231,245,${0.2 + 0.25 * Math.sin(t * 0.001 + s.p)})`; ctx.beginPath(); ctx.arc(s.x * W, s.y * H, s.r, 0, 7); ctx.fill(); }
      const cx = W * 0.5, cy = H * 0.55, R = Math.max(W, H) * 0.5;
      for (const o of orb) {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(o.tilt);
        ctx.strokeStyle = `rgba(${o.col},.22)`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.36, 0, 0, 7); ctx.stroke();
        for (let k = 0; k < 6; k++) {
          const a = t * o.sp + (k * Math.PI) / 3, x = R * Math.cos(a), y = R * 0.36 * Math.sin(a);
          const g = ctx.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, `rgba(${o.col},.85)`); g.addColorStop(1, `rgba(${o.col},0)`);
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill();
          ctx.fillStyle = `rgb(${o.col})`; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------------- count-up stats ---------------- */
  document.querySelectorAll("[data-count]").forEach((b) => onVisible(b, () => {
    if (reduce) return;
    const to = +b.dataset.count, dec = (b.dataset.count.split(".")[1] || "").length, t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / 1300), v = to * (1 - Math.pow(1 - k, 3)); b.textContent = (b.dataset.prefix || "") + v.toFixed(dec) + (b.dataset.suffix || ""); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, 0.6));

  /* ---------------- Motivation stage: Plato's cave vs co-arising bridge (clean light palette) ---------------- */
  document.querySelectorAll("canvas.bwm-scene").forEach((cv) => scene(cv, +cv.dataset.mode));
  function scene(cv, MODE) {
    const ctx = cv.getContext("2d");
    const INK = "29,33,54", BLUE = "47,79,179", AMB = "217,119,6", MUT = "#7b8199";
    let W = 0, H = 0, m = MODE, visible = true, last = 0;
    // These two scenes are the explanation itself, so they keep moving even when the OS asks for reduced motion.
    let dpr = 0;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    // newest entry wins: a batched callback can carry a stale first entry and freeze a visible canvas
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => (visible = es[es.length - 1].isIntersecting)).observe(cv);
    const rrect = (x, y, w, h, r) => { if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const fs = () => Math.max(9.5, Math.min(12, W / 40));
    const label = (txt, x, y, col, weight) => { ctx.font = `${weight || 500} ${fs()}px "JetBrains Mono", ui-monospace, monospace`; ctx.fillStyle = col || MUT; ctx.textAlign = "center"; ctx.fillText(txt, x, y); };
    const glow = (x, y, r, rgb, a) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
    const tShape = (x, y, s, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.rect(-s, -s * 0.9, 2 * s, s * 0.55); ctx.rect(-s * 0.27, -s * 0.35, s * 0.54, s * 1.35); ctx.restore(); };
    const node = (x, y, r, rgb, ring) => {
      glow(x, y, r * 2.4, rgb, 0.12);
      ctx.fillStyle = "#fff"; ctx.strokeStyle = `rgb(${rgb})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
      if (ring) { ctx.strokeStyle = `rgba(${INK},.55)`; ctx.lineWidth = 1.2; ctx.setLineDash(ring === "dash" ? [3, 4] : []); ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    };

    let fan = [], fanT0 = -1e9;
    function resample(now) {
      fanT0 = now; fan = [];
      for (let k = 0; k < 18; k++) {
        let h = (Math.random() - 0.5) * 0.25, drift = 0; const pts = [[0, 0]];
        for (let i = 1; i <= 22; i++) { drift += (Math.random() - 0.5) * 0.09 * (1 + i * 0.12); h += drift * 0.35; const [px, py] = pts[i - 1]; pts.push([px + Math.cos(h) / 22, py + Math.sin(h) / 22]); }
        fan.push(pts);
      }
    }
    const N_NODES = 11, parts = Array.from({ length: 120 }, (_, i) => ({ n: 1 + (i % (N_NODES - 2)), a: Math.random() * 7, r: Math.random(), sp: 0.4 + Math.random() }));
    const jit = (i, t, k) => Math.sin(t * 0.0013 * (1 + (i % 3) * 0.4) + i * 1.7 + k * 2.1) * 0.6 + Math.sin(t * 0.0021 + i * 0.9 + k) * 0.4;

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible && last) return;
      // re-measure every frame: the canvas can be 0×0 at start-up (styles or fonts still loading) or change with the layout or zoom
      if (cv.clientWidth !== W || cv.clientHeight !== H || Math.min(devicePixelRatio || 1, 2) !== dpr) size();
      if (!W || !H) return;
      last = now;
      ctx.clearRect(0, 0, W, H);
      const top = H * 0.14, mid = H * 0.56, R = Math.min(W, H) * 1.15, goal = [W * 0.86, mid - H * 0.06];

      /* ===== Platonic: light, form, shadow, fixed latent, CEM fan ===== */
      const pa = 1 - m;
      if (pa > 0.01) {
        ctx.save(); ctx.globalAlpha = pa;
        const fx = W * 0.06, fy = mid + H * 0.12, fl = 1 + 0.05 * Math.sin(now * 0.004);
        const ix = W * 0.14, iy = mid - H * 0.02, wallX = W * 0.27;
        ctx.fillStyle = `rgba(${INK},.035)`; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(wallX, top - H * 0.02); ctx.lineTo(wallX, H * 0.9); ctx.closePath(); ctx.fill();
        glow(fx, fy, R * 0.16 * fl, INK, 0.08);
        ctx.fillStyle = "#fff"; ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(fx, fy, 7, 0, 7); ctx.fill(); ctx.stroke();
        for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + now * 0.0004; ctx.beginPath(); ctx.moveTo(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11); ctx.lineTo(fx + Math.cos(a) * 15, fy + Math.sin(a) * 15); ctx.stroke(); }
        label("light", fx, fy + 32);
        ctx.fillStyle = "#eef0f5"; ctx.strokeStyle = "#dde1ea"; ctx.lineWidth = 1; ctx.beginPath(); rrect(wallX, top - H * 0.04, W * 0.055, H * 0.76, 6); ctx.fill(); ctx.stroke();
        const FS = R * 0.045, SH = R * 0.068, ROT = 0.25, rr = FS * 1.55, shx = wallX + W * 0.028, shy = mid - FS * 0.1;
        tShape(ix, iy, FS, ROT); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 1.6; ctx.stroke();
        tShape(shx, shy, SH * fl, ROT); ctx.fillStyle = `rgba(${INK},.82)`; ctx.fill();
        label("ideal form", ix, iy - R * 0.1, `rgb(${INK})`, 600); label("pixels = shadows", shx, H * 0.895);
        const wx = W * 0.5, wy = mid, ax0 = shx + SH + 5, ax1 = wx - rr - 4;
        ctx.strokeStyle = `rgba(${INK},.35)`; ctx.lineWidth = 1.4; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(ax0, wy); ctx.lineTo(ax1 - 8, wy); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = `rgba(${INK},.5)`; ctx.beginPath(); ctx.moveTo(ax1, wy); ctx.lineTo(ax1 - 9, wy - 5); ctx.lineTo(ax1 - 9, wy + 5); ctx.fill();
        label("encode", (ax0 + ax1) / 2, wy + fs() + 8);
        // one cycle: the shadow is encoded into a latent that copies the ideal form (ENC), then CEM fans out (FAN) and the outcome holds
        const ENC = 1100, FAN = 2200, HOLD = 1500;
        if (now - fanT0 > ENC + FAN + HOLD || !fan.length) resample(now);
        const tc = now - fanT0, enc = ease(Math.min(1, tc / ENC)), prog = Math.max(0, Math.min(1, (tc - ENC) / FAN));
        const L = Math.hypot(goal[0] - wx, goal[1] - wy), ang = Math.atan2(goal[1] - wy, goal[0] - wx);
        let hits = 0;
        if (prog > 0) fan.forEach((pts) => {
          const n = Math.max(1, Math.floor(prog * (pts.length - 1)));
          ctx.strokeStyle = `rgba(${INK},.16)`; ctx.lineWidth = 1.2; ctx.beginPath();
          let ex = wx, ey = wy;
          for (let i = 0; i <= n; i++) { const [px, py] = pts[i]; ex = wx + (px * Math.cos(ang) - py * Math.sin(ang)) * L; ey = wy + (px * Math.sin(ang) + py * Math.cos(ang)) * L; i ? ctx.lineTo(ex, ey) : ctx.moveTo(ex, ey); }
          ctx.stroke();
          if (prog >= 1) {
            const hit = Math.hypot(ex - goal[0], ey - goal[1]) < R * 0.05; if (hit) hits++;
            if (hit) { ctx.fillStyle = `rgb(${BLUE})`; ctx.beginPath(); ctx.arc(ex, ey, 3.5, 0, 7); ctx.fill(); }
            else { ctx.strokeStyle = "#b4b9c9"; ctx.lineWidth = 1.6; const q = 3.5; ctx.beginPath(); ctx.moveTo(ex - q, ey - q); ctx.lineTo(ex + q, ey + q); ctx.moveTo(ex + q, ey - q); ctx.lineTo(ex - q, ey + q); ctx.stroke(); }
          }
        });
        // latent = the ideal form again: same T, same pose, same size, drawn in the latent's blue
        glow(wx, wy, rr * 2.3, BLUE, 0.12);
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(wx, wy, rr, 0, 7); ctx.fill();
        ctx.strokeStyle = `rgba(${INK},.55)`; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.arc(wx, wy, rr, 0, 7); ctx.stroke(); ctx.setLineDash([]);
        if (enc < 1) { const gx = shx + (wx - shx) * enc, gy = shy + (wy - shy) * enc; tShape(gx, gy, SH + (FS - SH) * enc, ROT); ctx.fillStyle = `rgba(${INK},${0.5 * (1 - enc)})`; ctx.fill(); }
        ctx.globalAlpha = pa * (0.3 + 0.7 * enc);
        tShape(wx, wy, FS, ROT); ctx.fillStyle = "#eaf0ff"; ctx.fill(); ctx.strokeStyle = `rgb(${BLUE})`; ctx.lineWidth = 2; ctx.stroke();
        ctx.globalAlpha = pa;
        label("latent Wₜ ≈ ideal form", wx + W * 0.05, wy + rr + 20, `rgb(${BLUE})`, 600);
        ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(goal[0], goal[1], R * 0.05, 0, 7); ctx.stroke();
        label("goal", goal[0], goal[1] - R * 0.07, `rgb(${INK})`, 600);
        label(prog >= 1 ? `CEM search · ${hits}/${fan.length} rollouts reach the goal` : prog > 0 ? "CEM search · errors compound step by step" : "encode · the latent copies the ideal form", W * 0.5, H * 0.955);
        ctx.restore();
      }

      /* ===== Buddha WM: pinned bridge denoised jointly ===== */
      const ba = m;
      if (ba > 0.01) {
        ctx.save(); ctx.globalAlpha = ba;
        const p0 = [W * 0.1, mid + H * 0.06], cp = [W * 0.5, mid - H * 0.5];
        const bez = (u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * cp[0] + u * u * goal[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * cp[1] + u * u * goal[1]];
        const cyc = (now % 5200) / 5200, s = cyc < 0.55 ? 1 - ease(cyc / 0.55) : 0, tau = 1 - s;
        const nodes = [];
        for (let i = 0; i < N_NODES; i++) {
          const [bx, by] = bez(i / (N_NODES - 1)), inner = i > 0 && i < N_NODES - 1;
          nodes.push({ x: bx + (inner ? jit(i, now, 0) * s * R * 0.16 : 0), y: by + (inner ? jit(i, now, 1) * s * R * 0.2 : 0), w: i % 2 === 0 });
        }
        for (const p of parts) {
          const nd = nodes[p.n], spread = (0.03 + s * 0.22) * R * p.r, a = p.a + now * 0.0006 * p.sp;
          ctx.fillStyle = `rgba(${nd.w ? BLUE : AMB},${0.12 + 0.35 * s})`;
          ctx.beginPath(); ctx.arc(nd.x + Math.cos(a) * spread, nd.y + Math.sin(a) * spread * 0.8, 1.5, 0, 7); ctx.fill();
        }
        for (let i = 0; i + 2 < N_NODES; i += 2) {
          const a = nodes[i], b = nodes[i + 2];
          ctx.strokeStyle = `rgba(${BLUE},${0.08 + 0.22 * tau})`; ctx.lineWidth = 1.1; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2, (a.y + b.y) / 2 - R * 0.09, b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
        }
        for (let i = 0; i + 1 < N_NODES; i++) {
          const a = nodes[i], b = nodes[i + 1], g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          g.addColorStop(0, `rgb(${a.w ? BLUE : AMB})`); g.addColorStop(1, `rgb(${b.w ? BLUE : AMB})`);
          ctx.strokeStyle = g; ctx.globalAlpha = ba * (0.15 + 0.85 * tau); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        ctx.globalAlpha = ba;
        if (s === 0) {
          const u = Math.min(1, (cyc - 0.55) / 0.4), k = u * (N_NODES - 1), i = Math.min(N_NODES - 2, Math.floor(k)), f = k - i;
          glow(nodes[i].x + (nodes[i + 1].x - nodes[i].x) * f, nodes[i].y + (nodes[i + 1].y - nodes[i].y) * f, 22, AMB, 0.35);
        }
        let phase = 0;
        nodes.forEach((n, i) => {
          const r = n.w ? 10 : 7, rgb = n.w ? BLUE : AMB, pinned = i === 0 || i === N_NODES - 1;
          node(n.x, n.y, r, rgb, pinned ? "solid" : null);
          if (!n.w) phase += 0.5 + 0.35 * Math.sin(i);
          const th = phase + now * 0.0012;
          ctx.strokeStyle = `rgb(${rgb})`; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(n.x + Math.cos(th) * r * 0.75, n.y + Math.sin(th) * r * 0.75); ctx.stroke();
        });
        label("W₀ pinned", nodes[0].x, nodes[0].y + 34, `rgb(${INK})`, 600); label("goal pinned", goal[0], goal[1] + 34, `rgb(${INK})`, 600);
        label(`joint denoising · flow time τ = ${tau.toFixed(2)}`, W * 0.5, H * 0.93);
        ctx.restore();
      }
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- dynamic figures: reveal on scroll, tilt + shine, zoom lightbox ---------------- */
  (function () {
    const figs = [...document.querySelectorAll(".bwm-fig")];
    figs.forEach((f) => {
      const img = f.querySelector("img"); if (!img) return;
      const hint = document.createElement("span"); hint.className = "zoom-hint"; hint.textContent = "Click to zoom"; f.appendChild(hint);
      f.setAttribute("tabindex", "0"); f.setAttribute("role", "button"); f.setAttribute("aria-label", "Zoom figure: " + (img.alt || ""));
      if (!reduce) {
        f.addEventListener("pointermove", (e) => {
          const r = f.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          f.style.setProperty("--mx", px * 100 + "%"); f.style.setProperty("--my", py * 100 + "%");
          f.style.transform = `perspective(1200px) rotateX(${(0.5 - py) * 3}deg) rotateY(${(px - 0.5) * 4}deg)`;
        });
        f.addEventListener("pointerleave", () => (f.style.transform = ""));
      }
      const open = () => lightbox(img.currentSrc || img.src, img.alt);
      f.addEventListener("click", open);
      f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
    // reveal: only elements still below the fold get the hidden start state
    if (!reduce && "IntersectionObserver" in window) {
      const targets = [...figs, ...document.querySelectorAll(".bwm-panel, .bwm-duo-card, .bwm-llm, .bwm-concept, .bwm-step, .bwm-player")];
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
      targets.forEach((t) => { if (t.getBoundingClientRect().top > innerHeight) { t.classList.add("bwm-reveal"); io.observe(t); } });
    }
    const q = document.querySelector(".bwm-question");
    if (q) { if (reduce || !("IntersectionObserver" in window)) q.classList.add("in"); else { const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { q.classList.add("in"); io.disconnect(); } }, { threshold: 0.6 }); io.observe(q); } }

    function lightbox(src, alt) {
      const lb = document.createElement("div"); lb.className = "bwm-lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", alt || "Figure");
      lb.innerHTML = `<img src="${src}" alt=""><div class="lb-bar"><button type="button" data-z="-1">−</button><button type="button" data-z="0">Fit</button><button type="button" data-z="1">+</button><button type="button" data-close>Close</button></div><span class="lb-hint">Scroll or pinch to zoom · drag to pan · Esc to close</span>`;
      document.body.appendChild(lb); requestAnimationFrame(() => lb.classList.add("open"));
      const im = lb.querySelector("img"); im.alt = alt || "";
      let z = 1, x = 0, y = 0, drag = null;
      const apply = () => (im.style.transform = `translate(${x}px, ${y}px) scale(${z})`);
      const zoom = (dz) => { z = Math.min(5, Math.max(1, z * dz)); if (z === 1) { x = 0; y = 0; } apply(); };
      const close = () => { lb.classList.remove("open"); setTimeout(() => lb.remove(), 300); removeEventListener("keydown", onKey); };
      const onKey = (e) => { if (e.key === "Escape") close(); if (e.key === "+" || e.key === "=") zoom(1.25); if (e.key === "-") zoom(0.8); };
      addEventListener("keydown", onKey);
      lb.addEventListener("wheel", (e) => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 0.87); }, { passive: false });
      lb.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; drag = { sx: e.clientX - x, sy: e.clientY - y, moved: false }; lb.setPointerCapture(e.pointerId); im.style.transition = "none"; });
      lb.addEventListener("pointermove", (e) => { if (!drag) return; x = e.clientX - drag.sx; y = e.clientY - drag.sy; drag.moved = true; apply(); });
      lb.addEventListener("pointerup", (e) => { const d = drag; drag = null; im.style.transition = ""; if (d && !d.moved && e.target === lb) close(); });
      lb.addEventListener("dblclick", () => zoom(z > 1 ? 1 / z : 2.2));
      lb.querySelectorAll("[data-z]").forEach((b) => (b.onclick = () => { const v = +b.dataset.z; if (v === 0) { z = 1; x = 0; y = 0; apply(); } else zoom(v > 0 ? 1.3 : 0.77); }));
      lb.querySelector("[data-close]").onclick = close; lb.querySelector("[data-close]").focus();
    }
  })();

  /* ---------------- planner comparison: LeWM (CEM) vs LeWAM (BPTT + hint) vs Buddha WM (joint) ---------------- */
  (function () {
    const rows = { lewm: $("bwm-tok-lewm"), lewam: $("bwm-tok-lewam"), wm: $("bwm-tok-wm") };
    const st = { lewm: $("bwm-st-lewm"), lewam: $("bwm-st-lewam"), wm: $("bwm-st-wm") };
    if (!rows.wm) return;
    const SEQ = ["W₀", "A₀", "W₁", "A₁", "W₂", "A₂", "W₃", "A₃", "W₄"];
    const NOISE = "▖▗▘▙▚▛▜▝▞▟░▒";
    const scramble = (n) => Array.from({ length: n }, () => NOISE[(Math.random() * NOISE.length) | 0]).join("");
    const mk = (root, extra) => { root.innerHTML = (extra || "") + SEQ.map((t) => `<span class="bwm-tok" data-t="${t}">${t}</span>`).join("") + `<span class="bwm-tok" data-goal>goal</span>`; return [...root.querySelectorAll("[data-t]")]; };
    const L = mk(rows.lewm), M = mk(rows.lewam, `<span class="bwm-tok hint">h = 4</span>`), B = mk(rows.wm);
    const goalOf = (root) => root.querySelector("[data-goal]");
    const cls = (el, c) => (el.className = "bwm-tok " + c);
    let visible = true;
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => (visible = es[es.length - 1].isIntersecting)).observe(rows.wm);

    // timings (ms) inside one shared cycle
    const CYCLE = 7200, CEM_ITER = 900, BPTT_STEP = 1100, WM_DONE = 1800;
    function render(t) {
      /* LeWM: each CEM iteration samples all actions, then predicts W left to right */
      const it = Math.floor(t / CEM_ITER), u = (t % CEM_ITER) / CEM_ITER;
      L.forEach((el, i) => {
        const tok = SEQ[i];
        if (i === 0) { cls(el, "pin"); el.textContent = tok; return; }
        if (tok[0] === "A") { cls(el, "sample"); el.textContent = "a~"; return; }
        const k = i / 2, shown = u > 0.15 + (k - 1) * 0.17;
        cls(el, shown ? "pred" : "empty"); el.textContent = tok;
      });
      const gL = goalOf(rows.lewm); cls(gL, u > 0.85 ? "miss" : "pin"); gL.textContent = u > 0.85 ? "≠ goal" : "goal";
      st.lewm.innerHTML = `iter <b>${Math.min(30, it + 1)}</b>/30 · 300 samples<br>errors compound`;

      /* LeWAM: hint given; forward rollout then a gradient pulse travels back through time */
      const k = Math.floor(t / BPTT_STEP), v = (t % BPTT_STEP) / BPTT_STEP;
      M.forEach((el, i) => {
        const tok = SEQ[i];
        if (i === 0) { cls(el, "pin"); el.textContent = tok; return; }
        if (tok[0] === "A") {
          const back = 1 - (i / (SEQ.length - 1));            // gradient reaches later tokens first
          const hot = v > 0.45 && Math.abs((v - 0.45) / 0.55 - back) < 0.14;
          cls(el, "grad" + (hot ? " flash" : "")); el.textContent = tok; return;
        }
        const fwd = v < 0.45 && v / 0.45 > (i - 1) / (SEQ.length - 1);
        cls(el, fwd || v >= 0.45 ? "pred" : "empty"); el.textContent = tok;
      });
      const gM = goalOf(rows.lewam); cls(gM, "pin"); gM.textContent = "goal";
      st.lewam.innerHTML = `BPTT step <b>${k + 1}</b><br>needs oracle <b>h_norm</b>`;

      /* Buddha WM: ends pinned, every interior slot denoised together, then done */
      const tau = Math.min(1, t / WM_DONE), done = tau >= 1;
      B.forEach((el, i) => {
        const tok = SEQ[i];
        if (i === 0) { cls(el, "pin"); el.textContent = tok; return; }
        const kind = tok[0] === "W" ? "w" : "a";
        if (done) { cls(el, "done " + kind); el.textContent = tok; el.style.opacity = 1; return; }
        cls(el, "noise " + kind);
        el.textContent = tau < 0.4 ? scramble(2) : tau < 0.8 ? tok[0] + scramble(1) : tok;
        el.style.opacity = (0.45 + 0.55 * tau).toFixed(2);
      });
      const gB = goalOf(rows.wm); cls(gB, done ? "hit" : "pin"); gB.textContent = done ? "= goal ✓" : "goal";
      st.wm.innerHTML = done ? `<b>done</b> in one joint solve<br>no search · no backprop` : `τ = <b>${tau.toFixed(2)}</b><br>all slots at once`;
    }
    let t0 = performance.now(), prev = t0, lastDraw = 0;
    (function loop(now) {
      requestAnimationFrame(loop);
      const dt = now - prev; prev = now;
      if (!visible) { t0 += dt; return; }
      if (now - lastDraw < 90) return; lastDraw = now;
      let t = now - t0; if (t > CYCLE) { t0 = now; t = 0; }
      render(t);
    })(t0);
  })();

  /* ---------------- shared tween: move <g data-k> marks between layouts ---------------- */
  const ease = (k) => 1 - Math.pow(1 - k, 3);
  function tweenMarks(marks, dur) {
    // marks: [{node, x0, y0, x1, y1}] -> translate each group
    if (reduce || !dur) { marks.forEach((m) => m.node.setAttribute("transform", `translate(${m.x1},${m.y1})`)); return; }
    const t0 = performance.now();
    (function f(t) {
      const k = ease(Math.min(1, (t - t0) / dur));
      marks.forEach((m) => m.node.setAttribute("transform", `translate(${m.x0 + (m.x1 - m.x0) * k},${m.y0 + (m.y1 - m.y0) * k})`));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  const shape = (kind, s, attrs, g) => {
    if (kind === "s") return el("rect", Object.assign({ x: -s, y: -s, width: 2 * s, height: 2 * s, rx: 2 }, attrs), g);
    if (kind === "t") return el("path", Object.assign({ d: `M0 ${-s * 1.25}L${s * 1.15} ${s * 0.85}L${-s * 1.15} ${s * 0.85}Z` }, attrs), g);
    return el("circle", Object.assign({ r: s }, attrs), g);
  };

  /* ---------------- P1: rank / R² vs control scatter ---------------- */
  // [model, eff. rank, mean linear R², zero-hint SR]  (paper Table: multi-env probing)
  const PARADOX = {
    "Reacher": [["LeWM", 78.0, 0.998, 88.0], ["Fu's LeWAM", 37.2, 0.997, 88.7], ["DINO-WM", 26.5, 0.923, 76.6], ["UWM", 26.5, 0.923, 64.0], ["Diffuser", 26.5, 0.923, 83.3], ["Buddha WM", 9.8, 0.574, 99.3]],
    "PushT": [["LeWM", 92.5, 0.930, 89.3], ["Fu's LeWAM", 42.7, 0.919, 82.7], ["DINO-WM", 27.3, 0.832, 77.6], ["Buddha WM", 10.8, 0.725, 95.3]],
    "TwoRoom": [["LeWM", 90.7, 0.987, 11.3], ["Fu's LeWAM", 25.6, 0.997, 95.3], ["DINO-WM", 8.8, 0.998, 99.4], ["Buddha WM", 9.4, 0.693, 98.0]],
    "Cube": [["LeWM", 104.5, 0.974, 55.3], ["Fu's LeWAM", 47.0, 0.991, 92.7], ["DINO-WM", 34.6, 0.902, 62.7], ["Buddha WM", 9.8, 0.867, 100.0]],
    "Puzzle 3×3": [["Fu's LeWAM", 47.5, 0.329, 62.0], ["DINO-WM", 28.9, 0.462, 30.0], ["Buddha WM", 10.0, 0.589, 96.0]],
    "Drawer": [["Fu's LeWAM", 43.7, 0.685, 6.7], ["Buddha WM", 11.6, 0.455, 46.7]],
  };
  const ENV_NOTE = {
    "Reacher": "LeWM, Fu's LeWAM and DINO-WM decode finger and joint kinematics almost perfectly (R² 0.923–0.998). Buddha WM reaches 99.3% at rank 9.8 and R² 0.574. UWM and Diffuser plan on the same frozen DINOv2 features as DINO-WM.",
    "PushT": "Buddha WM has the lowest rank and the lowest probe R² of the four, and the highest zero-hint success.",
    "TwoRoom": "Long-horizon 100/150. DINO-WM's published 99.4% is the one result above Buddha WM (98.0%); the released LeWM drops to 11.3%.",
    "Cube": "Fu's LeWAM decodes the effector and block at R² 0.991. Buddha WM decodes worse (0.867) at a tenth of LeWM's rank, and succeeds on every trial.",
    "Puzzle 3×3": "Fu's LeWAM has 4.8× higher rank yet fails to linearly encode the nine buttons (R² −0.020 vs. 0.518) and trails by 34.0 pp.",
    "Drawer": "Bimanual DrawerCleanup, 50/100, one token per frame. Buddha WM trails Fu's LeWAM in R² (0.455 vs. 0.685). The released LeWAM checkpoint reaches 6.7% once its hint is removed; retrained without the hint it reaches 35.3% (Experiments table).",
  };
  const PCOL = { "LeWM": C.lewm, "Fu's LeWAM": C.lewam, "DINO-WM": C.rose, "UWM": C.uwm, "Diffuser": C.diff, "Buddha WM": C.buddha };
  let curEnv = "Reacher", curX = "rank", lastPos = {};
  function drawScatter(animate) {
    const svg = $("bwm-scatter"); if (!svg) return; svg.innerHTML = "";
    const VW = fitW(svg, 280, 560), narrow = VW < 420, VH = narrow ? 290 : 330; svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
    const m = { l: 46, r: 20, t: 16, b: 42 }, w = VW - m.l - m.r, h = VH - m.t - m.b;
    const isR = curX === "r2", X0 = isR ? 0.2 : 0, X1 = isR ? 1.02 : 110;
    const x = (v) => m.l + ((v - X0) / (X1 - X0)) * w, y = (v) => m.t + h - (v / 112) * h;
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
    (isR ? [0.2, 0.4, 0.6, 0.8, 1.0] : [0, 20, 40, 60, 80, 100]).forEach((v) => { el("text", { x: x(v), y: m.t + h + 18, "text-anchor": "middle" }, svg).textContent = isR ? v.toFixed(1) : v; });
    el("line", { x1: m.l, x2: m.l + w, y1: m.t + h, y2: m.t + h, class: "axis" }, svg);
    el("text", { x: m.l + w / 2, y: VH - 4, "text-anchor": "middle" }, svg).textContent = isR ? (narrow ? "Linear-probe R² →" : "Mean linear-probe R² of physical state →") : (narrow ? "Effective rank →" : "Effective rank (of 192 dims) →");
    el("text", { x: 12, y: m.t + h / 2, "text-anchor": "middle", transform: `rotate(-90 12 ${m.t + h / 2})` }, svg).textContent = "Zero-hint success (%)";
    legend("bwm-scatter-legend", PARADOX[curEnv].map(([n]) => [n, PCOL[n]]));
    const marks = [], pos = {}, pts = PARADOX[curEnv].map(([n, r, r2, sr]) => ({ n, r, r2, sr, cx: x(isR ? r2 : r), cy: y(sr) }));
    // greedy label placement: Buddha WM first, then try right/left/below/above and stacked offsets; avoid points and earlier labels
    const boxes = pts.map((p) => [p.cx - 9, p.cy - 9, p.cx + 9, p.cy + 9]), place = {};
    const hit = (bx) => boxes.some((q) => bx[0] < q[2] && bx[2] > q[0] && bx[1] < q[3] && bx[3] > q[1]) || bx[0] < m.l || bx[2] > VW - 2 || bx[1] < 0;
    [...pts].sort((a, b) => (b.n === "Buddha WM") - (a.n === "Buddha WM")).forEach((p) => {
      const lw = p.n.length * (p.n === "Buddha WM" ? 7.6 : 7) + 4, C0 = [[12, 4, "start"], [-12, 4, "end"], [0, 24, "middle"], [0, -14, "middle"], [12, 20, "start"], [-12, 20, "end"], [12, -12, "start"], [-12, -12, "end"], [12, 36, "start"], [-12, 36, "end"], [-26, 40, "end"], [26, 40, "start"], [-26, -26, "end"], [26, -26, "start"], [-30, 56, "end"], [0, 58, "middle"]];
      for (const [dx, dy, anc] of C0) {
        const x0 = anc === "start" ? p.cx + dx : anc === "end" ? p.cx + dx - lw : p.cx - lw / 2, bx = [x0, p.cy + dy - 11, x0 + lw, p.cy + dy + 3];
        if (!hit(bx)) { boxes.push(bx); place[p.n] = [dx, dy, anc]; return; }
      }
      place[p.n] = null;
    });
    for (const { n, r, r2, sr, cx, cy } of pts) {
      const isB = n === "Buddha WM", g = el("g", {}, svg); pos[n] = [cx, cy];
      if (isB) { const halo = el("circle", { r: 16, fill: C.buddha, opacity: 0.18 }, g); if (!reduce) el("animate", { attributeName: "r", values: "11;21;11", dur: "2.4s", repeatCount: "indefinite" }, halo); }
      el("circle", { r: isB ? 8 : 6.5, fill: PCOL[n], stroke: "#fff", "stroke-width": 2 }, g);
      if (place[n]) { const [dx, dy, anc] = place[n]; if (Math.hypot(dx, dy) > 30) el("line", { x1: dx * 0.3, y1: dy * 0.3, x2: dx * 0.88, y2: (dy - 4) * 0.88, stroke: PCOL[n], "stroke-width": 1, opacity: 0.6 }, g); const lab = el("text", { x: dx, y: dy, "text-anchor": anc }, g); lab.textContent = n; lab.style.fill = C.ink; lab.style.fontWeight = isB ? 800 : 500; }
      el("circle", { r: 18, fill: "transparent" }, g);
      hover(g, `<b>${n}</b> · ${curEnv}<br>Effective rank ${r}<br>Linear-probe R² ${r2.toFixed(3)}<br>Zero-hint SR ${sr}%`);
      const p0 = (animate && lastPos[n]) || [cx, cy];
      marks.push({ node: g, x0: p0[0], y0: p0[1], x1: cx, y1: cy });
    }
    lastPos = pos; tweenMarks(marks, animate ? 650 : 0);
    const note = $("bwm-scatter-note"); if (note) note.textContent = ENV_NOTE[curEnv] + " Probes and success use the released LeWM and Fu's LeWAM checkpoints (LeWAM as zero-hint BPTT); DINO-WM success is from the LeWAM paper. The Experiments table retrains every baseline at matched budgets.";
  }
  makeTabs("bwm-env-tabs", Object.keys(PARADOX).map((k) => ({ label: k, k })), (it) => { curEnv = it.k; drawScatter(true); });
  makeTabs("bwm-x-tabs", [{ label: "Effective rank", k: "rank" }, { label: "Linear R²", k: "r2" }], (it) => { curX = it.k; drawScatter(true); });
  redraws.push(() => { lastPos = {}; drawScatter(false); });

  /* ---------------- P2: same weights ---------------- */
  (function () {
    const svg = $("bwm-same"); if (!svg) return;
    let shown = reduce;
    const draw = () => {
    svg.innerHTML = "";
    const VW = fitW(svg, 280, 560), narrow = VW < 420; svg.setAttribute("viewBox", `0 0 ${VW} 294`);
    const D = [["Forward CEM, replan 5", 16, "f"], ["Forward CEM, replan 25", 52, "f"], ["Gradient noise steering", 58, "f"], ["Inpaint 1-shot, 1 sample", 78, "b"], ["Inpaint 1-shot, mean of 8", 88, "b"], ["Inpaint, replan 5", 92, "b"], ["Verify (zero-hint)", 96, "v"], ["Verify + dynslot", 98, "v"]];
    const m = { l: narrow ? 150 : 172, r: 40, t: 6 }, w = VW - m.l - m.r, bh = 26, gap = 10;
    D.forEach(([n, v, k], i) => {
      const yy = m.t + i * (bh + gap), g = el("g", {}, svg);
      const lt = el("text", { x: m.l - 8, y: yy + bh / 2 + 4, "text-anchor": "end" }, g); lt.textContent = n; if (narrow) lt.style.fontSize = "11px";
      el("rect", { x: m.l, y: yy, width: w, height: bh, rx: 4, fill: C.line, opacity: 0.45 }, g);
      const bar = el("rect", { x: m.l, y: yy, width: shown ? (w * v) / 100 : 0, height: bh, rx: 4, fill: k === "f" ? "#a3a9bd" : k === "v" ? C.buddha : C.world, opacity: k === "b" ? 0.75 : 1 }, g);
      bar.dataset.w = (w * v) / 100;
      const t = el("text", { x: m.l + (w * v) / 100 + 6, y: yy + bh / 2 + 4 }, g); t.textContent = v + "%"; t.style.fill = C.ink; t.style.fontWeight = 700;
      hover(g, `<b>${n}</b><br>${v}% success · same frozen weights`);
    });
    };
    draw(); redraws.push(draw);
    onVisible(svg, () => { shown = true; svg.querySelectorAll("rect[data-w]").forEach((r, i) => { r.style.transition = `width 1s ${i * 80}ms cubic-bezier(.2,.7,.2,1)`; r.setAttribute("width", r.dataset.w); }); });
  })();

  /* ---------------- Controlled interventions (a): freeze vs unfreeze ---------------- */
  (function () {
    const svg = $("bwm-frz"); if (!svg) return;
    const SLATE = "#8b91a8";
    // name, eff. rank, 3-seed verify SR, linear R², colour, filled
    const P = {
      fo: ["Platonic Oracle, frozen", 94.7, 54.0, 0.978, C.lewam, false], uo: ["Platonic Oracle, unfrozen", 14.6, 84.7, 0.823, C.lewam, true],
      fl: ["LeWM, frozen", 90.5, 90.7, 0.930, C.lewm, false], ul: ["LeWM, unfrozen", 19.5, 83.3, 0.810, C.lewm, true],
      c0: ["Scratch +5k, λ_state 0", 9.8, 72.7, 0.696, C.buddha, true], c1: ["Scratch +5k, λ_state 1.0", 10.0, 77.3, 0.989, SLATE, true],
    };
    const TRAJ = { oracle: [[2.5, 31.3, 14.1], [5, 60.7, 14.3], [10, 77.3, 14.7], [15, 78.0, 14.5], [20, 84.7, 14.6]], lewm: [[2.5, 44.7, 18.6], [5, 61.3, 18.9], [10, 80.0, 19.3], [15, 85.3, 19.4], [20, 83.3, 19.5]] };
    const NOTE = {
      final: "Arrows connect the frozen and trainable version of each encoder (hollow → filled), and the +5k state-supervision run on the scratch model (dashed). Both unfrozen encoders lose 4.6–6.5× rank; the Oracle gains +30.7 pp. Frozen LeWM, pretrained on action-conditioned transitions, reaches 90.7% at rank 90.5, so low rank is not what matters by itself.",
      train: "Unfreezing collapses rank within the first 2.5k steps (Oracle 94.7 → 14.1, LeWM 90.5 → 18.6) while success climbs. The unfrozen Oracle passes its frozen counterpart by step 5k.",
    };
    legend("bwm-frz-legend", [["Platonic Oracle (state-supervised)", C.lewam], ["LeWM encoder", C.lewm], ["Scratch Buddha WM", C.buddha], ["+ state supervision", SLATE]]);
    let mode = "final", shown = reduce;
    const draw = () => {
      svg.innerHTML = "";
      const VW = fitW(svg, 280, 560), narrow = VW < 420, VH = narrow ? 290 : 320; svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
      const m = { l: 46, r: 16, t: 14, b: 40 }, w = VW - m.l - m.r, h = VH - m.t - m.b;
      const yv = mode === "final" ? [46, 96] : [20, 96], y = (v) => m.t + h - ((v - yv[0]) / (yv[1] - yv[0])) * h;
      const x = mode === "final" ? (v) => m.l + (Math.log(v / 6.5) / Math.log(150 / 6.5)) * w : (v) => m.l + (v / 21) * w;
      for (let v = mode === "final" ? 50 : 20; v <= 90; v += mode === "final" ? 10 : 20) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
      (mode === "final" ? [10, 30, 100] : [0, 5, 10, 15, 20]).forEach((v) => { el("text", { x: x(v || 0.0001), y: m.t + h + 18, "text-anchor": "middle" }, svg).textContent = v; });
      el("line", { x1: m.l, x2: m.l + w, y1: m.t + h, y2: m.t + h, class: "axis" }, svg);
      el("text", { x: m.l + w / 2, y: VH - 4, "text-anchor": "middle" }, svg).textContent = mode === "final" ? "Effective rank (log scale) →" : "Unfrozen training steps (k) →";
      el("text", { x: 12, y: m.t + h / 2, "text-anchor": "middle", transform: `rotate(-90 12 ${m.t + h / 2})` }, svg).textContent = "Verified success (%)";
      const draws = [];
      if (mode === "final") {
        const arrow = (a, b, col, dash) => {
          const [x1, y1, x2, y2] = [x(P[a][1]), y(P[a][2]), x(P[b][1]), y(P[b][2])], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
          const sx = x1 + ux * 9, sy = y1 + uy * 9, ex = x2 - ux * 11, ey = y2 - uy * 11;
          const ln = el("line", { x1: sx, y1: sy, x2: ex, y2: ey, stroke: col, "stroke-width": 2, "stroke-linecap": "round" }, svg);
          const hd = el("path", { d: `M${ex + ux * 6} ${ey + uy * 6}L${ex - uy * 5 - ux * 3} ${ey + ux * 5 - uy * 3}L${ex + uy * 5 - ux * 3} ${ey - ux * 5 - uy * 3}Z`, fill: col }, svg);
          const len = Math.hypot(ex - sx, ey - sy);
          if (dash) ln.setAttribute("stroke-dasharray", "4 4");
          draws.push({ ln, hd, len, dash });
        };
        arrow("fo", "uo", C.lewam); arrow("fl", "ul", C.lewm); arrow("c0", "c1", SLATE, true);
        const lab = { fo: [-12, 4, "end", narrow ? "Oracle, frozen" : "Oracle, frozen · R² 0.98"], uo: [0, -16, "middle", narrow ? "Oracle, unfrozen" : "Oracle, unfrozen · R² 0.82"], fl: [0, -14, "middle", "LeWM, frozen"], ul: [12, 18, "start", "LeWM, unfrozen"], c0: [12, 16, "start", "scratch"], c1: [0, -14, "middle", narrow ? "+ state sup." : "+ state sup. · R² 0.99"] };
        for (const k in P) {
          const [n, r, sr, r2, col, fill] = P[k], g = el("g", { transform: `translate(${x(r)},${y(sr)})` }, svg);
          el("circle", { r: 7, fill: fill ? col : "#fff", stroke: col, "stroke-width": 2.4 }, g);
          const [dx, dy, anc, txt] = lab[k], t = el("text", { x: dx, y: dy, "text-anchor": anc }, g); t.textContent = txt; t.style.fill = C.ink; t.style.fontSize = narrow ? "11px" : "12px";
          el("circle", { r: 16, fill: "transparent" }, g);
          hover(g, `<b>${n}</b><br>Effective rank ${r}<br>Linear-probe R² ${r2.toFixed(3)}<br>Verified SR ${sr}% (3 seeds)`);
        }
      } else {
        const FZ = { oracle: [54.0, 94.7, C.lewam, "Oracle, frozen"], lewm: [90.7, 90.5, C.lewm, "LeWM, frozen"] };
        for (const k of ["oracle", "lewm"]) {
          const [fsr, frk, col, lbl] = FZ[k];
          el("line", { x1: m.l, x2: m.l + w, y1: y(fsr), y2: y(fsr), stroke: col, "stroke-width": 1.4, "stroke-dasharray": "5 4", opacity: 0.7 }, svg);
          const ft = el("text", { x: m.l + w - 2, y: y(fsr) + (k === "lewm" ? -6 : 14), "text-anchor": "end" }, svg); ft.textContent = `${lbl} · rank ${frk}`; ft.style.fill = col; ft.style.fontSize = "11px";
          const pts = TRAJ[k].map(([s, sr]) => [x(s), y(sr)]);
          const ln = el("polyline", { points: pts.map((p) => p.join(",")).join(" "), fill: "none", stroke: col, "stroke-width": 2.4, "stroke-linejoin": "round" }, svg);
          let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
          draws.push({ ln, len });
          TRAJ[k].forEach(([s, sr, rk]) => {
            const g = el("g", { transform: `translate(${x(s)},${y(sr)})` }, svg);
            el("circle", { r: 4.5, fill: col, stroke: "#fff", "stroke-width": 1.5 }, g); el("circle", { r: 14, fill: "transparent" }, g);
            hover(g, `<b>${k === "oracle" ? "Platonic Oracle" : "LeWM"}, unfrozen</b> · ${s}k steps<br>Verified SR ${sr}%<br>Effective rank ${rk} (frozen ${frk})`);
          });
        }
      }
      const play = () => draws.forEach((d, i) => {
        if (reduce) return;
        d.ln.style.strokeDasharray = d.dash ? "4 4" : `${d.len} ${d.len}`; if (d.dash) { d.ln.style.opacity = 0; }
        d.ln.style.strokeDashoffset = d.dash ? 0 : d.len; if (d.hd) d.hd.style.opacity = 0;
        requestAnimationFrame(() => requestAnimationFrame(() => {
          d.ln.style.transition = `stroke-dashoffset 1s ${i * 220}ms cubic-bezier(.3,.7,.2,1), opacity .6s ${i * 220}ms`; d.ln.style.strokeDashoffset = 0; d.ln.style.opacity = 1;
          if (d.hd) { d.hd.style.transition = `opacity .3s ${i * 220 + 850}ms`; d.hd.style.opacity = 1; }
        }));
      });
      if (shown) play(); else onVisible(svg, () => { shown = true; play(); });
      const note = $("bwm-frz-note"); if (note) note.textContent = NOTE[mode];
    };
    makeTabs("bwm-frz-tabs", [{ label: "Final, 20k", k: "final" }, { label: "During training", k: "train" }], (it) => { mode = it.k; draw(); });
    redraws.push(draw);
  })();

  /* ---------------- Controlled interventions (b): state-subspace projection ---------------- */
  (function () {
    const svg = $("bwm-sub"); if (!svg) return;
    const ROWS = [["Oracle", "frozen", 60, 2, 0, 10], ["Oracle", "unfrozen", 84, 68, 12, 2], ["LeWM", "frozen", 84, 74, 2, 0], ["LeWM", "unfrozen", 80, 72, 6, 2], ["Scratch", "20k", 64, 32, 16, 0], ["+State", "sup.", 70, 54, 14, 2]];
    const KEYS = [["full latent", "#b6bbcc"], ["z⊥ complement", C.buddha], ["rand6", C.lewam], ["z∥ state subspace", C.rose]];
    legend("bwm-sub-legend", KEYS);
    let shown = reduce;
    const draw = () => {
      svg.innerHTML = "";
      const VW = fitW(svg, 280, 560), narrow = VW < 420, VH = 300; svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
      const m = { l: 34, r: 6, t: 12, b: 46 }, w = VW - m.l - m.r, h = VH - m.t - m.b, y = (v) => m.t + h - (v / 90) * h;
      for (let v = 0; v <= 75; v += 25) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 6, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
      el("line", { x1: m.l, x2: m.l + w, y1: y(0), y2: y(0), class: "axis" }, svg);
      el("text", { x: 10, y: m.t + h / 2, "text-anchor": "middle", transform: `rotate(-90 10 ${m.t + h / 2})` }, svg).textContent = "Success (%), seed 42";
      const gw = w / ROWS.length, bw = Math.min(16, (gw - 10) / 4);
      ROWS.forEach(([a, b, ...vals], i) => {
        const gx = m.l + i * gw + (gw - 4 * bw - 3) / 2;
        const t1 = el("text", { x: m.l + i * gw + gw / 2, y: y(0) + 17, "text-anchor": "middle" }, svg); t1.textContent = a; t1.style.fill = C.ink; t1.style.fontWeight = 600; if (narrow) t1.style.fontSize = "10.5px";
        const t2 = el("text", { x: m.l + i * gw + gw / 2, y: y(0) + 31, "text-anchor": "middle" }, svg); t2.textContent = b; if (narrow) t2.style.fontSize = "10.5px";
        vals.forEach((v, j) => {
          const hh = Math.max(1.5, (v / 90) * h), g = el("g", {}, svg);
          const r = el("rect", { x: gx + j * (bw + 1), y: y(0) - (shown ? hh : 0), width: bw, height: shown ? hh : 0, rx: 2, fill: KEYS[j][1] }, g);
          r.dataset.h = hh; r.dataset.y = y(0) - hh;
          if (!narrow && (j === 1 || j === 3)) { const vt = el("text", { x: gx + j * (bw + 1) + bw / 2, y: y(0) - hh - 5, "text-anchor": "middle" }, g); vt.textContent = v; vt.style.fontSize = "10px"; vt.style.fill = C.ink; vt.style.fontWeight = 700; vt.classList.add("vlab"); vt.style.opacity = shown ? 1 : 0; }
          el("rect", { x: gx + j * (bw + 1) - 1, y: m.t, width: bw + 2, height: h, fill: "transparent" }, g);
          hover(g, `<b>${a} ${b}</b><br>${KEYS[j][0]}: ${v}% success`);
        });
      });
    };
    draw(); redraws.push(draw);
    onVisible(svg, () => {
      shown = true;
      svg.querySelectorAll("rect[data-h]").forEach((r, i) => { r.style.transition = `height .9s ${i * 35}ms cubic-bezier(.2,.7,.2,1), y .9s ${i * 35}ms cubic-bezier(.2,.7,.2,1)`; r.setAttribute("height", r.dataset.h); r.setAttribute("y", r.dataset.y); });
      svg.querySelectorAll(".vlab").forEach((t, i) => { t.style.transition = `opacity .4s ${900 + i * 40}ms`; t.style.opacity = 1; });
    });
  })();

  /* ---------------- Which probe tracks control: 12 checkpoints ---------------- */
  (function () {
    const svg = $("bwm-probe"), side = $("bwm-rhos"); if (!svg) return;
    // label, group, eff. rank, linear R², 5-step forward Retrieval@1 (%), 3-seed verify SR
    const CK = [
      ["10k, no rank penalty", 0, 9.8, 0.681, 25.2, 58.0], ["10k, rank target 20", 0, 21.3, 0.760, 30.7, 59.3], ["10k, rank target 40", 0, 41.9, 0.771, 23.2, 46.7], ["10k, rank target 80", 0, 72.1, 0.723, 14.1, 39.3],
      ["Oracle, frozen", 1, 94.7, 0.978, 8.6, 54.0], ["Oracle, unfrozen", 1, 14.6, 0.823, 54.3, 84.7], ["LeWM, frozen", 1, 90.5, 0.930, 57.6, 90.7], ["LeWM, unfrozen", 1, 19.5, 0.810, 59.4, 83.3], ["Scratch 20k", 1, 9.8, 0.688, 35.9, 67.3],
      ["+5k, λ_state 0", 2, 9.8, 0.696, 37.9, 72.7], ["+5k, λ_state 0.1", 2, 9.8, 0.918, 39.8, 74.0], ["+5k, λ_state 1.0", 2, 10.0, 0.989, 40.4, 77.3],
    ];
    const G = [["10k rank sweep", C.lewm, "c"], ["20k encoder study", C.buddha, "s"], ["25k state supervision", C.world, "t"]];
    const X = { rank: ["Effective rank", 2, [0, 100], [0, 25, 50, 75, 100], -0.23, "erank"], r2: ["Linear state probe R²", 3, [0.65, 1.0], [0.7, 0.8, 0.9, 1.0], 0.43, "lin_r2"], retr: ["Forward retrieval (%)", 4, [0, 65], [0, 20, 40, 60], 0.96, "r2_retr"] };
    legend("bwm-probe-legend", G.map(([n, c]) => [n, c]));
    let cur = "retr", last = null;
    const draw = (animate) => {
      svg.innerHTML = "";
      const VW = fitW(svg, 280, 600), narrow = VW < 420, VH = narrow ? 280 : 320; svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
      const m = { l: 46, r: 14, t: 12, b: 40 }, w = VW - m.l - m.r, h = VH - m.t - m.b;
      const [xl, idx, [a, b], ticks, rho] = X[cur];
      const x = (v) => m.l + ((v - a) / (b - a)) * w, y = (v) => m.t + h - ((v - 34) / (96 - 34)) * h;
      for (let v = 40; v <= 90; v += 10) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
      ticks.forEach((v) => { el("text", { x: x(v), y: m.t + h + 18, "text-anchor": "middle" }, svg).textContent = v; });
      el("line", { x1: m.l, x2: m.l + w, y1: m.t + h, y2: m.t + h, class: "axis" }, svg);
      el("text", { x: m.l + w / 2, y: VH - 4, "text-anchor": "middle" }, svg).textContent = xl + " →";
      el("text", { x: 12, y: m.t + h / 2, "text-anchor": "middle", transform: `rotate(-90 12 ${m.t + h / 2})` }, svg).textContent = "Verified success (%)";
      // least-squares guide line
      const xs = CK.map((c) => c[idx]), ys = CK.map((c) => c[5]), mx = xs.reduce((p, q) => p + q) / 12, my = ys.reduce((p, q) => p + q) / 12;
      const sl = xs.reduce((s, v, i) => s + (v - mx) * (ys[i] - my), 0) / xs.reduce((s, v) => s + (v - mx) ** 2, 0);
      const fx = (v) => my + sl * (v - mx), strong = Math.abs(rho) > 0.8;
      const guide = el("line", { x1: x(a), y1: y(fx(a)), x2: x(b), y2: y(fx(b)), stroke: strong ? C.buddha : C.muted, "stroke-width": strong ? 2 : 1.4, "stroke-dasharray": strong ? "none" : "5 5", opacity: 0.55 }, svg);
      const cp = el("clipPath", { id: "bwm-probe-clip" }, svg); el("rect", { x: m.l, y: m.t, width: w, height: h }, cp); guide.setAttribute("clip-path", "url(#bwm-probe-clip)");
      const marks = [], pos = [];
      CK.forEach((c, i) => {
        const [n, gi] = c, [gn, col, sh] = G[gi], px = x(c[idx]), py = y(c[5]);
        const g = el("g", {}, svg); pos.push([px, py]);
        shape(sh, 6.5, { fill: col, stroke: "#fff", "stroke-width": 1.8 }, g); el("circle", { r: 14, fill: "transparent" }, g);
        hover(g, `<b>${n}</b> · ${gn}<br>Effective rank ${c[2]}<br>Linear R² ${c[3].toFixed(3)}<br>Forward retrieval ${c[4]}%<br>Verified SR ${c[5]}%`);
        const p0 = animate && last ? last[i] : [px, py];
        marks.push({ node: g, x0: p0[0], y0: p0[1], x1: px, y1: py });
      });
      last = pos; tweenMarks(marks, animate ? 700 : 0);
      const badge = $("bwm-rho"); if (badge) { badge.innerHTML = `ρ = <b>${rho >= 0 ? "+" : "−"}${Math.abs(rho).toFixed(2)}</b>`; badge.classList.toggle("weak", !strong); }
      drawSide();
    };
    // Spearman ρ with SR over n = 12 (sign flipped for error metrics), 95% bootstrap CI
    const R = [["r2_retr", "R2 forward Retr@1", 0.958, 0.783, 1, 1], ["r3_mae", "−R3 inverse MAE", 0.944, 0.672, 1, 1], ["r2_nmse", "−R2 forward NMSE", 0.923, 0.673, 1, 1], ["r4_sens", "R4 action sensitivity", 0.713, 0.110, 1, 1], ["r1", "R1 goal-distance", 0.685, 0.050, 0.956, 1],
      ["mlp_r2", "MLP R²", 0.552, -0.008, 0.848, 0], ["lin_r2", "Linear R²", 0.434, -0.160, 0.821, 0], ["erank", "Effective rank", -0.231, -0.779, 0.514, 0]];
    let sideShown = reduce;
    function drawSide() {
      if (!side) return; side.innerHTML = "";
      const VW = fitW(side, 260, 360), VH = 300; side.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
      const m = { l: 132, r: 12, t: 6, b: 30 }, w = VW - m.l - m.r, rh = (VH - m.t - m.b) / R.length, x = (v) => m.l + ((v + 0.85) / 1.9) * w;
      [-0.5, 0, 0.5, 1].forEach((v) => { el("line", { x1: x(v), x2: x(v), y1: m.t, y2: VH - m.b, class: v === 0 ? "axis" : "gridl" }, side); el("text", { x: x(v), y: VH - m.b + 16, "text-anchor": "middle" }, side).textContent = v; });
      R.forEach(([k, lab, rho, lo, hi, rel], i) => {
        const yy = m.t + i * rh + rh / 2, on = k === X[cur][5], g = el("g", {}, side), col = rel ? C.buddha : "#b6bbcc";
        if (on) el("rect", { x: 0, y: yy - rh / 2 + 2, width: VW, height: rh - 4, rx: 6, fill: C.buddha, opacity: 0.09 }, g);
        const t = el("text", { x: m.l - 8, y: yy + 4, "text-anchor": "end" }, g); t.textContent = lab; t.style.fontSize = "11px"; t.style.fill = on ? C.ink : C.ink2; t.style.fontWeight = on ? 700 : 500;
        const x0 = x(0), x1 = x(rho), bar = el("rect", { x: sideShown ? Math.min(x0, x1) : x0, y: yy - 7, width: sideShown ? Math.abs(x1 - x0) : 0, height: 14, rx: 3, fill: col }, g);
        bar.dataset.x = Math.min(x0, x1); bar.dataset.w = Math.abs(x1 - x0);
        el("line", { x1: x(lo), x2: x(hi), y1: yy, y2: yy, stroke: C.ink, "stroke-width": 1.2 }, g);
        el("rect", { x: 0, y: yy - rh / 2, width: VW, height: rh, fill: "transparent" }, g);
        hover(g, `<b>${lab}</b> · ${rel ? "relational" : "static"}<br>ρ = ${rho.toFixed(3)}<br>95% CI [${lo.toFixed(3)}, ${hi.toFixed(3)}]${lo > 0 ? "" : "<br>interval includes zero"}`);
      });
    }
    makeTabs("bwm-probe-tabs", [{ label: "Forward retrieval", k: "retr" }, { label: "Linear R²", k: "r2" }, { label: "Effective rank", k: "rank" }], (it) => { cur = it.k; draw(true); });
    redraws.push(() => { last = null; draw(false); });
    onVisible(side || svg, () => {
      sideShown = true; if (!side) return;
      side.querySelectorAll("rect[data-w]").forEach((r, i) => { r.style.transition = `width .9s ${i * 70}ms cubic-bezier(.2,.7,.2,1), x .9s ${i * 70}ms cubic-bezier(.2,.7,.2,1)`; r.setAttribute("x", r.dataset.x); r.setAttribute("width", r.dataset.w); });
    });
  })();

  /* ---------------- 4-mode masking demo ---------------- */
  (function () {
    const grid = $("bwm-mask"), desc = $("bwm-mode-desc"); if (!grid) return;
    const MODES = [
      { label: 'Goal inpainting<span class="pct">30%</span>', d: "Only the current state W₀ and the goal W₅ are visible. The model generates every intermediate state and every action: planning as boundary-value completion.", W: [1, 0, 0, 0, 0, 1], A: [0, 0, 0, 0, 0, 0] },
      { label: 'Forward<span class="pct">25%</span>', d: "Past states and all actions are visible; future states are masked. This is the world-model role, and the same field later verifies plans.", W: [1, 1, 1, 0, 0, 0], A: [1, 1, 1, 1, 1, 1] },
      { label: 'Inverse<span class="pct">15%</span>', d: "Every state is visible and all actions are masked. The model infers which actions connect the observed frames.", W: [1, 1, 1, 1, 1, 1], A: [0, 0, 0, 0, 0, 0] },
      { label: 'Random holes<span class="pct">30%</span>', d: "Arbitrary holes across both rows, so one network learns every conditional of the joint world–action distribution.", rand: true },
    ];
    let cur = MODES[0], timer;
    const sub = "₀₁₂₃₄₅";
    function build() {
      grid.innerHTML = "";
      let W = cur.W, A = cur.A;
      if (cur.rand) { W = Array.from({ length: 6 }, () => (Math.random() < 0.55 ? 1 : 0)); A = Array.from({ length: 6 }, () => (Math.random() < 0.55 ? 1 : 0)); W[0] = 1; }
      [["W", "w", W, C.world], ["A", "a", A, C.buddha]].forEach(([n, c, vis, col]) => {
        const l = document.createElement("div"); l.className = "rl"; l.textContent = n; l.style.color = col; grid.appendChild(l);
        vis.forEach((v, i) => { const d = document.createElement("div"); d.className = "bwm-cell " + c + (v ? "" : " masked"); d.textContent = n + sub[i]; grid.appendChild(d); });
      });
    }
    $("bwm-run").onclick = () => {
      const cells = [...grid.querySelectorAll(".bwm-cell.masked")];
      cells.forEach((c, i) => setTimeout(() => { c.classList.add("solving"); setTimeout(() => { c.classList.remove("masked"); setTimeout(() => c.classList.remove("solving"), 400); }, reduce ? 0 : 450); }, reduce ? 0 : i * 140));
      clearTimeout(timer); timer = setTimeout(build, 2600 + cells.length * 140);
    };
    makeTabs("bwm-mode-tabs", MODES, (m) => { cur = m; desc.textContent = m.d; clearTimeout(timer); build(); });
  })();

  /* ---------------- phase circle ---------------- */
  (function () {
    const cv = $("bwm-phase"), slider = $("bwm-act"); if (!cv) return;
    const ctx = cv.getContext("2d"), Wd = 760, Hd = 524, acts = [0.9, 0.35, 1.1, 0.6], sub = "₀₁₂₃₄";
    function draw(t) {
      ctx.clearRect(0, 0, Wd, Hd);
      const kR = Math.min(2.2, Math.max(1, 520 / (cv.clientWidth || 520)));
      const cx = Wd / 2, cy = Hd * (kR > 1.3 ? 0.78 : 0.86), R = Hd * (kR > 1.3 ? 0.58 : 0.7), omega = 0.28, mag = (slider.value / 100) * 0.42;
      const wob = reduce ? 0 : 0.06 * Math.sin(t * 0.0012);
      const d = (i) => acts[i] * mag * (1 + wob * (i % 2 ? 1 : -1));
      ctx.lineWidth = 3; ctx.strokeStyle = "rgba(29,33,54,.18)"; ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI * 1.02, Math.PI * 2 - 0.02); ctx.stroke();
      let a0 = Math.PI * 0.94; const pts = [];
      for (let i = 0; i < 5; i++) {
        pts.push({ k: "W", i, th: a0 });
        if (i < 4) {
          pts.push({ k: "A", i, th: a0 - (omega + d(i)) / 2 });
          ctx.lineWidth = 10; ctx.strokeStyle = "rgba(29,33,54,.22)"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.86, -a0, -(a0 - omega)); ctx.stroke();
          ctx.strokeStyle = "rgba(217,119,6,.9)"; ctx.beginPath(); ctx.arc(cx, cy, R * 0.86, -(a0 - omega), -(a0 - omega - d(i))); ctx.stroke();
          a0 -= omega + d(i);
        }
      }
      for (const p of pts) {
        const isW = p.k === "W", col = isW ? C.world : C.buddha, x = cx + R * Math.cos(p.th), y = cy - R * Math.sin(p.th), r = isW ? 17 : 14;
        ctx.strokeStyle = isW ? "rgba(47,79,179,.45)" : "rgba(217,119,6,.45)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
        const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.2); g.addColorStop(0, isW ? "rgba(47,79,179,.25)" : "rgba(217,119,6,.25)"); g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 7); ctx.fill();
        ctx.fillStyle = isW ? "#eaf0ff" : "#fff4e0"; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
        const k = Math.min(2.2, Math.max(1, 520 / (cv.clientWidth || 520)));
        ctx.fillStyle = col; ctx.font = `italic 700 ${Math.round((isW ? 24 : 20) * k)}px "Inter Tight", Inter, sans-serif`; ctx.textAlign = "center";
        const o = isW ? 38 : 34; ctx.fillText(p.k + sub[p.i], cx + (R + o) * Math.cos(p.th), cy - (R + o) * Math.sin(p.th) + 8);
      }
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
      const kk = Math.min(2.2, Math.max(1, 520 / (cv.clientWidth || 520)));
      ctx.font = `${Math.round(15 * kk)}px "JetBrains Mono", monospace`; ctx.textAlign = "center"; ctx.fillStyle = C.ink2;
      if (kk > 1.3) { ctx.fillText("grey: fixed step ω", cx, Hd - 10 - 17 * kk); ctx.fillText("orange: extra turn from the action", cx, Hd - 8); }
      else ctx.fillText("grey: fixed step ω     orange: extra turn Δθₜ from the action", cx, Hd - 6);
      if (!reduce) requestAnimationFrame(draw);
    }
    slider.addEventListener("input", () => { if (reduce) draw(0); });
    requestAnimationFrame(draw);
  })();

  /* ---------------- comparison video player ---------------- */
  (function () {
    const v = $("bwm-video"); if (!v) return;
    const ALL = [["pusht", "PushT"], ["tworoom", "TwoRoom 100/150"], ["cube", "Cube"], ["puzzle", "Puzzle 3×3"], ["reacher", "Reacher"], ["drawer", "DrawerCleanup"]];
    let TASKS = ALL;
    const NOTES = {
      pusht: "Push the grey T onto the green target pose (50-step budget).",
      tworoom: "Steer the red dot through the doorway to the goal at 4× the training horizon (150-step budget). The released LeWM drops to 11% here.",
      cube: "OGBench single-cube pick-and-place with a UR5 arm (50-step budget).",
      puzzle: "Lights-Out 3×3: each press toggles its neighbours. Buddha WM's widest margin over every baseline.",
      reacher: "DM-Control Reacher: bring the fingertip onto the target.",
      drawer: "Bimanual DrawerCleanup with 22-D actions (100-step budget), the hardest setting for every method. The released LeWAM checkpoints solve 2% of this split once the hint is removed; retrained without it they reach 35–59%.",
    };
    const NAMES = { buddha: "Buddha WM", lewam_plan: "Fu's LeWAM Plan", lewam_policy: "Fu's LeWAM Policy", lewm: "LeWM" };
    const chips = $("bwm-chips"), note = $("bwm-vnote"), e0 = $("bwm-ep0"), e1 = $("bwm-ep1"), sp = $("bwm-speed");
    let META = [], task = "pusht", ep = 0, rate = 1;
    function load() {
      const m = META.find((x) => x.file === `compare_${task}_${ep}.mp4`); if (!m) return;
      v.poster = `${BASE}/videos/${m.poster}`; v.src = `${BASE}/videos/${m.file}`; v.playbackRate = rate; v.play().catch(() => {});
      const chip = (ok, name, steps) => `<span class="bwm-chip ${ok ? "ok" : "no"}">${ok ? "✓" : "✗"} ${name} · ${ok ? "solved in " + steps + " steps" : "failed"}</span>`;
      chips.innerHTML = Object.entries(m.result).map(([k, r]) => chip(r.success, NAMES[k], r.steps)).join("");
      note.textContent = `${NOTES[task]} Held-out episode #${m.episode_id}, seed 42.`;
      e0.setAttribute("aria-pressed", ep === 0); e1.setAttribute("aria-pressed", ep === 1);
      if (gal) gal.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.task === task));
    }
    function selectTask(k) { task = k; ep = 0; const tb = [...document.querySelectorAll("#bwm-task-tabs .bwm-tab")]; tb.forEach((b, i) => b.setAttribute("aria-selected", TASKS[i][0] === k)); load(); }
    e0.onclick = () => { ep = 0; load(); }; e1.onclick = () => { ep = 1; load(); };
    sp.onclick = () => { rate = rate === 1 ? 0.5 : rate === 0.5 ? 2 : 1; sp.textContent = rate + "×"; v.playbackRate = rate; };
    const gal = $("bwm-gallery");
    fetch(`${BASE}/videos/compare_meta.json`).then((r) => r.json()).then((j) => {
      META = j; TASKS = ALL.filter(([k]) => META.some((x) => x.task === k));
      if (gal) gal.innerHTML = TASKS.map(([k, l]) => `<button type="button" data-task="${k}" aria-pressed="false"><img src="${BASE}/videos/compare_${k}_0.jpg" alt="${l} comparison" loading="lazy"><span>${l}</span></button>`).join("");
      if (gal) gal.querySelectorAll("button").forEach((b) => (b.onclick = () => { selectTask(b.dataset.task); $("bwm-video").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }));
      makeTabs("bwm-task-tabs", TASKS.map(([k, l]) => ({ label: l, k })), (it) => { task = it.k; ep = 0; load(); });
    });
  })();

  /* ---------------- encoder visual focus video player ---------------- */
  (function () {
    const v = $("bwm-focus-video"); if (!v) return;
    const NOTES = {
      cube: "Buddha WM surgically tracks only the red cube and purple gripper across approach, grasp, lift, and release (50.9% occlusion mass, 2.17× enrichment — #1 of all 4 models), while LeWM/LeWAM leak onto the floor and DINO-WM stares at the static upper arm.",
      tworoom: "Using the exact same ViT-Tiny as LeWM, Buddha WM eliminates room-wide floor noise and locks onto the red agent and doorway (20.2× Last-CLS enrichment, 65.8% mass on a 3.3% dot).",
      drawer: "22-DoF bimanual manipulation: Buddha WM shifts its causal spotlight dynamically from the wooden drawer handle → handle + fingers + mug → mug inside the drawer (2.47× occlusion, 3.80× Jacobian), while Fu's LeWAM spikes on the empty white tabletop.",
      puzzle: "Buddha WM completely ignores the shiny upper cylindrical robot forearm (where DINO-WM concentrates) and tracks each pressed button and gripper contact point directly.",
      pusht: "In Native Attention (click button above), LeWM ignores the static green target T while Buddha WM binds both the green target T and the moving grey block + blue agent.",
      reacher: "Buddha WM pinpoints the shoulder pivot and elbow hinge — the exact two actuated joints — instead of leaking onto off-arm background blobs (LeWM) or tracing static rod pixels (DINO-WM).",
    };
    const NAMES = { buddhawm: "Buddha WM", lewm: "LeWM", lewam: "Fu's LeWAM", dinowm: "DINO-WM" };
    const chips = $("bwm-focus-chips"), note = $("bwm-focus-note");
    const bOcc = $("bwm-focus-occ"), bAttn = $("bwm-focus-attn"), sp = $("bwm-focus-speed"), gal = $("bwm-focus-gallery");
    let META = [], task = "cube", mode = "occ", rate = 1;
    function load() {
      const m = META.find((x) => x.task === task); if (!m) return;
      const clip = m[mode];
      v.poster = `${BASE}/videos/${clip.poster}`; v.src = `${BASE}/videos/${clip.file}`; v.playbackRate = rate; v.play().catch(() => {});
      const vals = m.models.map((k) => {
        const mt = m.metrics[k];
        if (mode === "occ") return [k, mt.occ_enr, `${mt.occ_enr.toFixed(2)}× fg (${mt.occ_fg.toFixed(1)}%)`];
        if (mt.cls_enr !== null && mt.cls_enr !== undefined) return [k, mt.cls_enr, `${mt.cls_enr.toFixed(2)}× Last-CLS`];
        return [k, -1, "32 Spatial-KP"];
      });
      const best = Math.max(...vals.map((x) => x[1]));
      chips.innerHTML = vals.map(([k, val, txt]) => `<span class="bwm-chip ${k === "buddhawm" && val >= best - 1e-6 ? "ok" : ""}">${NAMES[k]} · ${txt}</span>`).join("");
      note.textContent = `${NOTES[task]} Held-out episode #${m.episode_id} (${clip.frames} frames; enrichment averaged over 100 held-out frames/task).`;
      bOcc.setAttribute("aria-pressed", mode === "occ"); bAttn.setAttribute("aria-pressed", mode === "attn");
      if (gal) gal.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.task === task));
    }
    function selectTask(k) { task = k; const tb = [...document.querySelectorAll("#bwm-focus-tabs .bwm-tab")]; tb.forEach((b, i) => b.setAttribute("aria-selected", META[i].task === k)); load(); }
    bOcc.onclick = () => { mode = "occ"; load(); }; bAttn.onclick = () => { mode = "attn"; load(); };
    sp.onclick = () => { rate = rate === 1 ? 0.5 : rate === 0.5 ? 2 : 1; sp.textContent = rate + "×"; v.playbackRate = rate; };
    fetch(`${BASE}/videos/focus_meta.json`).then((r) => r.json()).then((j) => {
      META = j;
      if (gal) gal.innerHTML = META.map((m) => `<button type="button" data-task="${m.task}" aria-pressed="false"><img src="${BASE}/videos/${m.occ.poster}" alt="${m.label} encoder focus" loading="lazy"><span>${m.label}</span></button>`).join("");
      if (gal) gal.querySelectorAll("button").forEach((b) => (b.onclick = () => { selectTask(b.dataset.task); $("bwm-focus-video").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }));
      makeTabs("bwm-focus-tabs", META.map((m) => ({ label: m.label, k: m.task })), (it) => { task = it.k; load(); });
    });
  })();

  /* ---------------- multi-env bars + table ---------------- */
  (function () {
    const svg = $("bwm-bars"); if (!svg) return;
    // column order of the paper's main table; hint: 0 = zero-hint, 1 = oracle remaining-horizon hint
    const M = [
      ["LeWM (CEM)", C.lewm, 0], ["Fu's LeWAM Policy", C.rose, 0], ["Fu's LeWAM Plan (BPTT)", C.lewam, 0], ["Hegde's LeWAM (steering)", C.hegde, 0],
      ["DINOv2 UWM", C.uwm, 0], ["DINOv2 Diffuser", C.diff, 0], ["Buddha WM", C.buddha, 0],
      ["Fu's LeWAM Plan + hint", C.lewam, 1], ["Buddha WM + hint", C.buddha, 1],
    ];
    // [benchmark, offset/budget, [mean SR %, population SD, seconds per 50 episodes] per method]
    const R = [
      ["PushT", "25/50", [[79.3, 7.4, 25.8], [77.3, 6.2, 6.8], [78.7, 6.8, 23.0], [59.3, 6.8, 15.5], [81.3, 5.7, 5.9], [88.7, 0.9, 6.2], [95.3, 2.5, 5.9], [83.3, 6.8, 13.6], [96.0, 1.6, 5.7]]],
      ["TwoRoom", "25/50", [[84.0, 4.3, 24.9], [94.7, 0.9, 4.8], [100.0, 0.0, 11.4], [94.0, 3.3, 12.8], [98.0, 0.0, 6.0], [100.0, 0.0, 3.6], [100.0, 0.0, 3.2], [99.3, 0.9, 9.0], [100.0, 0.0, 2.9]]],
      ["TwoRoom", "100/150", [[8.0, 1.6, 117.8], [96.7, 4.7, 13.6], [98.7, 1.9, 37.6], [93.3, 2.5, 36.1], [85.3, 6.8, 22.7], [93.3, 2.5, 11.3], [98.0, 2.8, 12.6], [98.7, 0.9, 87.1], [94.7, 2.5, 12.3]]],
      ["Cube", "25/50", [[40.7, 4.7, 58.8], [52.7, 1.9, 28.4], [54.7, 2.5, 45.2], [62.7, 4.7, 47.1], [98.0, 1.6, 27.0], [99.3, 0.9, 27.8], [100.0, 0.0, 30.3], [81.3, 6.2, 35.8], [100.0, 0.0, 32.3]]],
      ["Puzzle 3×3", "25/50", [[16.0, 1.6, 42.3], [39.3, 7.4, 13.6], [46.0, 4.3, 29.4], [64.7, 5.0, 22.4], [70.7, 7.7, 9.6], [80.7, 7.4, 14.6], [96.0, 4.3, 8.3], [52.7, 5.0, 18.0], [96.0, 4.3, 8.2]]],
      ["Reacher", "25/50", [[76.7, 0.9, 35.1], [24.7, 6.2, 13.4], [24.0, 6.5, 30.1], [97.3, 2.5, 16.1], [64.0, 4.9, 6.9], [83.3, 6.6, 8.7], [99.3, 0.9, 7.7], [98.0, 1.6, 14.4], [99.3, 0.9, 5.6]]],
      ["DrawerCleanup", "50/100", [[6.7, 3.4, 417.6], [58.7, 0.9, 341.7], [35.3, 5.2, 389.1], [14.7, 3.4, 419.3], [41.3, 1.9, 304.9], [50.7, 5.0, 284.5], [47.3, 0.9, 313.9], [56.7, 4.7, 369.3], [61.3, 6.6, 305.6]]],
      ["Mean", "7 settings", [[44.5, null, 103.2], [63.4, null, 60.3], [62.5, null, 80.8], [69.4, null, 81.3], [76.9, null, 54.7], [85.1, null, 51.0], [90.8, null, 54.6], [81.4, null, 78.2], [92.5, null, 53.2]]],
    ];
    const NZ = 7; // the first seven columns are zero-hint
    const tb = $("bwm-res-table");
    if (tb) tb.innerHTML = R.map(([n, o, vals], ri) => {
      const mx = Math.max(...vals.slice(0, NZ).map((v) => v[0])), mean = ri === R.length - 1;
      return `<tr class="${mean ? "mean" : ""}"><td>${n} <small>${o}</small></td>` + vals.map(([s, sd, t], j) => `<td class="${j < NZ && s === mx ? "best" : ""}${j === NZ ? " sep" : ""}">${s.toFixed(1)}${sd === null ? "" : `<small class="sd">±${sd.toFixed(1)}</small>`}<small>${t.toFixed(1)}s</small></td>`).join("") + "</tr>";
    }).join("");
    let shown = reduce, hint = 0;
    const draw = () => {
    svg.innerHTML = "";
    const cols = M.map((mm, j) => j).filter((j) => M[j][2] === hint);
    legend("bwm-bar-legend", cols.map((j) => [M[j][0], M[j][1]]));
    const bh = hint ? 16 : 10, gap = 2, gh = cols.length * (bh + gap) + 18, VH = R.length * gh + 34;
    const VW = fitW(svg, 300, 900), narrow = VW < 520; svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
    const m = { l: narrow ? 112 : 136, r: 50, t: 10 }, w = VW - m.l - m.r, x = (v) => m.l + (v / 100) * w;
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: x(v), x2: x(v), y1: m.t, y2: m.t + R.length * gh - 8, class: "gridl" }, svg); el("text", { x: x(v), y: m.t + R.length * gh + 10, "text-anchor": "middle" }, svg).textContent = v + "%"; }
    R.forEach(([n, o, vals], i) => {
      const y0 = m.t + i * gh, mid = y0 + (cols.length * (bh + gap)) / 2, mean = i === R.length - 1;
      if (mean) el("line", { x1: 0, x2: VW, y1: y0 - 9, y2: y0 - 9, class: "axis" }, svg);
      const t1 = el("text", { x: m.l - 12, y: mid - 2, "text-anchor": "end" }, svg); t1.textContent = n; t1.style.fill = C.ink; t1.style.fontWeight = 700; t1.style.fontSize = narrow ? "12px" : "13px";
      el("text", { x: m.l - 12, y: mid + 14, "text-anchor": "end" }, svg).textContent = o;
      cols.forEach((j, k) => {
        const [s, sd, t] = vals[j], isB = M[j][0].startsWith("Buddha"), g = el("g", {}, svg), yy = y0 + k * (bh + gap), wd = Math.max(2, x(s) - m.l);
        const r = el("rect", { x: m.l, y: yy, width: shown ? wd : 0, height: bh, rx: 3, fill: M[j][1] }, g); r.dataset.w = wd;
        if (isB || hint) { const lt = el("text", { x: x(s) + 6, y: yy + bh / 2 + 4 }, g); lt.textContent = s.toFixed(1) + "%"; lt.style.fill = isB ? C.ink : C.ink2; lt.style.fontWeight = isB ? 800 : 500; if (!hint) lt.style.fontSize = "11px"; }
        el("rect", { x: m.l, y: yy - 1, width: w, height: bh + 2, fill: "transparent" }, g);
        hover(g, `<b>${M[j][0]}</b><br>${n} ${o}: ${s.toFixed(1)}%${sd === null ? "" : " ± " + sd.toFixed(1)}<br>${t.toFixed(1)}s per 50 episodes${mean ? " (mean)" : ""}`);
      });
    });
    };
    makeTabs("bwm-bars-tabs", [{ label: "Zero-hint", k: 0 }, { label: "Oracle hint", k: 1 }], (it) => { hint = it.k; draw(); });
    if (!$("bwm-bars-tabs")) draw();
    redraws.push(draw);
    onVisible(svg, () => { shown = true; svg.querySelectorAll("rect[data-w]").forEach((r, i) => { r.style.transition = `width .9s ${i * 14}ms cubic-bezier(.2,.7,.2,1)`; r.setAttribute("width", r.dataset.w); }); }, 0.1);
  })();

  /* ---------------- OOD horizon lines ---------------- */
  (function () {
    // name, colour, short end label, narrow end label, dashed
    const S = [["Official LeWM (CEM)", C.lewm, "LeWM", "LeWM"], ["Fu's LeWAM Policy", C.rose, "LeWAM Policy", "Policy"], ["Fu's LeWAM Plan (BPTT)", C.lewam, "LeWAM Plan", "Plan"],
      ["Buddha WM, Static RoPE", C.world, "Static RoPE", "Static", true], ["Buddha WM", C.buddha, "Buddha WM", "Buddha"]];
    legend("bwm-ood-legend", S.map(([n, c]) => [n, c]));
    // series: [index into S, success per horizon]
    function line(id, xs, xl, series, instant) {
      const svg = $(id); if (!svg) return;
      svg.innerHTML = "";
      const VW = fitW(svg, 280, 560), narrow = VW < 420; svg.setAttribute("viewBox", `0 0 ${VW} 320`);
      const m = { l: 40, r: narrow ? 84 : 124, t: 14, b: 36 }, w = VW - m.l - m.r, h = 320 - m.t - m.b;
      const x = (v) => m.l + ((v - xs[0]) / (xs[xs.length - 1] - xs[0])) * w, y = (v) => m.t + h - (v / 100) * h;
      for (let v = 0; v <= 100; v += 25) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
      xs.forEach((v, i) => (el("text", { x: x(v), y: m.t + h + 18, "text-anchor": "middle" }, svg).textContent = xl[i]));
      el("text", { x: m.l + w / 2, y: 318, "text-anchor": "middle" }, svg).textContent = "goal horizon (× training)";
      const ends = [];
      series.forEach(([si, ys]) => {
        const [name, col, short, tiny, dashed] = S[si], isB = name === "Buddha WM";
        const p = el("path", { d: ys.map((v, i) => (i ? "L" : "M") + x(xs[i]) + " " + y(v)).join(" "), fill: "none", stroke: col, "stroke-width": isB ? 3 : 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
        if (dashed) p.setAttribute("stroke-dasharray", "2 5");
        else if (!reduce && !instant) { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)"; p.dataset.anim = 1; }
        ys.forEach((v, i) => { const g = el("g", {}, svg); el("circle", { cx: x(xs[i]), cy: y(v), r: isB ? 5 : 4, fill: col, stroke: "#fff", "stroke-width": 2 }, g); el("circle", { cx: x(xs[i]), cy: y(v), r: 12, fill: "transparent" }, g); hover(g, `<b>${name}</b><br>${xl[i]} horizon: ${v.toFixed(1)}%`); });
        ends.push({ y: y(ys[ys.length - 1]), v: ys[ys.length - 1], n: narrow ? tiny : short, isB });
      });
      ends.sort((a, b) => a.y - b.y); for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
      ends.forEach((e) => { const t = el("text", { x: m.l + w + 8, y: e.y + 4 }, svg); t.textContent = e.v.toFixed(1) + "% " + e.n; t.style.fill = e.isB ? C.ink : C.ink2; t.style.fontWeight = e.isB ? 800 : 400; t.style.fontSize = "11px"; });
      onVisible(svg, () => svg.querySelectorAll("path[data-anim]").forEach((p) => (p.style.strokeDashoffset = 0)), 0.3);
    }
    const drawAll = (instant) => {
      line("bwm-ood-pusht", [0.4, 1.0, 1.6, 2.4], ["0.4×", "1.0×", "1.6×", "2.4×"], [[0, [82.0, 88.0, 61.3, 28.0]], [1, [90.0, 58.7, 34.7, 14.0]], [2, [96.7, 79.3, 70.0, 41.3]], [4, [96.7, 95.3, 82.0, 50.0]]], instant);
      line("bwm-ood-two", [1, 2, 3, 4], ["1×", "2×", "3×", "4×"], [[0, [90.7, 52.0, 33.3, 11.3]], [1, [98.0, 92.0, 80.7, 79.3]], [2, [99.3, 98.0, 96.0, 95.3]], [3, [100.0, 98.7, 95.3, 90.7]], [4, [100.0, 100.0, 99.3, 98.0]]], instant);
    };
    drawAll(false); redraws.push(() => drawAll(true));
  })();

  /* ---------------- BibTeX copy ---------------- */
  const cb = $("bwm-copy");
  if (cb) cb.onclick = async () => {
    const pre = $("bwm-bibtex");
    try { await navigator.clipboard.writeText(pre.textContent); cb.textContent = "Copied"; }
    catch (e) { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); cb.textContent = "Selected"; }
    setTimeout(() => (cb.textContent = "Copy"), 1600);
  };
})();
