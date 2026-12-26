import SavingThrowsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/SavingThrowsText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { ClassFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { SpeciesFeatureNameTextEn } from "../Species/SpeciesFeatureNameTextEn";
import { ConditionTextEn } from "./ConditionTextEn";
import { ProficiencyLevelTextEn } from "./ProficiencyLevelTextEn";

export const SavingThrowsTextEn: SavingThrowsText = {
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  abilities: AbilityTextEn,
  proficiencyLevels: ProficiencyLevelTextEn,
  savingThrow: (ability) => `${ability} Saving Throw`,
  manage: "Manage",
  savingThrows: "Saving Throws",
  classFeaturesNames: ClassFeatureTextEn,
  speciesFeaturesNames: SpeciesFeatureNameTextEn,
  featNames: FeatTextEn,
  conditionNames: ConditionTextEn,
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
  conditionDisadvantage: (abilityAdvantage) =>
    `on ${AbilityTextEn[abilityAdvantage.name]
      .substring(0, 3)
      .toUpperCase()} saves`,
  exhaustionDisadvantage: "on all saving throws",
  exhaustionLevelSource: (level) => `Exhaustion Level ${level}`,
  slideover: {
    customizationTitle: "Customize",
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
      sourcePlaceholder: "Enter Source Notes...",
      overrideScore: "Saving Throw Override",
      magicBonus: "Saving Throw Magic Bonus",
      additionalBonus: "Saving Throw Misc Bonus",
      proficiencyLevel: "Saving Throw Proficiency Level",
    },
  },
};
