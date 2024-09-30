import AbilityText from "../../Character/AbilityText";
import CharacterFeatureText from "../../Character/CharacterFeatureText";

export default interface ClassModalText {
  title: string;
  description: {
    hitDie: string;
    primaryAbility: string;
    saves: string;
    abilities: AbilityText;
  };
  features: { level: string; feats: CharacterFeatureText };
  buttons: { cancelButton: string; confirmButton: string };
}
