import ConditionsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/ConditionsText";
import { ConditionTextFr } from "./ConditionTextFr";

export const ConditionsTextFr: ConditionsText = {
  conditions: "Conditions",
  noConditions: "Aucune condition active",
  conditionNames: ConditionTextFr,
  exhaustion: "Épuisement",
  level: "Niveau",
  conditionDescription: (condition: string) =>
    `Tant que vous avez la condition ${condition}, vous ressentez les effets suivants:`,
  exhaustionDescription: {
    cause:
      "Certaines capacités spéciales et dangers environnementaux, tels que la faim et les effets à long terme des températures gelées ou brûlantes, peuvent entraîner une condition spéciale appelée épuisement. L'épuisement est mesuré en six niveaux. Un effet peut donner à une créature un ou plusieurs niveaux d'épuisement, comme précisé dans la description de l'effet.",
    additionalEffects:
      "Si une créature déjà épuisée subit un autre effet qui cause l'épuisement, son niveau actuel d'épuisement augmente du montant spécifié dans la description de l'effet.",
    stackingEffects:
      "Une créature subit l'effet de son niveau actuel d'épuisement ainsi que de tous les niveaux inférieurs. Par exemple, une créature souffrant d'un épuisement de niveau 2 a sa vitesse divisée par deux et a un désavantage sur les tests d'aptitude.",
    recovery:
      "Un effet qui supprime l'épuisement réduit son niveau comme précisé dans la description de l'effet, avec tous les effets d'épuisement se terminant si le niveau d'épuisement d'une créature est réduit en dessous de 1.",
    longRest:
      "Terminer un repos long réduit le niveau d'épuisement d'une créature de 1, à condition que la créature ait également consommé de la nourriture et de la boisson. De plus, être ressuscité réduit le niveau d'épuisement d'une créature de 1.",
    removeAllExhaustion: "Retirer tout l'épuisement",
    table: {
      applied: "Appliqué",
      level: "Niveau",
      effect: "Effet",
      1: "Désavantage sur les tests d'aptitude",
      2: "Vitesse divisée par deux",
      3: "Désavantage sur les jets d'attaque et les jets de sauvegarde",
      4: "Points de vies maximum divisé par deux",
      5: "Vitesse réduite à 0",
      6: "Vous mourrez",
    },
  },
};
