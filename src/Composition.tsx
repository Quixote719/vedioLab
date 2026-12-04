import { AbsoluteFill, Sequence } from "remotion";
import { ERAS, eraStartFrame } from "./data/eras";
import { EndingScene } from "./scenes/ending/EndingScene";
import { ForumScene } from "./scenes/forum/ForumScene";
import { LiveScene } from "./scenes/live/LiveScene";
import { MicroblogScene } from "./scenes/microblog/MicroblogScene";
import { OfficialAccountScene } from "./scenes/officialAccount/OfficialAccountScene";
import { OpeningScene } from "./scenes/opening/OpeningScene";
import { ShortVideoScene } from "./scenes/shortVideo/ShortVideoScene";

export const EvolutionVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      {ERAS.map((era) => {
        const scene = (() => {
          switch (era.id) {
            case "opening":
              return <OpeningScene era={era} />;
            case "forum":
              return <ForumScene era={era} />;
            case "microblog":
              return <MicroblogScene era={era} />;
            case "official-account":
              return <OfficialAccountScene era={era} />;
            case "short-video":
              return <ShortVideoScene era={era} />;
            case "live":
              return <LiveScene era={era} />;
            case "ending":
              return <EndingScene era={era} />;
          }
        })();
        return (
          <Sequence
            key={era.id}
            from={eraStartFrame(era.id)}
            durationInFrames={era.durationInFrames}
            name={era.title}
          >
            {scene}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
