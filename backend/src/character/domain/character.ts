import { Skill } from '~dtos/constants/skills';
import {
  Characteristics,
  CharacterNotes,
  HitDiceUsage,
} from '~dtos/dto/character-dto';
import { Ability } from '~dtos/enums/ability';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { ArmorType } from '~dtos/enums/armor-type';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { ClassName } from '~dtos/enums/class-name';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { FeatName } from '~dtos/enums/feat-name';
import {
  WeaponCategory,
  WeaponGroupName,
} from '~dtos/enums/equipment/weapon-classification';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { Language } from '~dtos/enums/languages/languages';
import { Size } from '~dtos/enums/size';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { Sights } from '~dtos/types/sights.type';
import { Speeds } from '~dtos/types/speeds.type';
import Spell from '~dtos/types/spell.type';
import { Tool } from '~dtos/types/tool.type';
import { AbilityGenerationMethod } from '../../../../dtos/src/enums/ability-generation-method';

export interface Character {
  id: string;
  name?: string;
  accountId: string;
  maxLevel: number;
  proficiencyBonus: number;
  xp: number;
  classes: ClassLevel[];
  background: CharacterBackground;
  characteristics: Characteristics;
  appearance?: string;
  notes: CharacterNotes;
  species?: CharacterSpecie;
  preferences: PreferencesOptions;
  healthPoints: HeathPoints;
  choices: Choices;
  additionalFeats: FeatName[];
  proficiencies: Proficiencies;
  spells: { spell: Spell; className: ClassName }[];
  spellbook: { spell: Spell; className: ClassName }[];
  abilityGenerationMethod?: AbilityGenerationMethod;
  abilityScores: AbilityScores;
  sight: Sights;
  speed: Speeds;
  size?: Size;
  conditionAdvantage: Condition[];
  conditionImmunity: Condition[];
  damageResistance: DamageType[];
  damageImmunity: DamageType[];
  diceGroups: DiceGroup[];
  actionUsages: ResourceUsage[];
  spellSlotUsages: SpellSlotUsage[];
  hitDiceUsed: HitDiceUsage[];
  inventoryId: string;
  characterSheetId: string;
}

export interface PreferencesOptions {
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

export interface HeathPoints {
  rolledHp: number;
  hpModifier?: number;
  overrideHp?: number;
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
  scoreModifier?: number;
  overrideScore?: number;
};

export interface CharacterBackground {
  feature: BackgroundName;
  characteristics: BackgroundName;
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
