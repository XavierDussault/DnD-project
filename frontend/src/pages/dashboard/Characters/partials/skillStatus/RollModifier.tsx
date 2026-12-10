import Advantage from "./Advantage";
import AdvantageDisadvantage from "./AdvantageDisadvantage";
import Disadvantage from "./Disadvantage";
import RollBonus from "./RollBonus";

interface Props {
  readonly hasAdvantage: boolean;
  readonly hasDisadvantage: boolean;
  readonly bonus?: number;
  readonly className?: string;
  readonly lang: string;
}

export default function RollModifier({
  hasAdvantage,
  hasDisadvantage,
  bonus,
  className,
  lang,
}: Props) {
  const renderBonusModifier = () => (
    <RollBonus className={className} bonus={bonus} />
  );

  const renderAdvantageDisadvantageModifier = () => {
    return (
      <>
        {hasDisadvantage && hasAdvantage && (
          <AdvantageDisadvantage className={className} lang={lang} />
        )}
        {!hasDisadvantage && hasAdvantage && (
          <Advantage className={className} lang={lang} />
        )}
        {hasDisadvantage && !hasAdvantage && (
          <Disadvantage className={className} lang={lang} />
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
