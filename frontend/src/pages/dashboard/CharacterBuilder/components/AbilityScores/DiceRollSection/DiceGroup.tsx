import { DiceGroup as Group } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import DiceRoll from "./DiceRoll";
import { DiceRollSectionBodyProps } from "./DiceRollSection";
import DelayedActionButton from "../../DelayedActionButton";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { RollDiceRequest } from "~dtos/requests/character/roll-dice-request";
import { UpdateDiceGroupRequest } from "~dtos/requests/character/update-dice-group-request";

interface Props extends DiceRollSectionBodyProps {
  readonly isLast: boolean;
  readonly canRemove: boolean;
  readonly diceGroup: Group;
  readonly onRemove: (value: UpdateDiceGroupRequest) => void;
  readonly onReset: (value: UpdateDiceGroupRequest) => void;
  readonly onApply: (value: UpdateDiceGroupRequest) => void;
  readonly onRoll: (value: RollDiceRequest) => void;
  readonly onSelectChange: (value: UpdateChoiceRequest) => void;
}

export default function DiceGroup({
  isLast,
  canRemove,
  diceGroup,
  character,
  text,
  lang,
  onRemove,
  onReset,
  onApply,
  onRoll,
  onSelectChange,
}: Props) {
  return (
    <div className={`mb-4 ${!isLast ? " border-b border-[#edeae8] pb-5" : ""}`}>
      <div>
        {canRemove && (
          <DelayedActionButton
            text={{
              baseText: text.body.deleteGroup,
              confirm: text.body.confirm,
            }}
            onConfirm={() => onRemove({ diceGroupId: diceGroup.id })}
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
                  onRoll({ diceGroupId: diceGroup.id, rollIndex: i })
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
            onConfirm={() => onReset({ diceGroupId: diceGroup.id })}
            disabled={!diceGroup.rolls.some((roll) => roll.dice.length)}
            className="ml-2 mt-5"
          />

          <button
            disabled={character.choices.abilityScores.every(
              (choice) => !choice.id.includes(diceGroup.id),
            )}
            className="relative ml-2 mt-5 inline-block min-h-[22px] rounded-[3px] border-2 border-transparent bg-[#96bf6b] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all duration-[50ms] hover:bg-[#7dac4b] focus:bg-[#7dac4b] active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#7dac4b] disabled:border-transparent disabled:bg-[#eaeaea] disabled:text-[#777777] disabled:shadow-none "
            type="button"
            onClick={() => onApply({ diceGroupId: diceGroup.id })}
          >
            <span>{text.body.applyAbilities}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
