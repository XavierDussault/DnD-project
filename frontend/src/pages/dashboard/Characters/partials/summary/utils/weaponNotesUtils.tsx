import WeaponPropertiesText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponPropertiesText";
import WeaponsText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponsText";
import { Weapon } from "~dtos/constants/equipment/equipment";
import { Character } from "~dtos/dto/character-dto";
import { EquipmentItem } from "~dtos/dto/inventory";
import { WeaponProperty } from "~dtos/enums/equipment/weapon-classification";
import { resolveCharges } from "./actionUtils";
import { buildChargesNote, NotePart } from "./notesUtils";

export function buildWeaponCategoryNote(
  weapon: Weapon,
  categoryLabels: WeaponsText,
  lang: string,
): NotePart {
  const label = categoryLabels[weapon.weaponGroup.category];
  const note = lang === "fr" ? `Arme ${label.replace(/s$/, "")}` : label;

  return {
    key: "category",
    node: <span>{note}</span>,
  };
}

export function buildWeaponPropertiesNote(
  properties: WeaponProperty[],
  propertyLabels: WeaponPropertiesText,
): NotePart | null {
  if (properties.length === 0) {
    return null;
  }

  const text = properties
    .map((prop) => propertyLabels[prop] ?? prop)
    .join(", ");

  return {
    key: "properties",
    node: <span>{text}</span>,
  };
}

export function buildWeaponRangeNote(
  range: Weapon["range"],
  rangeLabel: string,
): NotePart | null {
  if (!range) {
    return null;
  }

  return {
    key: "range",
    node: <span>{`${rangeLabel} (${range.min}/${range.max})`}</span>,
  };
}

export function getWeaponNotes(
  weapon: Weapon,
  equippedItem: EquipmentItem | undefined,
  character: Character,
  equippedItems: EquipmentItem[],
  text: {
    charges: string;
    range: string;
    weapons: WeaponsText;
    weaponProperties: WeaponPropertiesText;
  },
  lang: string,
): NotePart[] {
  const charges = resolveCharges(
    weapon.uses,
    equippedItem?.chargeUsed ?? 0,
    character,
    equippedItems,
  );

  return [
    buildChargesNote(text.charges, charges?.remaining, charges?.total),
    buildWeaponCategoryNote(weapon, text.weapons, lang),
    buildWeaponPropertiesNote(weapon.properties, text.weaponProperties),
    buildWeaponRangeNote(weapon.range, text.range),
  ].filter((part): part is NotePart => part !== null);
}
