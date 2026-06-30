import Advantage from "./Advantage";
import AdvantageDisadvantage from "./AdvantageDisadvantage";
import Disadvantage from "./Disadvantage";
import RollBonus from "./RollBonus";

interface Props {
  readonly hasAdvantage: boolean;
  readonly hasDisadvantage: boolean;
  readonly bonus?: number;
  readonly className?: string;
}

export default function RollModifier({
  hasAdvantage,
  hasDisadvantage,
  bonus,
  className,
}: Props) {
  const renderBonusModifier = () => (
    <RollBonus className={className} bonus={bonus} />
  );

  const renderAdvantageDisadvantageModifier = () => {
    return (
      <>
        {hasDisadvantage && hasAdvantage && (
          <AdvantageDisadvantage className={className} />
        )}
        {!hasDisadvantage && hasAdvantage && (
          <Advantage className={className} />
        )}
        {hasDisadvantage && !hasAdvantage && (
          <Disadvantage className={className} />
        )}
      </>
    );
  };

  return (
    <>
      {bonus === undefined
        ? renderAdvantageDisadvantageModifier()
        : renderBonusModifier()}
    </>
  );
}
