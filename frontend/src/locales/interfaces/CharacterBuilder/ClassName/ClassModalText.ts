import AbilityText from "../../Character/AbilityText";
import CharacterFeatureText from "../../Character/CharacterFeatureText";
import FormsText from "../../FormsText";

export default interface ClassModalText {
  title: string;
  description: {
    hitDie: string;
    primaryAbility: string;
    saves: string;
    abilities: AbilityText;
  };
  features: {
    level: string;
    feats: CharacterFeatureText;
    choices: string;
    select: FormsText;
  };
  buttons: { cancelButton: string; confirmButton: string };
}
