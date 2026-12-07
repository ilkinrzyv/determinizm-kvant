// Shared helpers for sims/*.js. No DOM access at import time (tests import the models in Node).

export function mulberry32(seed) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Decimal comma, as in the dissertation (2,83)
export const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d).replace(".", ",").replace("-", "−") : "—");

// Integers with a thin space between thousands (10 000), never a comma
export const fmtInt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");

export const css = (el, name) => getComputedStyle(el).getPropertyValue(name).trim();

// Colours and fonts from the design tokens, read fresh on every draw (light/dark)
export function theme(el) {
  const v = (n) => css(el, n);
  return {
    paper: v("--paper"), paper2: v("--paper-2"), ink: v("--ink"), ink2: v("--ink-2"), ink3: v("--ink-3"),
    rule: v("--rule"), laplas: v("--laplas"), laplasSoft: v("--laplas-soft"), born: v("--born"),
    bornSoft: v("--born-soft"), mono: v("--font-label"), display: v("--font-display"),
  };
}

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Size a canvas to its CSS box at device resolution; returns a 2D context in CSS pixels
export function fit(cv) {
  const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
  const w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const g = cv.getContext("2d");
  g.setTransform(d, 0, 0, d, 0, 0);
  return { g, w: r.width, h: r.height };
}

// Small DOM builder: h("button", {class: "x", onclick}, "text", child)
export function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "class") e.className = v;
    else if (k === "html") e.innerHTML = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) if (c != null) e.append(c);
  return e;
}

// Redraw on resize, on theme change and on "simresize" (ui.js resizes canvases inside the open, fixed figure);
// run an animation only while the visual is in view (a closed tool card hides its body, ui.js).
// Returns { kick(), stop() }. `tick(dt)` (optional) advances state: return false = no redraw,
// "stop" = pause the loop until kick().
export function lifecycle(root, draw, tick) {
  let raf = 0, visible = false, last = 0, dead = false;
  const ro = new ResizeObserver(() => draw());
  ro.observe(root);
  const mo = new MutationObserver(() => draw());
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onMq = () => draw();
  mq.addEventListener("change", onMq);
  root.addEventListener("simresize", onMq);
  const loop = (t) => {
    if (dead || !visible) { raf = 0; return; }
    const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
    last = t;
    const r = tick(dt);
    if (r === "stop") { raf = 0; return; }
    if (r !== false) draw();
    raf = requestAnimationFrame(loop);
  };
  const io = new IntersectionObserver((es) => {
    visible = es[0].isIntersecting;
    if (visible && tick && !raf && !reducedMotion()) { last = 0; raf = requestAnimationFrame(loop); }
  });
  io.observe(root.querySelector(".sim-body") || root);
  return {
    kick() { if (visible && tick && !raf) { last = 0; raf = requestAnimationFrame(loop); } },
    stop() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); mo.disconnect(); io.disconnect(); mq.removeEventListener("change", onMq); root.removeEventListener("simresize", onMq); },
  };
}

// RK4 step for y' = f(t, y), y an array
export function rk4(f, t, y, dt) {
  const add = (a, b, s) => a.map((v, i) => v + b[i] * s);
  const k1 = f(t, y), k2 = f(t + dt / 2, add(y, k1, dt / 2)), k3 = f(t + dt / 2, add(y, k2, dt / 2)), k4 = f(t + dt, add(y, k3, dt));
  return y.map((v, i) => v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

// A question's mark on a canvas (ui.js ask → onmark): the region it is about, washed in its layer's colour (tone "l"
// Laplas, "b" Born) inside a dashed ink outline
export function ring(g, t, x, y, w, hh, tone = "l") {
  g.save(); g.fillStyle = tone === "b" ? t.bornSoft : t.laplasSoft; g.strokeStyle = t.ink; g.lineWidth = 1.25; g.setLineDash([4, 3]);
  g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, hh, 6); else g.rect(x, y, w, hh); g.fill(); g.stroke(); g.restore();
}
