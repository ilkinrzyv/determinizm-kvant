// Wave view, upper layer (above the apparatus): the screen glows by |ψ|² as the wave reaches it; bright lines
// (r₂ − r₁ = mλ) and dashed dark lines ((m + ½)λ) at local 10–16; the |ψ|² curve beside the screen from 16.
// Same local timeline as Dalga.tsx.
import { useLayoutEffect, useRef } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MONO } from "../fonts";
import { arrival, FRONT, T0 } from "./Dalga";
import { BOT, fringeLine, LAMBDA, NS, PLOT_W, PLOT_X, SCR_W, SCR_X, SCREEN, screenY, TOP, YC } from "./model";
import { clamp01, R, rgb } from "./reng";

const IMAX = Math.max(...SCREEN.coh);
const curvePath = (() => {
  let d = "";
  for (let i = 0; i < NS; i += 2) d += `${i ? "L" : "M"} ${(PLOT_X + (PLOT_W * 0.95 * SCREEN.coh[i]) / IMAX).toFixed(1)} ${screenY(i).toFixed(1)} `;
  return d;
})();
const linePath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const BRIGHT = [-2, -1, 0, 1, 2].map((m) => linePath(fringeLine(m * LAMBDA)));
const DARK = [-1.5, -0.5, 0.5, 1.5].map((m) => linePath(fringeLine(m * LAMBDA)));
const darkY = fringeLine(0.5 * LAMBDA).at(-1)?.[1] ?? YC - 60;

export const DalgaUst: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const ref = useRef<HTMLCanvasElement>(null);
  const fade = interpolate(t, [21.6, 23], [1, 0], clamp01);
  const lines = interpolate(t, [10, 10.8, 15.6, 16.2], [0, 1, 1, 0], clamp01);
  const curve = interpolate(t, [16, 17.6], [1, 0], clamp01);

  useLayoutEffect(() => {
    const g = ref.current?.getContext("2d");
    if (!g) return;
    const img = g.createImageData(1, NS);
    const [r, gg, b] = rgb(R.laplas);
    const front = FRONT * (t - T0);
    for (let i = 0; i < NS; i++) {
      const reached = Math.max(0, Math.min(1, (front - arrival(SCR_X, screenY(i))) / 120));
      img.data.set([r, gg, b, 235 * reached * (SCREEN.coh[i] / IMAX) * fade], 4 * i);
    }
    g.putImageData(img, 0, 0);
  }, [t, fade]);

  const tag = { fontFamily: MONO, fontSize: 26, fontWeight: 600, letterSpacing: "0.08em", dominantBaseline: "middle" } as const;
  return (
    <>
      <canvas ref={ref} width={1} height={NS} style={{ position: "absolute", left: SCR_X + 1, top: TOP, width: SCR_W - 2, height: NS }} />
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <g opacity={lines} fill="none">
          {BRIGHT.map((d) => <path key={d} d={d} stroke={R.laplas} strokeWidth={3} />)}
          {DARK.map((d) => <path key={d} d={d} stroke={R.ink2} strokeWidth={2.5} strokeDasharray="10 9" />)}
          <text x={SCR_X + SCR_W + 16} y={YC} style={{ ...tag, fill: R.laplas }}>
            GÜCLƏNMƏ
          </text>
          <text x={SCR_X + SCR_W + 16} y={darkY} style={{ ...tag, fill: R.ink2 }}>
            SÖNMƏ
          </text>
        </g>
        <g opacity={curve >= 1 ? 0 : fade}>
          <path d={`${curvePath} L ${PLOT_X} ${BOT} L ${PLOT_X} ${TOP} Z`} fill={R.laplasSoft} opacity={1 - curve} />
          <path d={curvePath} fill="none" stroke={R.laplas} strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={curve} />
          <text x={PLOT_X} y={TOP - 22} style={{ fontFamily: MONO, fontSize: 26, fontWeight: 500, letterSpacing: "0.08em", fill: R.laplas }}>
            İNTENSİVLİK · |ψ|²
          </text>
        </g>
      </svg>
    </>
  );
};
