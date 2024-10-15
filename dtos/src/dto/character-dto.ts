import { AdvancementType } from "~dtos/enums/advancement-type";
import { ClassName } from "~dtos/enums/class-name";
import { EncumbraceType } from "~dtos/enums/encumbrance-type";
import { HitPointsManagement } from "~dtos/enums/hit-points-management";

export interface CharacterUpdatable {
  name: string;
  xp: number;
  species?: string;
  preferences: PreferenceOptions;
  healthPoints: HealthPoints;
  choices: Choices;
}

export interface Character extends CharacterUpdatable {
  id: string;
  level: number;
  classes: ClassLevel[];
  hitDice: string[];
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
}
