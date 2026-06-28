import StartingEquipmentItem from "~dtos/constants/equipment/starting-equipment";
import { Skill } from "~dtos/constants/skills";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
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
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import AbilityAdvantage from "./ability-advantage.type";
import { LimitedUse } from "./limited-use.type";
import { OptionGroup } from "./options.type";
import RuleReference from "./rule-reference.type";
import SkillAdvantage from "./skill-advantage.type";
import { Tool } from "./tool.type";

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
  abilityIncrease?: {
    abilities: Ability[];
    score: number;
    options?: OptionGroup;
  }[];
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
  abilityIncrease?: {
    abilities: Ability[];
    score: number;
    options?: OptionGroup;
  }[];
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
