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
import { FeatName } from "~dtos/enums/feat-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { getClassesAndSubclasses } from "~dtos/utils/classNameUtils";
import { getActiveEquipment } from "~dtos/utils/equipmentUtils";
import { characterHasFeat } from "~dtos/utils/featUtils";
import { getEquipmentName } from "../../CharacterBuilder/components/Equipment/utils/equipmentUtils";
import { getFightingStyleArmorClassBonus } from "./fightingStyleUtils";

const BASE_UNARMORED_AC = 10;
const DRACONIC_RESILIENCE_BONUS = 3;
const MEDIUM_ARMOR_MAX_DEXTERITY_BONUS = 2;
const MEDIUM_ARMOR_MASTER_MAX_DEXTERITY_BONUS = 3;

export type ArmorClassFactorKey =
  | "baseArmor"
  | "armor"
  | "shield"
  | "dexterityBonus"
  | "armorAndDexBonus"
  | "unarmoredBonus"
  | "fightingStyle"
  | "magicBonus"
  | "miscBonus";

export type ArmorClassSourceKey =
  | "none"
  | "unarmoredDefense"
  | "draconicResilience"
  | "defense";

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
  readonly fightingStyleBonus: number;
  readonly magicBonus: number;
  readonly miscBonus: number;
  readonly factors: ArmorClassFactor[];
};

function getEquippedArmorItems(equippedItems: Inventory["items"]) {
  return equippedItems
    .map((item) => getActiveEquipment(item))
    .filter(
      (equipment): equipment is Armor =>
        equipment !== null && equipment.equipmentType === EquipmentType.ARMOR,
    );
}

export function isShieldEquipped(equippedItems: Inventory["items"]) {
  return getEquippedArmorItems(equippedItems).some(
    ({ armorCategory }) => armorCategory.armorType === ArmorType.SHIELDS,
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

function getUnarmoredDefenseBonus(
  character: Character,
  hasShieldEquipped: boolean,
  constitutionModifier: number,
  wisdomModifier: number,
): { bonus: number; sourceKey: ArmorClassSourceKey } {
  const hasClass = (className: ClassName) =>
    character.classes.some(
      ({ name, level }) => name === className && level > 0,
    );

  const bonuses: number[] = [];
  if (hasClass(ClassName.BARBARIAN)) {
    bonuses.push(constitutionModifier);
  }
  if (hasClass(ClassName.MONK) && !hasShieldEquipped) {
    bonuses.push(wisdomModifier);
  }

  const classBonus = Math.max(0, ...bonuses);
  const hasDraconicResilience = getClassesAndSubclasses(
    character,
  ).subClasses.some(
    ({ characterClass }) =>
      characterClass.name === SubClassName.DRACONIC_BLOODLINE,
  );

  return hasDraconicResilience && classBonus < DRACONIC_RESILIENCE_BONUS
    ? { bonus: DRACONIC_RESILIENCE_BONUS, sourceKey: "draconicResilience" }
    : { bonus: classBonus, sourceKey: "unarmoredDefense" };
}

function getMagicItemArmorClassBonus(
  { armorClassBonus = 0, armorClassBonusWithoutArmorOrShield = 0 }: Equipment,
  hasArmorOrShield: boolean,
) {
  return hasArmorOrShield
    ? armorClassBonus
    : armorClassBonus + armorClassBonusWithoutArmorOrShield;
}

function getBestUnarmoredItem(items: Equipment[], minimumArmorClass: number) {
  return items.reduce<Equipment | undefined>(
    (best, item) =>
      (item.unarmoredArmorClass ?? 0) >
      (best?.unarmoredArmorClass ?? minimumArmorClass)
        ? item
        : best,
    undefined,
  );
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
    .map((item) => getActiveEquipment(item))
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

  const hasArmorEquipped = armorItems.length > 0;
  const hasArmorOrShield = hasArmorEquipped || shieldItems.length > 0;
  const magicBonus = otherMagicItems.reduce(
    (total, item) =>
      total + getMagicItemArmorClassBonus(item, hasArmorOrShield),
    0,
  );

  const { bonus: unarmoredDefenseBonus, sourceKey: unarmoredDefenseSourceKey } =
    getUnarmoredDefenseBonus(
      character,
      shieldItems.length > 0,
      constitutionModifier,
      wisdomModifier,
    );
  const unarmoredItem = getBestUnarmoredItem(
    otherMagicItems,
    BASE_UNARMORED_AC + unarmoredDefenseBonus,
  );

  const mediumArmorDexterityLimit = characterHasFeat(
    character,
    FeatName.MEDIUM_ARMOR_MASTER,
  )
    ? MEDIUM_ARMOR_MASTER_MAX_DEXTERITY_BONUS
    : MEDIUM_ARMOR_MAX_DEXTERITY_BONUS;

  let dexterityBonus = hasArmorEquipped
    ? armorItems.reduce((total, equipment) => {
        const armorType = equipment.armorCategory.armorType;
        if (armorType === ArmorType.LIGHT) {
          return total + dexterityModifier;
        }

        if (armorType === ArmorType.MEDIUM) {
          return total + Math.min(dexterityModifier, mediumArmorDexterityLimit);
        }

        return total;
      }, 0)
    : dexterityModifier;

  const unarmoredBonus =
    hasArmorEquipped || unarmoredItem ? 0 : unarmoredDefenseBonus;

  const fightingStyleBonus = hasArmorEquipped
    ? getFightingStyleArmorClassBonus(character)
    : 0;

  let baseArmorClass = hasArmorEquipped
    ? 0
    : unarmoredItem?.unarmoredArmorClass ?? BASE_UNARMORED_AC;

  let totalArmorClass: number;
  let armorAndDexBonus = 0;
  const additionnalMagicBonus =
    characterSheet.armorClass.magicBonuses.score ?? 0;
  const additionnalMiscBonus =
    characterSheet.armorClass.additionalBonus.score ?? 0;

  if (characterSheet.armorClass.currentAC.score) {
    totalArmorClass = characterSheet.armorClass.currentAC.score;
  } else {
    if (characterSheet.armorClass.baseAC.score) {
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
      fightingStyleBonus +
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
    fightingStyleBonus,
    magicBonus,
    miscBonus: additionnalMiscBonus,
    factors: [
      {
        key: "baseArmor",
        value: baseArmorClass,
        ...(unarmoredItem
          ? {
              sources: getArmorSourceItems(
                [unarmoredItem],
                lang,
                equipmentNames,
              ),
            }
          : { sourceKey: "none" }),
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
        sourceKey: unarmoredDefenseSourceKey,
      },
      {
        key: "fightingStyle",
        value: fightingStyleBonus,
        sourceKey: "defense",
      },
      {
        key: "magicBonus",
        value: magicBonus,
        sources: getArmorSourceItems(
          otherMagicItems.filter((item) =>
            getMagicItemArmorClassBonus(item, hasArmorOrShield),
          ),
          lang,
          equipmentNames,
        ),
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
