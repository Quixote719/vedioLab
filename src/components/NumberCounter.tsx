import { interpolate, useCurrentFrame } from "remotion";

export const NumberCounter: React.FC<{
  value: number;
  delay?: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  fontSize?: number;
  color?: string;
  fontFamily?: string;
}> = ({
  value,
  delay = 0,
  duration = 40,
  decimals = 1,
  suffix = "",
  prefix = "",
  fontSize = 96,
  color = "#ffffff",
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [delay, delay + duration], [0, value], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <span
      style={{
        fontSize,
        fontWeight: 700,
        color,
        fontFamily,
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {prefix}
      {t.toFixed(decimals)}
      {suffix}
    </span>
  );
};
