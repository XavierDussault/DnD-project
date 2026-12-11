import { Inventory } from '~dtos/dto/inventory';
import { EquipmentItemDto } from './equipment-item-dtos';

export class InventoryDto implements Inventory {
  constructor(
    public id: string,
    public currency: Record<string, number>,
    public items: (EquipmentItemDto & {
      content?: EquipmentItemDto[] | null;
    })[],
    public possessions?: string,
  ) {}
}
