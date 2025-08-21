import { DiceGroup as Group } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import DiceRoll from "./DiceRoll";
import { DiceRollSectionBodyProps } from "./DiceRollSection";
import DelayedActionButton from "../../DelayedActionButton";

// TODO use right type onRemove
interface Props extends DiceRollSectionBodyProps {
  readonly isLast: boolean;
  readonly canRemove: boolean;
  readonly diceGroup: Group;
  readonly onRemove: () => void;
  readonly onReset: () => void;
  readonly onApply: () => void;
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
            onConfirm={onRemove}
          />
        )}
        <div className="flex flex-wrap justify-between">
          {Object.values(Ability).map((_, i) => {
            const rollKey = `roll.${i}`;
            return (
              <DiceRoll
                key={rollKey}
                character={character}
                dice={diceGroup.rolls[i]?.dice}
                lang={lang}
                text={text}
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
            onConfirm={onReset}
            disabled={false}
            className="ml-2 mt-5"
          />

          <button
            disabled={false}
            className="relative ml-2 mt-5 inline-block min-h-[22px] rounded-[3px] border-2 border-transparent bg-[#96bf6b] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all duration-[50ms] hover:bg-[#7dac4b] focus:bg-[#7dac4b] active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#7dac4b]"
            type="button"
            onClick={onApply}
          >
            <span>{text.body.applyAbilities}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
