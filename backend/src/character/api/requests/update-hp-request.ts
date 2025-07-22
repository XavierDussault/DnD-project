import { IsNumber, IsOptional } from 'class-validator';
import { UpdateHpRequest as Request } from '~dtos/requests/character/update-hp-request';

export class UpdateHpRequest implements Request {
  @IsNumber()
  rolledHp: number;
  @IsOptional()
  @IsNumber()
  hpModifier?: number;
  @IsOptional()
  @IsNumber()
  overrideHp?: number;
}
