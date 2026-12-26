import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { getTotalProficiencyBonus } from "~dtos/utils/equipmentUtils";

export default function useProficiencyLevelModifier(
  proficiencyLevel: ProficiencyLevel,
  character: Character,
  equippedItems: Inventory["items"],
) {
  const totalProficiencyBonus = getTotalProficiencyBonus(
    character,
    equippedItems,
  );

  let proficiencyBonus = 0;
  if (proficiencyLevel === ProficiencyLevel.EXPERTISE) {
    proficiencyBonus = totalProficiencyBonus * 2;
  } else if (proficiencyLevel === ProficiencyLevel.PROFICIENT) {
    proficiencyBonus = totalProficiencyBonus;
  } else if (proficiencyLevel === ProficiencyLevel.HALF_PROFICIENT) {
    proficiencyBonus = Math.floor(totalProficiencyBonus / 2);
  }

  return proficiencyBonus;
}
