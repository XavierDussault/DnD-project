import { AllEquipmentNamesText } from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import Equipment, { Armor } from "~dtos/constants/equipment/equipment";
import { getAbilityScoreModifier } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { CharacterSheet } from "~dtos/dto/character-sheet";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassName } from "~dtos/enums/class-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { getReferenceEquipment } from "~dtos/utils/equipmentUtils";
import { getEquipmentName } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";

export type ArmorClassFactorKey =
  | "baseArmor"
  | "armor"
  | "shield"
  | "dexterityBonus"
  | "armorAndDexBonus"
  | "unarmoredBonus"
  | "magicBonus"
  | "miscBonus";

export type ArmorClassSourceKey = "none" | "unarmoredDefense";

export type ArmorClassSourceItem = {
  readonly name: string;
  readonly rarity: Rarity;
  readonly requiresAttunement: boolean;
};

export type ArmorClassFactor = {
  readonly key: ArmorClassFactorKey;
  readonly value: number;
  readonly sourceKey?: ArmorClassSourceKey;
  readonly sources?: ArmorClassSourceItem[];
};

export type ArmorClassBreakdown = {
  readonly totalArmorClass: number;
  readonly baseArmorClass: number;
  readonly armorBonus: number;
  readonly shieldBonus: number;
  readonly dexterityBonus: number;
  readonly unarmoredBonus: number;
  readonly magicBonus: number;
  readonly miscBonus: number;
  readonly factors: ArmorClassFactor[];
};

function getEquippedArmorItems(equippedItems: Inventory["items"]) {
  return equippedItems
    .map((item) => getReferenceEquipment(item))
    .filter(
      (equipment): equipment is Armor =>
        equipment !== null && equipment.equipmentType === EquipmentType.ARMOR,
    );
}

function getArmorSourceItems(
  items: Equipment[],
  lang: string,
  equipmentNames: AllEquipmentNamesText,
) {
  return items.map((item) => ({
    name: getEquipmentName(item, lang, equipmentNames) ?? item.name,
    rarity: item.rarity,
    requiresAttunement: item.requireAttunement.needsAttunement,
  }));
}

export function getArmorClassBreakdown(
  character: Character,
  equippedItems: Inventory["items"],
  dexterityModifier: number,
  characterSheet: CharacterSheet,
  lang: string,
  equipmentNames: AllEquipmentNamesText,
): ArmorClassBreakdown {
  const constitutionModifier = getAbilityScoreModifier(
    Ability.CONSTITUTION,
    character.abilityScores,
    equippedItems,
  );
  const wisdomModifier = getAbilityScoreModifier(
    Ability.WISDOM,
    character.abilityScores,
    equippedItems,
  );

  const armorItems = getEquippedArmorItems(equippedItems).filter(
    (equipment) => equipment.armorCategory.armorType !== ArmorType.SHIELDS,
  );
  const shieldItems = getEquippedArmorItems(equippedItems).filter(
    (equipment) => equipment.armorCategory.armorType === ArmorType.SHIELDS,
  );

  const otherMagicItems = equippedItems
    .map((item) => getReferenceEquipment(item))
    .filter(
      (equipment): equipment is Equipment =>
        equipment !== null && equipment.equipmentType !== EquipmentType.ARMOR,
    );

  let armorBonus = armorItems.reduce(
    (total, equipment) =>
      total +
      equipment.armorCategory.armorClass +
      (equipment.armorClassBonus ?? 0),
    0,
  );
  const shieldBonus = shieldItems.reduce(
    (total, equipment) =>
      total +
      equipment.armorCategory.armorClass +
      (equipment.armorClassBonus ?? 0),
    0,
  );

  const magicBonus = otherMagicItems.reduce((total, item) => {
    return total + (item?.armorClassBonus ?? 0);
  }, 0);

  const hasArmorEquipped = armorItems.length > 0;
  const hasShieldEquipped = shieldItems.length > 0;
  const hasBarbarianUnarmoredDefense = character.classes.some(
    (classLevel) =>
      classLevel.name === ClassName.BARBARIAN && classLevel.level > 0,
  );
  const hasMonkUnarmoredDefense = character.classes.some(
    (classLevel) =>
      classLevel.name === ClassName.MONK &&
      classLevel.level > 0 &&
      shieldBonus === 0,
  );

  const canUseBarbarianUnarmoredDefense =
    hasBarbarianUnarmoredDefense && !hasArmorEquipped;
  const canUseMonkUnarmoredDefense =
    hasMonkUnarmoredDefense && !hasArmorEquipped && !hasShieldEquipped;

  let dexterityBonus = hasArmorEquipped
    ? armorItems.reduce((total, equipment) => {
        const armorType = equipment.armorCategory.armorType;
        if (armorType === ArmorType.LIGHT) {
          return total + dexterityModifier;
        }

        if (armorType === ArmorType.MEDIUM) {
          return total + Math.min(dexterityModifier, 2);
        }

        return total;
      }, 0)
    : dexterityModifier;

  const unarmoredBonus = hasArmorEquipped
    ? 0
    : canUseBarbarianUnarmoredDefense && canUseMonkUnarmoredDefense
    ? Math.max(constitutionModifier, wisdomModifier)
    : canUseBarbarianUnarmoredDefense
    ? constitutionModifier
    : canUseMonkUnarmoredDefense
    ? wisdomModifier
    : 0;

  let baseArmorClass = armorBonus > 0 ? 0 : 10;

  let totalArmorClass: number;
  let armorAndDexBonus = 0;
  const additionnalMagicBonus =
    characterSheet.armorClass.magicBonuses.score ?? 0;
  const additionnalMiscBonus =
    characterSheet.armorClass.additionalBonus.score ?? 0;

  if (
    characterSheet.armorClass.currentAC.score &&
    characterSheet.armorClass.currentAC.score !== null
  ) {
    totalArmorClass = characterSheet.armorClass.currentAC.score;
  } else {
    if (
      characterSheet.armorClass.baseAC.score &&
      characterSheet.armorClass.baseAC.score !== null
    ) {
      armorAndDexBonus = characterSheet.armorClass.baseAC.score;
      baseArmorClass = 0;
      armorBonus = 0;
      dexterityBonus = 0;
      totalArmorClass = armorAndDexBonus;
    } else {
      totalArmorClass =
        (armorBonus > 0 ? armorBonus : baseArmorClass) + dexterityBonus;
    }
    totalArmorClass +=
      shieldBonus +
      unarmoredBonus +
      magicBonus +
      additionnalMagicBonus +
      additionnalMiscBonus;
  }

  return {
    totalArmorClass,
    baseArmorClass,
    armorBonus,
    shieldBonus,
    dexterityBonus,
    unarmoredBonus,
    magicBonus,
    miscBonus: additionnalMiscBonus,
    factors: [
      {
        key: "baseArmor",
        value: baseArmorClass,
        sourceKey: "none",
      },
      {
        key: "armor",
        value: armorBonus,
        sources: getArmorSourceItems(armorItems, lang, equipmentNames),
      },
      {
        key: "shield",
        value: shieldBonus,
        sources: getArmorSourceItems(shieldItems, lang, equipmentNames),
      },
      {
        key: "dexterityBonus",
        value: dexterityBonus,
      },
      {
        key: "armorAndDexBonus",
        value: armorAndDexBonus,
        sources: characterSheet.armorClass.baseAC.notes
          ? [
              {
                name: characterSheet.armorClass.baseAC.notes,
                rarity: Rarity.COMMON,
                requiresAttunement: false,
              },
            ]
          : [],
      },
      {
        key: "unarmoredBonus",
        value: unarmoredBonus,
        sourceKey: "unarmoredDefense",
      },
      {
        key: "magicBonus",
        value: magicBonus,
        sources: getArmorSourceItems(otherMagicItems, lang, equipmentNames),
      },
      {
        key: "magicBonus",
        value: additionnalMagicBonus,
        sources: characterSheet.armorClass.magicBonuses.notes
          ? [
              {
                name: characterSheet.armorClass.magicBonuses.notes,
                rarity: Rarity.COMMON,
                requiresAttunement: false,
              },
            ]
          : [],
      },
      {
        key: "miscBonus",
        value: additionnalMiscBonus,
        sources: characterSheet.armorClass.additionalBonus.notes
          ? [
              {
                name: characterSheet.armorClass.additionalBonus.notes,
                rarity: Rarity.COMMON,
                requiresAttunement: false,
              },
            ]
          : [],
      },
    ],
  };
}
