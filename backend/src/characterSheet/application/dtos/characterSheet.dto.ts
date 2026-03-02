import { CharacterSheet } from '~dtos/dto/character-sheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

export class CharacterSheetDto implements CharacterSheet {
  constructor(
    public id: string,
    public characterId: string,
    public heroicInspiration: boolean,
    public hitPoints: {
      currentHP: number;
      temporaryHP?: number;
      maxHpModifier?: number;
    },
    public speeds: Record<SpeedType, { speed?: number; notes?: string }> & {
      display: SpeedType;
    },
    public initiative: {
      modifier?: number;
      abilityModifier?: Ability;
      notes?: string;
    },
    public armorClass: {
      currentAC: { score?: number; notes?: string };
      baseAC: { score?: number; notes?: string };
      magicBonuses: { score?: number; notes?: string };
      additionalBonus: { score?: number; notes?: string };
    },
    public conditions: Record<Condition, boolean> & {
      exhaustionLevel?: number;
    },
    public savingThrows: Record<
      Ability,
      {
        overrideScore: { score?: number; notes?: string };
        magicBonus: { score?: number; notes?: string };
        additionalBonus: { score?: number; notes?: string };
        proficiencyLevel?: ProficiencyLevel;
      }
    >,
    public senses: {
      passivePerception: { score?: number; notes?: string };
      passiveInvestigation: { score?: number; notes?: string };
      passiveInsight: { score?: number; notes?: string };
      blindsight: { range?: number; notes?: string };
      darkvision: { range?: number; notes?: string };
      tremorsense: { range?: number; notes?: string };
      truesight: { range?: number; notes?: string };
    },
    public skills: Record<
      SkillName,
      {
        overrideScore: { score?: number; notes?: string };
        magicBonus: { score?: number; notes?: string };
        additionalBonus: { score?: number; notes?: string };
        proficiencyLevel?: ProficiencyLevel;
        statOverride: { ability?: Ability; notes?: string };
      }
    >,
  ) {}
}
