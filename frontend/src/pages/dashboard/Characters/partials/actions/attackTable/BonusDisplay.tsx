import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Ability } from "~dtos/enums/ability";
import { displayModifier } from "~dtos/utils/commonUtils";

interface Props {
  readonly bonus?: {
    mode: "attack" | "dc";
    value: number;
    ability?: Ability;
  };
  readonly text: CharacterSheetText["actions"];
}

export default function BonusDisplay({ bonus, text }: Props) {
  if (!bonus) {
    return <span className="text-sm font-bold text-black">--</span>;
  }

  if (bonus.mode === "attack") {
    return (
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
  }

  return (
    <div className="font-bold">
      <span className="text-sm leading-none text-[#12181c]">{bonus.value}</span>
      {bonus.ability && (
        <span className="block text-[10px] uppercase leading-none text-[#75838b]">
          {text.abilityNames[bonus.ability].substring(0, 3)}
        </span>
      )}
    </div>
  );
}
