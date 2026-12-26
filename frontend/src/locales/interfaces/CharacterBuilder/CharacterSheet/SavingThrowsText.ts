import AbilityAdvantage from "~dtos/types/ability-advantage.type";
import AbilityText from "../../Character/AbilityText";
import ClassFeatureText from "../../Character/ClassFeatureText";
import FeatText from "../../Character/FeatText";
import FormsText from "../../FormsText";
import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";
import SpeciesFeatureNameText from "../Species/SpeciesFeatureNameText";
import ConditionText from "./ConditionText";
import ProficiencyLevelText from "./ProficiencyLevelText";

export default interface SavingThrowsText {
  abilities: AbilityText;
  savingThrow: (ability: string) => string;
  manage: string;
  savingThrows: string;
  spellSavingThrowAdvantage: string;
  spellAndMagicAdvantage: string;
  savingThrowBonus: (bonus: number) => string;
  savingThrowAdvantage: (abilityAdvantage: AbilityAdvantage) => string;
  equipmentDisadvantage: (abilityAdvantage: AbilityAdvantage) => string;
  proficiencyLevels: ProficiencyLevelText;
  equipmentNames: AllEquipmentNamesText;
  classFeaturesNames: ClassFeatureText;
  speciesFeaturesNames: SpeciesFeatureNameText;
  featNames: FeatText;
  conditionNames: ConditionText;
  conditionDisadvantage: (abilityAdvantage: AbilityAdvantage) => string;
  exhaustionDisadvantage: string;
  exhaustionLevelSource: (level: number) => string;
  slideover: {
    savingThrowModifiers: string;
    customizationTitle: string;
    description: string;
    howToRoll: string;
    modifiers: string;
    proficiencies: string;
    difficultyClass: string;
    resultOutcome: string;
    selectOptions: FormsText;
    form: {
      overrideScore: string;
      magicBonus: string;
      additionalBonus: string;
      proficiencyLevel: string;
      sourcePlaceholder: string;
    };
  };
}
