import { Composition, registerRoot } from "remotion";
import { HeroVideo } from "./HeroVideo";

function RemotionRoot() {
  return (
    <Composition
      id="HeroVideo"
      component={HeroVideo}
      durationInFrames={750}
      fps={30}
      width={1280}
      height={720}
    />
  );
}

registerRoot(RemotionRoot);
