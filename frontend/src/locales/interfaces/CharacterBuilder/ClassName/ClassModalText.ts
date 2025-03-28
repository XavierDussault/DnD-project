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
  features: {
    level: string;
    feats: CharacterFeatureText;
    choices: string;
    placeholder: (value: string) => string;
    placeholdersValues: {
      skills: string;
      tools: string;
      abilityScores: string;
      fightingStyle: string;
      favoredTerrain: string;
      favoredEnemy: string;
      languages: string;
      humanoid: string;
      expertise: string;
      metamagic: string;
      spell: string;
      defaultOption: string;
    };
    spellDetails: string;
  };
  buttons: { cancelButton: string; confirmButton: string };
}
