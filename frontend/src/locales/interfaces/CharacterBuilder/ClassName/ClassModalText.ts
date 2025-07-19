import AbilityText from "../../Character/AbilityText";
import ArmorText from "../../Character/ArmorText";
import CharacterClassText from "../../Character/CharacterClassText";
import CharacterFeatureText from "../../Character/CharacterFeatureText";
import SkillsText from "../../Character/SkillsText";
import ToolsText from "../../Character/ToolsText";
import WeaponsText from "../../Character/WeaponsText";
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
  classNames: CharacterClassText;
  proficiencies: {
    armor: ArmorText;
    weapons: WeaponsText;
    tools: ToolsText;
    ability: AbilityText;
    skills: SkillsText;
  };
  buttons: { cancelButton: string; confirmButton: string };
}
