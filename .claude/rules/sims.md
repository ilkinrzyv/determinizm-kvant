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
- `frame()` takes question / steps / legend / result (header of `lib/ui.js`); the last test enforces it. Control names in
  steps as «Label» + "düyməsini basın", no suffix after », no "sağda/solda".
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
