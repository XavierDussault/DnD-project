import ArmorClassText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ArmorClassText";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";

export const ArmorClassTextFr: ArmorClassText = {
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
  topLine: "Classe",
  bottomLine: "d'armure",
  slideover: {
    customizationTitle: "Personnaliser",
    armorClass: "Classe d'armure",
    description:
      "Votre Classe d'armure (CA) représente la qualité de votre personnage pour éviter d'être blessé en combat. Les éléments qui contribuent à votre CA incluent l'armure que vous portez, le bouclier que vous portez, et votre modificateur de Dextérité. Tous les personnages ne portent pas d'armure ou de bouclier, cependant. Sans armure ni bouclier, la CA de votre personnage équivaut à 10 + son modificateur de Dextérité. Si votre personnage porte une armure, un bouclier, ou les deux, calculez sa CA en utilisant les règles de la section Équipement. Notez votre CA sur votre fiche de personnage.",
    override: "Remplacé",
    factorLabels: {
      baseArmor: "Armure de base",
      armor: "Armure",
      shield: "Bouclier",
      dexterityBonus: "Bonus de Dextérité",
      armorAndDexBonus: "Armure de base + DEX (Remplacé)",
      unarmoredBonus: "Bonus sans armure",
      fightingStyle: "Style de combat",
      magicBonus: "Bonus magique",
      miscBonus: "Bonus divers",
    },
    sourceLabels: {
      none: "Aucune",
      unarmoredDefense: "Défense sans armure",
      draconicResilience: "Résistance draconique",
      defense: "Défense",
    },
    form: {
      sourcePlaceholder: "Notes de la source...",
      currentAC: "Remplacer CA",
      baseAC: "Remplacer armure de Base + DEX",
      magicBonuses: "Bonus magique additionnel",
      additionalBonus: "Autres bonus",
    },
  },
};
