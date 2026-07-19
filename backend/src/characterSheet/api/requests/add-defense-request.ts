import { IsEnum, IsOptional, IsString } from 'class-validator';
import { DamageQualifier } from '~dtos/enums/damage-qualifier';
import { DefenseCategory } from '~dtos/enums/defense-category';
import { AddDefenseRequest as Request } from '~dtos/requests/characterSheet/add-defense-request';

export class AddDefenseRequest implements Request {
  @IsString()
  key: string;

  @IsString()
  @IsEnum(DefenseCategory)
  category: DefenseCategory;

  @IsOptional()
  @IsString()
  @IsEnum(DamageQualifier)
  qualifier?: DamageQualifier;
}
