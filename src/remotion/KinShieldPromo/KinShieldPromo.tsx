import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile, useCurrentFrame } from "remotion";
import {
  PROMO_TOTAL_FRAMES,
  SCENE_DURATIONS,
  TRANSITION_FRAMES,
} from "./theme";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Intro } from "./scenes/Scene2Intro";
import { Scene3Layer1 } from "./scenes/Scene3Layer1";
import { Scene4Layer2 } from "./scenes/Scene4Layer2";
import { Scene5Layer3 } from "./scenes/Scene5Layer3";
import { Scene6MoMo } from "./scenes/Scene6MoMo";
import { Scene7Outro } from "./scenes/Scene7Outro";

const BackgroundMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const vol = interpolate(
    frame,
    [0, 30, PROMO_TOTAL_FRAMES - 60, PROMO_TOTAL_FRAMES],
    [0.02, 0.16, 0.16, 0.0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  return <Audio src={staticFile("audio/bgm.wav")} volume={vol} loop />;
};

export const KinShieldPromo: React.FC = () => {
  const timing = linearTiming({ durationInFrames: TRANSITION_FRAMES });

  return (
    <AbsoluteFill>
      <BackgroundMusic />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene1Hook}>
          <Scene1Hook />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene2Intro}>
          <Scene2Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene3Layer1}>
          <Scene3Layer1 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene4Layer2}>
          <Scene4Layer2 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={timing}
        />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene5Layer3}>
          <Scene5Layer3 />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene6MoMo}>
          <Scene6MoMo />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition presentation={fade()} timing={timing} />

        <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene7Outro}>
          <Scene7Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
