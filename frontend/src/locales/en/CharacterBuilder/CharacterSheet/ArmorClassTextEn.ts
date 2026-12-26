import ArmorClassText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ArmorClassText";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";

export const ArmorClassTextEn: ArmorClassText = {
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  topLine: "Armor",
  bottomLine: "Class",
  slideover: {
    customizationTitle: "Customize",
    armorClass: "Armor Class",
    description:
      "Your Armor Class (AC) represents how well your character avoids being wounded in battle. Things that contribute to your AC include the armor you wear, the shield you carry, and your Dexterity modifier. Not all characters wear armor or carry shields, however. Without armor or a shield, your character’s AC equals 10 + his or her Dexterity modifier. If your character wears armor, carries a shield, or both, calculate your AC using the rules in the Equipment section. Record your AC on your character sheet.",
    override: "Override",
    factorLabels: {
      baseArmor: "Base Armor",
      armor: "Armor",
      shield: "Shield",
      dexterityBonus: "Dexterity Bonus",
      armorAndDexBonus: "Base Armor + DEX (Override)",
      unarmoredBonus: "Unarmored Bonus",
      fightingStyle: "Fighting Style",
      magicBonus: "Magic Bonus",
      miscBonus: "Misc Bonus",
    },
    sourceLabels: {
      none: "None",
      unarmoredDefense: "Unarmored Defense",
      draconicResilience: "Draconic Resilience",
      defense: "Defense",
    },
    form: {
      sourcePlaceholder: "Enter Source Notes...",
      currentAC: "Override AC",
      baseAC: "Override Base Armor + DEX",
      magicBonuses: "Additional Magic Bonus",
      additionalBonus: "Additional Bonuses",
    },
  },
};
