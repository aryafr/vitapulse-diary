import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2CalorieGlass } from "./scenes/Scene2CalorieGlass";
import { Scene3ClayCards } from "./scenes/Scene3ClayCards";
import { Scene4AiMidnight } from "./scenes/Scene4AiMidnight";
import { Scene5OutroCta } from "./scenes/Scene5OutroCta";

/**
 * VitaPulse. 1080x1920 Portrait Story (30 FPS, 450 frames = 15.0s)
 * Sum of scenes: 95 + 95 + 105 + 110 + 105 = 510 frames
 * Overlap of 4 transitions x 15 frames = 60 frames
 * Total duration = 450 frames
 */
export const VitaPulseStory: React.FC = () => {
  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={95}>
        <Scene1Hook />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-bottom" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence durationInFrames={95}>
        <Scene2CalorieGlass />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence durationInFrames={105}>
        <Scene3ClayCards />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence durationInFrames={110}>
        <Scene4AiMidnight />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 15 })}
      />

      <TransitionSeries.Sequence durationInFrames={105}>
        <Scene5OutroCta />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
