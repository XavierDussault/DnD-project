import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";

type ProficiencyLevelText = {
  [key in ProficiencyLevel]: string;
};

export default ProficiencyLevelText;
