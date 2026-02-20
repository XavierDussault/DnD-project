import { AddItemRequest } from '~dtos/requests/equipment/add-item-request';
import { AddStartingEquipmentRequest as Request } from '~dtos/requests/equipment/add-starting-equipment-request';
import { UpdatePossessionsRequest } from '~dtos/requests/equipment/update-possessions-request';
import { IsArray, IsObject } from 'class-validator';
import { UpdateCurrencyRequest } from './update-currency-request';

export class AddStartingEquipmentRequest implements Request {
  @IsArray()
  items: AddItemRequest[];

  @IsObject()
  gold: UpdateCurrencyRequest;

  @IsObject()
  possessions: UpdatePossessionsRequest;
}
