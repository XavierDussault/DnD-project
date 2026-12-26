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
      "Un personnage ne peut pas bénéficier de plus d'un repos long par période de 24 heures.",
    ],
    hitPoints: "Tous les points de vie",
    hitDice: "Jusqu'à la moitié du total de dés de vie",
    spellSlots: "Emplacements de sort",
    pactMagicSlots: "Emplacements de magie de pacte",
    takeRest: "Prendre un repos long",
    cannotStart:
      "Il faut avoir au moins 1 point de vie pour commencer un repos long.",
    benefitsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Avantages du repos.</strong> Vous devez avoir au moins 1 point de vie au début du repos pour en bénéficier. À la fin d'un repos long :",
            createUnorderedListDescription([
              "Vous récupérez tous les points de vie perdus.",
              "Vous récupérez des dés de vie dépensés, jusqu'à concurrence de la moitié de votre total de dés de vie (au moins un dé).",
              "Votre niveau d'épuisement diminue de 1, à condition d'avoir aussi mangé et bu.",
              "Vous perdez vos points de vie temporaires.",
              "Vous récupérez vos emplacements de sort et les aptitudes qui se rechargent après un repos long.",
            ]),
          ],
        },
      ],
    },
    interruptionsDescription: {
      paragraphs: [
        {
          content: [
            "<strong>Interrompre le repos.</strong> Si le repos est interrompu par une période d'activité intense (au moins 1 heure de marche, de combat, d'incantation de sorts ou d'une activité similaire), vous devez recommencer le repos pour en tirer un bénéfice.",
          ],
        },
      ],
    },
  },
};
