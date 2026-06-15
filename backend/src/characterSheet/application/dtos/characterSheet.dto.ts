import {
  CharacterSheet,
  OverrideRange,
  OverrideSavingThrow,
  OverrideScore,
  OverrideSkill,
  OverrideSpeed,
} from '~dtos/dto/character-sheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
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
    public speeds: Record<SpeedType, OverrideSpeed> & {
      display: SpeedType;
    },
    public initiative: {
      modifier?: number;
      abilityModifier?: Ability;
      notes?: string;
    },
    public armorClass: {
      currentAC: OverrideScore;
      baseAC: OverrideScore;
      magicBonuses: OverrideScore;
      additionalBonus: OverrideScore;
    },
    public conditions: Record<Condition, boolean> & {
      exhaustionLevel?: number;
    },
    public savingThrows: Record<Ability, OverrideSavingThrow>,
    public senses: {
      passivePerception: OverrideScore;
      passiveInvestigation: OverrideScore;
      passiveInsight: OverrideScore;
      blindsight: OverrideRange;
      darkvision: OverrideRange;
      tremorsense: OverrideRange;
      truesight: OverrideRange;
    },
    public skills: Record<SkillName, OverrideSkill>,
  ) {}
}
