import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { MoneyTypeTextShortFr } from "../../Character/MoneyTypeTextShortFr";
import { MoneyTypeTextLongFr } from "../../Character/MoneyTypeTextLongFr";

export const BuilderEquipmentTextFr: BuilderEquipmentText = {
  title: "Choisir l’équipement",
  startingEquipment: {
    tabTitle: "Équipement de départ",
  },
  currentInventory: {
    tabTitle: "Inventaire actuel",
    totalWeight: "Poids total",
    emptyInventory: "Inventaire vide",
  },
  otherPossessions: {
    tabTitle: "Autres possessions",
    personalPossessions: {
      sectionTitle: "Possessions personnelles",
      edit: "Modifier les possessions",
    },
  },
  addItems: {
    tabTitle: "Ajouter des items",
  },
  currency: {
    tabTitle: "Monnaie",
    totalInGPShort: "Total en PO",
    totalInGPLong: "Total de monnaie en PO",
    currencyShort:MoneyTypeTextShortFr,
    currencyLong:MoneyTypeTextLongFr,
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
