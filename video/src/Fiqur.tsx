// The book's visual grammar as one figure: a Laplas line (the law, drawn once) and a Born dot cloud
// (measurement outcomes) that grows along it. Generated from one curve, so it is a template: change it here,
// not in Studio.
import { Easing, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";

const W = 1600;
const H = 320;
const LAPLAS = "#25368A"; // --laplas in design/tokens.css
const BORN = "#C4461C"; // --born

const curve = (x: number) => H / 2 - 62 * Math.sin((x / W) * 2.2 * Math.PI + 0.35);

const linePath = (() => {
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 8) pts.push(`${x === 0 ? "M" : "L"} ${x} ${curve(x).toFixed(1)}`);
  return pts.join(" ");
})();

// Clean line for the first quarter, then a cloud whose spread grows with x (as on the book's step map).
const dots = Array.from({ length: 260 }, (_, i) => {
  const u = 0.25 + 0.75 * Math.sqrt(random(`x${i}`));
  const g = Math.sqrt(-2 * Math.log(1 - random(`a${i}`))) * Math.cos(2 * Math.PI * random(`b${i}`));
  const x = u * W;
  const spread = 6 + 58 * ((u - 0.25) / 0.75) ** 1.4;
  return { x, y: curve(x) + g * spread, r: 3.5 + 2.5 * random(`r${i}`), t: (u - 0.25) / 0.75 + 0.05 * random(`t${i}`) };
});

type Props = {
  /** Seconds at which the line starts drawing and the cloud starts growing. */
  readonly lineFrom: number;
  readonly cloudFrom: number;
};

export const Fiqur: React.FC<Props> = ({ lineFrom, cloudFrom }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw = interpolate(frame, [lineFrom * fps, (lineFrom + 2.4) * fps], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.45, 0, 0.2, 1),
  });
  const cloudSpan = 2.6 * fps;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
      {dots.map((d, i) => {
        const start = cloudFrom * fps + d.t * cloudSpan;
        const o = interpolate(frame, [start, start + 0.3 * fps], [0, 0.8], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return o > 0 ? <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={BORN} opacity={o} /> : null;
      })}
      <path
        d={linePath}
        fill="none"
        stroke={LAPLAS}
        strokeWidth={3}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={draw}
      />
    </svg>
  );
};
