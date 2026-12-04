import { interpolate, useCurrentFrame } from "remotion";
import { sansSC } from "../fonts";

export interface LineChartPoint {
  label: string;
  value: number;
}

export const LineChart: React.FC<{
  points: LineChartPoint[];
  width?: number;
  height?: number;
  unit?: string;
  color?: string;
}> = ({ points, width = 1300, height = 540, unit = "亿", color = "#22d3ee" }) => {
  const frame = useCurrentFrame();

  const PAD_L = 110;
  const PAD_R = 70;
  const PAD_T = 80;
  const PAD_B = 90;
  const chartW = width - PAD_L - PAD_R;
  const chartH = height - PAD_T - PAD_B;

  const values = points.map((p) => p.value);
  const maxV = Math.max(...values) * 1.2;

  const x = (i: number) => PAD_L + (i / (points.length - 1)) * chartW;
  const y = (v: number) => PAD_T + chartH - (v / maxV) * chartH;

  const pathD = points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"} ${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`,
    )
    .join(" ");

  const reveal = interpolate(frame, [10, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {[0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1={PAD_L}
          y1={y(maxV * t)}
          x2={PAD_L + chartW}
          y2={y(maxV * t)}
          stroke="#1e293b"
          strokeWidth={2}
        />
      ))}

      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - reveal}
      />

      {points.map((p, i) => {
        const appear = 30 + i * 30;
        const o = interpolate(frame, [appear, appear + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <g key={p.label} opacity={o}>
            <circle cx={x(i)} cy={y(p.value)} r={11} fill={color} />
            <text
              x={x(i)}
              y={y(p.value) - 26}
              textAnchor="middle"
              fontSize={38}
              fontWeight={700}
              fill="#f8fafc"
              fontFamily={sansSC}
            >
              {p.value.toFixed(2)} {unit}
            </text>
          </g>
        );
      })}

      {points.map((p, i) => (
        <text
          key={`x-${p.label}`}
          x={x(i)}
          y={height - 28}
          textAnchor="middle"
          fontSize={30}
          fill="#94a3b8"
          fontFamily={sansSC}
        >
          {p.label}
        </text>
      ))}
    </svg>
  );
};
