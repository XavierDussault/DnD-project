import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import { SkillName } from "~dtos/enums/skill-name";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { ClassFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { SkillsTextEn } from "../../Character/SkillsTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { SpeciesFeatureNameTextEn } from "../Species/SpeciesFeatureNameTextEn";
import { ProficiencyLevelTextEn } from "./ProficiencyLevelTextEn";

const customizationTitle = "Customize";
const equipmentNames = {
  ...EquipmentNameTextEn,
  ...ArmorCategoryTextEn,
  ...WeaponsTextEn,
  ...ToolsTextEn,
};
const sourcePlaceholder = "Enter Source Notes...";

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
  heroicInspiration: {
    heroicInspiration: "Heroic Inspiration",
    description:
      "Sometimes the DM or a rule gives you Heroic Inspiration. If you have Heroic Inspiration, you can expend it to reroll any die immediately after rolling it, and you must use the new roll.",
    onlyOne:
      "<strong><em>Only One at a Time.</em></strong> You can never have more than one instance of Heroic Inspiration. If something gives you Heroic Inspiration and you already have it, you can give it to a player character in your group who lacks it.",
    gainInspiration:
      "<strong><em>Gaining Heroic Inspiration.</em></strong> Your DM can give you Heroic Inspiration for a variety of reasons. Typically, DMs award it when you do something particularly heroic, in character, or entertaining. It's a reward for making the game more fun for everyone playing.",
    otherRules:
      "Other rules might allow your character to gain Heroic Inspiration independent of the DM's decision. For example, Human characters start each day with Heroic Inspiration.",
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
    equipmentNames,
    topLine: "Armor",
    bottomLine: "Class",
    slideover: {
      customizationTitle,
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
        magicBonus: "Magic Bonus",
        miscBonus: "Misc Bonus",
      },
      sourceLabels: {
        none: "None",
        unarmoredDefense: "Unarmored Defense",
      },
      form: {
        sourcePlaceholder,
        currentAC: "Override AC",
        baseAC: "Override Base Armor + DEX",
        magicBonuses: "Additional Magic Bonus",
        additionalBonus: "Additional Bonuses",
      },
    },
  },
  skills: {
    proficiencyAbbreviation: "Prof",
    modifierAbbreviation: "Mod",
    skillHeader: "Skill",
    bonusHeader: "Bonus",
    manageSkills: "Skills",
    skills: SkillsTextEn,
    abilities: AbilityTextEn,
    proficiencyLevels: ProficiencyLevelTextEn,
    slideover: {
      customizationTitle,
      equipmentNames,
      classFeaturesNames: ClassFeatureTextEn,
      featNames: FeatTextEn,
      equipmentDisadvantage: "when not proficient with armor worn",
      description: {
        [SkillName.ACROBATICS]:
          "Acrobatics allows you to stay on your feet in a tricky situation, or perform an acrobatic stunt.",
        [SkillName.ANIMAL_HANDLING]:
          "Animal Handling allows you to calm or train an animal, or get an animal to behave in a certain way.",
        [SkillName.ARCANA]:
          "Arcana allows you to recall lore about spells, magic items, and the planes of existence.",
        [SkillName.ATHLETICS]:
          "Athletics allows you to jump farther than normal, stay afloat in rough water, or break something.",
        [SkillName.DECEPTION]:
          "Deception allows you to tell a convincing lie, or wear a disguise convincingly.",
        [SkillName.HISTORY]:
          "History allows you to recall lore about historical events, people, nations, and cultures.",
        [SkillName.INSIGHT]:
          "Insight allows you to discern a person’s mood and intentions.",
        [SkillName.INTIMIDATION]:
          "Intimidation allows you to awe or threaten someone into doing what you want.",
        [SkillName.INVESTIGATION]:
          "Investigation allows you to find obscure information in books, or deduce how something works.",
        [SkillName.MEDECINE]:
          "Medicine allows you to diagnose an illness, or determine what killed the recently slain.",
        [SkillName.NATURE]:
          "Nature allows you to recall lore about terrain, plants, animals, and weather.",
        [SkillName.PERCEPTION]:
          "Perception allows you to use a combination of senses to notice something that’s easy to miss.",
        [SkillName.PERFORMANCE]:
          "Performance allows you to act, tell a story, perform music, or dance.",
        [SkillName.PERSUASION]:
          "Persuasion allows you to honestly and graciously convince someone of something.",
        [SkillName.RELIGION]:
          "Religion allows you to recall lore about gods, religious rituals, and holy symbols.",
        [SkillName.SLEIGHT_OF_HAND]:
          "Sleight of Hand allows you to pick a pocket, conceal a handheld object, or perform legerdemain.",
        [SkillName.STEALTH]:
          "Stealth allows you to escape notice by moving quietly and hiding behind things.",
        [SkillName.SURVIVAL]:
          "Survival allows you to follow tracks, forage, find a trail, or avoid natural hazards.",
      },
      selectOptions: FormsTextEn,
      form: {
        sourcePlaceholder,
        overrideScore: "Skill Override",
        magicBonus: "Skill Magic Bonus",
        additionalBonus: "Skill Misc Bonus",
        proficiencyLevel: "Skill Proficiency Level",
        statOverride: "Skill Stat Override",
      },
    },
  },
  savingThrows: {
    equipmentNames,
    abilities: AbilityTextEn,
    proficiencyLevels: ProficiencyLevelTextEn,
    savingThrow: (ability) => `${ability} Saving Throw`,
    savingThrows: "Saving Throws",
    classFeaturesNames: ClassFeatureTextEn,
    speciesFeaturesNames: SpeciesFeatureNameTextEn,
    featNames: FeatTextEn,
    spellSavingThrowAdvantage: "against Spells",
    spellAndMagicAdvantage: "against Spells and Magical Effects",
    equipmentDisadvantage: (abilityAdvantage) =>
      `on ${AbilityTextEn[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()} saves when not proficient with armor worn`,
    savingThrowAdvantage: (abilityAdvantage) =>
      `on ${AbilityTextEn[abilityAdvantage.name]
        .substring(0, 3)
        .toUpperCase()} saves`,
    savingThrowBonus: (bonus) => `+${bonus} on saves`,
    slideover: {
      customizationTitle,
      savingThrowModifiers: "Saving Throw Modifiers",
      description:
        "A saving throw — also called a save — represents an attempt to resist a spell, a trap, a poison, a disease, or a similar threat. You don’t normally decide to make a saving throw; you are forced to make one because your character or monster is at risk of harm.",
      howToRoll:
        "To make a saving throw, roll a d20 and add the appropriate ability modifier. For example, you use your Dexterity modifier for a Dexterity saving throw.",
      modifiers:
        "A saving throw can be modified by a situational bonus or penalty and can be affected by advantage and disadvantage, as determined by the DM.",
      proficiencies:
        "Each class gives proficiency in at least two saving throws. The wizard, for example, is proficient in Intelligence saves. As with skill proficiencies, proficiency in a saving throw lets a character add his or her proficiency bonus to saving throws made using a particular ability score. Some monsters have saving throw proficiencies as well.",
      difficultyClass:
        "The Difficulty Class for a saving throw is determined by the effect that causes it. For example, the DC for a saving throw allowed by a spell is determined by the caster’s spellcasting ability and proficiency bonus.",
      resultOutcome:
        "The result of a successful or failed saving throw is also detailed in the effect that allows the save. Usually, a successful save means that a creature suffers no harm, or reduced harm, from an effect.",
      selectOptions: FormsTextEn,
      form: {
        sourcePlaceholder,
        overrideScore: "Saving Throw Override",
        magicBonus: "Saving Throw Magic Bonus",
        additionalBonus: "Saving Throw Misc Bonus",
        proficiencyLevel: "Saving Throw Proficiency Level",
      },
    },
  },
};
