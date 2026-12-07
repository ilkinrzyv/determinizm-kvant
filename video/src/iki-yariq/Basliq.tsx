// Opening card (local seconds 0…4,5).
import { AbsoluteFill, Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY, MONO, SERIF } from "../fonts";

export const Basliq: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        padding: "0 160px",
        justifyContent: "center",
        opacity: interpolate(frame, [3.8 * fps, 4.5 * fps], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}
    >
      <Interactive.Div
        name="Etiket"
        style={{
          fontFamily: MONO,
          fontSize: 30,
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#8C8577",
          opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        3.8 · Tək elektron interferensiyası
      </Interactive.Div>
      <Interactive.Div
        name="Başlıq"
        style={{
          marginTop: 30,
          fontFamily: DISPLAY,
          fontSize: 132,
          fontWeight: 500,
          fontVariationSettings: '"SOFT" 100, "WONK" 1',
          lineHeight: 1.02,
          letterSpacing: "-0.015em",
          color: "#1A1916",
          opacity: interpolate(frame, [0.2 * fps, 1.3 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [0.2 * fps, 1.4 * fps], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        İki yarıq təcrübəsi
      </Interactive.Div>
      <Interactive.Div
        name="Alt başlıq"
        style={{
          marginTop: 26,
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 58,
          color: "#5A554C",
          opacity: interpolate(frame, [1 * fps, 1.9 * fps], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <span style={{ color: "#1E4A86" }}>dalğa</span> və <span style={{ color: "#B3173F" }}>hissəcik</span> görünüşü
      </Interactive.Div>
    </AbsoluteFill>
  );
};
