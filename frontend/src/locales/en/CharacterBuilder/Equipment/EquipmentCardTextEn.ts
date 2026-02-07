import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { ActionTextEn } from "../../ActionTextEn";
import { SpellTextEn } from "../../Character/SpellTextEn";
import { ArmorCategoryTextEn } from "./ArmorCategoryTextEn";
import { ArmorTextEn } from "./ArmorTextEn";
import { EquipmentNameTextEn } from "./EquipmentNameTextEn";
import { EquipmentTypeTextEn } from "./EquipmentTypeTextEn";
import { ToolsTextEn } from "./ToolsTextEn";
import { WeaponsTextEn } from "./WeaponsTextEn";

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

export const EquipmentCardTextEn: EquipmentCardText = {
  header: {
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
    legacy: "Legacy",
  },
  description: {
    charges: {
      charges: "Charges",
      confirm: ActionTextEn.confirm,
      clear: "Clear",
    },
    spells: {
      spellNames: SpellTextEn,
      atWill: "At Will",
      charges: "Charges",
      charge: "Charge",
      legacy: "Legacy",
      level: levelTranslation,
      concentration: "Concentration",
    },
    actions: {
      equip: "Equip",
      unequip: "Unequip",
      addItem: "Add Item",
      removeItem: "Remove Item",
      amountToAdd: "Amount to Add",
    },
  },
};
