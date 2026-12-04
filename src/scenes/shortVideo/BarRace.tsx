import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  RACERS,
  racerValueAt,
  SHORT_VIDEO_DURATION,
} from "../../data/shortVideo";
import { sansSC } from "../../fonts";

const ROW_H = 140;
const GAP = 24;
const BAR_MAX_W = 840;
const LABEL_W = 210;

const valueAt = (id: string, frame: number): number | null => {
  const racer = RACERS.find((x) => x.id === id);
  return racer ? racerValueAt(racer, frame) : null;
};

const rankAt = (id: string, frame: number): number => {
  const ranked = RACERS.map((r) => ({ id: r.id, v: racerValueAt(r, frame) }))
    .filter((x): x is { id: string; v: number } => x.v !== null)
    .sort((a, b) => b.v - a.v);
  return ranked.findIndex((x) => x.id === id);
};

const MONTHS = [
  "1 月",
  "2 月",
  "3 月",
  "4 月",
  "5 月",
  "6 月",
  "7 月",
  "8 月",
  "9 月",
  "10 月",
  "11 月",
  "12 月",
];

const dateLabel = (frame: number): string => {
  const months = (frame / SHORT_VIDEO_DURATION) * 28;
  const abs = 3 + months; // 2018.04 = 第 3 个月（0 基）
  const year = 2018 + Math.floor(abs / 12);
  const m = Math.floor(abs) % 12;
  return `${year} 年 ${MONTHS[m]}`;
};

export const BarRace: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = RACERS.map((racer) => ({
    racer,
    value: racerValueAt(racer, frame),
  }))
    .filter(
      (x): x is { racer: (typeof RACERS)[number]; value: number } =>
        x.value !== null,
    )
    .sort((a, b) => b.value - a.value);

  const maxValue = Math.max(...active.map((x) => x.value), 0.001);

  return (
    <div
      style={{
        position: "relative",
        width: LABEL_W + BAR_MAX_W + 180,
        height: RACERS.length * (ROW_H + GAP),
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -56,
          right: 0,
          fontFamily: sansSC,
          fontSize: 46,
          fontWeight: 700,
          color: "#94a3b8",
        }}
      >
        {dateLabel(frame)}
      </div>

      {RACERS.map((racer) => {
        const value = racerValueAt(racer, frame);
        const rank = active.findIndex((x) => x.racer.id === racer.id);

        let y = -ROW_H;
        let opacity = 0;

        if (rank >= 0) {
          const curY = rank * (ROW_H + GAP);
          let fromY = curY;
          let since = 999;
          for (let f = frame - 1; f >= Math.max(0, frame - 60); f--) {
            const r = rankAt(racer.id, f);
            if (r !== rank) {
              fromY = r * (ROW_H + GAP);
              since = frame - f;
              break;
            }
          }
          y = spring({
            frame: Math.min(since, 60),
            from: fromY,
            to: curY,
            fps,
            config: { damping: 200 },
          });

          let sinceActive = 999;
          for (let f = frame - 1; f >= Math.max(0, frame - 60); f--) {
            if (valueAt(racer.id, f) === null) {
              sinceActive = frame - f;
              break;
            }
          }
          opacity = interpolate(sinceActive, [0, 15], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
        }

        const barW =
          value !== null ? (value / maxValue) * BAR_MAX_W : 0;

        return (
          <div
            key={racer.id}
            style={{
              position: "absolute",
              top: y,
              left: 0,
              height: ROW_H,
              opacity,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: LABEL_W,
                textAlign: "right",
                paddingRight: 20,
                fontFamily: sansSC,
                fontSize: 38,
                color: "#e2e8f0",
              }}
            >
              {racer.name}
            </div>
            <div
              style={{
                width: BAR_MAX_W + 150,
                height: ROW_H - 24,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: Math.max(barW, 6),
                  height: ROW_H - 48,
                  backgroundColor: racer.color,
                  borderRadius: 10,
                }}
              />
              <div
                style={{
                  marginLeft: 18,
                  fontFamily: sansSC,
                  fontSize: 38,
                  fontWeight: 700,
                  color: "#f8fafc",
                }}
              >
                {value !== null ? `${value.toFixed(1)} 亿` : ""}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
