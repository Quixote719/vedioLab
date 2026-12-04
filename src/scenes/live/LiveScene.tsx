import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BarChart } from "../../components/BarChart";
import { CaseCard } from "../../components/CaseCard";
import { SceneHeader } from "../../components/SceneHeader";
import { CASES } from "../../data/cases";
import type { Era } from "../../data/eras";
import { LIVE_GMV } from "../../data/live";
import { sansSC } from "../../fonts";

const CASE_START = 360;

export const LiveScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();
  const macroOpacity = interpolate(frame, [CASE_START, CASE_START + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      <div style={{ opacity: macroOpacity }}>
        <SceneHeader era={era} />

        <div style={{ position: "absolute", top: 280, left: 360 }}>
          <div
            style={{
              fontFamily: sansSC,
              fontSize: 30,
              color: "#64748b",
              marginBottom: 24,
            }}
          >
            2021 年直播电商 GMV（亿元）
          </div>
          <BarChart data={LIVE_GMV} />
        </div>
      </div>

      <CaseCard data={CASES.live} delay={CASE_START} />
    </AbsoluteFill>
  );
};
