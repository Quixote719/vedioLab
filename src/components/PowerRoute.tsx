import { Fragment } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { POWER_STEPS } from "../data/dimensions";
import { sansSC } from "../fonts";

export const PowerRoute: React.FC<{
  delay?: number;
  stepDuration?: number;
}> = ({ delay = 0, stepDuration = 22 }) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: sansSC }}>
      {POWER_STEPS.map((s, i) => {
        const appear = i * stepDuration;
        const o = interpolate(f, [appear, appear + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const scale = interpolate(f, [appear, appear + 16], [0.7, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <Fragment key={s.label}>
            {i > 0 ? (
              <div style={{ opacity: o, color: "#475569", fontSize: 40 }}>
                →
              </div>
            ) : null}
            <div
              style={{
                opacity: o,
                transform: `scale(${scale})`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 150,
                  height: 92,
                  border: `2px solid ${s.color}`,
                  borderRadius: 14,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  background: "rgba(15,23,42,0.4)",
                }}
              >
                <div style={{ fontSize: 38, fontWeight: 700, color: s.color }}>
                  {s.label}
                </div>
                <div style={{ fontSize: 20, color: "#94a3b8" }}>{s.sub}</div>
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
};
