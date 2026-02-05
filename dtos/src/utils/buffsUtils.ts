import { BUFFS_2014_RULES } from "~dtos/constants/equipment/2014_rules/buffs-2014";
import { BuffName } from "~dtos/enums/buff-name";
import EquipmentBuff from "~dtos/types/equipment-buff";

export function getReferenceBuff(buffName: BuffName): EquipmentBuff | null {
  return BUFFS_2014_RULES.find((buff) => buff.name === buffName) || null;
}
