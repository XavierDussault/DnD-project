import EquipmentCardText from "@/locales/interfaces/CharacterBuilder/Equipment/EquipmentCardText";
import { ActionTextFr } from "../../ActionTextFr";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";
import { MoneyTypeTextShortFr } from "../../Character/MoneyTypeTextShortFr";
import { SpellTextFr } from "../../Character/SpellTextFr";
import { ArmorCategoryTextFr } from "./ArmorCategoryTextFr";
import { ArmorTextFr } from "./ArmorTextFr";
import { EquipmentNameTextFr } from "./EquipmentNameTextFr";
import { EquipmentTypeTextFr } from "./EquipmentTypeTextFr";
import { RarityTextFr } from "./RarityTextFr";
import { ToolsTextFr } from "./ToolsTextFr";
import { WeaponPropertiesTextFr } from "./WeaponPropertiesTextFr";
import { WeaponsTextFr } from "./WeaponsTextFr";
import { WeaponTypeTextFr } from "./WeaponTypeTextFr";

const levelTranslation = (level: number) => {
  if (level === 0) {
    return "Tour de magie";
  }
  return `Niveau ${level}`;
};

const legacy = "Héritage";

export const EquipmentCardTextFr: EquipmentCardText = {
  itemsAdded: "Objets ajoutés à l'inventaire",
  itemUpdated: "Objet mis à jour",
  header: {
    legacy,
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
    quantity: "Qté",
  },
  description: {
    legacy,
    rarity: RarityTextFr,
    location: {
      inInventory: "Dans l'inventaire",
      inContainer: (name: string) => `Dans ${name}`,
      inEquipment: "Dans l'équipement",
    },
    charges: {
      charges: "Charges",
      confirm: ActionTextFr.confirm,
      clear: ActionTextFr.clear,
    },
    spells: {
      legacy,
      spellNames: SpellTextFr,
      atWill: "À volonté",
      charges: "Charges",
      charge: "Charge",
      level: levelTranslation,
      concentration: "Concentration",
    },
    actions: {
      equip: "Équiper",
      unequip: "Déséquiper",
      attune: "Harmoniser",
      unattune: "Déharmoniser",
      addItem: "Ajouter un objet",
      save: ActionTextFr.save,
      delete: ActionTextFr.delete,
      move: "Déplacer",
      moveToContainer: "Déplacer vers",
      removeItem: "Retirer un objet",
      amountToAdd: "Quantité à ajouter",
      totalQuantity: "Quantité totale",
    },
    properties: {
      yes: "Oui",
      no: "Non",
      proficient: "Maîtrisé",
      armorClass: "Classe d'armure",
      cost: "Coût",
      currencies: MoneyTypeTextShortFr,
      source: "Source",
      attackType: "Type d'attaque",
      weaponType: WeaponTypeTextFr,
      reach: "Portée",
      range: "Distance",
      damage: "Dégâts",
      properties: "Propriétés",
      weaponProperties: WeaponPropertiesTextFr,
      weight: "Poids",
      damageType: "Type de dégâts",
      damageTypes: DamageTypeTextFr,
    },
  },
};
