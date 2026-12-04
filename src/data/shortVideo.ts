export interface BarRaceKeyframe {
  frame: number; // 时代四场景内的帧（0–2100）
  value: number; // DAU，单位：亿
}

export interface Racer {
  id: string;
  name: string;
  color: string;
  keyframes: BarRaceKeyframe[];
}

// 时代四场景时长：70 秒 = 2100 帧，映射 2018.04 → 2020.08
export const SHORT_VIDEO_DURATION = 2100;

// 数据均来自 docs/DATA.md（已核实，附来源）
export const RACERS: Racer[] = [
  {
    id: "douyin",
    name: "抖音",
    color: "#22d3ee",
    keyframes: [
      { frame: 0, value: 1.2 }, // 2018.04 追平快手
      { frame: 150, value: 1.5 }, // 2018.06
      { frame: 525, value: 2.0 }, // 2018.11
      { frame: 675, value: 2.5 }, // 2019.01
      { frame: 1125, value: 3.2 }, // 2019.07
      { frame: 1575, value: 4.0 }, // 2020.01
      { frame: 2100, value: 6.0 }, // 2020.08（含火山版）
    ],
  },
  {
    id: "kuaishou",
    name: "快手",
    color: "#fb923c",
    keyframes: [
      { frame: 0, value: 1.2 }, // 2018.04 追平
      { frame: 600, value: 1.6 }, // 截至 2018
      { frame: 1125, value: 2.0 }, // 2019 破 2 亿
      { frame: 1650, value: 3.0 }, // 2020.02 破 3 亿
    ],
  },
  {
    id: "huoshan",
    name: "火山小视频",
    color: "#f472b6",
    keyframes: [
      { frame: 600, value: 0.5 }, // 2018.12 5000 万+
      { frame: 1500, value: 0.5 }, // 2019 底
    ],
  },
  {
    id: "xigua",
    name: "西瓜视频",
    color: "#a78bfa",
    keyframes: [
      { frame: 1125, value: 0.5 }, // 2019.07 5000 万
    ],
  },
];

export const racerValueAt = (racer: Racer, frame: number): number | null => {
  const kf = racer.keyframes;
  if (kf.length === 0) {
    return null;
  }
  if (frame < kf[0].frame) {
    return null;
  }
  const last = kf[kf.length - 1];
  if (frame >= last.frame) {
    return last.value;
  }
  for (let i = 0; i < kf.length - 1; i++) {
    const a = kf[i];
    const b = kf[i + 1];
    if (frame >= a.frame && frame < b.frame) {
      const t = (frame - a.frame) / (b.frame - a.frame);
      return a.value + (b.value - a.value) * t;
    }
  }
  return null;
};
