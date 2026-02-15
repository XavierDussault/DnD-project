import { BuffName } from "~dtos/enums/buff-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";

export interface AddItemRequest {
  inventoryId: string;
  name: EquipmentName | string;
  hasUses:boolean;
  isContainer:boolean;
  quantity: number;
  buff?: BuffName;
}
