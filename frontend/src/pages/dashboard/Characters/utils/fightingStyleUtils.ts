import { Weapon } from "~dtos/constants/equipment/equipment";
import { WeaponUsage } from "~dtos/constants/fighting-style";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import {
  WeaponProperty,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import { getChosenFightingStyles } from "~dtos/utils/fightingStyleUtils";

export type WeaponHandling = "oneHanded" | "twoHanded" | "thrown";

function isRangedWeapon(weapon: Weapon) {
  return weapon.weaponGroup.type === WeaponType.RANGED;
}

export function isThrownMeleeWeapon(weapon: Weapon) {
  return (
    !isRangedWeapon(weapon) && weapon.properties.includes(WeaponProperty.THROWN)
  );
}

export function countEquippedWeapons(equippedItems: Inventory["items"]) {
  return equippedItems.filter(
    (item) =>
      getReferenceEquipment(item)?.equipmentType === EquipmentType.WEAPON,
  ).length;
}

function isWeaponUsageMatching(
  usage: WeaponUsage,
  weapon: Weapon,
  handling: WeaponHandling,
  equippedItems: Inventory["items"],
) {
  switch (usage) {
    case "ranged":
      return isRangedWeapon(weapon);
    case "singleOneHanded":
      return (
        !isRangedWeapon(weapon) &&
        handling !== "twoHanded" &&
        !weapon.properties.includes(WeaponProperty.TWO_HANDED) &&
        countEquippedWeapons(equippedItems) === 1
      );
    case "thrown":
      return (
        weapon.properties.includes(WeaponProperty.THROWN) &&
        (handling === "thrown" || isRangedWeapon(weapon))
      );
  }
}

export function getFightingStyleWeaponBonus(
  character: Character,
  weapon: Weapon,
  handling: WeaponHandling,
  equippedItems: Inventory["items"],
) {
  return getChosenFightingStyles(character)
    .flatMap(({ weaponBonus }) => weaponBonus ?? [])
    .filter(({ usage }) =>
      isWeaponUsageMatching(usage, weapon, handling, equippedItems),
    )
    .reduce(
      (total, { attackBonus = 0, damageBonus = 0 }) => ({
        attackBonus: total.attackBonus + attackBonus,
        damageBonus: total.damageBonus + damageBonus,
      }),
      { attackBonus: 0, damageBonus: 0 },
    );
}

export function getFightingStyleArmorClassBonus(character: Character) {
  return getChosenFightingStyles(character).reduce(
    (total, { armoredArmorClassBonus = 0 }) => total + armoredArmorClassBonus,
    0,
  );
}
