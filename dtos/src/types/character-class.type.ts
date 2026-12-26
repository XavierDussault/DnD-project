import StartingEquipmentItem from "~dtos/constants/equipment/starting-equipment";
import { Skill } from "~dtos/constants/skills";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { Language } from "~dtos/enums/languages/languages";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import AbilityAdvantage from "./ability-advantage.type";
import { ActionGrant } from "./action-grant";
import DamageTypeDefense from "./damage-type-defense.type";
import { FeatureEffects, OptionEffects } from "./feature-effects.type";
import { LimitedUse } from "./limited-use.type";
import { OptionGroup } from "./options.type";
import RuleReference from "./rule-reference.type";
import { SpeedModifier } from "./speed-modifier.type";
import { Tool } from "./tool.type";

export const MULTICLASS_ABILITY_MINIMUM = 13;

export interface Class extends RuleReference {
  features: ClassFeature[];
  table?: ClassTable;
  conditionImmunity?: { level: number; types: Condition[] }[];
  damageResistance?: { level: number; types: DamageTypeDefense[] }[];
  damageImmunity?: { level: number; types: DamageTypeDefense[] }[];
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
  spellCastingAbility?: Ability;
  spellCastingClass?: ClassName;
}

export interface BaseFeature
  extends DescriptionText,
    SpeedModifier,
    FeatureEffects {
  name: ClassFeatureName | SubClassFeatureName;
  options?: OptionGroup[];
  optionEffects?: OptionEffects[];
  abilityIncrease?: {
    abilities: Ability[];
    score: number;
    maxScore?: number;
    options?: OptionGroup;
  }[];
  isRepeatableChoice?: boolean;
  actionGrants?: ActionGrant[];
  sharedResourceId?: string;
  uses?: LimitedUse | ((character: Character) => LimitedUse | undefined);
  spellSavingThrowAdvantage?: boolean;
  initiativeAdvantage?: boolean;
  savingThrowAdvantage?: AbilityAdvantage[];
  diseaseImmunity?: boolean;
}

export interface ClassFeature extends BaseFeature {
  levels: number[];
}

export interface Feature extends BaseFeature {
  level: number;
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
