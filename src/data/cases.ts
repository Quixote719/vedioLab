import type { CaseCardData } from "../components/CaseCard";

export const CASES: Record<string, CaseCardData> = {
  forum: {
    title: "当年明月《明朝那些事儿》",
    role: "天涯连载 · 出版畅销",
    facts: [
      "2006 年，公务员石悦在天涯「煮酒论史」连载明史",
      "帖子月点击破百万，后转战新浪博客",
      "出版后累计销量破千万册",
    ],
    why: "一个普通人仅凭文字就被看见——这是「圈子与版主」时代最典型的切片。",
    opportunity: "普通人无需传统媒体即可发声",
    limitation: "影响力囿于论坛圈子，几乎无变现",
    accentColor: "#60a5fa",
  },
  microblog: {
    title: "姚晨",
    role: "「微博女王」",
    facts: [
      "2009 年新浪微博内测，她较早开通账号",
      "不到 2 个月跃居微博关注榜首位",
      "6 个月成为首个粉丝破百万的用户",
    ],
    why: "粉丝数第一次成为可量化的影响力——「粉丝关系」决定谁被看见。",
    opportunity: "病毒式传播，可能一夜成名",
    limitation: "影响力依附于粉丝数，易被情绪裹挟",
    accentColor: "#fb7185",
  },
  "official-account": {
    title: "罗辑思维",
    role: "内容付费先行者",
    facts: [
      "2012 年罗振宇开公众号，每天 60 秒语音",
      "2013 年推付费会员「史上最无理」招募",
      "5500 个名额半天售罄，入账 160 万元",
    ],
    why: "订阅制让创作者获得持续触达与直接变现——「订阅私域」机制。",
    opportunity: "内容创业者第一次有了稳定收入模型",
    limitation: "图文同质化，流量向头部集中",
    accentColor: "#fbbf24",
  },
  "short-video": {
    title: "李子柒",
    role: "YouTube 中文频道纪录",
    facts: [
      "2016 年一条「兰州牛肉面」视频出圈",
      "2017 年在 YouTube 发布首支视频",
      "2020 年 YouTube 订阅 1140 万，创吉尼斯中文频道纪录",
    ],
    why: "算法推荐让一个无粉丝基础的素人跨越圈层、出海——「算法推荐」机制。",
    opportunity: "推荐让新人也能出爆款",
    limitation: "流量依赖算法，内容同质化",
    accentColor: "#22d3ee",
  },
  live: {
    title: "李佳琦",
    role: "「口红一哥」",
    facts: [
      "2018 年 3 月，一场 5.5 小时淘宝直播成交 353 万",
      "「OMG」式直播让口红种草全网刷屏",
      "成为淘榜单头部主播（仅次于薇娅）",
    ],
    why: "直播电商把影响力直接变成成交额——「平台规则」下的变现闭环。",
    opportunity: "变现路径多元，单场 GMV 可达亿元级",
    limitation: "流量与成交向头部集中，高度依赖平台规则",
    accentColor: "#f472b6",
  },
};
