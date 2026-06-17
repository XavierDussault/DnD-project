import ProficiencyLevelText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ProficiencyLevelText";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";

export const ProficiencyLevelTextEn: ProficiencyLevelText = {
  [ProficiencyLevel.NOT_PROFICIENT]: ProficiencyLevel.NOT_PROFICIENT,
  [ProficiencyLevel.PROFICIENT]: ProficiencyLevel.PROFICIENT,
  [ProficiencyLevel.HALF_PROFICIENT]: ProficiencyLevel.HALF_PROFICIENT,
  [ProficiencyLevel.EXPERTISE]: ProficiencyLevel.EXPERTISE,
};
