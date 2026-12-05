import { Composition } from "remotion";
import { Giris } from "./Giris";
import { IkiYariq } from "./iki-yariq/IkiYariq";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Giris" component={Giris} durationInFrames={240} fps={30} width={1920} height={1080} />
      <Composition id="IkiYariq" component={IkiYariq} durationInFrames={2760} fps={30} width={1920} height={1080} />
    </>
  );
};
