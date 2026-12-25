import RestText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/RestText";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { DamageTypeTextFr } from "../../Character/DamageTypeTextFr";

export const RestTextFr: RestText = {
  shortLabel: "Repos court",
  longLabel: "Repos long",
  confirm: "Confirmer",
  recover: "Récupération",
  short: {
    title: "Repos court",
    description:
      "Un repos court est une période de repos d'au moins 1 heure, durant laquelle le personnage ne fait rien de plus éprouvant que manger, boire, lire ou soigner ses blessures.",
    hitDie: "Dé de vie : {value}",
    total: "Total : {value}",
    healing: "Points de vie récupérés",
    roll: "Lancer",
    takeRest: "Prendre un repos court",
    reset: "Réinitialiser",
    damageTypes: DamageTypeTextFr,
  },
  long: {
    title: "Repos long",
    description: [
      "Un repos long est une période de repos d'au moins 8 heures. Le personnage dort au moins 6 heures et ne pratique pas plus de 2 heures d'activité légère, comme lire, parler, manger ou monter la garde.",
      "Pendant son sommeil, le personnage est inconscient. Après un repos long, il doit attendre au moins 16 heures avant d'en commencer un autre.",
    ],
    hitPoints: "Tous les points de vie",
    hitDice: "Tous les dés de vie dépensés",
    spellSlots: "Emplacements de sort",
    pactMagicSlots: "Emplacements de magie de pacte",
    takeRest: "Prendre un repos long",
    cannotStart:
      "Il faut avoir au moins 1 point de vie pour commencer un repos long.",
    benefitsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Avantages du repos.</strong> Pour commencer un repos long, vous devez avoir au moins 1 point de vie. Lorsque vous terminez le repos, vous obtenez les avantages suivants :",
            createUnorderedListDescription([
              "Vous récupérez tous les points de vie perdus et tous les dés de points de vie dépensés. Si votre maximum de points de vie a été réduit, il revient à la normale.",
              "Si l'un de vos scores d'aptitude a été réduit, il revient à la normale.",
              "Si vous avez la condition Épuisement, son niveau diminue de 1.",
              "Si vous avez une aptitude qui se recharge lors d'un repos long, elle se recharge selon la méthode indiquée dans sa description.",
            ]),
          ],
        },
      ],
    },
    interruptionsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Interrompre le repos.</strong> Un repos long est interrompu par les interruptions suivantes :",
            createUnorderedListDescription([
              "Lancer l'initiative",
              "Lancer un sort autre qu'un cantrip",
              "Prendre des dégâts",
              "1 heure de marche ou d'autre effort physique",
            ]),
            "Si vous avez reposé au moins 1 heure avant l'interruption, vous obtenez les avantages d'un repos court.",
            "Vous pouvez reprendre un repos long immédiatement après une interruption. Si vous le faites, le repos nécessite 1 heure supplémentaire par interruption pour être terminé.",
          ],
        },
      ],
    },
  },
};
