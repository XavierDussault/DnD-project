import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { ActionTextEn } from "../../ActionTextEn";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";
import { MoneyTypeTextShortEn } from "../../Character/MoneyTypeTextShortEn";
import { SpellTextEn } from "../../Character/SpellTextEn";
import { ArmorCategoryTextEn } from "./ArmorCategoryTextEn";
import { ArmorTextEn } from "./ArmorTextEn";
import { EquipmentNameTextEn } from "./EquipmentNameTextEn";
import { EquipmentTypeTextEn } from "./EquipmentTypeTextEn";
import { RarityTextEn } from "./RarityTextEn";
import { ToolsTextEn } from "./ToolsTextEn";
import { WeaponPropertiesTextEn } from "./WeaponPropertiesTextEn";
import { WeaponsTextEn } from "./WeaponsTextEn";
import { WeaponTypeTextEn } from "./WeaponTypeTextEn";

const levelTranslation = (level: number) => {
  if (level === 0) {
    return "Cantrip";
  }
  if (level === 1) {
    return `${level}st`;
  }
  if (level === 2) {
    return `${level}nd`;
  }
  if (level === 3) {
    return `${level}rd`;
  }

  return `${level}th`;
};

const legacy = "Legacy";

export const EquipmentCardTextEn: EquipmentCardText = {
  itemsAdded: "Items added to inventory",
  itemUpdated: "Item updated",
  header: {
    legacy,
    add: ActionTextEn.add,
    wear: "Wear",
    wield: "Wield",
    use: "Use",
    wearing: "Wearing",
    wielding: "Wielding",
    inUse: "In Use",
    names: {
      ...EquipmentNameTextEn,
      ...ArmorCategoryTextEn,
      ...WeaponsTextEn,
      ...ToolsTextEn,
    },
    equipmentTypes: EquipmentTypeTextEn,
    armorCategories: ArmorCategoryTextEn,
    armorTypes: ArmorTextEn,
    weaponGroups: WeaponsTextEn,
    gear: "Gear",
    quantity: "Qty",
  },
  description: {
    legacy,
    rarity: RarityTextEn,
    location: {
      inInventory: "In Inventory",
      inContainer: (name: string) => `In ${name}`,
      inEquipment: "In Equipment",
    },
    charges: {
      charges: "Charges",
      confirm: ActionTextEn.confirm,
      clear: ActionTextEn.clear,
    },
    spells: {
      legacy,
      spellNames: SpellTextEn,
      atWill: "At Will",
      charges: "Charges",
      charge: "Charge",
      level: levelTranslation,
      concentration: "Concentration",
    },
    actions: {
      equip: "Equip",
      unequip: "Unequip",
      addItem: "Add Item",
      attune: "Attune",
      unattune: "Unattune",
      save: ActionTextEn.save,
      delete: ActionTextEn.delete,
      move: "Move",
      moveToContainer: "Move To",
      removeItem: "Remove Item",
      amountToAdd: "Amount to Add",
      totalQuantity: "Total Quantity",
    },
    properties: {
      yes: "Yes",
      no: "No",
      proficient: "Proficient",
      armorClass: "Armor Class",
      cost: "Cost",
      currencies: MoneyTypeTextShortEn,
      source: "Source",
      attackType: "Attack Types",
      weaponType: WeaponTypeTextEn,
      reach: "Reach",
      range: "Range",
      damage: "Damage",
      properties: "Properties",
      weaponProperties: WeaponPropertiesTextEn,
      weight: "Weight",
      damageType: "Damage Type",
      damageTypes: DamageTypeTextEn,
    },
  },
};
