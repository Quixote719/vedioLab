import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CaseCard } from "../../components/CaseCard";
import { SceneHeader } from "../../components/SceneHeader";
import { Timeline } from "../../components/Timeline";
import { CASES } from "../../data/cases";
import type { Era } from "../../data/eras";
import { FORUM_TIMELINE } from "../../data/forum";

const CASE_START = 300;

export const ForumScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();
  const macroOpacity = interpolate(frame, [CASE_START, CASE_START + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      <div style={{ opacity: macroOpacity }}>
        <SceneHeader era={era} />
        <div style={{ position: "absolute", top: 280, left: 160 }}>
          <Timeline events={FORUM_TIMELINE} secondsPerEvent={2.2} color={era.accentColor} />
        </div>
      </div>
      <CaseCard data={CASES.forum} delay={CASE_START} />
    </AbsoluteFill>
  );
};
