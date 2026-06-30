import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { DefenseType } from "~dtos/enums/DefenseType";
import CharacterDefense from "../CharacterDefense";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly isMediumSize: boolean;
}

export default function CharacterDefenses({
  character,
  characterSheet,
  isMediumSize,
}: Props) {
  return isMediumSize ? (
    <div className="mb-1.5 w-full md:mb-2.5">
      <div className="leading-3.5 py-1.25 md:p-1.25 md:leading-4.5 cursor-pointer rounded-[3px] border border-theme-1 bg-[#333] px-2 text-center font-roboto-condensed text-[10px] font-bold uppercase md:bg-white md:text-[13px] md:text-black">
        Defenses
      </div>
    </div>
  ) : (
    <div className="relative min-w-0 flex-1 cursor-pointer overflow-hidden px-2.5 py-0">
      <div className="font-roboto-condensed text-[13px] font-bold uppercase">
        Defenses
      </div>
      {character.damageImmunity ||
      character.conditionImmunity ||
      character.damageResistance ? (
        <>
          {[character.damageResistance].flatMap((_immunity, i) => (
            <CharacterDefense
              type={DefenseType.RESISTANCE}
              key={`resistance-${i}`}
            />
          ))}
          {[character.conditionImmunity, character.damageImmunity].flatMap(
            (_immunity, i) => (
              <CharacterDefense
                type={DefenseType.IMMUNITY}
                key={`immunity-${i}`}
              />
            ),
          )}
        </>
      ) : (
        <div className="font-roboto-condensed text-[#75838b]">
          Resistances, Immunities, or Vulnerabilities
        </div>
      )}
    </div>
  );
}
