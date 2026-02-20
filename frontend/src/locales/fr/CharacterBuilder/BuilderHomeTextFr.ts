import BuilderSettingsText from "@/locales/interfaces/CharacterBuilder/BuilderHomeText";

export const BuilderSettingsTextFr: BuilderSettingsText = {
  title: "Préférences de personnage",
  advancement: {
    label: "Type d’avancement",
    description:
      "Progression des personnages basée sur l’histoire / Progression des personnages basée sur XP",
    XP: "XP",
    Milestone: "Étape importante",
  },
  hitPoints: {
    label: "Type de point de vie",
    description:
      "Lors du passage au niveau supérieur, augmentez les points de vie d’une valeur fixe pour votre classe choisie ou entrez manuellement une valeur lancée",
    Fixed: "Fixe",
    Manual: "Manuel",
  },
  encumbrance: {
    label: "Type d’encombrement",
    description:
      "Utiliser les règles de contrainte standard / Désactiver l’affichage des contraintes / Utiliser les règles plus détaillées pour la contrainte",
    Use: "Utiliser l’encombrement",
    Ignore: "Aucun encombrement",
    Variant: "Variance d’encombrement",
  },
  coinWeight: {
    label: "Ignorer le poids des pièces",
    description:
      "Les pièces ne comptent pas dans le poids total que vous transportez (50 pièces pèsent 1 lb.)",
  },
  updateSuccess: "Préférences mises à jour",
  explanations: [
    {
      title: "Création d’un personnage",
      paragraphs: [
        {
          content: [
            "Votre première étape dans le jeu Dungeons & Dragons est d’imaginer et de créer un personnage. Votre personnage est une combinaison de statistiques de jeu, d’éléments narratifs pour le jeu de rôle et de votre imagination.",
          ],
        },
        {
          content: [
            "Vous choisissez une classe (comme Combattant ou Magicien), un passé (comme Artisan ou Soldat) et une espèce (comme Humain ou Mi-Homme). Vous inventez aussi la personnalité, l’apparence et le contexte de votre personnage. Une fois terminé, votre personnage sert de représentant dans le jeu, votre avatar dans le multivers Donjons et Dragons.",
          ],
        },
        {
          content: [
            "Avant de vous lancer dans la création de personnages, prenez en considération le genre d’aventurier que vous voulez jouer. Vous avez la possibilité d’être un Combattant courageux, un Roublard furtif, un Clerc fervent ou un Magicien flamboyant. Ou vous pourriez être plus intéressé par un personnage peu conventionnel, comme un Roublard musclé qui aime le combat rapproché, ou un tireur d’élite qui se débarrasse des ennemis à distance. Aimez-vous les romans fantastiques mettant en vedette des Nains ou des Elfes? Essayez de construire un personnage d’une de ces espèces. Voulez-vous que votre personnage soit le plus fort aventurier à la table? Considérez une classe comme Barbare ou Paladin. Une fois que vous avez un personnage en tête, suivez les étapes de cet outil dans l’ordre, en prenant des décisions qui reflètent le personnage que vous voulez. Votre conception de votre personnage pourrait évoluer avec chaque choix que vous faites. Ce qui est important, c’est que vous veniez à la table avec un personnage que vous êtes impatient de jouer.",
          ],
        },
      ],
    },
    {
      title: "Niveau du personnage",
      paragraphs: [
        {
          content: [
            "Généralement, votre personnage commence à jouer au 1er niveau. À l’étape suivante, ajustez votre niveau si vous jouez dans une campagne plus puissante.",
          ],
        },
        {
          content: [
            "Au fur et à mesure que votre personnage se lance des aventures et surmonte des défis, acquiert de l’expérience, représentée par des points d’expérience (XP). Une fois que vous atteignez un total d’XP spécifié, vous gagnez un nouveau niveau. Ajuster votre niveau de personnage ajustera votre total d’XP et vice versa.",
          ],
        },
      ],
    },
    {
      title: "Préférences",
      paragraphs: [
        {
          content: [
            "L’étape suivante comprend également diverses préférences pour votre personnage. Vous pouvez procéder avec les options par défaut ou apporter des modifications si vous le souhaitez.",
          ],
        },
      ],
    },
  ],
};
