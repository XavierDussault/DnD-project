import Advantage from "./Advantage";
import AdvantageDisadvantage from "./AdvantageDisadvantage";
import Disadvantage from "./Disadvantage";

interface AdjustmentsProps {
  readonly hasAdvantage: boolean;
  readonly hasDisadvantage: boolean;
}

export default function SkillAdjustment({
  hasAdvantage,
  hasDisadvantage,
}: AdjustmentsProps) {
  if (!hasAdvantage && !hasDisadvantage) {
    return null;
  }

  return (
    <div className="py-1.25 self-end border-b border-[#c5313166] px-0">
      {hasDisadvantage && hasAdvantage && <AdvantageDisadvantage />}
      {!hasDisadvantage && hasAdvantage && <Advantage />}
      {hasDisadvantage && !hasAdvantage && <Disadvantage />}
    </div>
  );
}
