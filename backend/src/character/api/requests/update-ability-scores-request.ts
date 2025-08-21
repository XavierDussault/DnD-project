import { IsEnum, IsNumber, IsOptional } from 'class-validator';
import { Ability } from '~dtos/enums/ability';
import { UpdateAbilityScoresRequest as Request } from '~dtos/requests/character/update-ability-scores-request';

export class UpdateAbilityScoresRequest implements Request {
  @IsEnum(Ability)
  ability: Ability;
  @IsNumber()
  @IsOptional()
  baseScore?: number;
  @IsNumber()
  @IsOptional()
  overrideScore?: number;
  @IsNumber()
  @IsOptional()
  scoreModifier?: number;
}
