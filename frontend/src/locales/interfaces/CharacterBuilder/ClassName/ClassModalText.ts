import AbilityText from "../../Character/AbilityText";
import CharacterClassText from "../../Character/CharacterClassText";
import ClassFeatureText from "../../Character/ClassFeatureText";
import SkillNameText from "../../Character/SkillNameText";
import FormsText from "../../FormsText";
import ArmorText from "../Equipment/ArmorText";
import ToolsText from "../Equipment/ToolsText";
import WeaponsText from "../Equipment/WeaponsText";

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
    feats: ClassFeatureText;
    choices: string;
    select: FormsText;
  };
  classNames: CharacterClassText;
  proficiencies: {
    armor: ArmorText;
    weapons: WeaponsText;
    tools: ToolsText;
    ability: AbilityText;
    skills: SkillNameText;
  };
  buttons: { cancelButton: string; confirmButton: string };
}
