import { SubClassName } from "~dtos/enums/subclass-name";

type CharacterSubClassText = {
  [key in SubClassName]: string;
};

export default CharacterSubClassText;
