import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CaseCard } from "../../components/CaseCard";
import { CASES } from "../../data/cases";
import type { Era } from "../../data/eras";
import { RACERS, racerValueAt } from "../../data/shortVideo";
import { sansSC } from "../../fonts";
import { BarRace } from "./BarRace";

const CASE_START = 1500;

export const ShortVideoScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();

  const headerOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const macroOpacity = interpolate(frame, [CASE_START, CASE_START + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const douyin = RACERS.find((r) => r.id === "douyin");
  const douyinValue = douyin ? (racerValueAt(douyin, frame) ?? 0) : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      <div style={{ opacity: macroOpacity }}>
        <div
          style={{
            position: "absolute",
            top: 60,
            left: 80,
            opacity: headerOpacity,
            fontFamily: sansSC,
          }}
        >
          <div style={{ fontSize: 56, fontWeight: 700, color: "#ffffff" }}>
            {era.title} · {era.subtitle}
          </div>
          <div style={{ fontSize: 30, color: "#94a3b8", marginTop: 8 }}>
            谁决定被看见：{era.mechanism}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 60,
            right: 80,
            textAlign: "right",
            opacity: headerOpacity,
            fontFamily: sansSC,
          }}
        >
          <div style={{ fontSize: 26, color: "#64748b" }}>抖音 DAU</div>
          <div style={{ fontSize: 88, fontWeight: 700, color: "#22d3ee" }}>
            {douyinValue.toFixed(1)}
            <span style={{ fontSize: 36, marginLeft: 8 }}>亿</span>
          </div>
        </div>

        <div style={{ position: "absolute", top: 240, left: 80 }}>
          <BarRace />
        </div>
      </div>

      <CaseCard data={CASES["short-video"]} delay={CASE_START} />
    </AbsoluteFill>
  );
};
