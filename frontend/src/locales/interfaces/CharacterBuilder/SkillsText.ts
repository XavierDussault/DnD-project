import { SkillName } from "~dtos/enums/skill-name";
import AbilityText from "../Character/AbilityText";
import ClassFeatureText from "../Character/ClassFeatureText";
import FeatText from "../Character/FeatText";
import SkillNameText from "../Character/SkillNameText";
import FormsText from "../FormsText";
import ConditionText from "./CharacterSheet/ConditionText";
import ProficiencyLevelText from "./CharacterSheet/ProficiencyLevelText";
import { AllEquipmentNamesText } from "./Equipment/EquipmentCardText";

export default interface SkillsText {
  proficiency: string;
  modifier: string;
  proficiencyAbbreviation: string;
  modifierAbbreviation: string;
  skillHeader: string;
  bonusHeader: string;
  manageSkills: string;
  skills: SkillNameText;
  abilities: AbilityText;
  proficiencyLevels: ProficiencyLevelText;
  slideover: {
    customizationTitle: string;
    equipmentNames: AllEquipmentNamesText;
    classFeaturesNames: ClassFeatureText;
    featNames: FeatText;
    conditionNames: ConditionText;
    exhaustionLevelSource: (level: number) => string;
    equipmentDisadvantage: string;
    description: { [key in SkillName]: string };
    selectOptions: FormsText;
    form: {
      overrideScore: string;
      magicBonus: string;
      additionalBonus: string;
      proficiencyLevel: string;
      statOverride: string;
      sourcePlaceholder: string;
    };
  };
}
