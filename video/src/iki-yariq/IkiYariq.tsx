// "İki yarıq təcrübəsi": explainer that comes before the tool of 3.8 (sims/iki-yariq.js). 92 s, no sound.
// 0 title · 4 apparatus · 10 bullets · 21 wave view · 43 electrons one by one · 70 which-path · 82 conclusion.
// Physics and checks: model.ts, test/model.test.mjs.
import { AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import "../fonts";
import { Aparat } from "./Aparat";
import { Basliq } from "./Basliq";
import { Dalga } from "./Dalga";
import { DalgaUst } from "./DalgaUst";
import { Ekran } from "./Ekran";
import { Qayda } from "./Qayda";
import { R } from "./reng";
import { Born, Psi, Yazi } from "./Yazi";
import { Yekun } from "./Yekun";

/** The apparatus and everything drawn on it; shrinks to the right for the conclusion. */
const Qrup: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "1800px 1010px",
        scale: interpolate(frame, [82 * fps, 83.4 * fps], [1, 0.62], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.45, 0, 0.2, 1),
        }),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const IkiYariq: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill lang="az" style={{ backgroundColor: R.paper }}>
      <Sequence name="Başlıq" durationInFrames={4.5 * fps}>
        <Basliq />
      </Sequence>
      <Qrup>
        <Sequence name="Dalğa" from={21 * fps} durationInFrames={23 * fps}>
          <Dalga />
        </Sequence>
        <Sequence name="Dalğa (nəticə)" from={70 * fps} durationInFrames={22 * fps}>
          <Dalga faint={0.45} />
        </Sequence>
        <Sequence name="Qurğu" from={4 * fps}>
          <Aparat />
        </Sequence>
        <Sequence name="Dalğa: ekran və zolaqlar" from={21 * fps} durationInFrames={23 * fps}>
          <DalgaUst />
        </Sequence>
        <Sequence name="Güllələr" from={10 * fps} durationInFrames={11 * fps}>
          <Ekran kind="gun" len={11} curveAt={5.5} />
        </Sequence>
        <Sequence name="Elektronlar" from={43 * fps} durationInFrames={27 * fps}>
          <Ekran kind="coh" len={27} curveAt={14} />
        </Sequence>
        <Sequence name="Yol məlumatı" from={70 * fps} durationInFrames={12 * fps}>
          <Ekran kind="wp" len={12} curveAt={6} />
        </Sequence>
        <Sequence name="Elektronlar (nəticə)" from={82 * fps} durationInFrames={10 * fps}>
          <Ekran kind="coh" len={10} curveAt={0} hold />
        </Sequence>
        <Sequence name="İnterferensiya qaydası" from={31 * fps} durationInFrames={6 * fps}>
          <Qayda />
        </Sequence>
      </Qrup>

      <Sequence name="Mətn: qurğu" from={4 * fps} durationInFrames={6 * fps}>
        <Yazi etiket="1 · Qurğu" len={6}>
          Mənbə, iki dar yarığı olan arakəsmə və ekran. Sual: ekranda nə görəcəyik?
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: güllələr 1" from={10 * fps} durationInFrames={5.5 * fps}>
        <Yazi etiket="2 · Adi hissəciklər: güllələr" len={5.5}>
          Əvvəlcə adi hissəciklər, məsələn, güllələr. Hər güllə düz xətlə uçur və yalnız bir yarıqdan keçir.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: güllələr 2" from={15.5 * fps} durationInFrames={5.5 * fps}>
        <Yazi etiket="2 · Adi hissəciklər: güllələr" len={5.5}>
          Nəticə: hər yarığın arxasında bir zolaq. Ümumi şəkil iki yarığın şəkillərinin sadəcə cəmidir: P<sub>1</sub> + P<sub>2</sub>.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: dalğa 1" from={21 * fps} durationInFrames={5 * fps}>
        <Yazi etiket="3 · Dalğa görünüşü" len={5}>
          İndi dalğa. Mənbədən dairəvi dalğa yayılır və hər iki yarığa eyni anda çatır.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: dalğa 2" from={26 * fps} durationInFrames={5 * fps}>
        <Yazi etiket="3 · Dalğa görünüşü" len={5}>
          Hər yarıq yeni dalğa mənbəyinə çevrilir. İki yarıqdan çıxan dalğalar bir-birinin üstünə düşür.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: dalğa 3" from={31 * fps} durationInFrames={6 * fps}>
        <Yazi etiket="3 · Dalğa görünüşü: interferensiya" len={6}>
          Təpə təpəyə rast gələndə dalğa güclənir, təpə çökəyə rast gələndə sönür. Buna interferensiya deyilir.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: dalğa 4" from={37 * fps} durationInFrames={6 * fps}>
        <Yazi etiket="3 · Dalğa görünüşü" len={6}>
          Ekranda növbə ilə parlaq və qaranlıq zolaqlar yaranır. Parlaqlıq dalğanın intensivliyidir: <Psi />.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: elektronlar 1" from={43 * fps} durationInFrames={7 * fps}>
        <Yazi etiket="4 · Hissəcik görünüşü: elektronlar bir-bir" len={7}>
          İndi elektronları bir-bir göndərək. Hər elektron ekranın yalnız <Born>bir nöqtəsində</Born> qeyd olunur: dalğa kimi yayılmır.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: elektronlar 2" from={50 * fps} durationInFrames={7 * fps}>
        <Yazi etiket="4 · Hissəcik görünüşü: elektronlar bir-bir" len={7}>
          Növbəti elektronun harada düşəcəyini heç nə demir. Arada yol çəkilmir, çünki təcrübə onu ölçmür.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: elektronlar 3" from={57 * fps} durationInFrames={13 * fps}>
        <Yazi etiket="4 · Hissəcik görünüşü: elektronlar bir-bir" len={13}>
          Lakin nöqtələr çoxaldıqca zolaqlar yaranır: histoqram dalğanın proqnozuna, <Psi /> əyrisinə yaxınlaşır.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: detektor 1" from={70 * fps} durationInFrames={6 * fps}>
        <Yazi etiket="5 · Yol məlumatı" len={6}>
          İndi yarıqlara detektor qoyaq: hər elektron üçün hansı yarıqdan keçdiyi qeyd olunur.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: detektor 2" from={76 * fps} durationInFrames={6 * fps}>
        <Yazi etiket="5 · Yol məlumatı" len={6}>
          Yol məlumatı olanda zolaqlar yox olur: şəkil iki yarığın ayrı-ayrı şəkillərinin cəminə çevrilir.
        </Yazi>
      </Sequence>
      <Sequence name="Mətn: nəticə" from={82 * fps} durationInFrames={10 * fps}>
        <Yazi etiket="Nəticə" len={10.6}>
          Fərdi hadisə səviyyəsində təsadüf, kollektiv səviyyədə dəqiq statistik qanunauyğunluq.
        </Yazi>
      </Sequence>
      <Sequence name="Nəticə: iki qat" from={82.6 * fps} durationInFrames={9.4 * fps}>
        <Yekun />
      </Sequence>
    </AbsoluteFill>
  );
};
