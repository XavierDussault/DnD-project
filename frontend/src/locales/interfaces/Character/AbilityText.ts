import { Ability } from "~dtos/enums/ability";

export default interface AbilityText {
  [Ability.STRENGTH]: string;
  [Ability.DEXTERITY]: string;
  [Ability.CONSTITUTION]: string;
  [Ability.INTELLIGENCE]: string;
  [Ability.WISDOM]: string;
  [Ability.CHARISMA]: string;
}
