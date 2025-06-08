import { SkillName } from "~dtos/enums/skill-name";

type SkillsText = {
  [key in SkillName]: string;
};

export default SkillsText;
