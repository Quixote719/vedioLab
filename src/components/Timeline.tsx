import {
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { sansSC } from "../fonts";

export interface TimelineEvent {
  year: string;
  label: string;
  note?: string;
}

export const Timeline: React.FC<{
  events: TimelineEvent[];
  secondsPerEvent?: number;
  color?: string;
}> = ({ events, secondsPerEvent = 2.5, color = "#22d3ee" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const framesPerEvent = secondsPerEvent * fps;

  const W = 1600;
  const H = 440;
  const PAD = 130;
  const LINE_Y = 150;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <line
        x1={PAD}
        y1={LINE_Y}
        x2={W - PAD}
        y2={LINE_Y}
        stroke="#334155"
        strokeWidth={4}
      />
      {events.map((ev, i) => {
        const x = PAD + (i / (events.length - 1)) * (W - 2 * PAD);
        const appear = i * framesPerEvent;
        const opacity = interpolate(frame, [appear, appear + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const r =
          12 *
          interpolate(frame, [appear, appear + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        return (
          <g key={ev.year} opacity={opacity}>
            <circle cx={x} cy={LINE_Y} r={Math.max(r, 0.5)} fill={color} />
            <text
              x={x}
              y={LINE_Y - 30}
              textAnchor="middle"
              fontSize={48}
              fontWeight={700}
              fill={color}
              fontFamily={sansSC}
            >
              {ev.year}
            </text>
            <text
              x={x}
              y={LINE_Y + 50}
              textAnchor="middle"
              fontSize={34}
              fill="#e2e8f0"
              fontFamily={sansSC}
            >
              {ev.label}
            </text>
            {ev.note ? (
              <text
                x={x}
                y={LINE_Y + 92}
                textAnchor="middle"
                fontSize={24}
                fill="#64748b"
                fontFamily={sansSC}
              >
                {ev.note}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};
