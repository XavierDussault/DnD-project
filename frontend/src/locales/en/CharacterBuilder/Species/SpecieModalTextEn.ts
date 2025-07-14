import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { SpeciesFeatureNameTextEn } from "./SpeciesFeatureNameTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ActionTextEn } from "../../ActionTextEn";

export const SpecieModalTextEn: SpecieModalText = {
  title: "Confirm Species",
  description: { traits: (name) => `${name} traits` },
  features: {
    feats: SpeciesFeatureNameTextEn,
    choices: "Choices",
    select: FormsTextEn,
  },
  buttons: {
    cancelButton: ActionTextEn.cancel,
    confirmButton: ActionTextEn.confirm,
  },
};
