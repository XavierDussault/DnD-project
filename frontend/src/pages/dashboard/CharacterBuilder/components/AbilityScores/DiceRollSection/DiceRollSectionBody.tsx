import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import DiceGroup from "./DiceGroup";
import { DiceRollSectionBodyProps } from "./DiceRollSection";

export default function DiceRollSectionBody({
  character,
  text,
  lang,
}: DiceRollSectionBodyProps) {
  const { diceGroups } = character;
  const {
    addDiceGroup,
    removeDiceGroup,
    resetDiceGroup,
    rollDiceGroup,
    applyRolledAbilities,
    updateChoice,
  } = useCharacter(character.id);

  return (
    <div className="relative">
      <div className="mt-5 flex">
        {diceGroups.length < 3 && (
          <button
            className="inline-block min-h-[22px] rounded-[3px] border border-transparent bg-[#96bf6b] p-[5px] font-roboto-condensed text-[8px] uppercase leading-none text-white transition-all duration-[50ms] active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#63893b] "
            type="button"
            onClick={addDiceGroup}
          >
            <span>{text.body.addGroup}</span>
          </button>
        )}

        <span className="ml-1.5 flex items-center text-[10px]">
          {text.body.groupCount(diceGroups.length)}
        </span>
      </div>
      {diceGroups.map((diceGroup, i) => (
        <DiceGroup
          isLast={i === diceGroups.length - 1}
          canRemove={diceGroups.length > 1}
          diceGroup={diceGroup}
          key={diceGroup.id}
          character={character}
          lang={lang}
          text={text}
          onRemove={removeDiceGroup}
          onApply={applyRolledAbilities}
          onReset={resetDiceGroup}
          onRoll={rollDiceGroup}
          onSelectChange={updateChoice}
        />
      ))}
    </div>
  );
}
