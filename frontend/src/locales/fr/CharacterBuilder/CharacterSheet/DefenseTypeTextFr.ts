import DefenseTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/DefenseTypeText";
import { DefenseType } from "~dtos/enums/defense-type";

export const DefenseTypeTextFr: DefenseTypeText = {
  [DefenseType.IMMUNITY]: "Immunité",
  [DefenseType.RESISTANCE]: "Résistance",
  [DefenseType.VULNERABILITY]: "Vulnérabilité",
};
