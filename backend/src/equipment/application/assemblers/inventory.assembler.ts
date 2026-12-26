import { Inject, Injectable } from '@nestjs/common';
import { Inventory } from 'src/equipment/domain/inventory';
import { InventoryDto } from '../dtos/inventory-dtos';
import { EquipmentItemAssembler } from './equipment-item.assembler';

@Injectable()
export class InventoryAssembler {
  constructor(
    @Inject(EquipmentItemAssembler)
    private readonly equipmentItemAssembler: EquipmentItemAssembler,
  ) {}

  toDto(inventory: Inventory) {
    const items = inventory.items.map((item) => ({
      ...item,
      content:
        item.content?.map((contentItem) =>
          this.equipmentItemAssembler.toDto(contentItem),
        ) ?? null,
    }));

    return new InventoryDto(
      inventory.id,
      inventory.currency,
      items,
      inventory.possessions,
    );
  }
}
