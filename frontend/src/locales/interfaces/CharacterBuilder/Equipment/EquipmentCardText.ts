import SpellText from "../../Character/SpellText";
import ArmorCategoryText from "./ArmorCategoryText";
import ArmorText from "./ArmorText";
import EquipmentNameText from "./EquipmentNameText";
import EquipmentTypeText from "./EquipmentTypeText";
import ToolsText from "./ToolsText";
import WeaponsText from "./WeaponsText";

export type AllEquipmentNamesText   = EquipmentNameText & ArmorCategoryText & WeaponsText & ToolsText

export default interface EquipmentCardText {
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
  };
  description: {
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
    actions: {equip: string; unequip: string; addItem: string; removeItem: string; amountToAdd: string;};
  };
}
