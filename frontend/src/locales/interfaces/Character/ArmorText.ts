import { ArmorType } from "~dtos/enums/armor-type";

export default interface ArmorText {
  [ArmorType.LIGHT]: string;
  [ArmorType.MEDIUM]: string;
  [ArmorType.HEAVY]: string;
  [ArmorType.SHIELDS]: string;
}
