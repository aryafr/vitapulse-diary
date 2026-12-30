import React from "react";
import { Composition, Still } from "remotion";
import { VitaPulseStory } from "./VitaPulseStory";
import { Scene1Hook } from "./scenes/Scene1Hook";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="VitaPulseStory"
        component={VitaPulseStory}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
      <Still
        id="VitaPulseStoryCover"
        component={Scene1Hook}
        width={1080}
        height={1920}
      />
    </>
  );
};
