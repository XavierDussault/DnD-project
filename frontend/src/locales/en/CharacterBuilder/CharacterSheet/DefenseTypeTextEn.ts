import DefenseTypeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/DefenseTypeText";
import { DefenseType } from "~dtos/enums/defense-type";

export const DefenseTypeTextEn: DefenseTypeText = {
  [DefenseType.IMMUNITY]: DefenseType.IMMUNITY,
  [DefenseType.RESISTANCE]: DefenseType.RESISTANCE,
  [DefenseType.VULNERABILITY]: DefenseType.VULNERABILITY,
};
