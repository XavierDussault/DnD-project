import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/AbiltyScores/BuilderAbilityScoresText";
import { FormsTextFr } from "../../FormsTextFr";
import { AbilityGenersationMethodTextFr } from "./AbilityGenerationMethodTextFr";
import { AbilityTextFr } from "../../Character/AbilityTextFr";

export const BuilderAbilityScoresTextFr: BuilderAbilityScoresText = {
  title: "Scores d'attribut",
  subtitle: "Calcul des scores",
  form: FormsTextFr,
  generationMethod: AbilityGenersationMethodTextFr,
  abilities: AbilityTextFr,
  pointsRemaining: "Points restants",
  rolledSection: {
    header: "Groupes de dés lancés",
    body: {
      addGroup: "+Ajouter un groupe",
      groupCount: (count: number) => `Groupes: ${count}`,
      deleteGroup: "Supprimer le groupe",
      confirm: "Confirmer",
      resetGroup: "Réinitialiser le groupe",
      applyAbilities: "Appliquer les scores",
      roll: "Lancer",
    },
    form: FormsTextFr,
    abilities: AbilityTextFr,
  },
  calculationParagraph:
    "Les calculs, y compris les scores de base définis ci-dessus et les modificateurs, se trouvent ci-dessous. Vous pouvez également ignorer les calculs automatiques ou les modifier dans le résumé de chaque attribut.",
  summary: {
    totalScore: "Score total",
    modifier: "Modificateur",
    baseScore: "Score de base",
    bonus: "Bonus",
    setScrore: "Score défini",
    stackingBonus: "Stacking Bonus",
    otherModifier: "Autres modificateurs",
    overrideScore: "Remplacer le score",
  },
  explanations: [
    {
      title: "Déterminer les scores d’abilités",
      paragraphs: [
        {
          content: [
            "Une grande partie de ce que votre personnage fait dans le jeu dépend de leurs six attributs: <strong>Force, Dextérité, Constitution, Intelligence, Sagesse</strong> et <strong>Charisme</strong>. Chaque attribut a un score, qui est un nombre que vous enregistrez pour l’utiliser pendant le jeu.",
          ],
        },
      ],
    },
    {
      title: "Méthode de génération",
      paragraphs: [
        {
          content: [
            "Vous pouvez déterminer les scores d’attributs de trois façons, choisies à l’étape suivante:",
          ],
        },
        {
          title: "Tableau standard",
          content: [
            "Si vous voulez gagner du temps ou ne souhaitez pas déterminer les scores d’attributs au hasard, vous pouvez choisir dans une liste fixe (15, 14, 13, 12, 10, 8).",
          ],
        },
        {
          title: "Génération manuelle ou aléatoire",
          content: [
            "Saisissez manuellement vos scores d’attributs. Si vous faites lancez les dés pour déterminer les scores au hasard, choisissez cette option pour enregistrer vos résultats. La méthode standard consiste à lancer 4d6 et à retirer le dé le plus bas de chaque score. Ce système est utilisé lorsque vous sélectionnez Lancer dans la catégorie Manuel.",
          ],
        },
        {
          title: "Coût en points",
          content: [
            "Personnalisez vos scores d’attributs en dépensant des points. Si vous jouez un personnage de Adventurers League, choisissez cette option. Vous avez 27 points à dépenser sur vos pointages d’attributs. Le coût de chaque point est indiqué dans le tableau des coûts des points d’attributs. Par exemple, un score de 14 coûte 7 points sur vos 27.",
          ],
        },
      ],
    },
  ],
  pointsTable: {
    title: "Coût du score de points d’attribut",
    scoreHeader: "Score",
    costHeader: "Coût",
  },
};
