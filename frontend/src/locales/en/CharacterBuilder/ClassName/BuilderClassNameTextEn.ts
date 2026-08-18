import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { CharacterSubClassTextEn } from "../../Character/CharacterSubClassTextEn";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";
import { EldritchInvocationEn } from "../../Character/EldritchInvocationTextEn";
import { FeatTextEn } from "../../Character/FeatTextEn";
import { FourElementsDisciplineTextEn } from "../../Character/FourElementsDisciplineTextEn";
import { HunterFeatsTextEn } from "../../Character/HunterFeatsTextEn";
import { LanguageTextEn } from "../../Character/LanguageTextEn";
import { ManeuverTextEn } from "../../Character/ManeuverTextEn";
import { MetamagicTextEn } from "../../Character/MetamagicTextEn";
import { PactBoonTextEn } from "../../Character/PactBoonTextEn";
import { SkillNameTextEn } from "../../Character/SkillNameTextEn";
import { SpellTextEn } from "../../Character/SpellTextEn";
import { TerrainTextEn } from "../../Character/TerrainTextEn";
import { TotemAnimalTextEn } from "../../Character/TotemAnimalTextEn";
import { EnemyTypeTextEn } from "../../Enemy/EnemyTypeTextEn";
import { HumanoidRaceTextEn } from "../../Enemy/HumanoidRaceTextEn";
import { ArmorTextEn } from "../Equipment/ArmorTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";
import { ClassModalTextEn } from "./ClassModalTextEn";
import { ManageHpModalTextEn } from "./ManageHpModalTextEn";
import { ManageXpModalTextEn } from "./ManageXpModalTextEn";
import { SpellManagementTextEn } from "./SpellManagement/SpellManagementTextEn";

export const BuilderClassNameTextEn: BuilderClassNameText = {
  title: "Choose a Class",
  coreRules: "Core Rules",
  legacy: "2014 Core Rules",
  otherSource: "Other Source",
  characterLevel: "Character Level",
  manageXp: "Manage XP",
  milestoneAdvancement: "Milestone Advancement",
  maxHitPoints: "Max Hit Points",
  hitDice: "Hit Dice",
  manageHp: "Manage HP",
  tabs: { classFeatures: "Class Features", spells: "Spells" },
  level: "Level",
  availableLater: "Available at Higher Levels",
  classAdded: "Class added",
  classRemoved: "Class removed",
  proficiencies: {
    armor: ArmorTextEn,
    weapons: WeaponsTextEn,
    tools: ToolsTextEn,
    ability: AbilityTextEn,
    skills: SkillNameTextEn,
  },
  classModal: ClassModalTextEn,
  xpModal: ManageXpModalTextEn,
  hpModal: ManageHpModalTextEn,
  removeClassModal: {
    title: "Remove Class",
    message: [
      "Are you sure you want to remove all your levels in this class?",
      "Your hit points will be reduced by the fixed amount and class feature choices you have made for the higher levels will be lost.",
      "Your XP total will be decreased to match your new level.",
    ],
  },
  classNames: CharacterClassTextEn,
  subclasses: CharacterSubClassTextEn,
  favoredTerrain: TerrainTextEn,
  favoredEnemy: EnemyTypeTextEn,
  languages: LanguageTextEn,
  feats: FeatTextEn,
  skills: SkillNameTextEn,
  tools: ToolsTextEn,
  abilityScores: AbilityTextEn,
  damageType: DamageTypeTextEn,
  humanoid: HumanoidRaceTextEn,
  metamagic: MetamagicTextEn,
  pactBoon: PactBoonTextEn,
  eldritchInvocation: EldritchInvocationEn,
  elementDiscipline: FourElementsDisciplineTextEn,
  [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]: {
    [ClassFeatureName.ABILITY_SCORE_IMPROVEMENT]:
      ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
    [SpeciesFeatureName.FEAT]: SpeciesFeatureName.FEAT,
  },
  hunterFeats: HunterFeatsTextEn,
  maneuver: ManeuverTextEn,
  totemAnimal: TotemAnimalTextEn,
  spell: SpellTextEn,
  spellManagement: SpellManagementTextEn,
  explanations: [
    {
      title: "Choose your Class",
      paragraphs: [
        {
          content: [
            "In the first step, choose a class for your character. Every adventurer is a member of a class. Class broadly describes a character’s vocation, what special talents they possess, and the tactics they are most likely to employ when exploring a dungeon, fighting monsters, or engaging in a tense negotiation.",
          ],
        },
        {
          content: [
            "Your character receives a number of benefits from your chosen class. These features are capabilities (such as Spellcasting) that set your character apart from members of other classes. You also gain a number of proficiencies: weapons, skills, saving throws, and sometimes tools. Your proficiencies define many of the things your character can do particularly well, from using certain weapons to telling a convincing lie.",
          ],
        },
      ],
    },
    {
      title: "Multiclassing",
      paragraphs: [
        {
          content: [
            "Adventurers sometimes advance in more than one class. A Rogue might switch direction in life and swear the oath of a Paladin, A Barbarian might discover latent magical ability and dabble in the Sorcerer class while continuing to advance as a Barbarian.",
          ],
        },
        {
          content: [
            "The optional rules for combining classes in this way is called Multiclassing.",
          ],
        },
      ],
    },
  ],
};
