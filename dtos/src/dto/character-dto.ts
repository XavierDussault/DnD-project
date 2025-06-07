import { Language } from "~dtos/enums/languages/languages";
import { Skill } from "~dtos/constants/skills";
import { Ability } from "~dtos/enums/ability";
import { AdvancementType } from "~dtos/enums/advancement-type";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";
import { Tool } from "~dtos/enums/tools/tool";
import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/weapons/weapon-classification";
import Spell from "~dtos/constants/spells/spell";
import { BackgroundFeatureName } from "~dtos/enums/background/background-feature-name";

export interface CharacterUpdatable {
  name: string;
  xp: number;
  species?: string;
  preferences: PreferenceOptions;
  healthPoints: HealthPoints;
  choices: Choices;
  spells: Spell[];
  spellbook: Spell[];
}

export interface Character extends CharacterUpdatable {
  id: string;
  level: number;
  classes: ClassLevel[];
  hitDice: string[];
  proficiencies: Proficiencies;
  abilityScores: AbilityScores;
  background: CharacterBackground;
}

export interface PreferenceOptions {
  advancementType: AdvancementType;
  hitPointType: HitPointsManagement;
  encumbranceType: EncumbraceType;
  coinWeight: boolean;
}

export interface ClassLevel {
  name: ClassName;
  level: number;
  edition: number;
}

export interface HealthPoints {
  rolledHp: number;
  hpModifier?: number;
  overrideHp?: number;
}

export interface Choices {
  classSelection: Choice[];
  background: Choice[];
  species: Choice[];
}

export interface Choice {
  id: string;
  value: string;
  level: number;
}

export interface Proficiencies {
  armor: ArmorType[];
  weapons: (WeaponCategory | WeaponGroup)[];
  tools: Tool[];
  skills: Skill[];
  savingThrows: Ability[];
  languages: Language[];
}

export type AbilityScores = {
  [key in Ability]: number;
};

export interface CharacterBackground {
  skills: Skill[];
  tools: Tool[];
  language: Language[];
  feature: BackgroundFeatureName;
  characteristics: BackgroundFeatureName;
}
