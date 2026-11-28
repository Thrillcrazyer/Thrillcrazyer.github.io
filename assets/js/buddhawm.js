/* Buddha WM project page interactions. Vanilla JS, no dependencies. */
(function () {
  "use strict";
  const BASE = (document.querySelector("[data-bwm-base]") || {}).dataset?.bwmBase || "/images/BuddhaWM";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const C = {
    buddha: css("--bwm-saffron"), lewam: css("--bwm-lewam"), lewm: css("--bwm-lewm"), rose: css("--bwm-rose"),
    world: css("--bwm-world"), ink: css("--bwm-ink"), ink2: css("--bwm-ink-2"), line: css("--bwm-line"), muted: css("--bwm-muted"),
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
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    addEventListener("resize", size); size();
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(cv);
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
      const dt = Math.min(50, now - (last || now)); last = now;
      ctx.clearRect(0, 0, W, H);
      const top = H * 0.14, mid = H * 0.56, R = Math.min(W, H) * 1.15, goal = [W * 0.86, mid - H * 0.06];

      /* ===== Platonic: light, form, shadow, fixed latent, CEM fan ===== */
      const pa = 1 - m;
      if (pa > 0.01) {
        ctx.save(); ctx.globalAlpha = pa;
        const fx = W * 0.06, fy = mid + H * 0.12, fl = 1 + 0.05 * Math.sin(now * 0.004);
        const ix = W * 0.16, iy = mid - H * 0.02, wallX = W * 0.27;
        ctx.fillStyle = `rgba(${INK},.035)`; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(wallX, top - H * 0.02); ctx.lineTo(wallX, H * 0.9); ctx.closePath(); ctx.fill();
        glow(fx, fy, R * 0.16 * fl, INK, 0.08);
        ctx.fillStyle = "#fff"; ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(fx, fy, 7, 0, 7); ctx.fill(); ctx.stroke();
        for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + now * 0.0004; ctx.beginPath(); ctx.moveTo(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11); ctx.lineTo(fx + Math.cos(a) * 15, fy + Math.sin(a) * 15); ctx.stroke(); }
        label("light", fx, fy + 32);
        ctx.fillStyle = "#eef0f5"; ctx.strokeStyle = "#dde1ea"; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(wallX, top - H * 0.04, W * 0.055, H * 0.76, 6); ctx.fill(); ctx.stroke();
        tShape(ix, iy, R * 0.045, 0.25); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 1.6; ctx.stroke();
        tShape(wallX + W * 0.028, iy - H * 0.04, R * 0.068 * fl, 0.25); ctx.fillStyle = `rgba(${INK},.82)`; ctx.fill();
        label("ideal form", ix, iy - R * 0.1, `rgb(${INK})`, 600); label("pixels = shadows", wallX + W * 0.028, H * 0.89);
        const wx = W * 0.43, wy = mid;
        ctx.strokeStyle = `rgba(${INK},.35)`; ctx.lineWidth = 1.4; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.moveTo(wallX + W * 0.065, wy); ctx.lineTo(wx - 24, wy); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = `rgba(${INK},.5)`; ctx.beginPath(); ctx.moveTo(wx - 22, wy); ctx.lineTo(wx - 31, wy - 5); ctx.lineTo(wx - 31, wy + 5); ctx.fill();
        label("encode", (wallX + wx) / 2 + W * 0.025, wy - 10);
        if (now - fanT0 > 3600 || !fan.length) resample(now);
        const prog = reduce ? 1 : Math.min(1, (now - fanT0) / 2200), L = Math.hypot(goal[0] - wx, goal[1] - wy), ang = Math.atan2(goal[1] - wy, goal[0] - wx);
        let hits = 0;
        fan.forEach((pts) => {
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
        node(wx, wy, 13, BLUE, "dash");
        ctx.font = `italic 700 ${fs() + 3}px "Inter Tight", Inter, sans-serif`; ctx.fillStyle = `rgb(${BLUE})`; ctx.textAlign = "center"; ctx.fillText("W", wx, wy + 5);
        label("fixed latent Wₜ", wx, wy + 42, `rgb(${BLUE})`, 600);
        ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(goal[0], goal[1], R * 0.05, 0, 7); ctx.stroke();
        label("goal", goal[0], goal[1] - R * 0.07, `rgb(${INK})`, 600);
        label(prog >= 1 ? `CEM search · ${hits}/${fan.length} rollouts reach the goal` : "CEM search · errors compound step by step", W * 0.66, H * 0.93);
        ctx.restore();
      }

      /* ===== Buddha WM: pinned bridge denoised jointly ===== */
      const ba = m;
      if (ba > 0.01) {
        ctx.save(); ctx.globalAlpha = ba;
        const p0 = [W * 0.1, mid + H * 0.06], cp = [W * 0.5, mid - H * 0.5];
        const bez = (u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * cp[0] + u * u * goal[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * cp[1] + u * u * goal[1]];
        const cyc = reduce ? 1 : (now % 5200) / 5200, s = cyc < 0.55 ? 1 - ease(cyc / 0.55) : 0, tau = 1 - s;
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
        if (s === 0 && !reduce) {
          const u = Math.min(1, (cyc - 0.55) / 0.4), k = u * (N_NODES - 1), i = Math.min(N_NODES - 2, Math.floor(k)), f = k - i;
          glow(nodes[i].x + (nodes[i + 1].x - nodes[i].x) * f, nodes[i].y + (nodes[i + 1].y - nodes[i].y) * f, 22, AMB, 0.35);
        }
        let phase = 0;
        nodes.forEach((n, i) => {
          const r = n.w ? 10 : 7, rgb = n.w ? BLUE : AMB, pinned = i === 0 || i === N_NODES - 1;
          node(n.x, n.y, r, rgb, pinned ? "solid" : null);
          if (!n.w) phase += 0.5 + 0.35 * Math.sin(i);
          const th = phase + (reduce ? 0 : now * 0.0012);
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
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(rows.wm);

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
    if (reduce) { render(CYCLE - 1); return; }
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

  /* ---------------- P1: rank vs control scatter ---------------- */
  const PARADOX = {
    "PushT": [["LeWM", 92.5, 0.93, 89.3], ["LeWAM", 42.7, 0.919, 82.7], ["DINO-WM", 27.3, 0.832, 77.6], ["Buddha WM", 10.8, 0.725, 95.3]],
    "TwoRoom": [["LeWM", 90.7, 0.987, 11.3], ["LeWAM", 25.6, 0.997, 95.3], ["DINO-WM", 8.8, 0.998, 99.4], ["Buddha WM", 9.4, 0.693, 98.0]],
    "Reacher": [["LeWM", 78.0, 0.998, 88.0], ["LeWAM", 37.2, 0.997, 88.7], ["DINO-WM", 26.5, 0.923, 76.6], ["Buddha WM", 9.8, 0.574, 99.3]],
    "Cube": [["LeWM", 104.5, 0.974, 55.3], ["LeWAM", 47.0, 0.992, 92.7], ["DINO-WM", 34.6, 0.902, 62.7], ["Buddha WM", 9.8, 0.867, 100.0]],
    "Puzzle 3×3": [["LeWAM", 47.5, 0.329, 62.0], ["DINO-WM", 28.9, 0.462, 30.0], ["Buddha WM", 10.0, 0.589, 96.0]],
    "Drawer": [["LeWAM", 43.7, 0.685, 6.7], ["DINO-WM", 35.2, 0.614, 10.4], ["Buddha WM", 11.6, 0.455, 46.7]],
  };
  const PCOL = { "LeWM": C.lewm, "LeWAM": C.lewam, "DINO-WM": C.rose, "Buddha WM": C.buddha };
  legend("bwm-scatter-legend", Object.entries(PCOL));
  let curEnv = "PushT";
  function drawScatter(env) {
    const svg = $("bwm-scatter"); if (!svg) return; svg.innerHTML = ""; curEnv = env;
    const VW = fitW(svg, 280, 560), VH = VW < 420 ? 290 : 330; svg.setAttribute("viewBox", `0 0 ${VW} ${VH}`);
    const m = { l: 46, r: 20, t: 16, b: 42 }, w = VW - m.l - m.r, h = VH - m.t - m.b;
    const x = (v) => m.l + (v / 110) * w, y = (v) => m.t + h - (v / 100) * h;
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
    for (let v = 0; v <= 100; v += 20) el("text", { x: x(v), y: m.t + h + 18, "text-anchor": "middle" }, svg).textContent = v;
    el("line", { x1: m.l, x2: m.l + w, y1: m.t + h, y2: m.t + h, class: "axis" }, svg);
    el("text", { x: m.l + w / 2, y: VH - 4, "text-anchor": "middle" }, svg).textContent = VW < 420 ? "Effective rank →" : "Effective rank (lower = more compact) →";
    el("text", { x: 12, y: m.t + h / 2, "text-anchor": "middle", transform: `rotate(-90 12 ${m.t + h / 2})` }, svg).textContent = "Zero-hint success (%)";
    for (const [n, r, r2, sr] of PARADOX[env]) {
      const g = el("g", {}, svg), isB = n === "Buddha WM", cx = x(r), cy = y(sr);
      if (isB) { const halo = el("circle", { cx, cy, r: 16, fill: C.buddha, opacity: 0.18 }, g); if (!reduce) el("animate", { attributeName: "r", values: "11;21;11", dur: "2.4s", repeatCount: "indefinite" }, halo); }
      el("circle", { cx, cy, r: isB ? 8 : 6.5, fill: PCOL[n], stroke: "#fff", "stroke-width": 2 }, g);
      const right = r > 85 || (VW < 420 && r > 60), lab = el("text", { x: cx + (right ? -12 : 12), y: cy + 4, "text-anchor": right ? "end" : "start" }, g);
      lab.textContent = n; lab.style.fill = C.ink; lab.style.fontWeight = isB ? 800 : 500;
      el("circle", { cx, cy, r: 18, fill: "transparent" }, g);
      hover(g, `<b>${n}</b> · ${env}<br>Effective rank ${r}<br>Linear-probe R² ${r2.toFixed(3)}<br>Zero-hint SR ${sr}%`);
    }
  }
  makeTabs("bwm-env-tabs", Object.keys(PARADOX).map((k) => ({ label: k, k })), (it) => drawScatter(it.k));
  redraws.push(() => drawScatter(curEnv));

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
    const TASKS = [["pusht", "PushT"], ["tworoom", "TwoRoom 100/150"], ["cube", "Cube"], ["puzzle", "Puzzle 3×3"], ["reacher", "Reacher"], ["drawer", "DrawerCleanup"]];
    const NOTES = {
      pusht: "Push the grey T onto the green target pose (50-step budget).",
      tworoom: "Steer the red dot through the doorway to the goal at 4× the training horizon (150-step budget). LeWM drops to 11% here.",
      cube: "OGBench single-cube pick-and-place with a UR5 arm (50-step budget).",
      puzzle: "Lights-Out 3×3: each press toggles its neighbours. The hardest task in the LeWAM benchmark.",
      reacher: "DM-Control Reacher: bring the fingertip onto the target.",
      drawer: "Bimanual DrawerCleanup with 22-D actions (100-step budget). Without the horizon hint LeWAM drops to 5–7%.",
    };
    const NAMES = { buddha: "Buddha WM", lewam_plan: "LeWAM Plan", lewam_policy: "LeWAM Policy", lewm: "LeWM" };
    const chips = $("bwm-chips"), note = $("bwm-vnote"), e0 = $("bwm-ep0"), e1 = $("bwm-ep1"), sp = $("bwm-speed");
    let META = [], task = "pusht", ep = 0, rate = 1;
    function load() {
      const m = META.find((x) => x.file === `compare_${task}_${ep}.mp4`); if (!m) return;
      v.poster = `${BASE}/videos/${m.poster}`; v.src = `${BASE}/videos/${m.file}`; v.playbackRate = rate; v.play().catch(() => {});
      chips.innerHTML = Object.entries(m.result).map(([k, r]) => `<span class="bwm-chip ${r.success ? "ok" : "no"}">${r.success ? "✓" : "✗"} ${NAMES[k]} · ${r.success ? "solved in " + r.steps + " steps" : "failed"}</span>`).join("");
      note.textContent = `${NOTES[task]} Held-out episode #${m.episode_id}, seed 42.`;
      e0.setAttribute("aria-pressed", ep === 0); e1.setAttribute("aria-pressed", ep === 1);
      document.querySelectorAll(".bwm-gallery button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.task === task));
    }
    function selectTask(k) { task = k; ep = 0; const tb = [...document.querySelectorAll("#bwm-task-tabs .bwm-tab")]; tb.forEach((b, i) => b.setAttribute("aria-selected", TASKS[i][0] === k)); load(); }
    e0.onclick = () => { ep = 0; load(); }; e1.onclick = () => { ep = 1; load(); };
    sp.onclick = () => { rate = rate === 1 ? 0.5 : rate === 0.5 ? 2 : 1; sp.textContent = rate + "×"; v.playbackRate = rate; };
    const gal = $("bwm-gallery");
    if (gal) gal.innerHTML = TASKS.map(([k, l]) => `<button type="button" data-task="${k}" aria-pressed="false"><img src="${BASE}/videos/compare_${k}_0.jpg" alt="${l} comparison" loading="lazy"><span>${l}</span></button>`).join("");
    if (gal) gal.querySelectorAll("button").forEach((b) => (b.onclick = () => { selectTask(b.dataset.task); $("bwm-video").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }));
    fetch(`${BASE}/videos/compare_meta.json`).then((r) => r.json()).then((j) => { META = j; makeTabs("bwm-task-tabs", TASKS.map(([k, l]) => ({ label: l, k })), (it) => { task = it.k; ep = 0; load(); }); });
  })();

  /* ---------------- multi-env bars + table ---------------- */
  (function () {
    const svg = $("bwm-bars"); if (!svg) return;
    const M = [["LeWM (CEM)", C.lewm], ["LeWAM Policy", C.rose], ["LeWAM Plan (BPTT)", C.lewam], ["Buddha WM", C.buddha]];
    const R = [
      ["PushT", "25/50", [[89.3, "26.2s"], [58.0, "5.1s"], [82.7, "17.7s"], [95.3, "5.9s"]]],
      ["TwoRoom", "25/50", [[90.7, "22.4s"], [98.0, "3.2s"], [99.3, "11.9s"], [100.0, "3.2s"]]],
      ["TwoRoom", "100/150", [[11.3, "112.6s"], [79.3, "11.0s"], [95.3, "100.8s"], [98.0, "12.6s"]]],
      ["Cube", "25/50", [[55.3, "57.5s"], [90.0, "30.4s"], [92.7, "38.2s"], [100.0, "30.3s"]]],
      ["Puzzle 3×3", "25/50", [[15.6, "†"], [63.3, "8.6s"], [62.0, "25.6s"], [96.0, "8.3s"]]],
      ["Reacher", "25/50", [[88.0, "31.3s"], [91.3, "5.2s"], [88.7, "20.3s"], [99.3, "7.7s"]]],
      ["DrawerCleanup", "50/100", [[12.4, "†"], [5.3, "371.9s"], [6.7, "458.6s"], [46.7, "322.1s"]]],
    ];
    legend("bwm-bar-legend", M);
    const tb = $("bwm-res-table");
    if (tb) tb.innerHTML = R.map(([n, o, vals]) => { const mx = Math.max(...vals.map((v) => v[0])); return `<tr><td>${n} <small>${o}</small></td>` + vals.map(([s, t]) => `<td class="${s === mx ? "best" : ""}">${s.toFixed(1)}<small>${t === "†" ? "†" : "(" + t + ")"}</small></td>`).join("") + "</tr>"; }).join("");
    let shown = reduce;
    const draw = () => {
    svg.innerHTML = "";
    const VW = fitW(svg, 300, 900), narrow = VW < 520; svg.setAttribute("viewBox", `0 0 ${VW} 540`);
    const m = { l: narrow ? 100 : 130, r: 52, t: 10 }, w = VW - m.l - m.r, gh = 74, bh = 14, gap = 2, x = (v) => m.l + (v / 100) * w;
    for (let v = 0; v <= 100; v += 25) { el("line", { x1: x(v), x2: x(v), y1: m.t, y2: m.t + R.length * gh - 10, class: "gridl" }, svg); el("text", { x: x(v), y: m.t + R.length * gh + 8, "text-anchor": "middle" }, svg).textContent = v + "%"; }
    R.forEach(([n, o, vals], i) => {
      const y0 = m.t + i * gh;
      const t1 = el("text", { x: m.l - 12, y: y0 + 28, "text-anchor": "end" }, svg); t1.textContent = n; t1.style.fill = C.ink; t1.style.fontWeight = 700; t1.style.fontSize = "13px";
      el("text", { x: m.l - 12, y: y0 + 44, "text-anchor": "end" }, svg).textContent = o;
      vals.forEach(([s, t], j) => {
        const g = el("g", {}, svg), yy = y0 + j * (bh + gap), wd = Math.max(2, x(s) - m.l);
        const r = el("rect", { x: m.l, y: yy, width: shown ? wd : 0, height: bh, rx: 4, fill: M[j][1] }, g); r.dataset.w = wd;
        if (j === 3) { const lt = el("text", { x: x(s) + 6, y: yy + bh - 2 }, g); lt.textContent = s.toFixed(1) + "%"; lt.style.fill = C.ink; lt.style.fontWeight = 800; }
        el("rect", { x: m.l, y: yy - 1, width: w, height: bh + 2, fill: "transparent" }, g);
        hover(g, `<b>${M[j][0]}</b><br>${n} ${o}: ${s.toFixed(1)}%${t === "†" ? "<br>10-seed score from the LeWAM paper" : "<br>" + t + " per 50 episodes"}`);
      });
    });
    };
    draw(); redraws.push(draw);
    onVisible(svg, () => { shown = true; svg.querySelectorAll("rect[data-w]").forEach((r, i) => { r.style.transition = `width .9s ${i * 25}ms cubic-bezier(.2,.7,.2,1)`; r.setAttribute("width", r.dataset.w); }); }, 0.15);
  })();

  /* ---------------- OOD horizon lines ---------------- */
  (function () {
    const S = [["LeWM (CEM)", C.lewm], ["LeWAM Policy", C.rose], ["LeWAM Plan (BPTT)", C.lewam], ["Buddha WM", C.buddha]];
    legend("bwm-ood-legend", S);
    function line(id, xs, xl, series, instant) {
      const svg = $(id); if (!svg) return;
      svg.innerHTML = "";
      const VW = fitW(svg, 280, 560), narrow = VW < 420; svg.setAttribute("viewBox", `0 0 ${VW} 320`);
      const m = { l: 40, r: narrow ? 84 : 100, t: 14, b: 36 }, w = VW - m.l - m.r, h = 320 - m.t - m.b;
      const x = (v) => m.l + ((v - xs[0]) / (xs[xs.length - 1] - xs[0])) * w, y = (v) => m.t + h - (v / 100) * h;
      for (let v = 0; v <= 100; v += 25) { el("line", { x1: m.l, x2: m.l + w, y1: y(v), y2: y(v), class: "gridl" }, svg); el("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg).textContent = v; }
      xs.forEach((v, i) => (el("text", { x: x(v), y: m.t + h + 18, "text-anchor": "middle" }, svg).textContent = xl[i]));
      el("text", { x: m.l + w / 2, y: 318, "text-anchor": "middle" }, svg).textContent = "goal horizon (× training)";
      const ends = [];
      series.forEach((ys, si) => {
        const col = S[si][1], isB = si === 3;
        const p = el("path", { d: ys.map((v, i) => (i ? "L" : "M") + x(xs[i]) + " " + y(v)).join(" "), fill: "none", stroke: col, "stroke-width": isB ? 3 : 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
        if (!reduce && !instant) { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.style.transition = "stroke-dashoffset 1.6s cubic-bezier(.2,.7,.2,1)"; p.dataset.anim = 1; }
        ys.forEach((v, i) => { const g = el("g", {}, svg); el("circle", { cx: x(xs[i]), cy: y(v), r: isB ? 5 : 4, fill: col, stroke: "#fff", "stroke-width": 2 }, g); el("circle", { cx: x(xs[i]), cy: y(v), r: 12, fill: "transparent" }, g); hover(g, `<b>${S[si][0]}</b><br>${xl[i]} horizon: ${v}%`); });
        ends.push({ y: y(ys[ys.length - 1]), v: ys[ys.length - 1], n: narrow ? ["LeWM", "Policy", "Plan", "Buddha"][si] : S[si][0].split(" (")[0], isB });
      });
      ends.sort((a, b) => a.y - b.y); for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14;
      ends.forEach((e) => { const t = el("text", { x: m.l + w + 8, y: e.y + 4 }, svg); t.textContent = e.v + "% " + e.n; t.style.fill = e.isB ? C.ink : C.ink2; t.style.fontWeight = e.isB ? 800 : 400; t.style.fontSize = "11px"; });
      onVisible(svg, () => svg.querySelectorAll("path[data-anim]").forEach((p) => (p.style.strokeDashoffset = 0)), 0.3);
    }
    const drawAll = (instant) => {
      line("bwm-ood-pusht", [0.4, 1.0, 1.6, 2.4], ["0.4×", "1.0×", "1.6×", "2.4×"], [[82.0, 88.0, 61.3, 28.0], [90.0, 58.7, 34.7, 14.0], [96.7, 79.3, 70.0, 41.3], [96.7, 95.3, 82.0, 50.0]], instant);
      line("bwm-ood-two", [1, 2, 3, 4], ["1×", "2×", "3×", "4×"], [[90.7, 52.0, 33.3, 11.3], [98.0, 92.0, 80.7, 79.3], [99.3, 98.0, 96.0, 95.3], [100.0, 100.0, 99.3, 98.0]], instant);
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
