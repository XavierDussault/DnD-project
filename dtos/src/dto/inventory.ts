import { BuffName } from "~dtos/enums/buff-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { MoneyType } from "~dtos/enums/money-type";

export interface Inventory {
  currency: Record<MoneyType, number>;
  items: (EquipmentItem & { content?: EquipmentItem[] })[];
  possessions: string;
}

export interface EquipmentItem {
  name: EquipmentName | string;
  buff?:BuffName;
  quantity: number;
  isEquipped: boolean;
  chargeUsed?: number;
}
