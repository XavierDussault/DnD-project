import Advantage from "./Advantage";
import AdvantageDisadvantage from "./AdvantageDisadvantage";
import Disadvantage from "./Disadvantage";

interface Props {
  readonly hasAdvantage: boolean;
  readonly hasDisadvantage: boolean;
  readonly className?: string;
}

export default function RollModifier({ hasAdvantage, hasDisadvantage, className }: Props) {
  if (!hasAdvantage && !hasDisadvantage) {
    return null;
  }

  return (
    <>
      {hasDisadvantage && hasAdvantage && <AdvantageDisadvantage className={className} />}
      {!hasDisadvantage && hasAdvantage && <Advantage className={className} />}
      {hasDisadvantage && !hasAdvantage && <Disadvantage className={className} />}
    </>
  );
}
