import { SkillName } from "~dtos/enums/skill-name";

type SkillNameText = {
  [key in SkillName]: string;
};

export default SkillNameText;
