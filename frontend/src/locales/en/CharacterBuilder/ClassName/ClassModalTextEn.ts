import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { FormsTextEn } from "../../FormsTextEn";

export const ClassModalTextEn: ClassModalText = {
  title: "Confirm Add Class",
  description: {
    hitDie: "Hit Die",
    primaryAbility: "Primary Ability",
    saves: "Saves",
    abilities: AbilityTextEn,
  },
  features: {
    level: "Level",
    feats: CharacterFeatureTextEn,
    choices: "Choices",
    select: FormsTextEn,
  },
  buttons: {
    cancelButton: "Cancel",
    confirmButton: "Add Class",
  },
};
