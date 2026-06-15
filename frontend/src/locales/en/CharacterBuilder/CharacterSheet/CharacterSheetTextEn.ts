import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";

export const CharacterSheetTextEn: CharacterSheetText = {
  proficiencyBonus: {
    topLine: "Proficiency",
    bottomLine: "Bonus",
    slideover: {
      title: "Proficiency Bonus",
      characterBonus:
        "Characters have a proficiency bonus determined by level. The bonus scaling is determined by the following table:",
      scalingTable: createDescriptionTable(
        ["Character Level", "Proficiency Bonus"],
        [
          ["1-4", "+2"],
          ["5-8", "+3"],
          ["9-12", "+4"],
          ["13-16", "+5"],
          ["17-20", "+6"],
        ],
      ),
      monsterBonus:
        "Monsters also have this bonus, which is incorporated in their stat blocks. The bonus is used in the rules on ability checks, saving throws, and attack rolls.",
      usesLimit:
        "Your proficiency bonus can’t be added to a single die roll or other number more than once. For example, if two different rules say you can add your proficiency bonus to a Wisdom saving throw, you nevertheless add the bonus only once when you make the save.",
      bonusFactor:
        "Occasionally, your proficiency bonus might be multiplied or divided (doubled or halved, for example) before you apply it. For example, the rogue’s Expertise feature doubles the proficiency bonus for certain ability checks. If a circumstance suggests that your proficiency bonus applies more than once to the same roll, you still add it only once and multiply or divide it only once.",
      otherFactors:
        "By the same token, if a feature or effect allows you to multiply your proficiency bonus when making an ability check that wouldn’t normally benefit from your proficiency bonus, you still don’t add the bonus to the check. For that check your proficiency bonus is 0, given the fact that multiplying 0 by any number is still 0. For instance, if you lack proficiency in the History skill, you gain no benefit from a feature that lets you double your proficiency bonus when you make Intelligence (History) checks.",
      generalRules:
        "In general, you don’t multiply your proficiency bonus for attack rolls or saving throws. If a feature or effect allows you to do so, these same rules apply.",
    },
  },
  initiative: {
    label: "Initiative",
    slideover: {
      scoreCalculationDescription:
        "Initiative scores can replace rolls at your DM's discretion. Your initiative score equals 10 plus your DEX modifier.",
      initiativeScore: "Initiative Score",
      withAdvantage: "With Advantage",
      withDisadvantage: "With Disadvantage",
      objective:
        "Initiative determines the order of turns during combat. When combat starts, every participant rolls Initiative; they make a Dexterity check that determines their place in the Initiative order. The DM rolls for monsters.",
      surprise:
        "<strong><em>Surprise.</em></strong> If a combatant is surprised by combat starting, that combatant has Disadvantage on their Initiative roll. For example, if an ambusher starts combat while hidden from a foe who is unaware that combat is starting, that foe is surprised.",
      order:
        "<strong><em>Initiative Order.</em></strong> A combatant’s check total is called their Initiative count, or Initiative for short. The DM ranks the combatants, from highest to lowest Initiative. This is the order in which they act during each round. The Initiative order remains the same from round to round.",
      ties: "<strong><em>Ties.</em></strong> If a tie occurs, the DM decides the order among tied monsters, and the players decide the order among tied characters. The DM decides the order if the tie is between a monster and a player character.",
      replacementRule:
        "Sometimes a DM might have combatants use their Initiative scores instead of rolling Initiative. Your Initiative score equals 10 plus your Dexterity modifier. If you have Advantage on Initiative rolls, increase your Initiative score by 5. If you have Disadvantage on those rolls, decrease that score by 5.",
    },
  },
  armorClass: {
    topLine: "Armor",
    bottomLine: "Class",
    equipmentNames: {
      ...EquipmentNameTextEn,
      ...ArmorCategoryTextEn,
      ...WeaponsTextEn,
      ...ToolsTextEn,
    },
    slideover: {
      armorClass: "Armor Class",
      description:
        "Your Armor Class (AC) represents how well your character avoids being wounded in battle. Things that contribute to your AC include the armor you wear, the shield you carry, and your Dexterity modifier. Not all characters wear armor or carry shields, however. Without armor or a shield, your character’s AC equals 10 + his or her Dexterity modifier. If your character wears armor, carries a shield, or both, calculate your AC using the rules in the Equipment section. Record your AC on your character sheet.",
      customizationTitle: "Customize",
      override: "Override",
      factorLabels: {
        baseArmor: "Base Armor",
        armor: "Armor",
        shield: "Shield",
        dexterityBonus: "Dexterity Bonus",
        armorAndDexBonus: "Base Armor + DEX (Override)",
        unarmoredBonus: "Unarmored Bonus",
        magicBonus: "Magic Bonus",
        miscBonus: "Misc Bonus",
      },
      sourceLabels: {
        none: "None",
        unarmoredDefense: "Unarmored Defense",
      },
      form: {
        currentAC: "Override AC",
        baseAC: "Override Base Armor + DEX",
        magicBonuses: "Additional Magic Bonus",
        additionalBonus: "Additional Bonuses",
        sourcePlaceholder: "Enter Source Notes...",
      },
    },
  },
};
