import ArmorCategoryText from "@/locales/interfaces/CharacterBuilder/Equipment/ArmorCategoryText";
import ArmorText from "@/locales/interfaces/CharacterBuilder/Equipment/ArmorText";
import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import EquipmentTypeText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentTypeText";
import WeaponsText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponsText";
import Equipment, { Armor, Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { EquipmentItem, Inventory } from "~dtos/dto/inventory";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { MoneyType } from "~dtos/enums/money-type";
import { Vehicle } from "~dtos/types/tool.type";
import { getReferenceBuff } from "~dtos/utils/buffsUtils";
import {
  getEquipmentWeaponProficiencies,
  getReferenceEquipment,
} from "~dtos/utils/equipmentUtils";
import { formatArmor } from "../../ClassName/utils/classUtils";

export const ROOT_CONTAINER_ID = "ROOT";

const EQUIPABLE_ITEM_TYPES = new Set([
  EquipmentType.ARMOR,
  EquipmentType.WEAPON,
  EquipmentType.AMMUNITION,
  EquipmentType.ROD,
  EquipmentType.STAFF,
  EquipmentType.WAND,
  EquipmentType.WONDROUS_ITEM,
  EquipmentType.RING,
  EquipmentType.MOUNT,
  EquipmentType.VEHICLE_AIR,
  EquipmentType.VEHICLE_LAND,
  EquipmentType.VEHICLE_WATER,
]);

export type CharacterEquipmentItem = {
  item: EquipmentItem;
  equipment: Equipment;
  hasParentContainer: boolean;
  isContainer: boolean;
  parentId: string;
  parentName: string;
};

export type ContainerGroup = {
  id: string;
  name: string;
  equipment?: Equipment;
  items: CharacterEquipmentItem[];
  weight: number;
  capacity?: number;
  item?: CharacterEquipmentItem;
};

const RARITY_ORDER: Record<Rarity, number> = {
  [Rarity.COMMON]: 0,
  [Rarity.UNCOMMON]: 1,
  [Rarity.RARE]: 2,
  [Rarity.VERY_RARE]: 3,
  [Rarity.LEGENDARY]: 4,
  [Rarity.ARTIFACT]: 5,
};

export function canEquipItem(item: CharacterEquipmentItem) {
  return (
    EQUIPABLE_ITEM_TYPES.has(item.equipment.equipmentType) || item.isContainer
  );
}

export function isLegacyItem(equipment: Equipment): boolean {
  return equipment.edition === 2014;
}

export function getSubEquipmentInfos(
  equipment: Equipment,
  lang: string,
  text: {
    equipmentTypes: EquipmentTypeText;
    armorCategories: ArmorCategoryText;
    armorTypes: ArmorText;
    weaponGroups: WeaponsText;
    gear: string;
  },
): string[] {
  const baseType = text.equipmentTypes[equipment.equipmentType];
  const gearTypes = new Set<EquipmentType>([
    EquipmentType.AMMUNITION,
    EquipmentType.GEMSTONE,
    EquipmentType.MOUNT,
    EquipmentType.POISON,
    EquipmentType.ARCANE_FOCUS,
    EquipmentType.DRUIDIC_FOCUS,
    EquipmentType.HOLY_SYMBOL,
    EquipmentType.TOOL,
    EquipmentType.VEHICLE_WATER,
    EquipmentType.VEHICLE_LAND,
    EquipmentType.VEHICLE_AIR,
  ]);

  if (equipment.equipmentType === EquipmentType.ARMOR) {
    return [
      text.armorCategories[(equipment as Armor).armorCategory.name],
      formatArmor(text.armorTypes, lang, [
        (equipment as Armor).armorCategory.armorType,
      ]),
    ];
  }

  if (equipment.equipmentType === EquipmentType.WEAPON) {
    return [
      baseType,
      text.weaponGroups[(equipment as Weapon).weaponGroup.name],
    ];
  }

  if (gearTypes.has(equipment.equipmentType)) {
    return [text.gear, baseType];
  }

  return [baseType];
}

export function createUnownedEquipmentItem(
  equipment: Equipment,
): CharacterEquipmentItem {
  return {
    equipment,
    item: {
      id: "",
      isEquipped: false,
      quantity: 0,
      name: "",
      isAttuned: false,
      isContainer: false,
    },
    isContainer: false,
    hasParentContainer: false,
    parentId: ROOT_CONTAINER_ID,
    parentName: ROOT_CONTAINER_ID,
  };
}

export const mapToCharacterEquipmentItem = (
  inventoryItems: Inventory["items"],
) => {
  const result: CharacterEquipmentItem[] = [];

  const pushNonStackable = ({
    item,
    equipment,
    hasParentContainer,
    isContainer,
    parentId,
    parentName,
  }: {
    item: EquipmentItem;
    equipment: Equipment;
    hasParentContainer: boolean;
    isContainer: boolean;
    parentId: string;
    parentName: string;
  }) => {
    for (let i = 0; i < (item.quantity ?? 1); i += 1) {
      result.push({
        item,
        equipment,
        hasParentContainer,
        isContainer,
        parentId,
        parentName,
      });
    }
  };

  const handleItem = (
    item: EquipmentItem & { content?: EquipmentItem[] },
    equipment: Equipment,
    containerName: string,
    containerId: string,
    hasParentContainer: boolean,
  ) => {
    if (item.content) {
      processItems(item.content, item.name, item.id, true);
    }

    if (equipment.canStack) {
      result.push({
        item,
        equipment,
        hasParentContainer,
        isContainer: equipment.isContainer,
        parentName: containerName,
        parentId: containerId,
      });
    } else {
      pushNonStackable({
        item,
        equipment,
        hasParentContainer,
        isContainer: equipment.isContainer,
        parentId: containerId,
        parentName: containerName,
      });
    }
  };

  const processItems = (
    items: EquipmentItem[],
    containerName: string,
    containerId: string,
    hasParentContainer: boolean,
  ) => {
    items.forEach((item) => {
      const equipment = getReferenceEquipment(item);
      if (!equipment) {
        return;
      }

      handleItem(
        item,
        equipment,
        containerName,
        containerId,
        hasParentContainer,
      );
    });
  };

  processItems(inventoryItems, ROOT_CONTAINER_ID, ROOT_CONTAINER_ID, false);
  return result;
};

export function getCoinWeight(
  currency: Record<MoneyType, number>,
  ignoreCoinWeight: boolean,
) {
  if (ignoreCoinWeight) {
    return 0;
  }
  return Object.values(currency).reduce((sum, value) => sum + value, 0) * 0.02;
}

export function getTotalWeight(
  items: {
    equipment: Equipment;
    item: EquipmentItem;
    isContainer: boolean;
    hasParentContainer: boolean;
    parentId: string;
  }[],
  ignoreCoinWeight: boolean,
  currency: Record<MoneyType, number>,
) {
  const currencyWeight = getCoinWeight(currency, ignoreCoinWeight);
  const equippedContainerIds = new Set(
    items
      .filter(({ isContainer, item }) => isContainer && item.isEquipped)
      .map(({ item }) => item.id),
  );

  return items.reduce((totalWeight, item) => {
    const isWeightIncluded =
      item.item.isEquipped ||
      equippedContainerIds.has(item.parentId) ||
      (!item.hasParentContainer && !item.isContainer);

    const quantity = item.equipment.canStack ? item.item.quantity : 1;

    return isWeightIncluded
      ? totalWeight + item.equipment.weight * quantity
      : totalWeight;
  }, currencyWeight);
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

export function checkWeaponProficiency(
  equipment: Equipment,
  character: Character,
  characterSheet: CharacterSheet,
  equippedItems: Inventory["items"] = [],
): boolean {
  const weapon = equipment as Weapon;
  return (
    character.proficiencies.weapons.includes(weapon.weaponGroup.category) ||
    character.proficiencies.weapons.includes(weapon.weaponGroup.name) ||
    characterSheet.proficiencies.weapons.some(
      (proficiency) => proficiency.name === weapon.weaponGroup.name,
    ) ||
    getEquipmentWeaponProficiencies(equippedItems).includes(
      weapon.weaponGroup.name,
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

export function groupItemsByContainer(
  allItems: CharacterEquipmentItem[],
): ContainerGroup[] {
  const containerEntries = allItems.filter((i) => i.isContainer);

  const buckets = new Map<string, CharacterEquipmentItem[]>([
    [ROOT_CONTAINER_ID, []],
    ...containerEntries.map((c): [string, CharacterEquipmentItem[]] => [
      c.item.id,
      [],
    ]),
  ]);

  allItems
    .filter((i) => !i.isContainer)
    .forEach((item) => {
      buckets.get(item.parentId)?.push(item);
    });

  const toGroup = (
    id: string,
    name: string,
    equipment?: Equipment,
  ): ContainerGroup => {
    const items = buckets.get(id) ?? [];
    return {
      id,
      name,
      equipment,
      items,
      weight: getContainerWeight(items, equipment?.weight ?? 0),
      capacity: equipment?.capacity,
      item: allItems.find((i) => i.item.id === id),
    };
  };

  return [
    toGroup(ROOT_CONTAINER_ID, ROOT_CONTAINER_ID),
    ...containerEntries.map((c) =>
      toGroup(c.item.id, c.item.name, c.equipment),
    ),
  ];
}

function getContainerWeight(
  items: CharacterEquipmentItem[],
  containerWeight: number,
): number {
  return items.reduce((sum, i) => {
    const qty = i.equipment.canStack ? i.item.quantity ?? 1 : 1;
    return sum + (i.equipment.weight ?? 0) * qty;
  }, containerWeight);
}
