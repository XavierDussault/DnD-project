import AbilityText from "../../Character/AbilityText";
import ArmorText from "../Equipment/ArmorText";
import CharacterClassText from "../../Character/CharacterClassText";
import CharacterFeatureText from "../../Character/CharacterFeatureText";
import SkillsText from "../../Character/SkillsText";
import ToolsText from "../Equipment/ToolsText";
import WeaponsText from "../Equipment/WeaponsText";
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
