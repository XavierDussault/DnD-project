import { Skill } from '~dtos/constants/skills';
import Spell from '~dtos/constants/spells/spell';
import { Ability } from '~dtos/enums/ability';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { ArmorType } from '~dtos/enums/armor-type';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { ClassName } from '~dtos/enums/class-name';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { Language } from '~dtos/enums/languages/languages';
import { Tool } from '~dtos/enums/tools/tool';
import {
  WeaponCategory,
  WeaponGroup,
} from '~dtos/enums/weapons/weapon-classification';

export interface Character {
  id: string;
  name?: string;
  accountId: string;
  xp: number;
  classes: ClassLevel[];
  background: CharacterBackground;
  characteristics: Characteristics;
  species?: string; //enum
  preferences: PreferencesOptions;
  healthPoints: HeathPoints;
  choices: Choices;
  proficiencies: Proficiencies;
  spells: Spell[];
  spellbook: Spell[];
  abilityScores: AbilityScores;
}

export interface PreferencesOptions {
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

export interface HeathPoints {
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
