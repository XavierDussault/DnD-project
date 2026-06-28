import { BUFFS_2014_RULES } from "~dtos/constants/equipment/2014_rules/buffs-2014";
import Equipment from "~dtos/constants/equipment/equipment";
import { BuffName } from "~dtos/enums/buff-name";
import EquipmentBuff from "~dtos/types/equipment-buff.type";

export function getReferenceBuff(buffName: BuffName): EquipmentBuff | null {
  return BUFFS_2014_RULES.find((buff) => buff.name === buffName) || null;
}

export const resolveBuffValue = <T>(
  value: T | ((equipment?: Equipment) => T),
  equipment?: Equipment,
): T =>
  typeof value === "function"
    ? (value as (e?: Equipment) => T)(equipment)
    : value;
