import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';
import { UpdateInventoryRequest as Request } from '~dtos/requests/equipment/update-inventory-request';

export class UpdateInventoryRequest implements Request {
  @IsString()
  inventoryId: string;

  @IsString()
  itemId: string;

  @IsOptional()
  @IsNumber()
  quantity?: number;

  @IsOptional()
  @IsBoolean()
  isEquipped?: boolean;

  @IsOptional()
  @IsBoolean()
  isAttuned?: boolean;

  @IsOptional()
  @IsNumber()
  chargeUsed?: number;

  @IsOptional()
  @IsString()
  newParentId?: string;
}
