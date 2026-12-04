import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { sansSC } from "../fonts";

export interface CaseCardData {
  title: string;
  role: string;
  facts: string[];
  why: string;
  opportunity: string;
  limitation: string;
  accentColor?: string;
}

export const CaseCard: React.FC<{ data: CaseCardData; delay?: number }> = ({
  data,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const cardOpacity = interpolate(f, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(f, [0, 20], [30, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const accent = data.accentColor ?? "#22d3ee";

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        opacity: cardOpacity,
      }}
    >
      <div
        style={{
          transform: `translateY(${slideY}px)`,
          width: 1200,
          background: "#1e293b",
          border: `1px solid ${accent}66`,
          borderRadius: 20,
          padding: "48px 56px",
          fontFamily: sansSC,
          boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div
          style={{
            fontSize: 26,
            color: accent,
            letterSpacing: 6,
            marginBottom: 14,
          }}
        >
          案例 · 时代的切片
        </div>

        <div style={{ fontSize: 64, fontWeight: 700, color: "#ffffff" }}>
          {data.title}{" "}
          <span style={{ fontSize: 32, fontWeight: 400, color: "#94a3b8" }}>
            {data.role}
          </span>
        </div>

        <div style={{ marginTop: 24 }}>
          {data.facts.map((fact, i) => {
            const o = interpolate(f, [20 + i * 16, 34 + i * 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={i}
                style={{ opacity: o, fontSize: 32, color: "#e2e8f0", marginTop: 8 }}
              >
                <span style={{ color: accent, marginRight: 12 }}>▸</span>
                {fact}
              </div>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 26,
            opacity: interpolate(f, [80, 95], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            fontSize: 30,
            color: accent,
            fontWeight: 600,
          }}
        >
          {data.why}
        </div>

        <div
          style={{
            marginTop: 18,
            display: "flex",
            gap: 48,
            opacity: interpolate(f, [100, 115], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ fontSize: 24, color: "#94a3b8", flex: 1 }}>
            机会：{data.opportunity}
          </div>
          <div style={{ fontSize: 24, color: "#94a3b8", flex: 1 }}>
            局限：{data.limitation}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
