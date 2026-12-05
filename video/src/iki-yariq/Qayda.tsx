// Inset for the wave view: the rule behind the stripes. Two equal waves in step add up to a double wave;
// shifted by half a wavelength (crest on trough) they cancel to a flat line. Shown for 6 s, above everything.
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MONO, SERIF } from "../fonts";
import { clamp01, R } from "./reng";

const X1 = 175;
const X2 = 545;
const LAM = 92;

const wave = (y0: number, amp: number, shift: number, t: number) => {
  let d = "";
  for (let x = X1; x <= X2; x += 4) {
    const y = y0 - amp * Math.sin((2 * Math.PI * (x - X1)) / LAM - 2 * Math.PI * 0.8 * t + shift);
    d += `${x === X1 ? "M" : "L"} ${x} ${y.toFixed(1)} `;
  }
  return d;
};

const mono = { fontFamily: MONO, fontSize: 22, fontWeight: 500, letterSpacing: "0.08em", fill: R.ink3 } as const;

const Panel: React.FC<{ readonly y: number; readonly title: string; readonly shift: number; readonly t: number }> = ({ y, title, shift, t }) => (
  <g>
    <text x={X1} y={y} style={{ fontFamily: SERIF, fontSize: 36, fill: R.ink }}>
      {title}
    </text>
    <path d={wave(y + 40, 20, 0, t)} fill="none" stroke={R.laplas} strokeWidth={2.5} />
    <path d={wave(y + 92, 20, shift, t)} fill="none" stroke={R.laplas} strokeWidth={2.5} />
    <line x1={X1} y1={y + 124} x2={X2} y2={y + 124} stroke={R.rule} strokeWidth={1.5} />
    <path d={shift ? `M ${X1} ${y + 168} L ${X2} ${y + 168}` : wave(y + 168, 40, 0, t)} fill="none" stroke={R.laplas} strokeWidth={5} />
    <text x={X2 + 20} y={y + 48} style={mono}>
      DALĞA 1
    </text>
    <text x={X2 + 20} y={y + 100} style={mono}>
      DALĞA 2
    </text>
    <text x={X2 + 20} y={y + 176} style={{ ...mono, fill: R.laplas, fontWeight: 600 }}>
      CƏM
    </text>
  </g>
);

export const Qayda: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const opacity = interpolate(t, [0, 0.5, 5.5, 6], [0, 1, 1, 0], clamp01);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity }}>
      <rect x={140} y={395} width={580} height={575} rx={12} fill={R.paper} stroke={R.rule} strokeWidth={2} />
      <text x={X1} y={440} style={{ ...mono, fontSize: 24 }}>
        İNTERFERENSİYA
      </text>
      <Panel y={490} title="Təpə + təpə = güclənmə" shift={0} t={t} />
      <Panel y={745} title="Təpə + çökək = sönmə" shift={Math.PI} t={t} />
    </svg>
  );
};
