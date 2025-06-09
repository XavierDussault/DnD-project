import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { AbilityTextFr } from "../../Character/AbilityTextFr";
import { CharacterFeatureTextFr } from "../../Character/CharacterFeatureTextFr";
import { FormsTextFr } from "../../FormsTextFr";
import { ActionTextFr } from "../../ActionTextFr";

export const ClassModalTextFr: ClassModalText = {
  title: "Confirmer la classe",
  description: {
    hitDie: "Dé de vie",
    primaryAbility: "Aptitude principale",
    saves: "Sauvetages",
    abilities: AbilityTextFr,
  },
  features: {
    level: "Niveau",
    feats: CharacterFeatureTextFr,
    choices: "choix",
    select: FormsTextFr,
  },
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: "Ajouter la classe",
  },
};
