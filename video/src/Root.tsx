import { Composition } from "remotion";
import { Giris } from "./Giris";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Giris" component={Giris} durationInFrames={240} fps={30} width={1920} height={1080} />
    </>
  );
};
