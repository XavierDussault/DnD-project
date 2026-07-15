import { Ability } from "~dtos/enums/ability";
import { Condition } from "~dtos/enums/conditions";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { ProficiencyLevel } from "~dtos/enums/Proficiency-level";
import { SightType } from "~dtos/enums/sight-type";
import { SkillName } from "~dtos/enums/skill-name";
import { SpeedType } from "~dtos/enums/speed-type";

export type ProficiencySection = keyof CharacterSheet["proficiencies"];

export interface CharacterSheet {
  id: string;
  characterId: string;
  heroicInspiration: boolean;
  hitPoints: {
    currentHP: number;
    temporaryHP?: number;
    maxHpModifier?: number;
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
  // TODO defenses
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

export interface CharacterProficiencies {
  armor: { name: ArmorCategoryName; notes?: string }[];
  weapons: { name: WeaponGroupName; notes?: string }[];
  tools: { name: ToolName | string; notes?: string }[];
  languages: { name: LanguageName | string; notes?: string }[];
}
