// Wave view, lower layer: Re ψ as a ripple field (crest = Laplas blue, trough = grey, cancellation = bare paper),
// spreading from the source, through both slits, to the screen. The overlay (glow, lines, curve) is DalgaUst.tsx.
// Local seconds: emission 0,5 · slits ≈3,8 · screen ≈7,6 · field dimmed 10–16 · fade 21,6–23.
// The front moves faster than the crests (160 vs 64 px/s) so that the pattern builds in seconds: schematic timing.
import { useLayoutEffect, useMemo, useRef } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BAR_X, BOT, K, psi, SCR_X, SLITS, SRC_X, TOP, YC } from "./model";
import { clamp01, R, rgb } from "./reng";

export const FRONT = 160; // px/s
export const T0 = 0.5; // local second of emission
const WAVE_HZ = 2;
const X0 = 150; // field canvas: x X0…SCR_X, y TOP…BOT, half resolution
const S = 2;
const CW = (SCR_X - X0) / S;
const CH = (BOT - TOP) / S;

/** Distance the front travels to reach (x, y): straight from the source, or via the nearer slit. */
export const arrival = (x: number, y: number) =>
  x < BAR_X ? Math.hypot(x - SRC_X, y - YC) : BAR_X - SRC_X + Math.min(Math.hypot(x - BAR_X, y - SLITS[0]), Math.hypot(x - BAR_X, y - SLITS[1]));

let cache: { re: Float32Array; im: Float32Array; arr: Float32Array } | null = null;
function field() {
  if (cache) return cache;
  const re = new Float32Array(CW * CH);
  const im = new Float32Array(CW * CH);
  const arr = new Float32Array(CW * CH).fill(Infinity);
  for (let j = 0; j < CH; j++) {
    const y = TOP + S * j + S / 2;
    for (let i = 0; i < CW; i++) {
      const x = X0 + S * i + S / 2;
      const p = j * CW + i;
      if (x < BAR_X - 6) {
        const r = Math.hypot(x - SRC_X, y - YC);
        re[p] = Math.cos(K * r);
        im[p] = Math.sin(K * r);
        arr[p] = r;
      } else if (x > BAR_X + 6) {
        // normalised by |ψ₁| + |ψ₂|: full colour where the two waves agree, bare paper where they cancel
        const [a, b, c, d] = psi(x, y);
        const ref = Math.hypot(a, b) + Math.hypot(c, d) || 1;
        re[p] = (a + c) / ref;
        im[p] = (b + d) / ref;
        arr[p] = arrival(x, y);
      }
    }
  }
  cache = { re, im, arr };
  return cache;
}

type Props = {
  /** Closing scene: only the field, this faint, fading in from local second 12 (the field is built by then). */
  readonly faint?: number;
};

export const Dalga: React.FC<Props> = ({ faint }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ref = useRef<HTMLCanvasElement>(null);
  const img = useMemo(() => new ImageData(CW, CH), []);
  const fade = faint ? faint * interpolate(t, [12, 12.8], [0, 1], clamp01) : interpolate(t, [21.6, 23], [1, 0], clamp01);
  const dim = faint ? 1 : interpolate(t, [10, 10.6, 15.4, 16], [1, 0.5, 0.5, 1], clamp01);

  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    const { re, im, arr } = field();
    const ph = 2 * Math.PI * WAVE_HZ * t;
    const cs = Math.cos(ph);
    const sn = Math.sin(ph);
    const front = FRONT * (t - T0);
    const [lr, lg, lb] = rgb(R.laplas);
    const [tr, tg, tb] = rgb(R.ink3);
    const px = img.data;
    for (let p = 0; p < CW * CH; p++) {
      const q = 4 * p;
      const m = Math.max(0, Math.min(1, (front - arr[p]) / 50)) * fade * dim;
      const v = (re[p] * cs + im[p] * sn) * m; // Re(ψ e^{−iωt}): crests move outwards
      if (v >= 0) {
        px[q] = lr; px[q + 1] = lg; px[q + 2] = lb;
        px[q + 3] = 150 * v;
      } else {
        px[q] = tr; px[q + 1] = tg; px[q + 2] = tb;
        px[q + 3] = -90 * v;
      }
    }
    g.putImageData(img, 0, 0);
  }, [t, fade, dim, img]);

  return <canvas ref={ref} width={CW} height={CH} style={{ position: "absolute", left: X0, top: TOP, width: CW * S, height: CH * S }} />;
};
