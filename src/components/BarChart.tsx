import { interpolate, useCurrentFrame } from "remotion";
import { sansSC } from "../fonts";

export interface BarChartDatum {
  label: string;
  value: number;
  color: string;
}

export const BarChart: React.FC<{
  data: BarChartDatum[];
  unit?: string;
  width?: number;
  barHeight?: number;
}> = ({ data, unit = "亿", width = 1200, barHeight = 110 }) => {
  const frame = useCurrentFrame();
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div style={{ width, fontFamily: sansSC }}>
      {data.map((d, i) => {
        const appear = i * 25;
        const grow = interpolate(frame, [appear, appear + 40], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const o = interpolate(frame, [appear, appear + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const barW = (d.value / maxValue) * (width - 260);
        return (
          <div
            key={d.label}
            style={{
              opacity: o,
              display: "flex",
              alignItems: "center",
              marginBottom: 34,
            }}
          >
            <div
              style={{
                width: 220,
                textAlign: "right",
                paddingRight: 20,
                fontSize: 34,
                color: "#e2e8f0",
              }}
            >
              {d.label}
            </div>
            <div
              style={{
                width: Math.max(barW * grow, 8),
                height: barHeight,
                backgroundColor: d.color,
                borderRadius: 12,
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 18,
              }}
            >
              <span
                style={{ fontSize: 34, fontWeight: 700, color: "#0f172a" }}
              >
                {d.value.toLocaleString()} {unit}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
