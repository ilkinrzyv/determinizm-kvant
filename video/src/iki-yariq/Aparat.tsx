// The apparatus, drawn once and kept for the whole video: source, barrier with two slits, screen, plot axis.
// Parts come in one after another (local seconds 0…2,4).
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MONO } from "../fonts";
import { A, BAR_X, BOT, PLOT_X, SCR_W, SCR_X, SLITS, SRC_X, TOP, YC } from "./model";
import { clamp01, R } from "./reng";

const label = { fontFamily: MONO, fontSize: 26, fontWeight: 500, letterSpacing: "0.1em", fill: R.ink3 } as const;

export const Aparat: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const part = (i: number) => interpolate(frame, [(0.15 + 0.55 * i) * fps, (0.6 + 0.55 * i) * fps], [0, 1], clamp01);
  const [s0, s1] = [SLITS[0] - A / 2, SLITS[1] - A / 2];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <g opacity={part(0)}>
        <line x1={SRC_X} y1={YC} x2={SCR_X} y2={YC} stroke={R.rule} strokeWidth={1.5} strokeDasharray="6 8" />
        <circle cx={SRC_X} cy={YC} r={20} fill="none" stroke={R.ink3} strokeWidth={2} />
        <circle cx={SRC_X} cy={YC} r={10} fill={R.ink} />
        <text x={SRC_X} y={TOP - 22} textAnchor="middle" style={label}>
          MƏNBƏ
        </text>
      </g>
      <g opacity={part(1)} fill={R.ink3}>
        <rect x={BAR_X - 6} y={TOP} width={12} height={s0 - TOP} />
        <rect x={BAR_X - 6} y={s0 + A} width={12} height={s1 - s0 - A} />
        <rect x={BAR_X - 6} y={s1 + A} width={12} height={BOT - s1 - A} />
        <text x={BAR_X} y={TOP - 22} textAnchor="middle" style={label}>
          ARAKƏSMƏ · İKİ YARIQ
        </text>
      </g>
      <g opacity={part(2)}>
        <rect x={SCR_X} y={TOP} width={SCR_W} height={BOT - TOP} fill={R.paper2} stroke={R.rule} strokeWidth={2} />
        <text x={SCR_X + SCR_W / 2} y={TOP - 22} textAnchor="middle" style={label}>
          EKRAN
        </text>
      </g>
      <g opacity={part(3)}>
        <line x1={PLOT_X} y1={TOP} x2={PLOT_X} y2={BOT} stroke={R.rule} strokeWidth={2} />
        <text x={160} y={1046} style={{ ...label, fontSize: 22 }}>
          SXEM: MİQYAS ŞƏRTİDİR, DALĞA UZUNLUĞU BÖYÜDÜLÜB
        </text>
      </g>
    </svg>
  );
};
