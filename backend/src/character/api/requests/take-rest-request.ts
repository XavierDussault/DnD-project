import { Type } from 'class-transformer';
import {
  ArrayUnique,
  IsArray,
  IsEnum,
  IsInt,
  Min,
  ValidateNested,
} from 'class-validator';
import { HitDiceUsage } from '~dtos/dto/character-dto';
import { ClassName } from '~dtos/enums/class-name';
import { RestType } from '~dtos/enums/rest-type';
import { TakeRestRequest as Request } from '~dtos/requests/character/take-rest-request';

class HitDiceUsageRequest implements HitDiceUsage {
  @IsEnum(ClassName)
  className: ClassName;

  @IsInt()
  @Min(1)
  count: number;
}

export class TakeRestRequest implements Request {
  @IsEnum(RestType)
  restType: RestType;

  @IsArray()
  @ArrayUnique((usage: HitDiceUsageRequest) => usage.className)
  @ValidateNested({ each: true })
  @Type(() => HitDiceUsageRequest)
  hitDiceUsed: HitDiceUsageRequest[];

  @IsInt()
  @Min(0)
  hitPointsRecovered: number;

  @IsInt()
  @Min(1)
  maxHitPoints: number;
}
