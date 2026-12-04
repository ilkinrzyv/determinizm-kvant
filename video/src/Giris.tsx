// Opening card: the dissertation's title in the book's look (paper, ink, Laplas blue, Born orange).
import { AbsoluteFill, Easing, interpolate, Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { Fiqur } from "./Fiqur";
import "./fonts";

export const Giris: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    // lang="az": uppercase "i" becomes "İ" (the label below is text-transformed).
    <AbsoluteFill lang="az" style={{ backgroundColor: "#F3EEE4", padding: "150px 160px 120px" }}>
      <Interactive.Div
        name="Etiket"
        style={{
          fontFamily: "JetBrains Mono",
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "#8C8577",
          opacity: interpolate(frame, [0, 1 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        Magistr dissertasiyası
      </Interactive.Div>
      <Interactive.Div
        name="Başlıq"
        style={{
          marginTop: 36,
          fontFamily: "Fraunces",
          fontSize: 104,
          fontWeight: 500,
          fontVariationSettings: '"SOFT" 100, "WONK" 1',
          lineHeight: 1.06,
          letterSpacing: "-0.01em",
          color: "#1A1916",
          opacity: interpolate(frame, [0.3 * fps, 1.5 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0.3 * fps, 1.6 * fps], ["0px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        Kvant fizikası işığında
        <br />
        <span style={{ color: "#25368A" }}>determinizm</span> və <span style={{ color: "#C4461C" }}>indeterminizm</span>
      </Interactive.Div>
      <Interactive.Div
        name="Alt başlıq"
        style={{
          marginTop: 28,
          fontFamily: "Newsreader",
          fontStyle: "italic",
          fontSize: 50,
          color: "#5A554C",
          opacity: interpolate(frame, [1.2 * fps, 2.2 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        addım-addım fəlsəfi təhlil
      </Interactive.Div>
      <Interactive.Div name="Fiqur" style={{ marginTop: "auto" }}>
        <Fiqur lineFrom={1.8} cloudFrom={3.6} />
      </Interactive.Div>
    </AbsoluteFill>
  );
};
