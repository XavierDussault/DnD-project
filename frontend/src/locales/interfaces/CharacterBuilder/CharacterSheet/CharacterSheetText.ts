import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";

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
}
