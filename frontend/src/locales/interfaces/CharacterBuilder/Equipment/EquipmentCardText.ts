import DamageTypeText from "../../Character/DamageTypeText";
import MoneyTypeText from "../../Character/MoneyTypeShortText";
import SpellText from "../../Character/SpellText";
import ArmorCategoryText from "./ArmorCategoryText";
import ArmorText from "./ArmorText";
import EquipmentNameText from "./EquipmentNameText";
import EquipmentTypeText from "./EquipmentTypeText";
import RarityText from "./RarityText";
import ToolsText from "./ToolsText";
import WeaponPropertiesText from "./WeaponPropertiesText";
import WeaponsText from "./WeaponsText";
import WeaponTypeText from "./WeaponTypeText";

export type AllEquipmentNamesText = EquipmentNameText &
  ArmorCategoryText &
  WeaponsText &
  ToolsText;

export default interface EquipmentCardText {
  itemsAdded: string;
  itemUpdated: string;
  header: {
    add: string;
    wear: string;
    wield: string;
    use: string;
    wearing: string;
    wielding: string;
    inUse: string;
    names: AllEquipmentNamesText;
    equipmentTypes: EquipmentTypeText;
    armorCategories: ArmorCategoryText;
    armorTypes: ArmorText;
    weaponGroups: WeaponsText;
    gear: string;
    legacy: string;
    quantity: string;
  };
  description: {
    legacy: string;
    rarity: RarityText;
    location: {
      inInventory: string;
      inContainer: (name: string) => string;
      inEquipment: string;
    };
    charges: {
      charges: string;
      confirm: string;
      clear: string;
    };
    spells: {
      spellNames: SpellText;
      atWill: string;
      charges: string;
      charge: string;
      legacy: string;
      level: (level: number) => string;
      concentration: string;
    };
    actions: {
      equip: string;
      unequip: string;
      attune: string;
      unattune: string;
      addItem: string;
      save: string;
      delete: string;
      move: string;
      moveToContainer: string;
      removeItem: string;
      amountToAdd: string;
      totalQuantity: string;
    };
    properties: {
      yes: string;
      no: string;
      proficient: string;
      armorClass: string;
      cost: string;
      currencies: MoneyTypeText;
      source: string;
      attackType: string;
      weaponType: WeaponTypeText;
      reach: string;
      range: string;
      damage: string;
      properties: string;
      weaponProperties: WeaponPropertiesText;
      weight: string;
      damageType: string;
      damageTypes: DamageTypeText;
    };
  };
}
