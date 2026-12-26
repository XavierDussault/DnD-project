import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { getTotalProficiencyBonus } from "~dtos/utils/equipmentUtils";
import CharacterArmorClass from "./armorClass/CharacterArmorClass";
import CharacterStatuses from "./CharacterStatuses";
import CharacterInitiative from "./initiative/CharacterInitiative";
import CharacterProficiencyBonus from "./proficiencyBonus/CharacterProficiencyBonus";
import CharacterSpeed from "./speed/CharacterSpeed";

interface Props {
  readonly character: Character;
  readonly characterSheet: CharacterSheet;
  readonly equippedItems: Inventory["items"];
  readonly text: CharacterSheetText;
}

export default function CombatSection({
  character,
  characterSheet,
  equippedItems,
  text,
}: Props) {
  return (
    <div className="z-1 duration-250 md:mb-1.25 top-18 absolute inset-0 border-y border-b-[#c53131] border-t-[#75838b] bg-[#404040] text-white transition-all delay-200 md:static md:mt-5 md:border-0 md:bg-transparent">
      <div className="flex items-end justify-between bg-[#404040] p-2 text-white md:items-center md:bg-transparent md:text-black">
        <CharacterProficiencyBonus
          bonus={getTotalProficiencyBonus(character, equippedItems)}
          text={text.proficiencyBonus}
        />
        <CharacterSpeed
          character={character}
          characterSheet={characterSheet}
          text={text.speeds}
        />
        <CharacterInitiative
          character={character}
          characterSheet={characterSheet}
          text={text.initiative}
          equippedItems={equippedItems}
        />
        <CharacterArmorClass
          character={character}
          equippedItems={equippedItems}
          text={text.armorClass}
          characterSheet={characterSheet}
        />
        <CharacterStatuses
          character={character}
          characterSheet={characterSheet}
          equippedItems={equippedItems}
          text={text}
        />
      </div>
    </div>
  );
}
