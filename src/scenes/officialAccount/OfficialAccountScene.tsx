import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CaseCard } from "../../components/CaseCard";
import { NumberCounter } from "../../components/NumberCounter";
import { SceneHeader } from "../../components/SceneHeader";
import { CASES } from "../../data/cases";
import type { Era } from "../../data/eras";
import { OFFICIAL_ACCOUNT_STATS } from "../../data/officialAccount";
import { sansSC } from "../../fonts";

const CASE_START = 360;

export const OfficialAccountScene: React.FC<{ era: Era }> = ({ era }) => {
  const frame = useCurrentFrame();
  const macroOpacity = interpolate(frame, [CASE_START, CASE_START + 20], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: era.backgroundColor }}>
      <div style={{ opacity: macroOpacity }}>
        <SceneHeader era={era} />

        <div style={{ position: "absolute", top: 280, left: 200, width: 1000 }}>
          <div style={{ fontFamily: sansSC, fontSize: 30, color: "#64748b" }}>
            {OFFICIAL_ACCOUNT_STATS.accounts.label}
          </div>
          <NumberCounter
            value={OFFICIAL_ACCOUNT_STATS.accounts.value}
            decimals={0}
            suffix={OFFICIAL_ACCOUNT_STATS.accounts.suffix}
            fontSize={150}
            color="#fbbf24"
            fontFamily={sansSC}
          />
          <div style={{ fontFamily: sansSC, fontSize: 26, color: "#64748b", marginTop: 8 }}>
            {OFFICIAL_ACCOUNT_STATS.accounts.note}
          </div>

          <div style={{ fontFamily: sansSC, fontSize: 30, color: "#64748b", marginTop: 50 }}>
            {OFFICIAL_ACCOUNT_STATS.wechatMau.label}
          </div>
          <NumberCounter
            value={OFFICIAL_ACCOUNT_STATS.wechatMau.value}
            delay={20}
            suffix={OFFICIAL_ACCOUNT_STATS.wechatMau.suffix}
            fontSize={100}
            color="#e2e8f0"
            fontFamily={sansSC}
          />
          <div style={{ fontFamily: sansSC, fontSize: 26, color: "#64748b", marginTop: 8 }}>
            {OFFICIAL_ACCOUNT_STATS.wechatMau.note}
          </div>
        </div>
      </div>

      <CaseCard data={CASES["official-account"]} delay={CASE_START} />
    </AbsoluteFill>
  );
};
