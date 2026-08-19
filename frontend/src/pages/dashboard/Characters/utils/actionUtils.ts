// ~dtos/utils/weaponNotesUtils.ts
import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import WeaponPropertiesText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponPropertiesText";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";
import { WeaponProperty } from "~dtos/enums/equipment/weapon-classification";
import { LimitedUse } from "~dtos/types/limited-use.type";

function formatCharges(
  uses: LimitedUse | undefined,
  chargeUsed: number,
  character: Character,
  equippedItems: EquipmentItem[],
): string | undefined {
  if (!uses) {
    return undefined;
  }

  const total =
    typeof uses.amount === "function"
      ? uses.amount(character, equippedItems)
      : uses.amount;

  return `${Math.max(0, total - chargeUsed)}/${total} charges`;
}

function formatRange(
  range: { min: number; max: number } | undefined,
  rangeText: string,
): string | undefined {
  if (!range) {
    return undefined;
  }
  return `${rangeText} (${range.min}/${range.max})`;
}

function formatProperties(
  properties: WeaponProperty[],
  propertyLabels: WeaponPropertiesText,
): string | undefined {
  if (properties.length === 0) {
    return undefined;
  }
  return properties.map((prop) => propertyLabels[prop] ?? prop).join(", ");
}

export function getWeaponNotes(
  weapon: Weapon,
  equippedItem: EquipmentItem | undefined,
  character: Character,
  equippedItems: EquipmentItem[],
  text: CharacterSheetText["actions"],
  lang: string,
): string {
  const parts = [
    formatCharges(
      weapon.uses,
      equippedItem?.chargeUsed ?? 0,
      character,
      equippedItems,
    ),
    `${lang === "fr" ? "Arme " : ""}${
      text.weapons[weapon.weaponGroup.category]
    }`,
    formatProperties(weapon.properties, text.weaponProperties),
    formatRange(weapon.range, text.range),
  ].filter((part): part is string => Boolean(part));

  return parts.join(", ");
}
