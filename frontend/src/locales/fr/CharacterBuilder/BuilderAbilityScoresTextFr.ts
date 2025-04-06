import BuilderAbilityScoresText from "@/locales/interfaces/CharacterBuilder/BuilderAbilityScoresText";

export const BuilderAbilityScoresTextFr: BuilderAbilityScoresText = {
  explanations: [
    {
      title: "Déterminer les scores d’aptitudes",
      paragraphs: [
        {
          content: [
            "Une grande partie de ce que votre personnage fait dans le jeu dépend de leurs six aptitudes: <strong>Force, Dextérité, Constitution, Intelligence, Sagesse</strong> et <strong>Charisme</strong>. Chaque aptitude a un score, qui est un nombre que vous enregistrez pour l’utiliser pendant le jeu.",
          ],
        },
      ],
    },
    {
      title: "Méthode de géération",
      paragraphs: [
        {
          content: [
            "Vous pouvez déterminer les scores d’aptitudes de trois façons, choisies à l’étape suivante:",
          ],
        },
        {
          title: "Tableau standard",
          content: [
            "Si vous voulez gagner du temps ou ne souhaitez pas déterminer les scores d’aptitudes au hasard, vous pouvez choisir dans une liste fixe (15, 14, 13, 12, 10, 8).",
          ],
        },
        {
          title: "Génération manuelle ou aléatoire",
          content: [
            "Saisissez manuellement vos scores d’aptitudes. Si vous faites lancez les dés pour déterminer les scores au hasard, choisissez cette option pour enregistrer vos résultats. La méthode standard consiste à lancer 4d6 et à retirer le dé le plus bas de chaque score. Ce système est utilisé lorsque vous sélectionnez Lancer dans la catégorie Manuel.",
          ],
        },
        {
          title: "Coût en points",
          content: [
            "Personnalisez vos scores d’aptitudes en dépensant des points. Si vous jouez un personnage de Adventurers League, choisissez cette option. Vous avez 27 points à dépenser sur vos pointages d’aptitudes. Le coût de chaque point est indiqué dans le tableau des coûts des points d’aptitudes. Par exemple, un score de 14 coûte 7 points sur vos 27.",
          ],
        },
      ],
    },
  ],
  pointsTable: {
    title: "Coût du score de points d’aptitude",
    scoreHeader: "Score",
    costHeader: "Coût",
  },
};
