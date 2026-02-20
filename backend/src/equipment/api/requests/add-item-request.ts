import {
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { BuffName } from '~dtos/enums/buff-name';
import { AddItemRequest as Request } from '~dtos/requests/equipment/add-item-request';

export class AddItemRequest implements Request {
  @IsString()
  inventoryId: string;

  @IsString()
  name: string;

  @IsBoolean()
  hasUses: boolean;

  @IsBoolean()
  isContainer: boolean;

  @IsNumber()
  @Min(0)
  @Max(10)
  quantity: number;

  @IsOptional()
  @IsEnum(BuffName)
  buff?: BuffName;
}
