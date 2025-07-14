import FormsText from "../../FormsText";
import SpeciesFeatureNameText from "./SpeciesFeatureNameText";

export default interface SpecieModalText {
  title: string;
  description: { traits: (name: string) => string };
  features: {
    feats: SpeciesFeatureNameText;
    choices: string;
    select: FormsText;
  };
  buttons: { cancelButton: string; confirmButton: string };
}
