import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { ActionTextFr } from "../../ActionTextFr";
import { CharacterClassTextFr } from "../../Character/CharacterClassTextFr";
import { MoneyTypeTextLongFr } from "../../Character/MoneyTypeTextLongFr";
import { MoneyTypeTextShortFr } from "../../Character/MoneyTypeTextShortFr";
import { FormsTextFr } from "../../FormsTextFr";
import { BackgroundNameTextFr } from "../Background/BackgroundNameTextFr";
import { EquipmentCardTextFr } from "./EquipmentCardTextFr";

export const BuilderEquipmentTextFr: BuilderEquipmentText = {
  title: "Choisir l’équipement",
  startingEquipment: {
    tabTitle: "Équipement de départ",
    choose: "Choisir",
    equipment: "Équipement",
    or: "ou",
    gold: "Or",
    classes: CharacterClassTextFr,
    backgrounds: BackgroundNameTextFr,
    ifProficient: "si maîtrisé",
    missingRequiredProficiency: "Maîtrise requise manquante",
    noClassAndBackground:
      "Choisissez une classe ou un historique pour voir les options d’équipement de départ.",
    startingEquipment: "Équipement de départ",
    formsText: FormsTextFr,
    startingGold: "Or de départ",
    randomize: "Aléatoire",
    addGold: "Ajouter l'or de départ",
    goldPieces: MoneyTypeTextShortFr.GP,
    noClass: "Choisissez une classe pour voir l'or de départ.",
    itemsAddedTo: "Le(s) items(s) seront ajoutés à la section",
    otherPossessions: "Autres possessions",
    addStartingEquipment: "Ajouter l'équipement de départ",
    clearAll: "Tout supprimer",
    itemsAdded: "Objets ajoutés à l'inventaire",
    currencyUpdated: "Monnaie mise à jour",
  },
  currentInventory: {
    tabTitle: "Inventaire actuel",
    totalWeight: "Poids total",
    emptyInventory:
      "Votre inventaire est actuellement vide. Ajoutez de l'équipement de départ ci-dessus ou des objets depuis la liste ci-dessous.",
    equipmentCard: EquipmentCardTextFr,
  },
  otherPossessions: {
    tabTitle: "Autres possessions",
    personalPossessions: {
      sectionTitle: "Possessions personnelles",
      edit: ActionTextFr.edit,
      add: ActionTextFr.add,
    },
    buttons: {
      cancelButton: ActionTextFr.cancel,
      confirmButton: ActionTextFr.save,
    },
    textAreaPlaceHolder: (value: string) => `${value} ici...`,
    possessionsUpdated: "Possessions mises à jour",
  },
  addItems: {
    tabTitle: "Ajouter des items",
    equipmentCard: EquipmentCardTextFr,
    loadMore: "Charger plus",
    filters: {
      armor: "Armure",
      potion: "Potion",
      ring: "Anneau",
      rod: "Sceptre",
      scroll: "Parchemin",
      staff: "Bâton",
      wand: "Baguette",
      weapon: "Arme",
      wondrous: "Objet merveilleux",
      otherGear: "Autre",
      filterByType: "Filtrer par type",
      searchLabel: "Rechercher",
      searchPlaceholder: "Rechercher un équipement...",
      proficient: "Maîtrise",
      common: "Commun",
      isMagical: "Magique",
      container: "Conteneur",
    },
  },
  currency: {
    tabTitle: "Monnaie",
    totalInGPShort: "Total en PO",
    totalInGPLong: "Total de monnaie en PO",
    currencyShort: MoneyTypeTextShortFr,
    currencyLong: MoneyTypeTextLongFr,
    currencyUpdated: "Monnaie mise à jour",
  },
  explanations: [
    {
      title: "Choisir l’équipement",
      paragraphs: [
        {
          content: [
            "Dans cette étape, vous allez sélectionner les armes, armures et autres équipements d’aventure pour votre personnage.",
          ],
        },
        {
          title: "Équipement de départ",
          content: [
            "Vos options d’équipement de départ seront affichées sur l’écran suivant. Votre classe et votre passé déterminent l’équipement de départ de votre personnage. Passez en revue les options et ajoutez les éléments appropriés à l’aide de la fonction Gérer l’équipement.",
          ],
        },
        {
          title: "Pièces d’or de départ",
          content: [
            "Au lieu de prendre le matériel qui vous a été donné par votre classe et votre passé, vous pouvez acheter du matériel de départ. Vous avez un certain nombre de pièces d’or (GP) à dépenser en fonction de votre classe, comme indiqué sur l’écran suivant si vous choisissez cette option.",
          ],
        },
      ],
    },
  ],
};
