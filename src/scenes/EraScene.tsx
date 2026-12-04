import type { CSSProperties } from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import type { Era } from "../data/eras";
import { sansSC } from "../fonts";

export const EraScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = era;

  const fadeIn = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 20, durationInFrames],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const backgroundColor = era.backgroundColor;

  const titleStyle: CSSProperties = {
    fontFamily: sansSC,
    fontSize: 96,
    fontWeight: 700,
    color: "#ffffff",
    margin: 0,
  };

  return (
    <AbsoluteFill
      style={{ backgroundColor, opacity: fadeIn * fadeOut }}
    >
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center" }}
      >
        <div
          style={{
            fontFamily: sansSC,
            fontSize: 32,
            color: "#64748b",
            marginBottom: 16,
          }}
        >
          {era.years || "\u00A0"}
        </div>
        <h1 style={titleStyle}>{era.title}</h1>
        <div
          style={{
            fontFamily: sansSC,
            fontSize: 40,
            color: "#cbd5e1",
            marginTop: 20,
          }}
        >
          {era.subtitle}
          {era.mechanism ? ` · ${era.mechanism}` : ""}
        </div>
        <div
          style={{
            fontFamily: sansSC,
            fontSize: 24,
            color: "#475569",
            marginTop: 40,
          }}
        >
          （Phase 3 骨架占位 · 图表在 Phase 4 实现）
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
