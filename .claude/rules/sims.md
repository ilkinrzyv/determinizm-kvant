---
paths: ["sims/**"]
---
# sims/ contract

- One tool per file `sims/<name>.js`, ES module, no dependencies: `export default function mount(el, opts)`
  draws into `el` and returns `{ destroy() }`. `opts` = the `key: value` lines of the ```` ```sim <name> ```` block.
- Canvas 2D or inline SVG. Respect `devicePixelRatio`, resize with `ResizeObserver`, pause `requestAnimationFrame`
  when off-screen (`IntersectionObserver`) and under `prefers-reduced-motion` (show the end state + a play button).
- Colours only from CSS variables (`getComputedStyle(el).getPropertyValue('--laplas')` etc.) so light/dark work.
- Visual grammar: deterministic quantities (ψ, trajectories, laws) are thin `--laplas` lines; outcomes of
  measurements / chance are `--born` dots. A tool shows both layers when the physics has both.
- Labels and numbers in `--font-label` (the text face; `theme().mono` reads it); Azerbaijani labels, sentence case;
  decimal comma (2,83).
- Randomness through a small seeded PRNG (mulberry32) so tests are reproducible; a "yenidən" button reseeds.
- Every tool must reproduce the numbers its section states; note the check in a comment at the top.
- Build with `sims/lib/core.js` (`mulberry32`, `fmt`/`fmtInt`, `theme`, `fit`, `h`, `lifecycle`, `rk4`) and
  `sims/lib/ui.js` (`frame`, `button`, `segmented`, `slider`, `stat`); also `lib/quad.js` (2×2 maps) and `lib/proj3d.js`
  (3D camera, `stroke3d`, drag to turn); do not re-implement them. No DOM access at
  import time: export the model (pure functions) so `build/test/physics.test.mjs` can import it in Node.
- `frame()` takes question / legend / result and either steps (older tools) or the reader-first guide (header of
  `lib/ui.js`); the last test enforces it. Control names in steps as «Label» + "düyməsini basın", no suffix after », no
  "sağda/solda".
- Reader-first guide (owner's decision 2026-12-07; the reader is a philosopher, not a physicist: never ask them to
  predict or compute). All 38 tools use it (2026-12-07); `steps` stays only as a fallback in `frame()`.
  Interpretation lenses (step 6): `ekvivalentlik` is the lens tool (same histogram, three explanations, 6.9);
  `pisik`, `retro`, `demon-taleyi`, `tezlik`, `qeyri-mueyyenlik` switch between readings the same way.
  - `view`: ONE switch between 2–6 philosophically different situations (buttons wrap), each with one sentence of what changes
    (e.g. lokal model / kvant cütləri / superdeterminizm). Experiments with a time course set `story` (seconds per
    situation): opened, the tool plays the situations in turn; a tool that moves passes `onplay` and gets «Dayan»
    (`ui.view.pause()` / `play()` from its own controls); paused or reduced motion, a switch shows its end state at
    once. A tool whose content is its own selection (a stepper, a grid, cells to click) keeps it and has no switch.
  - `ask`: 2–4 philosopher's questions; each answer is an exact sentence of the dissertation with its section
    (`"3.4"`, `"3"` for a step's opening), never new text; the test checks it against `book/`. `onmark(mark)` washes the
    part of the figure the question is about (`ring()` in `core.js`, tone l / b).
  - `ui.more` («Ətraflı», folded): sliders, counters, tables, extra readouts. `ui.readout` keeps at most the
    prediction / measured pair. Canvas labels 12–13 px at least.
- Closed by default (`frame()`, all screens): a tool is a card (tag, title, «Aləti aç», the question). «Aləti aç» or
  a click on the card opens it over the whole window («Bağla ×», Escape, Back close it; Tab goes round inside it): visual + controls + readouts
  first, guide/legend/result beside them (≥ 900 px) or under them. While closed the tool is laid out out of sight, so
  it mounts and draws at its real size; `lifecycle` animates only while `.sim-body` is in view. Open, canvases of
  ≥ 100 px share the window height (never under 60% of their own) and redraw on `simresize`; on phones (≤ 640 px) the
  steps fold and the controls dock to the screen bottom (≤ 36% of its height, more than one control, after the body).
  A tool needs nothing of its own for this. Never set `touch-action:none`: a swipe on a visual must scroll; a
  drag-to-turn canvas uses `pan-y` (`dragView` does it) and changes state only on a sideways drag or a tap. A filter
  tool with a long body puts its filters above it (`cedvel.js`).
- Add a test for the section's numbers, register the tool in `sims/index.html` (`SIMS`), mark it ✓ in
  `design/aletler.md`; check it in the gallery (`?only=<name>` opens it; light, dark, 375 px wide: no horizontal scroll).

## lib API at a glance (read this instead of `lib/*.js`; if they differ, the source wins and this list is fixed)

- `frame(el, {title, tag, question, view, ask, onmark, legend, result, caption, wide = true, steps})` →
  `{body, controls, readout, more, cap, result, view}`. «…» in steps / legend / result renders as a control name.
  - `view = {options: [[value, label, sentence], …], value, onchange(v), story: seconds, onplay(running)}`; the
    returned `ui.view` = `{value, running, set(v), pause(), play()}` (null without `view`).
  - `ask = [[question, quote, where, mark], …]`, `onmark(mark | null)`; `legend = [[tone, text], …]`, tone
    `l` / `b` line or dot, `L` / `B` filled area, `i` grey line.
- `button(label, onclick, pressed?)` → `<button>`; `segmented([[v, label], …], value, onchange)` → `{el, set(v)}`;
  `slider(label, {min, max, step, value, unit, format}, oninput)` → `{el, input, set(v)}`;
  `stat(label, tone = "" | "l" | "b", hint)` → `{el, set(text)}`.
- core: `mulberry32(seed)` → `() => [0, 1)`; `fmt(x, d = 2)` (decimal comma, true minus, "—" if not finite);
  `fmtInt(n)` (space between thousands); `theme(el)` → `{paper, paper2, ink, ink2, ink3, rule, laplas, laplasSoft,
  born, bornSoft, mono, display}` (call on every draw); `fit(canvas)` → `{g, w, h}` (DPR-scaled 2D context, CSS px);
  `h(tag, attrs, ...kids)`; `lifecycle(root, draw, tick?)` → `{kick(), stop()}` (`tick(dt)` returns false = no
  redraw, "stop" = pause until `kick()`); `rk4(f, t, y, dt)`; `ring(g, theme, x, y, w, h, tone = "l")`;
  `reducedMotion()`; `css(el, name)`.
- `quad({cols, rows, label, pick})` → `{el, cells, select(i)}` (2×2 map, cells row-major); proj3d:
  `camera(yaw, pitch)`, `project(cam, [x, y, z], scale, cx, cy)` → `[sx, sy, depth]`,
  `stroke3d(g, pts, {color, width, back, dash})`, `circle3d(f, n)`, `dragView(cv, cam, onchange)`.
- Smallest complete example to copy from: `sims/born.js` (frame, ask, more, readout, lifecycle; 122 lines).
