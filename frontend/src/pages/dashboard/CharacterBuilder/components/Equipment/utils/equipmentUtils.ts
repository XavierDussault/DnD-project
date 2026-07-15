import Acid from "@/assets/icons/damageTypes/Acid.svg";
import Bludgeoning from "@/assets/icons/damageTypes/Bludgeoning.svg";
import Cold from "@/assets/icons/damageTypes/Cold.svg";
import Fire from "@/assets/icons/damageTypes/Fire.svg";
import Force from "@/assets/icons/damageTypes/Force.svg";
import Lightning from "@/assets/icons/damageTypes/Lightning.svg";
import Necrotic from "@/assets/icons/damageTypes/Necrotic.svg";
import Piercing from "@/assets/icons/damageTypes/Piercing.svg";
import Poison from "@/assets/icons/damageTypes/Poison.svg";
import Psychic from "@/assets/icons/damageTypes/Psychic.svg";
import Radiant from "@/assets/icons/damageTypes/Radiant.svg";
import Slashing from "@/assets/icons/damageTypes/Slashing.svg";
import Thunder from "@/assets/icons/damageTypes/Thunder.svg";
import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import EquipmentTypeText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentTypeText";
import Equipment, { Armor, Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { MoneyType } from "~dtos/enums/money-type";
import { Vehicle } from "~dtos/types/tool.type";
import { getReferenceBuff } from "~dtos/utils/buffsUtils";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";

export type CharacterEquipmentItem = {
  item: EquipmentItem;
  equipment: Equipment;
  hasParentContainer: boolean;
  isContainer: boolean;
  parentName?: string;
};

const RARITY_ORDER: Record<Rarity, number> = {
  [Rarity.COMMON]: 0,
  [Rarity.UNCOMMON]: 1,
  [Rarity.RARE]: 2,
  [Rarity.VERY_RARE]: 3,
  [Rarity.LEGENDARY]: 4,
  [Rarity.ARTIFACT]: 5,
};

export const DAMAGE_TYPE_ICONS: Record<DamageType, string> = {
  [DamageType.ACID]: Acid,
  [DamageType.BLUDGEONING]: Bludgeoning,
  [DamageType.COLD]: Cold,
  [DamageType.FIRE]: Fire,
  [DamageType.FORCE]: Force,
  [DamageType.LIGHTNING]: Lightning,
  [DamageType.NECROTIC]: Necrotic,
  [DamageType.PIERCING]: Piercing,
  [DamageType.POISON]: Poison,
  [DamageType.PSYCHIC]: Psychic,
  [DamageType.RADIANT]: Radiant,
  [DamageType.SLASHING]: Slashing,
  [DamageType.THUNDER]: Thunder,
  [DamageType.NONE]: "",
};

export function isLegacyItem(equipment: Equipment): boolean {
  return equipment.edition === 2014;
}

export function getTotalInGoldPieces(currency?: Record<MoneyType, number>) {
  if (!currency) {
    return 0;
  }

  const cp = currency[MoneyType.COPPER] ?? 0;
  const sp = currency[MoneyType.SILVER] ?? 0;
  const ep = currency[MoneyType.ELECTRUM] ?? 0;
  const gp = currency[MoneyType.GOLD] ?? 0;
  const pp = currency[MoneyType.PLATINUM] ?? 0;

  return Math.floor(gp + cp / 100 + sp / 10 + ep / 2 + pp * 10);
}

export const mapToCharacterEquipmentItem = (
  inventoryItems: Inventory["items"],
) => {
  const result: CharacterEquipmentItem[] = [];

  const pushNonStackable = (
    item: EquipmentItem,
    equipment: Equipment,
    hasParentContainer: boolean,
    isContainer: boolean,
    parentName?: string,
  ) => {
    for (let i = 0; i < (item.quantity ?? 1); i += 1) {
      result.push({
        item,
        equipment,
        hasParentContainer,
        isContainer,
        parentName,
      });
    }
  };

  const handleItem = (
    item: EquipmentItem & { content?: EquipmentItem[] },
    equipment: Equipment,
    containerKey: string,
    hasParentContainer: boolean,
  ) => {
    if (item.content?.length) {
      processItems(item.content, String(item.name), true);
    }

    if (equipment.canStack) {
      result.push({
        item,
        equipment,
        hasParentContainer,
        isContainer: !!item.content?.length,
        parentName: hasParentContainer ? containerKey : undefined,
      });
    } else {
      pushNonStackable(
        item,
        equipment,
        hasParentContainer,
        !!item.content?.length,
        hasParentContainer ? containerKey : undefined,
      );
    }
  };

  const processItems = (
    items: EquipmentItem[],
    containerKey: string,
    hasParentContainer: boolean,
  ) => {
    items.forEach((item) => {
      const equipment = getReferenceEquipment(item);
      if (!equipment) {
        return;
      }

      handleItem(item, equipment, containerKey, hasParentContainer);
    });
  };

  processItems(inventoryItems, "ROOT", false);
  return result;
};

export function getTotalWeight(
  items: {
    equipment: Equipment;
    item: EquipmentItem;
    isContainer: boolean;
    hasParentContainer: boolean;
  }[],
) {
  return items.reduce(
    (totalWeight, item) =>
      totalWeight +
      (item.item.isEquipped || (!item.hasParentContainer && !item.isContainer)
        ? item.equipment.weight * item.item.quantity
        : 0),
    0,
  );
}

export const getEquipmentName = (
  equipment: Equipment,
  lang: string,
  equipmentNames: AllEquipmentNamesText,
) => {
  if (equipment.buff) {
    const referenceBuff = getReferenceBuff(equipment.buff);

    if (referenceBuff) {
      return lang === "en"
        ? referenceBuff.en(equipmentNames[equipment.name])
        : referenceBuff.fr(equipmentNames[equipment.name]);
    }
  }
  return equipmentNames[equipment.name];
};

export const mapEquipmentToSortable = (
  equipment: Equipment,
  lang: string,
  equipmentTypesText: EquipmentTypeText,
  equipmentNames: AllEquipmentNamesText,
): {
  equipment: Equipment;
  typeLabel: string;
  nameLabel: string;
  rarityRank: number;
} => {
  const typeLabel = equipmentTypesText[equipment.equipmentType];
  const nameLabel =
    getEquipmentName(equipment, lang, equipmentNames) ?? equipment.name;

  const rarityRank =
    RARITY_ORDER[equipment.rarity ?? ""] ?? Number.MAX_SAFE_INTEGER;

  return { equipment, typeLabel, nameLabel, rarityRank };
};

export const sortEquipment = (
  a: {
    equipment: Equipment;
    typeLabel: string;
    nameLabel: string;
    rarityRank: number;
  },
  b: {
    equipment: Equipment;
    typeLabel: string;
    nameLabel: string;
    rarityRank: number;
  },
  lang: string,
) => {
  const typeCmp = a.typeLabel.localeCompare(b.typeLabel, lang, {
    numeric: true,
    sensitivity: "base",
  });
  if (typeCmp !== 0) {
    return typeCmp;
  }

  const rarityComp = a.rarityRank - b.rarityRank;
  if (rarityComp !== 0) {
    return rarityComp;
  }

  return a.nameLabel.localeCompare(b.nameLabel, lang, {
    numeric: true,
    sensitivity: "base",
  });
};

function isToolEquipment(equipmentType: EquipmentType): boolean {
  return [
    EquipmentType.TOOL,
    EquipmentType.VEHICLE_AIR,
    EquipmentType.VEHICLE_LAND,
    EquipmentType.VEHICLE_WATER,
  ].includes(equipmentType);
}

function checkArmorProficiency(
  equipment: Equipment,
  character: Character,
  characterSheet: CharacterSheet,
): boolean {
  const armor = equipment as Armor;

  return (
    character.proficiencies.armor.includes(armor.armorCategory.armorType) ||
    armor.alwaysProficient ||
    characterSheet.proficiencies.armor.some(
      (proficiency) => proficiency.name === armor.armorCategory.name,
    )
  );
}

function checkWeaponProficiency(
  equipment: Equipment,
  character: Character,
  characterSheet: CharacterSheet,
): boolean {
  const weapon = equipment as Weapon;
  return (
    character.proficiencies.weapons.includes(weapon.weaponGroup.category) ||
    character.proficiencies.weapons.includes(weapon.weaponGroup.name) ||
    characterSheet.proficiencies.weapons.some(
      (proficiency) => proficiency.name === weapon.weaponGroup.name,
    )
  );
}

function checkToolProficiency(
  equipment: Equipment,
  character: Character,
  characterSheet: CharacterSheet,
): boolean {
  return (
    character.proficiencies.tools.some(
      (tool) =>
        tool.name === equipment.name ||
        tool.name === (equipment as Vehicle).toolName,
    ) ||
    characterSheet.proficiencies.tools.some(
      (tool) =>
        tool.name === equipment.name ||
        tool.name === (equipment as Vehicle).toolName,
    )
  );
}

export function isProficientWith(
  equipment: Equipment,
  character?: Character,
  characterSheet?: CharacterSheet,
): boolean {
  if (!character || !characterSheet) {
    return false;
  }

  const isArmor = equipment.equipmentType === EquipmentType.ARMOR;
  const isWeapon = equipment.equipmentType === EquipmentType.WEAPON;
  const isTool = isToolEquipment(equipment.equipmentType);

  if (!isArmor && !isWeapon && !isTool) {
    return false;
  }

  const isProficientArmor =
    isArmor && checkArmorProficiency(equipment, character, characterSheet);
  const isProficientWeapon =
    isWeapon && checkWeaponProficiency(equipment, character, characterSheet);
  const isProficientTool =
    isTool && checkToolProficiency(equipment, character, characterSheet);

  return isProficientArmor || isProficientWeapon || isProficientTool;
}
