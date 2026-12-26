import InitiativeText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/InitiativeText";

export const InitiativeTextFr: InitiativeText = {
  label: "Initiative",
  slideover: {
    scoreCalculationDescription:
      "Les scores d'initiative peuvent remplacer les lancers de dés selon la discrétion de votre DM. Votre score d'initiative équivaut à 10 plus votre modificateur de DEX.",
    initiativeScore: "Score d'initiative",
    withAdvantage: "Avec Avantage",
    withDisadvantage: "Avec Désavantage",
    objective:
      "L'initiative détermine l'ordre des tours pendant le combat. Lorsque le combat commence, chaque participant lance l'initiative ; ils effectuent un test de Dextérité qui détermine leur place dans l'ordre d'initiative. Le DM lance pour les monstres.",
    surprise:
      "<strong><em>Surprise.</em></strong> Si un combattant est surpris par le début du combat, ce combattant a un Désavantage sur son jet d'initiative. Par exemple, si un embusqué commence le combat alors qu'il est caché d'un ennemi qui n'est pas conscient que le combat commence, cet ennemi est surpris.",
    order:
      "<strong><em>Ordre d'initiative.</em></strong> Le total du lancer d'un combattant est appelé son score d'initiative, ou Initiative en abrégé. Le DM classe les combattants, du plus élevé au plus bas Initiative. C'est l'ordre dans lequel ils agissent pendant chaque round. L'ordre d'initiative reste le même de round en round.",
    ties: "<strong><em>Égalités.</em></strong> Si une égalité se produit, le DM décide de l'ordre parmi les monstres à égalité, et les joueurs décident de l'ordre parmi les personnages à égalité. Le DM décide de l'ordre si l'égalité est entre un monstre et un personnage joueur.",
    replacementRule:
      "Parfois, un DM peut faire utiliser les scores d'initiative de ses combattants au lieu de lancer l'initiative. Votre score d'initiative équivaut à 10 plus votre modificateur de Dextérité. Si vous avez l'Avantage sur les jets d'initiative, augmentez votre score d'initiative de 5. Si vous avez le Désavantage sur ces jets, diminuez ce score de 5.",
  },
};
