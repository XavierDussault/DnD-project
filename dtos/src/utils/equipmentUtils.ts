import { EQUIPMENT_2014 } from "~dtos/constants/equipment/2014_rules/equipment-2014";
import Equipment, {
  AllEquipmentNames,
  EquipmentEffects,
  Weapon,
} from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";

export function findReferenceEquipment(equipmentName: AllEquipmentNames) {
  return (
    EQUIPMENT_2014.find((equipment) => equipment.name === equipmentName) || null
  );
}

export function getReferenceEquipment(item: EquipmentItem) {
  return (
    EQUIPMENT_2014.find(
      (equipment) =>
        equipment.name === item.name && equipment.buff === item.buff,
    ) || null
  );
}

const NO_EFFECTS: Record<keyof EquipmentEffects, undefined> = {
  abilitiesBonus: undefined,
  armorClassBonus: undefined,
  armorClassBonusWithoutArmorOrShield: undefined,
  attackBonus: undefined,
  conditionAdvantage: undefined,
  conditionImmunity: undefined,
  damageBonus: undefined,
  damageImmunity: undefined,
  damageResistance: undefined,
  damageVulnerability: undefined,
  diseaseImmunity: undefined,
  grantsSpeedType: undefined,
  initiativeAdvantage: undefined,
  isLostInHeavyArmor: undefined,
  languages: undefined,
  minWalkSpeed: undefined,
  mirrorWalkSpeed: undefined,
  proficiencyBonus: undefined,
  savingThrowBonus: undefined,
  setScore: undefined,
  sight: undefined,
  sightBonus: undefined,
  skillAdvantage: undefined,
  speedBoost: undefined,
  speedBoostType: undefined,
  spellAndMagicAdvantage: undefined,
  spellAttackBonus: undefined,
  spellSaveDCBonus: undefined,
  spellSavingThrowAdvantage: undefined,
  spells: undefined,
  stackingBonus: undefined,
  unarmoredArmorClass: undefined,
  uses: undefined,
  weaponDamageBonus: undefined,
  weaponProficiencies: undefined,
};

export function getActiveEquipment(item: EquipmentItem): Equipment | null {
  const equipment = getReferenceEquipment(item);

  if (!equipment?.requireAttunement.needsAttunement || item.isAttuned) {
    return equipment;
  }

  const { effectsWithoutAttunement = [] } = equipment.requireAttunement;
  const activeEffects: EquipmentEffects = Object.fromEntries(
    effectsWithoutAttunement.map((effect) => [effect, equipment[effect]]),
  );

  return { ...equipment, ...NO_EFFECTS, ...activeEffects };
}

export function getTotalEquipmentBonus(
  equippedItems: EquipmentItem[],
  bonus:
    | "proficiencyBonus"
    | "savingThrowBonus"
    | "spellAttackBonus"
    | "spellSaveDCBonus",
) {
  return equippedItems.reduce(
    (total, item) => total + (getActiveEquipment(item)?.[bonus] ?? 0),
    0,
  );
}

export function getEquipmentWeaponProficiencies(
  equippedItems: EquipmentItem[],
) {
  return equippedItems.flatMap(
    (item) => getActiveEquipment(item)?.weaponProficiencies ?? [],
  );
}

export function getEquipmentWeaponDamageBonus(
  { weaponGroup }: Weapon,
  equippedItems: EquipmentItem[],
) {
  return equippedItems.reduce((total, item) => {
    const weaponDamageBonus = getActiveEquipment(item)?.weaponDamageBonus;
    return weaponDamageBonus?.weapons.includes(weaponGroup.name)
      ? total + weaponDamageBonus.bonus
      : total;
  }, 0);
}

export function getTotalProficiencyBonus(
  character: Character,
  equippedItems: EquipmentItem[],
) {
  return (
    character.proficiencyBonus +
    getTotalEquipmentBonus(equippedItems, "proficiencyBonus")
  );
}
