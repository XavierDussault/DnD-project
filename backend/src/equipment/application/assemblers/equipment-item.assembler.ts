import { Injectable } from '@nestjs/common';
import { EquipmentItem } from '~dtos/dto/inventory';
import { EquipmentItemDto } from '../dtos/equipment-item-dtos';

@Injectable()
export class EquipmentItemAssembler {
  toDto(item: EquipmentItem) {
    return new EquipmentItemDto(
      item.id,
      item.name,
      item.quantity,
      item.isEquipped,
      item.isAttuned,
      item.isContainer,
      item.chargeUsed,
      item.buff,
    );
  }
}
