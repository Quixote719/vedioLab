import { interpolate, useCurrentFrame } from "remotion";
import type { Era } from "../data/eras";
import { sansSC } from "../fonts";

export const SceneHeader: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 60,
        left: 80,
        opacity,
        fontFamily: sansSC,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            width: 10,
            height: 56,
            backgroundColor: era.accentColor,
            borderRadius: 5,
          }}
        />
        <div style={{ fontSize: 56, fontWeight: 700, color: "#ffffff" }}>
          {era.title} · {era.subtitle}
        </div>
      </div>
      <div style={{ fontSize: 30, color: "#94a3b8", marginTop: 10, marginLeft: 30 }}>
        谁决定被看见：
        <span style={{ color: era.accentColor }}>{era.mechanism}</span>
      </div>
    </div>
  );
};
