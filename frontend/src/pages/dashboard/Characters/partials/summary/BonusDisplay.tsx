import AbilityText from "@/locales/interfaces/Character/AbilityText";
import { Ability } from "~dtos/enums/ability";
import { displayModifier } from "~dtos/utils/commonUtils";

interface Props {
  readonly bonus?: {
    mode: "attack" | "dc";
    value: number;
    ability?: Ability;
  };
  readonly text: AbilityText;
}

export default function BonusDisplay({ bonus, text }: Props) {
  let content;

  if (!bonus) {
    content = <span className="text-sm font-bold text-black">--</span>;
  } else if (bonus.mode === "attack") {
    content = (
      <button
        type="button"
        className="w-10.5 box-border inline-flex h-9 cursor-pointer select-none items-center justify-center rounded-sm border border-[#bfccd6] bg-transparent px-1.5 py-px text-xl text-[#394b59]"
      >
        <span className="inline-flex items-center align-top text-[#12181c]">
          <span className="mr-px text-xs text-[color-mix(in_srgb,#12181c_60%,transparent)]">
            {displayModifier(bonus.value)}
          </span>
          <span>{Math.abs(bonus.value)}</span>
        </span>
      </button>
    );
  } else {
    content = (
      <div className="font-bold">
        <span className="text-sm leading-none text-[#12181c]">
          {bonus.value}
        </span>
        {bonus.ability && (
          <span className="block text-[10px] uppercase leading-none text-[#75838b]">
            {text[bonus.ability].substring(0, 3)}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center text-base">{content}</div>
  );
}
