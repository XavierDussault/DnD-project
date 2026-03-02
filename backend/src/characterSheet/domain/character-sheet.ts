import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

export interface CharacterSheet {
  id: string;
  characterId: string;
  heroicInspiration: boolean;
  hitPoints: {
    currentHP: number;
    temporaryHP?: number;
    maxHpModifier?: number;
  };
  speeds: Record<SpeedType, { speed?: number; notes?: string }> & {
    display: SpeedType;
  };
  initiative: { modifier?: number; abilityModifier?: Ability; notes?: string };
  armorClass: {
    currentAC: { score?: number; notes?: string };
    baseAC: { score?: number; notes?: string };
    magicBonuses: { score?: number; notes?: string };
    additionalBonus: { score?: number; notes?: string };
  };
  // TODO defenses
  conditions: Record<Condition, boolean> & { exhaustionLevel?: number };
  savingThrows: Record<
    Ability,
    {
      overrideScore: { score?: number; notes?: string };
      magicBonus: { score?: number; notes?: string };
      additionalBonus: { score?: number; notes?: string };
      proficiencyLevel?: ProficiencyLevel;
    }
  >;
  senses: {
    passivePerception: { score?: number; notes?: string };
    passiveInvestigation: { score?: number; notes?: string };
    passiveInsight: { score?: number; notes?: string };
    blindsight: { range?: number; notes?: string };
    darkvision: { range?: number; notes?: string };
    tremorsense: { range?: number; notes?: string };
    truesight: { range?: number; notes?: string };
  };
  skills: Record<
    SkillName,
    {
      overrideScore: { score?: number; notes?: string };
      magicBonus: { score?: number; notes?: string };
      additionalBonus: { score?: number; notes?: string };
      proficiencyLevel?: ProficiencyLevel;
      statOverride: { ability?: Ability; notes?: string };
    }
  >;
}
