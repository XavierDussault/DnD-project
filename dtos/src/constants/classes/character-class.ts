import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { Tool } from "~dtos/constants/equipment/tool";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { Skill } from "../skills";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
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
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SpellName } from "../spells/basic-rules-2014/spell-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { Language } from "~dtos/enums/languages/languages";
import { DamageType } from "~dtos/enums/damage-type";
import { Condition } from "~dtos/enums/conditions";
import { LimitedUse } from "~dtos/types/limited-use";
import { Choices } from "~dtos/dto/character-dto";
import RuleReference from "~dtos/types/rule-reference";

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
  // TODO startingEquipement:???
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

export interface OptionGroup {
  section: keyof Choices;
  type: string;
  isInfinite: boolean;
  options: (Option | DescribedOption)[];
  upgrades: { level?: number; times: number };
  uses?: LimitedUse;
}

export interface Option {
  value: string;
  text: string;
}

export interface SectionedOptions {
  section: string;
  options: Option[];
}

export interface DescribedOption extends Option, DescriptionText {}

export interface ClassFeature extends DescriptionText {
  name: ClassFeatureName | SubClassFeatureName;
  levels: number[];
  darkvision?: number;
  options?: OptionGroup[];
  uses?: LimitedUse;
  initiativeAdvantage?: boolean;
}

export interface Feature extends DescriptionText {
  name: ClassFeatureName | SubClassFeatureName;
  level: number;
  options?: OptionGroup[];
  isSubclassFeature: boolean;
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
