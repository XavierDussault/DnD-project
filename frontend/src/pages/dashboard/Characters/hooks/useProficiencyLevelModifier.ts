import { Character } from "~dtos/dto/character-dto";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";

export default function useProficiencyLevelModifier(
  proficiencyLevel: ProficiencyLevel,
  character: Character,
) {


  let proficiencyBonus = 0;
  if (proficiencyLevel === ProficiencyLevel.EXPERTISE) {
    proficiencyBonus = character.proficiencyBonus * 2;
  } else if (proficiencyLevel === ProficiencyLevel.PROFICIENT) {
    proficiencyBonus = character.proficiencyBonus;
  } else if (proficiencyLevel === ProficiencyLevel.HALF_PROFICIENT) {
    proficiencyBonus = Math.floor(character.proficiencyBonus / 2);
  }

  return proficiencyBonus;
}
