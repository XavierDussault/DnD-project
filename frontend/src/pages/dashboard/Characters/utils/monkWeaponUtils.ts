import { MONK_2014 } from "~dtos/constants/classes/Monk";
import { Weapon } from "~dtos/constants/equipment/equipment";
import {
  getClassLevel,
  getDamageDiceByTable,
} from "~dtos/constants/utils/classes-utils";
import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { ClassName } from "~dtos/enums/class-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import {
  WeaponCategory,
  WeaponGroupName,
  WeaponProperty,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";

function isMonkWeapon({ weaponGroup, properties }: Weapon): boolean {
  const isSimpleMeleeWeapon =
    weaponGroup.category === WeaponCategory.SIMPLE &&
    weaponGroup.type === WeaponType.MELEE;
  const isTooCumbersome =
    properties.includes(WeaponProperty.TWO_HANDED) ||
    properties.includes(WeaponProperty.HEAVY);

  return (
    weaponGroup.name === WeaponGroupName.SHORTSWORD ||
    (isSimpleMeleeWeapon && !isTooCumbersome)
  );
}

export function canUseMartialArts(
  character: Character,
  weapon: Weapon,
  equippedItems: Inventory["items"],
): boolean {
  if (getClassLevel(character, ClassName.MONK) === 0 || !isMonkWeapon(weapon)) {
    return false;
  }

  const equipments = equippedItems.map(getReferenceEquipment);
  const wearsArmorOrShield = equipments.some(
    (equipment) => equipment?.equipmentType === EquipmentType.ARMOR,
  );
  const wieldsOnlyMonkWeapons = equipments
    .filter((equipment) => equipment?.equipmentType === EquipmentType.WEAPON)
    .every((equipment) => isMonkWeapon(equipment as Weapon));

  return !wearsArmorOrShield && wieldsOnlyMonkWeapons;
}

export function getMartialArtsDamage(
  character: Character,
  weaponDamage: Damage,
): Damage {
  const { value: martialArtsDie } = getDamageDiceByTable(
    getClassLevel(character, ClassName.MONK),
    "martialArts",
    weaponDamage.type,
    MONK_2014.table,
  );

  return typeof weaponDamage.value === "object" &&
    weaponDamage.value.amount * weaponDamage.value.dieValue >=
      martialArtsDie.dieValue
    ? weaponDamage
    : { ...weaponDamage, value: martialArtsDie };
}
