import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { MoneyType } from "~dtos/enums/money-type";

export interface Inventory {
  currency: Record<MoneyType, number>;
  items: (EquipmentItem & { content?: EquipmentItem[] })[];
}

export interface EquipmentItem {
  name: EquipmentName | string;
  quantity: number;
  isEquipped: boolean;
  chargeUsed?: number;
}
