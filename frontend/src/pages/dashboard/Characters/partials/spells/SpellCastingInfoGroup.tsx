import Tippy from "@/components/Base/Tippy";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import CharacterSubClassText from "@/locales/interfaces/Character/CharacterSubClassText";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { displayModifier } from "~dtos/utils/commonUtils";

interface Props {
  readonly section: { key: string; name: string; displaySign: boolean };
  readonly spellCastingData: {
    characterClasses: (ClassName | SubClassName)[];
    value: number;
  }[];
  readonly text: CharacterClassText & CharacterSubClassText;
}

export default function SpellCastingInfoGroup({
  section,
  spellCastingData,
  text,
}: Props) {
  return (
    <div className="flex flex-col items-center justify-between font-roboto-condensed font-bold leading-none">
      <div className="flex">
        {spellCastingData.map(({ characterClasses, value }, index) => (
          <Tippy
            key={`${section.key}-${value}`}
            content={characterClasses
              .map((className) => text[className])
              .sort((a, b) => a.localeCompare(b))
              .join(", ")}
          >
            <span className="inline-flex items-center align-top text-base leading-none">
              {section.displaySign && (
                <span className="mr-px text-xs text-[color-mix(in_srgb,#12181c_60%,transparent)]">
                  {displayModifier(value)}
                </span>
              )}
              <span>{Math.abs(value)}</span>
            </span>
            {index < spellCastingData.length - 1 && (
              <span className="mx-1 text-[#d8d8d8]">|</span>
            )}
          </Tippy>
        ))}
      </div>
      <div className="text-[10px] uppercase text-[#75838b]">{section.name}</div>
    </div>
  );
}
