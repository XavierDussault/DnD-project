import { DiceGroup as Group } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import DiceRoll from "./DiceRoll";
import { DiceRollSectionBodyProps } from "./DiceRollSection";

interface Props extends DiceRollSectionBodyProps {
  readonly canRemove: boolean;
  readonly diceGroup: Group;
}

export default function DiceGroup({
  canRemove,
  diceGroup,
  character,
  text,
  lang,
}: Props) {
  return (
    <div className="mt-4">
      <div>
        {canRemove && (
          <div className="flex justify-end">
            <button
              className="relative min-h-[22px] border-[#c42e2d] border rounded-[3px] leading-none bg-white p-[5px] text-[8px] text-[#c42e2d] hover:shadow-[inset_0_0_4px_2px_#e6e6e6] focus:shadow-[inset_0_0_4px_2px_#e6e6e6] active:shadow-[inset_0_0_4px_2px_#e6e6e6]"
              type="button"
            >
              <span className="opacity-100 transition-all duration-200">
                {text.body.deleteGroup}
              </span>
              <span className="inset-0 flex items-center justify-center overflow-hidden text-white opacity-0 transition-all duration-200" />
              <span className="inset-0 flex items-center justify-center overflow-hidden text-white opacity-0 transition-all duration-200" />
            </button>
          </div>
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
          <button
            disabled={false}
            className="relative ml-2 mt-5 inline-block min-h-[22px] rounded-[3px] border-2 border-transparent bg-[#d24040] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all duration-[50ms] hover:bg-[#b42b2b] focus:bg-[#b42b2b] active:bg-[#b42b2b] active:shadow-[inset_0_0_10px_2px_#b42b2b]"
            type="button"
          >
            <span className="opacity-100 transition-all duration-200">
              {text.body.resetGroup}
            </span>
            <span className="inset-0 flex items-center justify-center overflow-hidden text-white opacity-0 transition-all duration-200" />
            <span className="inset-0 flex items-center justify-center overflow-hidden text-white opacity-0 transition-all duration-200" />
          </button>
          <button
            disabled={false}
            className="relative ml-2 mt-5 inline-block min-h-[22px] rounded-[3px] border-2 border-transparent bg-[#96bf6b] px-2.5 py-1.5 font-roboto-condensed text-[10px] uppercase leading-none text-white transition-all duration-[50ms] hover:bg-[#7dac4b] focus:bg-[#7dac4b] active:bg-[#7dac4b] active:shadow-[inset_0_0_10px_2px_#7dac4b]"
            type="button"
          >
            <span>{text.body.applyAbilities}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
