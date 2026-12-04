import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PowerRoute } from "../../components/PowerRoute";
import type { Era } from "../../data/eras";
import { LAWS } from "../../data/dimensions";
import { sansSC } from "../../fonts";

export const EndingScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();

  // Beat 1：主线回顾（0–5s）
  const beat1Opacity = interpolate(
    frame,
    [0, 20, 140, 170],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Beat 2：四条深层规律（5–18s）
  const beat2Opacity = interpolate(
    frame,
    [175, 200, 520, 550],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Beat 3：主旨 + 开放问题（18–20s）
  const beat3Opacity = interpolate(
    frame,
    [555, 580, 730, 750],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      {/* Beat 1 */}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", opacity: beat1Opacity }}
      >
        <div style={{ fontFamily: sansSC, textAlign: "center" }}>
          <div style={{ fontSize: 44, color: "#94a3b8", marginBottom: 44 }}>
            二十年，五次易手
          </div>
          <PowerRoute />
        </div>
      </AbsoluteFill>

      {/* Beat 2 */}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", opacity: beat2Opacity }}
      >
        <div style={{ width: 1320, fontFamily: sansSC }}>
          {LAWS.map((law, i) => {
            const o = interpolate(frame, [210 + i * 42, 230 + i * 42], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <div
                key={law.title}
                style={{
                  opacity: o,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 22,
                  marginBottom: 36,
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    color: era.accentColor,
                    fontWeight: 700,
                    minWidth: 40,
                    lineHeight: "46px",
                  }}
                >
                  {i + 1}
                </div>
                <div>
                  <div style={{ fontSize: 38, fontWeight: 700, color: "#ffffff" }}>
                    {law.title}
                  </div>
                  <div style={{ fontSize: 26, color: "#94a3b8", marginTop: 6 }}>
                    {law.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Beat 3 */}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", opacity: beat3Opacity }}
      >
        <div style={{ textAlign: "center", fontFamily: sansSC }}>
          <div style={{ fontSize: 34, color: "#94a3b8" }}>
            二十年的主线，一句话：
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, color: "#ffffff", marginTop: 24 }}>
            发声越来越容易，
            <span style={{ color: era.accentColor }}>被听见却越来越难</span>
          </div>
          <div style={{ fontSize: 36, color: "#cbd5e1", marginTop: 52 }}>
            下一个十年，决定「被看见」的力量，会不会再次易手？
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
