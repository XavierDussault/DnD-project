import { SchoolOfMagicName } from "~dtos/enums/school-of-magic-name";

type MagicSchoolText = {
  [key in SchoolOfMagicName]: string;
};

export default MagicSchoolText;
