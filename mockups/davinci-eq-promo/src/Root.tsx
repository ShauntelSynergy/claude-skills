import React from "react";
import { Composition } from "remotion";
import { PromoVideo } from "./PromoVideo";

// Total frames: 1500 frames @ 30fps = 50 seconds
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PromoVideo"
        component={PromoVideo}
        durationInFrames={1500}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
