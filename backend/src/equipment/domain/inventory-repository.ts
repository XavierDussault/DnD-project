import { Inventory } from '~dtos/dto/inventory';

export const InventoryRepository = Symbol('InventoryRepository');

export interface InventoryRepository {
  save(inventory: Inventory): Promise<Inventory>;
  findById(inventoryId: string): Promise<Inventory>;
  deleteById(inventoryId: string): Promise<void>;
}
