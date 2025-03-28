import { ClassName } from "~dtos/enums/class-name";

type CharacterClassText = {
  [key in ClassName]: string;
};

export default CharacterClassText;
