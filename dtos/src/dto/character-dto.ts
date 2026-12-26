import { Skill } from "~dtos/constants/skills";
import { Ability } from "~dtos/enums/ability";
import { AbilityGenerationMethod } from "~dtos/enums/ability-generation-method";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { ArmorType } from "~dtos/enums/armor-type";
import { BackgroundName } from "~dtos/enums/background/background-name";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { FeatName } from "~dtos/enums/feat-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";
import { Language } from "~dtos/enums/languages/languages";
import { Size } from "~dtos/enums/size";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { SpellSlotPoolType } from "~dtos/enums/spell-slot-pool-type";
import { Sights } from "~dtos/types/sights.type";
import { Speeds } from "~dtos/types/speeds.type";
import Spell from "~dtos/types/spell.type";
import { Tool } from "~dtos/types/tool.type";

export interface CharacterUpdatable {
  name: string;
  xp: number;
  preferences: PreferenceOptions;
  healthPoints: HealthPoints;
  choices: Choices;
  additionalFeats: FeatName[];
  abilityGenerationMethod?: AbilityGenerationMethod;
  abilityScores: AbilityScores;
  spells: { spell: Spell; className: ClassName }[];
  spellbook: { spell: Spell; className: ClassName }[];
  characteristics: Characteristics;
  appearance?: string | null;
  notes: CharacterNotes;
  diceGroups: DiceGroup[];
}

export interface Character extends CharacterUpdatable {
  id: string;
  species?: CharacterSpecie;
  maxLevel: number;
  proficiencyBonus: number;
  classes: ClassLevel[];
  hitDice: string[];
  hitDiceUsed: HitDiceUsage[];
  proficiencies: Proficiencies;
  background: CharacterBackground;
  sight: Sights;
  speed: Speeds;
  size?: Size;
  conditionAdvantage: Condition[];
  conditionImmunity: Condition[];
  damageResistance: DamageType[];
  damageImmunity: DamageType[];
  inventoryId: string;
  characterSheetId: string;
  actionUsages: ResourceUsage[];
  spellSlotUsages: SpellSlotUsage[];
}

export interface PreferenceOptions {
  advancementType: AdvancementType;
  hitPointType: HitPointsManagement;
  encumbranceType: EncumbraceType;
  coinWeight: boolean;
}

export interface CharacterSpecie {
  name: SpeciesName;
  edition: number;
}

export interface ClassLevel {
  name: ClassName;
  level: number;
  edition: number;
}

export interface HealthPoints {
  rolledHp: number;
  hpModifier?: number | null;
  overrideHp?: number | null;
}

export interface Choices {
  classSelection: Choice[];
  background: Choice[];
  species: Choice[];
  abilityScores: Choice[];
  equipment: Choice[];
}

export interface Choice {
  id: string;
  value: string;
  level: number;
}

export interface Proficiencies {
  armor: ArmorType[];
  weapons: (WeaponCategory | WeaponGroupName)[];
  tools: Tool[];
  skills: Skill[];
  savingThrows: Ability[];
  languages: Language[];
}

export type AbilityScores = {
  [key in Ability]: AbilityScore;
};

export type AbilityScore = {
  baseScore?: number;
  bonus: number;
  maxScore?: number;
  scoreModifier?: number;
  overrideScore?: number;
};

export interface CharacterBackground {
  feature: BackgroundName;
  characteristics: BackgroundName;
}

export interface Characteristics {
  personality?: string;
  ideals?: string;
  bonds?: string;
  flaws?: string;
  alignment?: string;
  faith?: string;
  lifestyle?: string;
  hair?: string;
  skin?: string;
  eyes?: string;
  height?: string;
  weight?: string;
  age?: string;
  gender?: string;
}

export interface CharacterNotes {
  organizations?: string;
  allies?: string;
  enemies?: string;
  backstory?: string;
  other?: string;
}

export type DiceGroup = {
  id: string;
  rolls: { dice: number[] }[];
};

export interface ResourceUsage {
  trackingId: string;
  chargeUsed: number;
  recharge: SlotRecharge;
}

export interface SpellSlotUsage {
  poolType: SpellSlotPoolType;
  spellLevel: number;
  slotsUsed: number;
  recharge: SlotRecharge;
}

export interface HitDiceUsage {
  className: ClassName;
  count: number;
}
