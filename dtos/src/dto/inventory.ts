import { BuffName } from "~dtos/enums/buff-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { MoneyType } from "~dtos/enums/money-type";

export interface Inventory {
  id: string;
  characterId?: string;
  currency: Record<MoneyType, number>;
  items: (EquipmentItem & { content?: EquipmentItem[] })[];
  possessions?: string;
}

export interface EquipmentItem {
  id: string;
  name: EquipmentName | string;
  buff?: BuffName;
  quantity: number;
  isEquipped: boolean;
  isAttuned: boolean;
  chargeUsed?: number;
  isContainer: boolean;
}
