import React from "react";
import { Composition } from "remotion";
import { Video } from "./Video";
import { L } from "./layout";
import { FPS, HOLD_SEC } from "./config";
import timing from "./timing.json";

const DURATION = Math.ceil(((timing as { duration: number }).duration + HOLD_SEC) * FPS);

export const RemotionRoot: React.FC = () => (
  <Composition id="Explainer" component={Video} durationInFrames={DURATION} fps={FPS} width={L.w} height={L.h} />
);
