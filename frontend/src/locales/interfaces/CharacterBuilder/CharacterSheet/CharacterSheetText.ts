import { SkillName } from "~dtos/enums/skill-name";
import AbilityAdvantage from "~dtos/types/ability-advantage";
import AbilityText from "../../Character/AbilityText";
import ClassFeatureText from "../../Character/ClassFeatureText";
import FeatText from "../../Character/FeatText";
import SkillsText from "../../Character/SkillsText";
import FormsText from "../../FormsText";
import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";
import SpeciesFeatureNameText from "../Species/SpeciesFeatureNameText";
import ProficiencyLevelText from "./ProficiencyLevelText";

export default interface CharacterSheetText {
  proficiencyBonus: {
    topLine: string;
    bottomLine: string;
    slideover: {
      title: string;
      characterBonus: string;
      scalingTable: string;
      monsterBonus: string;
      usesLimit: string;
      bonusFactor: string;
      otherFactors: string;
      generalRules: string;
    };
  };
  heroicInspiration: {
    heroicInspiration: string;
    description: string;
    onlyOne: string;
    gainInspiration: string;
    otherRules: string;
  };
  initiative: {
    label: string;
    slideover: {
      scoreCalculationDescription: string;
      initiativeScore: string;
      withAdvantage: string;
      withDisadvantage: string;
      objective: string;
      surprise: string;
      order: string;
      ties: string;
      replacementRule: string;
    };
  };
  armorClass: {
    topLine: string;
    bottomLine: string;
    equipmentNames: AllEquipmentNamesText;
    slideover: {
      armorClass: string;
      description: string;
      customizationTitle: string;
      override: string;
      factorLabels: {
        baseArmor: string;
        armor: string;
        shield: string;
        dexterityBonus: string;
        armorAndDexBonus: string;
        unarmoredBonus: string;
        magicBonus: string;
        miscBonus: string;
      };
      sourceLabels: {
        none: string;
        unarmoredDefense: string;
      };
      form: {
        currentAC: string;
        baseAC: string;
        magicBonuses: string;
        additionalBonus: string;
        sourcePlaceholder: string;
      };
    };
  };
  skills: {
    proficiencyAbbreviation: string;
    modifierAbbreviation: string;
    skillHeader: string;
    bonusHeader: string;
    manageSkills: string;
    skills: SkillsText;
    abilities: AbilityText;
    proficiencyLevels: ProficiencyLevelText;
    slideover: {
      customizationTitle: string;
      equipmentNames: AllEquipmentNamesText;
      classFeaturesNames: ClassFeatureText;
      featNames: FeatText;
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
  };
  savingThrows: {
    abilities: AbilityText;
    savingThrow: (ability: string) => string;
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
  };
}
