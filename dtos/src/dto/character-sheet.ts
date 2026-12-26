import { Ability } from "~dtos/enums/ability";
import { Condition } from "~dtos/enums/conditions";
import { DamageQualifier } from "~dtos/enums/damage-qualifier";
import { DamageType } from "~dtos/enums/damage-type";
import { DefenseCategory } from "~dtos/enums/defense-category";
import { DefenseType } from "~dtos/enums/defense-type";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { SightType } from "~dtos/enums/sight-type";
import { SkillName } from "~dtos/enums/skill-name";
import { SpecialDefenseKey } from "~dtos/enums/special-defense-key";
import { SpeedType } from "~dtos/enums/speed-type";

export type ProficiencySection = keyof CharacterSheet["proficiencies"];

export interface CharacterSheet {
  id: string;
  characterId: string;
  heroicInspiration: boolean;
  hitPoints: {
    currentHP: number;
    temporaryHP: number;
    maxHpModifier?: number;
    deathSaves: { success: number; failure: number };
  };
  speeds: Record<SpeedType, OverrideSpeed> & {
    display: SpeedType;
  };
  initiative: { modifier?: number; abilityModifier?: Ability; notes?: string };
  armorClass: {
    currentAC: OverrideScore;
    baseAC: OverrideScore;
    magicBonuses: OverrideScore;
    additionalBonus: OverrideScore;
  };
  defenses: CharacterDefenses;
  conditions: Record<Condition, boolean> & { exhaustionLevel: number };
  savingThrows: Record<Ability, OverrideSavingThrow>;
  senses: {
    passivePerception: OverrideScore;
    passiveInvestigation: OverrideScore;
    passiveInsight: OverrideScore;
  } & Record<SightType, OverrideRange>;
  skills: Record<SkillName, OverrideSkill>;
  proficiencies: CharacterProficiencies;
}

export interface StoredCharacterSheet
  extends Omit<CharacterSheet, "hitPoints"> {
  hitPoints: Omit<CharacterSheet["hitPoints"], "currentHP"> & {
    currentHP: number | null;
  };
}

export interface OverrideScore {
  score?: number;
  notes?: string;
}
export interface OverrideRange {
  range?: number;
  notes?: string;
}
export interface OverrideSpeed {
  speed?: number;
  notes?: string;
}
export interface OverrideProficiencyLevel {
  level?: ProficiencyLevel;
  notes?: string;
}

interface OverrideAbility {
  overrideScore: OverrideScore;
  magicBonus: OverrideScore;
  additionalBonus: OverrideScore;
  proficiencyLevel: OverrideProficiencyLevel;
}
export interface OverrideSkill extends OverrideAbility {
  statOverride: { ability?: Ability; notes?: string };
}

export interface OverrideSavingThrow extends OverrideAbility {}

export type CharacterDefenses = {
  [key in DefenseType]: CharacterDefenseEntry[];
};

export interface CharacterDefenseEntry {
  category: DefenseCategory;
  key: DamageType | Condition | SpecialDefenseKey;
  qualifier?: DamageQualifier;
  notes: string;
}

export interface CharacterProficiencies {
  armor: { name: ArmorCategoryName; notes?: string }[];
  weapons: { name: WeaponGroupName; notes?: string }[];
  tools: { name: ToolName | string; notes?: string }[];
  languages: { name: LanguageName | string; notes?: string }[];
}
