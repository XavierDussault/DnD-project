import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import {
  OverrideRange,
  OverrideSavingThrow,
  OverrideScore,
  OverrideSkill,
  OverrideSpeed,
} from '~dtos/dto/character-sheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';
import { UpdateCharacterSheetRequest as Request } from '~dtos/requests/characterSheet/update-characterSheet-request';

// ===== CLASSES IMBRIQUÉES =====

export class OverrideScoreDto implements OverrideScore {
  @IsOptional()
  @IsNumber()
  @Min(-20)
  @Max(30)
  score?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class OverrideRangeDto implements OverrideRange {
  @IsOptional()
  @IsNumber()
  @Min(0)
  range?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class OverrideSpeedDto implements OverrideSpeed {
  @IsOptional()
  @IsNumber()
  @Min(0)
  speed?: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class ProficiencyLevelDto {
  @IsOptional()
  @IsEnum(ProficiencyLevel)
  level?: ProficiencyLevel;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class AbilityOverrideDto {
  @IsOptional()
  @IsEnum(Ability)
  ability?: Ability;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class OverrideSavingThrowDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  overrideScore?: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  magicBonus?: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  additionalBonus?: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ProficiencyLevelDto)
  proficiencyLevel?: ProficiencyLevelDto;
}

export class OverrideSkillDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  overrideScore?: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  magicBonus?: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  additionalBonus?: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ProficiencyLevelDto)
  proficiencyLevel?: ProficiencyLevelDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => AbilityOverrideDto)
  statOverride?: AbilityOverrideDto;
}

export class HitPointsDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  currentHP?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  temporaryHP?: number;

  @IsOptional()
  @IsNumber()
  maxHpModifier?: number;
}

export class InitiativeDto {
  @IsOptional()
  @IsNumber()
  modifier?: number;

  @IsOptional()
  @IsEnum(Ability)
  abilityModifier?: Ability;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class ArmorClassDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  currentAC: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  baseAC: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  magicBonuses: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  additionalBonus: OverrideScoreDto;
}

export class SensesDto {
  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  passivePerception: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  passiveInvestigation: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideScoreDto)
  passiveInsight: OverrideScoreDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  blindsight: OverrideRangeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  darkvision: OverrideRangeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  tremorsense: OverrideRangeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  truesight: OverrideRangeDto;
}

export class UpdateCharacterSheetRequest implements Request {
  @IsOptional()
  @IsBoolean()
  heroicInspiration?: boolean;

  @IsOptional()
  @ValidateNested()
  @Type(() => HitPointsDto)
  hitPoints?: HitPointsDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => InitiativeDto)
  initiative?: InitiativeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => ArmorClassDto)
  armorClass?: ArmorClassDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => SensesDto)
  senses?: SensesDto;

  @IsOptional()
  @IsObject()
  conditions?: Record<Condition, boolean> & { exhaustionLevel?: number };

  @IsOptional()
  @IsObject()
  savingThrows?: Record<Ability, OverrideSavingThrow>;

  @IsOptional()
  @IsObject()
  skills?: Record<SkillName, OverrideSkill>;

  @IsOptional()
  @IsObject()
  speeds?: Record<SpeedType, OverrideSpeed> & { display?: SpeedType };
}
