export type EraId =
  | "opening"
  | "forum"
  | "microblog"
  | "official-account"
  | "short-video"
  | "live"
  | "ending";

export interface Era {
  id: EraId;
  title: string;
  subtitle: string;
  years: string;
  mechanism: string;
  durationInFrames: number;
  backgroundColor: string;
  accentColor: string;
}

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const ERAS: Era[] = [
  {
    id: "opening",
    title: "开场",
    subtitle: "被看见的权力，如何转移",
    years: "",
    mechanism: "版主 → 粉丝 → 订阅 → 算法 → 平台",
    durationInFrames: 450,
    backgroundColor: "#0f172a",
    accentColor: "#94a3b8",
  },
  {
    id: "forum",
    title: "论坛与博客",
    subtitle: "文字时代",
    years: "1997–2008",
    mechanism: "圈子与版主",
    durationInFrames: 1350,
    backgroundColor: "#0b1220",
    accentColor: "#60a5fa",
  },
  {
    id: "microblog",
    title: "微博",
    subtitle: "社交化",
    years: "2009–2013",
    mechanism: "粉丝关系",
    durationInFrames: 1350,
    backgroundColor: "#2a0e18",
    accentColor: "#fb7185",
  },
  {
    id: "official-account",
    title: "公众号",
    subtitle: "内容创业",
    years: "2012–2018",
    mechanism: "订阅私域",
    durationInFrames: 1500,
    backgroundColor: "#0a2018",
    accentColor: "#fbbf24",
  },
  {
    id: "short-video",
    title: "短视频",
    subtitle: "全民创作",
    years: "2016–2020",
    mechanism: "算法推荐",
    durationInFrames: 2100,
    backgroundColor: "#150e2e",
    accentColor: "#22d3ee",
  },
  {
    id: "live",
    title: "直播与中视频",
    subtitle: "多元化",
    years: "2020–至今",
    mechanism: "平台规则",
    durationInFrames: 1500,
    backgroundColor: "#241328",
    accentColor: "#f472b6",
  },
  {
    id: "ending",
    title: "结尾",
    subtitle: "权力迁移总览",
    years: "",
    mechanism: "",
    durationInFrames: 750,
    backgroundColor: "#0f172a",
    accentColor: "#94a3b8",
  },
];

export const TOTAL_DURATION = ERAS.reduce(
  (sum, era) => sum + era.durationInFrames,
  0,
);

export const eraStartFrame = (id: EraId): number => {
  let frame = 0;
  for (const era of ERAS) {
    if (era.id === id) {
      return frame;
    }
    frame += era.durationInFrames;
  }
  return 0;
};
