// One caption at the top of the frame: a mono scene label and a sentence. Fades in, and out over its last 0.35 s.
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { MONO, SERIF } from "../fonts";
import { clamp01, R } from "./reng";

type Props = {
  readonly etiket: string;
  /** Length in seconds (same as the Sequence's duration): for the fade-out. */
  readonly len: number;
  readonly children: React.ReactNode;
};

export const Yazi: React.FC<Props> = ({ etiket, len, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 0.4 * fps, (len - 0.35) * fps, len * fps], [0, 1, 1, 0], clamp01);
  const rise = interpolate(frame, [0, 0.6 * fps], [18, 0], { ...clamp01, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  return (
    <div style={{ position: "absolute", left: 160, top: 58, width: 1600, opacity, translate: `0px ${rise}px` }}>
      <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: R.ink3 }}>
        {etiket}
      </div>
      <div style={{ marginTop: 14, fontFamily: SERIF, fontSize: 52, lineHeight: 1.22, color: R.ink, textWrap: "balance" }}>{children}</div>
    </div>
  );
};

/** Inline helpers for captions: ψ in KaTeX italic, Laplas / Born colours. */
export const Psi: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => (
  <span style={{ color: R.laplas, whiteSpace: "nowrap" }}>{children ?? "|ψ|²"}</span>
);
export const Born: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: R.born }}>{children}</span>
);
