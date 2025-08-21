import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import DiceGroup from "./DiceGroup";
import { DiceRollSectionBodyProps } from "./DiceRollSection";
import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import { calculateTopThreeSum } from "~dtos/utils/abilityUtils";
import { Ability } from "~dtos/enums/ability";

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

  const handleApplyRolls = (value: UpdateDiceGroupRequest) => {
    const group = character.diceGroups.find((g) => g.id === value.diceGroupId);
    if (!group) return;

    const groupChoices = character.choices.abilityScores.filter((choice) =>
      choice.id.endsWith(value.diceGroupId),
    );
    const needsUpdate = groupChoices.some((choice) => {
      const [_, rollIndexStr] = choice.id.split(".");
      const rollIndex = parseInt(rollIndexStr ?? "0", 10);
      const ability = choice.value;

      const roll = group.rolls[rollIndex];
      const expected = roll ? calculateTopThreeSum(roll.dice) : undefined;
      const current = character.abilityScores[ability as Ability].baseScore;

      return expected !== undefined && current !== expected;
    });

    if (needsUpdate) {
      applyRolledAbilities(value);
    }
  };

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
          onApply={handleApplyRolls}
          onReset={resetDiceGroup}
          onRoll={rollDiceGroup}
          onSelectChange={updateChoice}
        />
      ))}
    </div>
  );
}
