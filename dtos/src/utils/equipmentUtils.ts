import { EQUIPMENT_2014 } from "~dtos/constants/equipment/2014_rules/equipment-2014";
import { EquipmentItem } from "~dtos/dto/inventory";

export function getReferenceEquipment(item: EquipmentItem){
 return EQUIPMENT_2014.find((equipment) => equipment.name === item.name && equipment.buff === item.buff) || null;
}