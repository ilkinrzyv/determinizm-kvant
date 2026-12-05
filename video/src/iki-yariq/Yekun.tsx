// Closing legend, left of the shrunken apparatus: the book's two layers (Laplas line, Born dot) and the caveat of 3.8.
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { DISPLAY, SERIF } from "../fonts";
import { clamp01, R } from "./reng";

const Row: React.FC<{ readonly at: number; readonly mark: React.ReactNode; readonly head: React.ReactNode; readonly children: React.ReactNode }> = ({ at, mark, head, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "70px 1fr",
        columnGap: 22,
        marginBottom: 44,
        opacity: interpolate(frame, [at * fps, (at + 0.6) * fps], [0, 1], clamp01),
        translate: `0px ${interpolate(frame, [at * fps, (at + 0.6) * fps], [16, 0], clamp01)}px`,
      }}
    >
      <div style={{ paddingTop: 22 }}>{mark}</div>
      <div>
        <div style={{ fontFamily: DISPLAY, fontSize: 44, lineHeight: 1.15 }}>{head}</div>
        <div style={{ fontFamily: SERIF, fontSize: 34, lineHeight: 1.3, color: R.ink2, marginTop: 8 }}>{children}</div>
      </div>
    </div>
  );
};

export const Yekun: React.FC = () => (
  <div style={{ position: "absolute", left: 160, top: 360, width: 570 }}>
    <Row at={0.2} mark={<div style={{ height: 5, background: R.laplas, width: 64 }} />} head={<span style={{ color: R.laplas }}>Dalğa funksiyası ψ</span>}>
      Şrödinger tənliyi ilə tam müəyyən təkamül edir: zolaqların yerini o təyin edir.
    </Row>
    <Row at={1.4} mark={<div style={{ width: 22, height: 22, borderRadius: 11, background: R.born, marginLeft: 20 }} />} head={<span style={{ color: R.born }}>Hər elektronun yeri</span>}>
      Təsadüfidir: yalnız ehtimalı məlumdur, |ψ|² (Born qaydası).
    </Row>
    <Row at={3.2} mark={null} head={null}>
      <i>Bu da interpretasiyaya açıqdır: Bom nəzəriyyəsində hər elektronun yeri onun bilinməyən başlanğıc mövqeyi ilə müəyyəndir (6.2).</i>
    </Row>
  </div>
);
