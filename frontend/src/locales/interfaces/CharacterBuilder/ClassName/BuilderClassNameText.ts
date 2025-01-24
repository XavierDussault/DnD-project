import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import ClassModalText from "./ClassModalText";
import CharacterClassText from "../../Character/CharacterClassText";
import ManageXpModalText from "./ManageXpModalText";
import ManageHpModalText from "./ManageHpModalText";
import AbilityText from "../../Character/AbilityText";
import ArmorText from "../../Character/ArmorText";
import SkillsText from "../../Character/SkillsText";
import WeaponsText from "../../Character/WeaponsText";
import ToolsText from "../../Character/ToolsText";
import ConfirmDeleteModalText from "../../Modals/ConfirmDeleteModalText";
import TerrainText from "../../Character/TerrainText";
import EnemyTypeText from "../../Enemy/EnemyTypeText";
import LanguageText from "../../Character/LanguageText";
import HumanoidRaceText from "../../Enemy/HumanoidRaceText";

export default interface BuilderClassNameText {
  title: string;
  coreRules: string;
  legacy: string;
  otherSource: string;
  characterLevel: string;
  manageXp: string;
  milestoneAdvancement: string;
  maxHitPoints: string;
  hitDice: string;
  manageHp: string;
  tabs: { classFeatures: string; spells: string };
  level: string;
  availableLater: string;
  proficiencies: {
    armor: ArmorText;
    weapons: WeaponsText;
    tools: ToolsText;
    ability: AbilityText;
    skills: SkillsText;
  };
  classModal: ClassModalText;
  xpModal: ManageXpModalText;
  hpModal: ManageHpModalText;
  removeClassModal: ConfirmDeleteModalText;
  classNames: CharacterClassText;
  terrains: TerrainText;
  favoredEnemy: EnemyTypeText;
  languages: LanguageText;
  humanoid: HumanoidRaceText;
  explanations: ExplanationSectionText[];
}
