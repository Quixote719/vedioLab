export interface PowerStep {
  label: string;
  sub: string;
  color: string;
}

export const POWER_STEPS: PowerStep[] = [
  { label: "版主", sub: "论坛/博客", color: "#60a5fa" },
  { label: "粉丝", sub: "微博", color: "#fb7185" },
  { label: "订阅", sub: "公众号", color: "#fbbf24" },
  { label: "算法", sub: "短视频", color: "#22d3ee" },
  { label: "平台", sub: "直播", color: "#f472b6" },
];

export interface Dimension {
  label: string;
  sub: string;
}

export const DIMENSIONS: Dimension[] = [
  { label: "媒介形态", sub: "内容以什么形式存在" },
  { label: "创作者", sub: "谁在生产内容" },
  { label: "分发机制", sub: "谁决定被看见" },
  { label: "变现方式", sub: "创作者怎么赚钱" },
  { label: "受众注意力", sub: "受众怎么消费" },
];

export interface Law {
  title: string;
  desc: string;
}

export const LAWS: Law[] = [
  {
    title: "生产民主化 ≠ 分发民主化",
    desc: "创作门槛降到最低，注意力却向头部极度集中",
  },
  {
    title: "权力从「人」走向「算法」再走向「规则」",
    desc: "创作者对「被看见」的控制力，在「订阅私域」时代见顶后持续下降",
  },
  {
    title: "从「拥有读者」到「租用流量」",
    desc: "私域退场，平台的公域流量成为必经之路",
  },
  {
    title: "变现更多元，却更依赖平台、更头部化",
    desc: "收入路径变多，但命脉越来越握在平台手里",
  },
];
