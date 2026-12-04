import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { PowerRoute } from "../../components/PowerRoute";
import type { Era } from "../../data/eras";
import { DIMENSIONS } from "../../data/dimensions";
import { sansSC } from "../../fonts";

export const OpeningScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();

  // Beat 1：标题 + 认知反差（0–6s）
  const beat1Opacity = interpolate(
    frame,
    [0, 20, 150, 180],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Beat 2：五个观察维度（6–11s）
  const beat2Opacity = interpolate(
    frame,
    [185, 210, 320, 350],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  // Beat 3：权力迁移路线（11–15s）
  const beat3Opacity = interpolate(
    frame,
    [345, 370, 430, 450],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      {/* Beat 1 */}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", opacity: beat1Opacity }}
      >
        <div style={{ textAlign: "center", fontFamily: sansSC }}>
          <div style={{ fontSize: 110, fontWeight: 700, color: "#ffffff" }}>
            内容生态二十年
          </div>
          <div style={{ fontSize: 54, color: "#94a3b8", marginTop: 16 }}>
            谁在决定你被看见
          </div>
          <div style={{ marginTop: 60, fontSize: 38, color: "#cbd5e1" }}>
            今天，仅微信公众号，每天就新增
            <span style={{ color: "#fbbf24", fontWeight: 700 }}>109 万</span>
            篇文章
          </div>
          <div style={{ marginTop: 16, fontSize: 38, color: "#e2e8f0" }}>
            内容从未如此多——一个普通人，要怎么被看见？
          </div>
        </div>
      </AbsoluteFill>

      {/* Beat 2 */}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", opacity: beat2Opacity }}
      >
        <div style={{ textAlign: "center", fontFamily: sansSC }}>
          <div style={{ fontSize: 44, color: "#e2e8f0" }}>
            让一个普通人被看见的力量，这二十年经历了什么？
          </div>
          <div style={{ display: "flex", gap: 20, marginTop: 48, justifyContent: "center" }}>
            {DIMENSIONS.map((d, i) => {
              const o = interpolate(frame, [215 + i * 15, 230 + i * 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={d.label}
                  style={{
                    opacity: o,
                    width: 200,
                    padding: "22px 12px",
                    border: "1px solid #334155",
                    borderRadius: 14,
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 32, fontWeight: 700, color: "#ffffff" }}>
                    {d.label}
                  </div>
                  <div style={{ fontSize: 20, color: "#64748b", marginTop: 8 }}>
                    {d.sub}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </AbsoluteFill>

      {/* Beat 3 */}
      <AbsoluteFill
        style={{ justifyContent: "center", alignItems: "center", opacity: beat3Opacity }}
      >
        <div
          style={{
            fontFamily: sansSC,
            fontSize: 40,
            color: "#94a3b8",
            marginBottom: 44,
          }}
        >
          决定「被看见」的力量，五次易手
        </div>
        <PowerRoute />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
