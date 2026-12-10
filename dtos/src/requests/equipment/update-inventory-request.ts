export interface UpdateInventoryRequest {
  inventoryId: string;
  itemId: string;
  quantity?: number;
  isEquipped?: boolean;
  isAttuned?: boolean;
  chargeUsed?: number;
  newParentId?: string;
}
