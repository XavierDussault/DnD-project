import CharacterInventoryText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterInventoryText";
import { MoneyTypeTextLongFr } from "../../Character/MoneyTypeTextLongFr";
import { FormsTextFr } from "../../FormsTextFr";
import { CharacteristicsTextFr } from "../Background/CharacteristicsTextFr";
import { AddItemsTextFr } from "../Equipment/AddItemsTextFr";
import { ArmorCategoryTextFr } from "../Equipment/ArmorCategoryTextFr";
import { ArmorTextFr } from "../Equipment/ArmorTextFr";
import { CurrencySectionTextFr } from "../Equipment/CurrencySectionTextFr";
import { EquipmentCardTextFr } from "../Equipment/EquipmentCardTextFr";
import { EquipmentNameTextFr } from "../Equipment/EquipmentNameTextFr";
import { EquipmentTypeTextFr } from "../Equipment/EquipmentTypeTextFr";
import { ToolsTextFr } from "../Equipment/ToolsTextFr";
import { WeaponPropertiesTextFr } from "../Equipment/WeaponPropertiesTextFr";
import { WeaponsTextFr } from "../Equipment/WeaponsTextFr";

export const CharacterInventoryTextFr: CharacterInventoryText = {
  inventory: "Inventaire",
  weightCarried: "Poids porté",
  unencumbered: "Non chargé",
  encumbered: "Chargé",
  heavilyEncumbered: "Légerment chargé",
  overCarryingCapacity: "Dépasse la capacité de transport",
  searchPlaceholder: "Rechercher...",
  manageInventory: "Gérer l'inventaire",
  equipment: "Équipement",
  gear: "Équipement",
  legacy: "Héritage",
  charges: "Charges",
  range: "Portée",
  tabs: {
    all: "Tout",
    equipment: "Équipement",
    attunement: "Harmonisation",
    possessions: "Autres possessions",
  },
  tableHeaders: {
    active: "Actif",
    name: "Nom",
    weight: "Poids",
    qty: "Qté",
    cost: "Coût",
    notes: "Notes",
  },
  encumbrance: {
    title: "Encombrement",
    carryingCapacity: "Capacité de transport",
    pushDragLift: "Pousser, traîner ou soulever",
    encumberedWeight: "Poids encombrant",
    heavilyEncumberedWeight: "Poids légerment encombrant",
    currentWeightDistribution: "Répartition actuelle du poids",
    items: "Items",
    coins: "Pièces",
    Ignore: {
      title: "Aucun encombrement",
      description: [
        "Les règles d'encombrement ne sont pas actuellement appliquées à ce personnage.",
      ],
    },
    Variant: {
      title: "Variant: Encombrement",
      description: [
        "Les règles pour soulever et transporter sont délibérément simples. Voici un variant si vous cherchez des règles plus détaillées pour déterminer comment un personnage est entravé par le poids de son équipement. Lorsque vous utilisez ce variant, ignorez la colonne Force du tableau d'armure.",
        "Si vous portez un poids supérieur à 5 fois votre score de Force, vous êtes encombré, ce qui signifie que votre vitesse diminue de 10 pieds.",
        "Si vous portez un poids supérieur à 10 fois votre score de Force, jusqu'à votre capacité maximale de transport, vous êtes plutôt lourdement encombré, ce qui signifie que votre vitesse diminue de 20 pieds et que vous avez un désavantage sur les tests d'aptitude, les jets d'attaque et les jets de sauvegarde qui utilisent la Force, la Dextérité ou la Constitution.",
      ],
    },
    Use: {
      title: "Soulever et transporter",
      description: [
        "Votre score de Force détermine la quantité de poids que vous pouvez supporter. Les termes suivants définissent ce que vous pouvez soulever ou transporter.",
        "<strong>Capacité de transport.</strong> Votre capacité de transport est votre score de Force multiplié par 15. C'est le poids (en livres) que vous pouvez transporter, ce qui est suffisant pour que la plupart des personnages n'aient généralement pas à s'en soucier.",
        "<strong>Pousser, traîner ou soulever.</strong> Vous pouvez pousser, traîner ou soulever un poids en livres jusqu'à deux fois votre capacité de transport (ou 30 fois votre score de Force). En poussant ou en traînant un poids supérieur à votre capacité de transport, votre vitesse diminue à 5 pieds.",
        "<strong>Taille et Force.</strong> Les créatures plus grandes peuvent supporter plus de poids, tandis que les créatures Tiny peuvent transporter moins. Pour chaque catégorie de taille au-dessus du Medium, doublez la capacité de transport de la créature et la quantité qu'elle peut pousser, traîner ou soulever. Pour une créature Tiny, divisez ces poids par deux.",
      ],
    },
  },
  slideover: {
    itemDescription: "Description de l'item",
    contents: "Contenu",
    noContents: "Il n'y a pas d'items dans votre",
    addItems: AddItemsTextFr,
    manageInventory: "Gérer l'inventaire",
    myInventory: "Mon inventaire",
    containerDetails: "Détails du contenenant",
    equipment: "Équipement",
  },
  addItemsToContainer: "Ajouter des items à votre",
  showContents: "Afficher le contenu",
  hideContents: "Masquer le contenu",
  manageCoins: "Gérer les pièces",
  myCoins: "Mes pièces",
  lifestyleExpenses: "Dépenses liées au style de vie",
  attunedItems: "Objets harmonisés",
  itemsRequiringAttunement: "Objets nécessitant une harmonisation",
  noItemsToAttune:
    "Les objets auxquels vous pouvez vous harmoniser s'afficheront ici lorsque vous les activerez.",
  chooseItem: "Choisissez un item de la liste à droite",
  equipmentCard: EquipmentCardTextFr,
  otherPossessions: "Autres possessions",
  enterNotes: "Entrez toutes les notes ici!",
  possessionsUpdated: "Possessions mises à jour",
  emptyPossessions:
    "+ Ajoutez d'autres possessions, trésors ou biens pour votre personnage dans cette section.",
  moneyTypeNames: MoneyTypeTextLongFr,
  equipmentNames: {
    ...EquipmentNameTextFr,
    ...ArmorCategoryTextFr,
    ...WeaponsTextFr,
    ...ToolsTextFr,
  },
  equipmentTypes: EquipmentTypeTextFr,
  armorCategories: ArmorCategoryTextFr,
  armorTypes: ArmorTextFr,
  weaponGroups: WeaponsTextFr,
  weapons: WeaponsTextFr,
  weaponProperties: WeaponPropertiesTextFr,
  currency: CurrencySectionTextFr,
  characteristics: CharacteristicsTextFr,
  select: FormsTextFr,
};
