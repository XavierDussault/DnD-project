import CharacterBackgroundText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterBackgroundText";
import { ReactNode } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Alignment } from "~dtos/enums/alignment";

export const CHARACTERISTIC_TYPES = [
  "alignment",
  "gender",
  "eyes",
  "size",
  "height",
  "faith",
  "hair",
  "skin",
  "age",
  "weight",
] as const;

export type CharacterCharacteristicType = (typeof CHARACTERISTIC_TYPES)[number];

interface Props {
  readonly character: Character;
  readonly characteristic: CharacterCharacteristicType;
  readonly text: CharacterBackgroundText["characteristicsSection"];
}

export default function CharacterCharacteristic({
  character,
  characteristic,
  text,
}: Props) {
  const label = text[characteristic];
  let value: ReactNode;

  switch (characteristic) {
    case "alignment":
      value = character.characteristics.alignment
        ? text.alignments[character.characteristics.alignment as Alignment]
        : "--";
      break;
    case "size":
      value = character.size ? text.sizes[character.size] : undefined;
      break;
    case "weight":
      value = (
        <span className="text-[color-mix(in_srgb,#12181c,transparent_10%)]">
          <span>{character.characteristics.weight ?? 0}</span>
          <span className="ml-0.75 text-[10px] text-[color-mix(in_srgb,#12181c_60%,transparent)]">
            lbs.
          </span>
        </span>
      );
      break;
    default:
      value = character.characteristics[characteristic] || "--";
  }

  return (
    <div
      className="my-1.5 block cursor-[inherited] border-none bg-none p-0 leading-[1.4]"
      role="listitem"
    >
      <p className="block text-[11px] font-bold uppercase leading-[1.4]">
        {label}
      </p>
      <p className="m-0 block text-[13px] leading-[1.4] text-[color-mix(in_srgb,#12181c,transparent_10%)]">
        {value}
      </p>
    </div>
  );
}
