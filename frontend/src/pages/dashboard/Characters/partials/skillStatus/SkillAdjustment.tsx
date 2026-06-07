import RollModifier from "./RollModifier";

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
      <RollModifier
        hasAdvantage={hasAdvantage}
        hasDisadvantage={hasDisadvantage}
      />
    </div>
  );
}
