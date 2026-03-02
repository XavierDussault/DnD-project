import { Inject, Injectable } from '@nestjs/common';
import { InventoryDto } from '../dtos/inventory-dtos';
import { EquipmentItemAssembler } from './equipment-item.assembler';
import { Inventory } from 'src/equipment/domain/inventory';

@Injectable()
export class InventoryAssembler {
  constructor(
    @Inject(EquipmentItemAssembler)
    private readonly equipmentItemAssembler: EquipmentItemAssembler,
  ) {}

  toDto(inventory: Inventory) {
    const items = inventory.items.flatMap((item) => [
      this.equipmentItemAssembler.toDto(item),
      ...(item.content
        ? item.content.map((c) => this.equipmentItemAssembler.toDto(c))
        : []),
    ]);

    return new InventoryDto(
      inventory.id,
      inventory.currency,
      items,
      inventory.possessions,
    );
  }
}
