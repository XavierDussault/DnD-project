import { ClassName } from "~dtos/enums/class-name";

export default interface CharacterClassText {
  [ClassName.BARBARIAN]: string;
  [ClassName.BARD]: string;
  [ClassName.CLERIC]: string;
  [ClassName.DRUID]: string;
  [ClassName.FIGHTER]: string;
  [ClassName.MONK]: string;
  [ClassName.PALADIN]: string;
  [ClassName.RANGER]: string;
  [ClassName.ROGUE]: string;
  [ClassName.SORCERER]: string;
  [ClassName.WARLOCK]: string;
  [ClassName.WIZARD]: string;
  [ClassName.ARTIFICER]: string;
}
