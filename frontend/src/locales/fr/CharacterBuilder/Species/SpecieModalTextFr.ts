import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { FormsTextFr } from "../../FormsTextFr";
import { SpeciesFeatureNameTextFr } from "./SpeciesFeatureNameTextFr";
import { ActionTextFr } from "../../ActionTextFr";

export const SpecieModalTextFr: SpecieModalText = {
  title: "Confirmer l'espèce",
  description: { traits: (name) => `Traits ${name}` },
  features: {
    feats: SpeciesFeatureNameTextFr,
    choices: "Choix",
    select: FormsTextFr,
  },
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: ActionTextFr.confirm,
  },
};
