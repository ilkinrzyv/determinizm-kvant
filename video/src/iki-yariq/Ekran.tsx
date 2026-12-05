// Particle view on one canvas: hits on the screen, the histogram beside it and the prediction it approaches.
// kind "gun": bullets fly in straight lines through one slit (ink); "coh": electrons one by one, no path drawn,
// each hit from |ψ₁ + ψ₂|² (Born); "wp": a detector at the slits records the path, hits from |ψ₁|² + |ψ₂|².
// hold: every hit at once (closing scene). Local seconds; curveAt: when the prediction curve appears.
import { useLayoutEffect, useMemo, useRef } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MONO } from "../fonts";
import { A, arrivals, BAR_X, BOT, bulletDensity, Kind, makeHits, NS, PLOT_W, PLOT_X, SCR_W, SCR_X, SCREEN, screenY, SLITS, SRC_X, TOP, YC } from "./model";
import { clamp01, fmtInt, R } from "./reng";

const expo = (t: number, t0: number, t1: number, n0: number, n1: number) => n0 * (n1 / n0) ** Math.min(1, (t - t0) / (t1 - t0));
const PLAN: Record<Kind, { n: number; seed: number; end: number; count: (t: number) => number }> = {
  gun: { n: 400, seed: 7, end: 10, count: (t) => (t < 0.6 ? 0 : t < 4.45 ? 1 + (t - 0.6) / 0.55 : expo(t, 4.45, 9.5, 8, 400)) },
  coh: { n: 10000, seed: 1989, end: 26, count: (t) => (t < 1 ? 0 : t < 6.6 ? 1 + (t - 1) / 0.8 : t < 14 ? 8 + (t - 6.6) * 4.33 : expo(t, 14, 25, 40, 10000)) },
  wp: { n: 3000, seed: 1927, end: 11, count: (t) => (t < 1.2 ? 0 : t < 4.8 ? 1 + (t - 1.2) / 0.6 : expo(t, 4.8, 10.5, 7, 3000)) },
};
const DATA = Object.fromEntries(
  (Object.keys(PLAN) as Kind[]).map((k) => [k, { hits: makeHits(k, PLAN[k].n, PLAN[k].seed), at: arrivals(PLAN[k].count, PLAN[k].n, PLAN[k].end) }]),
) as Record<Kind, { hits: ReturnType<typeof makeHits>; at: Float64Array }>;

const FLIGHT = 0.55; // bullets: seconds from gun to screen
const EMIT = 0.35; // electrons: source flash this long before the hit
const NB = 62;
const BIN = (BOT - TOP) / NB;
// prediction per screen pixel, and its parts (bullets: one hump per slit)
const pred = (kind: Kind) => {
  const f = new Float64Array(NS);
  const parts = [new Float64Array(NS), new Float64Array(NS)];
  for (let i = 0; i < NS; i++) {
    if (kind === "gun") {
      parts[0][i] = bulletDensity(screenY(i), 0);
      parts[1][i] = bulletDensity(screenY(i), 1);
      f[i] = parts[0][i] + parts[1][i];
    } else f[i] = kind === "coh" ? SCREEN.coh[i] : SCREEN.wp[i];
  }
  return { f, parts, Z: f.reduce((a, b) => a + b, 0) };
};
const PRED = { gun: pred("gun"), coh: pred("coh"), wp: pred("wp") };

type Props = { readonly kind: Kind; readonly len: number; readonly curveAt: number; readonly hold?: boolean };

export const Ekran: React.FC<Props> = ({ kind, len, curveAt, hold = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ref = useRef<HTMLCanvasElement>(null);
  const { hits, at } = DATA[kind];
  const n = useMemo(() => {
    if (hold) return hits.length;
    let lo = 0;
    while (lo < at.length && at[lo] <= t) lo++;
    return lo;
  }, [hold, hits.length, at, t]);
  const alpha = hold ? interpolate(t, [0, 0.8], [0, 1], clamp01) : interpolate(t, [0, 0.3, len - 0.5, len], [0, 1, 1, 0], clamp01);
  const curve = hold ? 1 : interpolate(t, [curveAt, curveAt + 1.2], [0, 1], clamp01);
  const det = kind === "wp" ? interpolate(t, [0.2, 1], [0, 1], clamp01) : 0;

  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, 1920, 1080);
    const dotColor = kind === "gun" ? R.ink2 : R.born;
    const ink = kind === "gun" ? R.ink2 : R.born;

    if (det > 0) { // detector frames on the slits; the one that records the electron lights up
      SLITS.forEach((c, s) => {
        let flash = 0;
        for (let i = 0; i < Math.min(n + 2, 40); i++) {
          const dt = t - (at[i] - EMIT / 2);
          if (hits[i].side === s && dt >= 0 && dt < 0.5) flash = Math.max(flash, 1 - dt / 0.5);
        }
        g.globalAlpha = det;
        g.fillStyle = R.bornSoft;
        g.fillRect(BAR_X - 24, c - A / 2 - 14, 48, A + 28);
        if (flash) { g.globalAlpha = 0.85 * flash; g.fillStyle = R.born; g.fillRect(BAR_X - 24, c - A / 2 - 14, 48, A + 28); }
        g.globalAlpha = det; g.strokeStyle = R.born; g.lineWidth = 3;
        g.strokeRect(BAR_X - 24, c - A / 2 - 14, 48, A + 28);
      });
      g.fillStyle = R.born; g.font = `600 26px ${MONO}`;
      g.fillText("DETEKTOR", BAR_X + 40, SLITS[0] - A / 2 - 24);
    }

    // emission: bullets in flight with the paths of the last few; electrons only flash at the source
    if (!hold) {
      for (let i = 0; i < hits.length && at[i] <= t + FLIGHT; i++) {
        const h = hits[i];
        if (kind === "gun") {
          const p = 1 - (at[i] - t) / FLIGHT;
          if (i >= n - 10 && i < n) { // recent paths, fading
            g.globalAlpha = 0.28 * (1 - (n - 1 - i) / 10); g.strokeStyle = R.ink2; g.lineWidth = 2;
            g.beginPath(); g.moveTo(SRC_X, YC); g.lineTo(BAR_X, h.ySlit); g.lineTo(SCR_X, h.y); g.stroke();
          }
          if (p >= 0 && p < 1) {
            const x = SRC_X + (SCR_X - SRC_X) * p;
            const y = x < BAR_X ? YC + ((h.ySlit - YC) * (x - SRC_X)) / (BAR_X - SRC_X) : h.ySlit + ((h.y - h.ySlit) * (x - BAR_X)) / (SCR_X - BAR_X);
            g.globalAlpha = 1; g.fillStyle = R.ink; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
          }
        } else if (i < 60) {
          const dt = t - (at[i] - EMIT);
          if (dt >= 0 && dt < 0.5) {
            g.globalAlpha = 1 - dt / 0.5; g.fillStyle = R.born;
            g.beginPath(); g.arc(SRC_X, YC, 12 + 40 * dt, 0, 7); g.fill();
          }
        }
      }
    }

    // hits on the screen; the newest ones ring
    const r = n < 120 ? 5 : n < 1500 ? 3 : 2;
    g.fillStyle = dotColor;
    g.globalAlpha = (n > 4000 ? 0.5 : 0.85) * alpha;
    for (let i = 0; i < n; i++) {
      const x = SCR_X + 8 + hits[i].v * (SCR_W - 16);
      if (r > 3) { g.beginPath(); g.arc(x, hits[i].y, r, 0, 7); g.fill(); } else g.fillRect(x - r, hits[i].y - r, 2 * r, 2 * r);
    }
    if (!hold) {
      g.strokeStyle = dotColor; g.lineWidth = 3;
      for (let i = Math.max(0, n - 3); i < n && i < 60; i++) {
        const dt = t - at[i];
        if (dt < 0.6) { g.globalAlpha = 1 - dt / 0.6; g.beginPath(); g.arc(SCR_X + 8 + hits[i].v * (SCR_W - 16), hits[i].y, 8 + 34 * dt, 0, 7); g.stroke(); }
      }
    }

    // histogram (counts and expected counts on one scale) and the prediction
    const cnt = new Uint32Array(NB);
    for (let i = 0; i < n; i++) cnt[Math.min(NB - 1, Math.floor((hits[i].y - TOP) / BIN))]++;
    const { f, parts, Z } = PRED[kind];
    const fmax = Math.max(...f);
    const cmax = Math.max(...cnt);
    const k = (PLOT_W * 0.92) / Math.max(1e-9, (n * fmax * BIN) / Z, cmax);
    g.globalAlpha = 0.8 * alpha; g.fillStyle = ink;
    for (let b = 0; b < NB; b++) if (cnt[b]) g.fillRect(PLOT_X + 1, TOP + b * BIN + 1, Math.min(PLOT_W, cnt[b] * k), BIN - 2);
    const line = (arr: Float64Array, color: string, width: number, dash: number[]) => {
      g.strokeStyle = color; g.lineWidth = width; g.setLineDash(dash); g.beginPath();
      for (let i = 0; i < NS; i += 2) {
        const x = PLOT_X + Math.min(PLOT_W, (n * arr[i] * BIN * k) / Z);
        if (i) g.lineTo(x, screenY(i)); else g.moveTo(x, screenY(i));
      }
      g.stroke(); g.setLineDash([]);
    };
    if (n && curve > 0) {
      g.globalAlpha = curve * alpha;
      if (kind === "gun") { line(parts[0], R.ink, 2.5, [10, 8]); line(parts[1], R.ink, 2.5, [10, 8]); line(f, R.ink, 4, []); }
      else if (kind === "wp") line(f, R.ink, 4, [14, 10]);
      else line(f, R.laplas, 4, []);
    }

    // labels: plot title, running count, what the curve is
    g.globalAlpha = alpha; g.font = `500 26px ${MONO}`; g.fillStyle = R.ink3; g.textAlign = "left";
    g.fillText("HİSTOQRAM", PLOT_X, TOP - 22);
    g.font = `600 34px ${MONO}`; g.fillStyle = kind === "gun" ? R.ink : R.born; g.textAlign = "right";
    g.fillText(`${fmtInt(n)} ${kind === "gun" ? "GÜLLƏ" : "ELEKTRON"}`, PLOT_X + PLOT_W, TOP - 70);
    if (curve > 0) {
      g.globalAlpha = curve * alpha; g.font = `500 24px ${MONO}`; g.textAlign = "right";
      g.fillStyle = kind === "coh" ? R.laplas : R.ink;
      g.fillText(kind === "coh" ? "— |ψ|² PROQNOZU" : kind === "wp" ? "- - İKİ YARIĞIN CƏMİ" : "— İKİ YARIĞIN CƏMİ", PLOT_X + PLOT_W, BOT + 40);
    }
    g.globalAlpha = 1; g.textAlign = "left";
  }, [kind, hits, at, n, t, alpha, curve, det, hold]);

  return <canvas ref={ref} width={1920} height={1080} style={{ position: "absolute", inset: 0 }} />;
};
