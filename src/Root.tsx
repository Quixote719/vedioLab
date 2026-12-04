import { Composition } from "remotion";
import { EvolutionVideo } from "./Composition";
import { FPS, HEIGHT, TOTAL_DURATION, WIDTH } from "./data/eras";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Evolution"
      component={EvolutionVideo}
      durationInFrames={TOTAL_DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
