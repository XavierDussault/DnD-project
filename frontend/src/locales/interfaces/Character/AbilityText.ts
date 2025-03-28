import { Ability } from "~dtos/enums/ability";

type AbilityText = {
  [key in Ability]: string;
};

export default AbilityText;
