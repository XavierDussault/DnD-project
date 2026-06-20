import { Tool } from "~dtos/constants/equipment/tool";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { Language } from "~dtos/enums/languages/languages";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import AbilityAdvantage from "~dtos/types/ability-advantage";
import { LimitedUse } from "~dtos/types/limited-use";
import { OptionGroup } from "~dtos/types/options";
import RuleReference from "~dtos/types/rule-reference";
import SkillAdvantage from "~dtos/types/skill-advantage";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import StartingEquipmentItem from "../equipment/starting-equipment";
import { Skill } from "../skills";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { BARBARIAN_2014 } from "./Barbarian";
import { BARD_2014 } from "./Bard";
import { CLERIC_2014 } from "./Cleric";
import { DRUID_2014 } from "./Druid";
import { FIGHTER_2014 } from "./Fighter";
import { MONK_2014 } from "./Monk";
import { PALADIN_2014 } from "./Paladin";
import { RANGER_2014 } from "./Ranger";
import { ROGUE_2014 } from "./Rogue";
import { SORCERER_2014 } from "./Sorcerer";
import { WARLOCK_2014 } from "./Warlock";
import { WIZARD_2014 } from "./Wizard";

export const MULTICLASS_ABILITY_MINIMUM = 13;

export interface Class extends RuleReference {
  features: ClassFeature[];
  table?: ClassTable;
  conditionImmunity?: { level: number; types: Condition[] }[];
  damageResistance?: { level: number; types: DamageType[] }[];
  damageImmunity?: { level: number; types: DamageType[] }[];
}

export interface CharacterClass extends Class {
  type: ClassName;
  descriptionEn: string;
  descriptionFr: string;
  imageUrl: string;
  hitDie: 6 | 8 | 10 | 12;
  primaryAbility: Ability | Ability[] | { or: Ability[] };
  proficiencies: ProficienciesOptions;
  proficienciesUpgrades?: {
    level: number;
    upgrades: Partial<ProficienciesOptions>;
  }[];
  spellCastingMethod?: SpellCastingMethod;
  startingEquipment: {
    equipment: { groups: StartingEquipmentItem[][] };
    gold: { diceAmount: number; multiplied: boolean };
  };
  subclasses: SubClass[];
  multiclassRequirements: Ability | Ability[] | { or: Ability[] };
}

export interface SubClass extends Class, DescriptionText {
  name: SubClassName;
  spellsUpgrades?: {
    level: number;
    action: "expend" | "learn" | "prepare";
    spells: SpellName[];
  }[];
  proficienciesUpgrades?: Partial<ProficienciesOptions>;
}

export interface ClassFeature extends DescriptionText {
  name: ClassFeatureName | SubClassFeatureName;
  levels: number[];
  darkvision?: number;
  options?: OptionGroup[];
  uses?: LimitedUse;
  spellSavingThrowAdvantage?: boolean;
  initiativeAdvantage?: boolean;
  skillAdvantage?: SkillAdvantage[];
  savingThrowAdvantage?: AbilityAdvantage[];
}

export interface Feature extends DescriptionText {
  name: ClassFeatureName | SubClassFeatureName;
  level: number;
  options?: OptionGroup[];
  isSubclassFeature: boolean;
  darkvision?: number;
  uses?: LimitedUse;
  spellSavingThrowAdvantage?: boolean;
  initiativeAdvantage?: boolean;
  skillAdvantage?: SkillAdvantage[];
  savingThrowAdvantage?: AbilityAdvantage[];
}

export interface ClassTableColumn {
  key: string;
  title: ShortDescription;
  values: (string | number)[];
}

export interface SpellsSlotColumn {
  level: number;
  values: number[];
}

export interface ClassTable {
  columns?: ClassTableColumn[];
  spellsSlotsColumns?: SpellsSlotColumn[];
}

export type SpellCastingMethod = "learned" | "prepared" | "spellbook";

export interface ProficienciesOptions {
  savingThrows: Ability[];
  armor: ArmorType[];
  weapons: (WeaponCategory | WeaponGroupName)[];
  languages: Language[];
  tools: Tool[] | { types: Tool[]; maxOptions: number };
  skills: { types: Skill[]; maxOptions: number };
}

export const CLASSES = [
  BARBARIAN_2014,
  BARD_2014,
  CLERIC_2014,
  DRUID_2014,
  FIGHTER_2014,
  MONK_2014,
  PALADIN_2014,
  RANGER_2014,
  ROGUE_2014,
  SORCERER_2014,
  WARLOCK_2014,
  WIZARD_2014,
];
