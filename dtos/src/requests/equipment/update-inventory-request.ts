export interface UpdateInventoryRequest {
  inventoryId: string;
  itemId: string;
  quantity?: number;
  isEquipped?: boolean;
  chargeUsed?: number;
  newParentId?: string;
}
