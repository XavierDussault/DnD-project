import SkillsText from "@/locales/interfaces/CharacterBuilder/SkillsText";
import { SkillName } from "~dtos/enums/skill-name";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { ClassFeatureTextEn } from "../../Character/CharacterFeatureTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { SkillNameTextEn } from "../../Character/SkillNameTextEn";
import { FormsTextEn } from "../../FormsTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { ConditionTextEn } from "./ConditionTextEn";
import { ProficiencyLevelTextEn } from "./ProficiencyLevelTextEn";

export const SkillsTextEn: SkillsText = {
  proficiency: "Proficiency",
  modifier: "Modifier",
  proficiencyAbbreviation: "Prof",
  modifierAbbreviation: "Mod",
  skillHeader: "Skill",
  bonusHeader: "Bonus",
  manageSkills: "Skills",
  skills: SkillNameTextEn,
  abilities: AbilityTextEn,
  proficiencyLevels: ProficiencyLevelTextEn,
  slideover: {
    customizationTitle: "Customize",
    equipmentNames: {
      ...EquipmentNameTextEn,
      ...ArmorCategoryTextEn,
      ...WeaponsTextEn,
      ...ToolsTextEn,
    },
    classFeaturesNames: ClassFeatureTextEn,
    featNames: FeatTextEn,
    conditionNames: ConditionTextEn,
    equipmentDisadvantage: "when not proficient with armor worn",
    exhaustionLevelSource: (level) => `Exhaustion Level ${level}`,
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
      [SkillName.MEDICINE]:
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
      sourcePlaceholder: "Enter Source Notes...",
      overrideScore: "Skill Override",
      magicBonus: "Skill Magic Bonus",
      additionalBonus: "Skill Misc Bonus",
      proficiencyLevel: "Skill Proficiency Level",
      statOverride: "Skill Stat Override",
    },
  },
};
