import ProficiencyLevelText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ProficiencyLevelText";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";

export const ProficiencyLevelTextFr: ProficiencyLevelText = {
  [ProficiencyLevel.NOT_PROFICIENT]: "Non maîtrisé",
  [ProficiencyLevel.PROFICIENT]: "Maîtrisé",
  [ProficiencyLevel.HALF_PROFICIENT]: "Semi-maîtrisé",
  [ProficiencyLevel.EXPERTISE]: "Expertise",
};
