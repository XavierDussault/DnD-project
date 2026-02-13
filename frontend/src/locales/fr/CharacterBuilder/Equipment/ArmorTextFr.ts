import ArmorText from "@/locales/interfaces/CharacterBuilder/Equipment/ArmorText";
import { ArmorType } from "~dtos/enums/armor-type";

export const ArmorTextFr: ArmorText = {
  [ArmorType.LIGHT]: "légère",
  [ArmorType.MEDIUM]: "moyenne",
  [ArmorType.HEAVY]: "lourde",
  [ArmorType.SHIELDS]: "Bouclier",
};
