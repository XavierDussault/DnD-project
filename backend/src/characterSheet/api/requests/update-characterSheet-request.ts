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
import { CharacterDefenseEntry } from 'src/characterSheet/domain/characterSheet';
import {
  OverrideRange,
  OverrideSavingThrow,
  OverrideScore,
  OverrideSkill,
  OverrideSpeed,
} from '~dtos/dto/character-sheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DamageQualifier } from '~dtos/enums/damage-qualifier';
import { DamageType } from '~dtos/enums/damage-type';
import { DefenseCategory } from '~dtos/enums/defense-category';
import { DefenseType } from '~dtos/enums/defense-type';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import { WeaponGroupName } from '~dtos/enums/equipment/weapon-classification';
import { LanguageName } from '~dtos/enums/languages/language-name';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpecialDefenseKey } from '~dtos/enums/special-defense-key';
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

export class DeathSavesDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(3)
  success?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(3)
  failure?: number;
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

  @IsOptional()
  @ValidateNested()
  @Type(() => DeathSavesDto)
  deathSaves?: DeathSavesDto;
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
  Blindsight: OverrideRangeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  Darkvision: OverrideRangeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  Tremorsense: OverrideRangeDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => OverrideRangeDto)
  Truesight: OverrideRangeDto;
}

export class DefenseEntryDto implements CharacterDefenseEntry {
  @IsEnum(DefenseCategory)
  category: DefenseCategory;

  @IsString()
  key: DamageType | Condition | SpecialDefenseKey;

  @IsOptional()
  @IsEnum(DamageQualifier)
  qualifier?: DamageQualifier;

  @IsOptional()
  @IsString()
  notes: string;
}

export class DefensesDto {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => DefenseEntryDto)
  [DefenseType.RESISTANCE]?: DefenseEntryDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => DefenseEntryDto)
  [DefenseType.IMMUNITY]?: DefenseEntryDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => DefenseEntryDto)
  [DefenseType.VULNERABILITY]?: DefenseEntryDto[];
}

export class ArmorProficiencyDto {
  @IsOptional()
  @IsEnum(ArmorCategoryName)
  name?: ArmorCategoryName;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class WeaponProficiencyDto {
  @IsOptional()
  @IsEnum(WeaponGroupName)
  name?: WeaponGroupName;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class ToolProficiencyDto {
  @IsOptional()
  @IsString()
  name?: ToolName | string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class LanguageProficiencyDto {
  @IsOptional()
  @IsString()
  name?: LanguageName | string;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class ProficienciesSectionsDto {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ArmorProficiencyDto)
  armor?: ArmorProficiencyDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => WeaponProficiencyDto)
  weapons?: WeaponProficiencyDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ToolProficiencyDto)
  tools?: ToolProficiencyDto[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => LanguageProficiencyDto)
  languages?: LanguageProficiencyDto[];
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
  @ValidateNested()
  @Type(() => DefensesDto)
  defenses?: DefensesDto;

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

  @IsOptional()
  @ValidateNested()
  @Type(() => ProficienciesSectionsDto)
  proficiencies?: ProficienciesSectionsDto;
}
