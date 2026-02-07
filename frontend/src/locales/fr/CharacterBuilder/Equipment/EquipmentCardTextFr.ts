import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { ActionTextFr } from "../../ActionTextFr";
import { SpellTextFr } from "../../Character/SpellTextFr";
import { ArmorCategoryTextFr } from "./ArmorCategoryTextFr";
import { ArmorTextFr } from "./ArmorTextFr";
import { EquipmentNameTextFr } from "./EquipmentNameTextFr";
import { EquipmentTypeTextFr } from "./EquipmentTypeTextFr";
import { ToolsTextFr } from "./ToolsTextFr";
import { WeaponsTextFr } from "./WeaponsTextFr";

const levelTranslation = (level: number) => {
  if (level === 0) {
    return "Tour de magie";
  }
  return `Niveau ${level}`;
};

export const EquipmentCardTextFr: EquipmentCardText = {
  header: {
    add: ActionTextFr.add,
    wear: "Porter",
    wield: "Manier",
    use: "Utiliser",
    wearing: "Portant",
    wielding: "Maniant",
    inUse: "En Utilisation",
    names: {
      ...EquipmentNameTextFr,
      ...ArmorCategoryTextFr,
      ...WeaponsTextFr,
      ...ToolsTextFr,
    },
    equipmentTypes: EquipmentTypeTextFr,
    armorCategories: ArmorCategoryTextFr,
    armorTypes: ArmorTextFr,
    weaponGroups: WeaponsTextFr,
    gear: "Équipement",
    legacy: "Héritage",
  },
  description: {
    charges: {
      charges: "Charges",
      confirm: ActionTextFr.confirm,
      clear: "Effacer",
    },
    spells: {
      spellNames: SpellTextFr,
      atWill: "À volonté",
      charges: "Charges",
      charge: "Charge",
      legacy: "Héritage",
      level: levelTranslation,
      concentration: "Concentration",
    },
    actions: {
      equip: "Équiper",
      unequip: "Déséquiper",
      addItem: "Ajouter un objet",
      removeItem: "Retirer un objet",
      amountToAdd: "Quantité à ajouter",
    },
  },
};
