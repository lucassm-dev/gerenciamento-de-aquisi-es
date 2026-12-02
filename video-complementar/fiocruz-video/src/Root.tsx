import React from "react";
import { Composition } from "remotion";
import tl from "./timeline.json";
import { Main } from "./Main";

export const Root: React.FC = () => (
  <Composition id="Fiocruz" component={Main} durationInFrames={tl.total} fps={tl.fps} width={1920} height={1080} />
);
