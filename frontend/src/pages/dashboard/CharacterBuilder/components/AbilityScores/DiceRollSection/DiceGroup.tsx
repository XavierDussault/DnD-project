import useCharacterAbility from "@/pages/dashboard/Characters/hooks/useCharacterAbility";
import { DiceGroup as Group } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";
import { calculateTopThreeSum } from "~dtos/utils/abilityUtils";
import DelayedActionButton from "../../DelayedActionButton";
import DiceRoll from "./DiceRoll";
import { DiceRollSectionBodyProps } from "./DiceRollSection";

interface Props extends DiceRollSectionBodyProps {
  readonly isLast: boolean;
  readonly canRemove: boolean;
  readonly diceGroup: Group;
  readonly onSelectChange: (value: UpdateChoiceRequest) => void;
}

export default function DiceGroup({
  isLast,
  canRemove,
  diceGroup,
  character,
  text,
  lang,
  onSelectChange,
}: Props) {
  const {
    removeDiceGroup,
    resetDiceGroup,
    rollDiceGroup,
    applyRolledAbilities,
  } = useCharacterAbility(character?.id);

  const handleApplyRolls = (value: UpdateDiceGroupRequest) => {
    const group = character.diceGroups.find((g) => g.id === value.diceGroupId);
    if (!group) {
      return;
    }

    const groupChoices = character.choices.abilityScores.filter((choice) =>
      choice.id.endsWith(value.diceGroupId),
    );
    const needsUpdate = groupChoices.some((choice) => {
      const [_, rollIndexStr] = choice.id.split(".");
      const rollIndex = Number.parseInt(rollIndexStr ?? "0", 10);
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
    <div className={`mb-4 ${!isLast && " border-b border-[#edeae8] pb-5"}`}>
      <div>
        {canRemove && (
          <DelayedActionButton
            text={{
              baseText: text.body.deleteGroup,
              confirm: text.body.confirm,
            }}
            onConfirm={() => removeDiceGroup({ diceGroupId: diceGroup.id })}
          />
        )}
        <div className="flex flex-wrap justify-between">
          {Object.values(Ability).map((_, i) => {
            const id = `roll.${i}.${diceGroup.id}`;
            return (
              <DiceRoll
                key={id}
                id={id}
                character={character}
                dice={diceGroup.rolls[i]?.dice}
                lang={lang}
                text={text}
                onRoll={() =>
                  rollDiceGroup({ diceGroupId: diceGroup.id, rollIndex: i })
                }
                onSelectChange={(value) => onSelectChange({ ...value, id })}
              />
            );
          })}
        </div>
        <div className="flex justify-end">
          <DelayedActionButton
            text={{
              baseText: text.body.resetGroup,
              confirm: text.body.confirm,
            }}
            onConfirm={() => resetDiceGroup({ diceGroupId: diceGroup.id })}
            disabled={!diceGroup.rolls.some((roll) => roll.dice.length)}
            className="ml-2 mt-5"
          />

          <button
            disabled={character.choices.abilityScores.every(
              (choice) => !choice.id.includes(diceGroup.id),
            )}
            className="min-h-5.5 duration-50 relative ml-2 mt-5 inline-block rounded-[3px] border-2 border-transparent bg-[#96bf6b] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all hover:bg-[#7dac4b] focus:bg-[#7dac4b] active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#7dac4b] disabled:border-transparent disabled:bg-[#eaeaea] disabled:text-[#777777] disabled:shadow-none "
            type="button"
            onClick={() => handleApplyRolls({ diceGroupId: diceGroup.id })}
          >
            <span>{text.body.applyAbilities}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
