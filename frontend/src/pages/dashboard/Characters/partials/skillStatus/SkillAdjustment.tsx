import RollModifier from "./RollModifier";

interface AdjustmentsProps {
  readonly hasAdvantage: boolean;
  readonly hasDisadvantage: boolean;
  readonly lang: string;
}

export default function SkillAdjustment({
  hasAdvantage,
  hasDisadvantage,
  lang,
}: AdjustmentsProps) {
  if (!hasAdvantage && !hasDisadvantage) {
    return null;
  }

  return (
    <div className="py-1.25 self-end border-b border-[#c5313166] px-0">
      <RollModifier
        hasAdvantage={hasAdvantage}
        hasDisadvantage={hasDisadvantage}
        lang={lang}
      />
    </div>
  );
}
