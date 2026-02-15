import { IsNumber, IsOptional } from 'class-validator';
import { MoneyType } from '~dtos/enums/money-type';
import { UpdateCurrencyRequest as Request } from '~dtos/requests/equipment/update-currency-request';

export class UpdateCurrencyRequest implements Request {
  @IsOptional()
  @IsNumber()
  [MoneyType.COPPER]?: number;

  @IsOptional()
  @IsNumber()
  [MoneyType.SILVER]?: number;

  @IsOptional()
  @IsNumber()
  [MoneyType.ELECTRUM]?: number;

  @IsOptional()
  @IsNumber()
  [MoneyType.GOLD]?: number;

  @IsOptional()
  @IsNumber()
  [MoneyType.PLATINUM]?: number;
}
