import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CaseCard } from "../../components/CaseCard";
import { LineChart } from "../../components/LineChart";
import { SceneHeader } from "../../components/SceneHeader";
import { CASES } from "../../data/cases";
import type { Era } from "../../data/eras";
import { WEIBO_MAU } from "../../data/microblog";

const CASE_START = 300;

export const MicroblogScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();
  const macroOpacity = interpolate(frame, [CASE_START, CASE_START + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      <div style={{ opacity: macroOpacity }}>
        <SceneHeader era={era} />
        <div style={{ position: "absolute", top: 260, left: 310 }}>
          <LineChart points={WEIBO_MAU} color={era.accentColor} />
        </div>
      </div>
      <CaseCard data={CASES.microblog} delay={CASE_START} />
    </AbsoluteFill>
  );
};
