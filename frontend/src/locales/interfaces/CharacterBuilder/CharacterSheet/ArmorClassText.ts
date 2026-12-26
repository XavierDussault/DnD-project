import { AllEquipmentNamesText } from "../Equipment/EquipmentCardText";

export default interface ArmorClassText {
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
      fightingStyle: string;
      magicBonus: string;
      miscBonus: string;
    };
    sourceLabels: {
      none: string;
      unarmoredDefense: string;
      draconicResilience: string;
      defense: string;
    };
    form: {
      currentAC: string;
      baseAC: string;
      magicBonuses: string;
      additionalBonus: string;
      sourcePlaceholder: string;
    };
  };
}
