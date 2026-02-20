import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import { ActionTextFr } from "../../ActionTextFr";

export const ManageHpModalTextFr: ManageHpModalText = {
  title: "Gérer les points de vie",
  maxHitPoints: "Points de vie max",
  form: {
    fixedHp: "PVs fixes",
    rolledHp: "PVs lancés",
    hpModifier: "Modificateur de PV",
    overrideHp: "Remplacer les PVs",
  },
  description: {
    hitDice: "Dés de vie",
    potentialValues: {
      header: "Valeurs potentielles",
      totalFixed: "PVs fixes total",
      totalAverage: "PVs moyens total",
      totalPossible: "PVs possibles total",
    },
  },
  hpUpdated: "PVs mis à jour",
  explanation: {
    paragraphs: [
      {
        title: "Points de vie max",
        content: [
          "Votre maximum de points de vie est déterminé par le nombre que vous lancez pour vos dés de vie à chaque niveau ou par une valeur fixe déterminée par vos dés de vie et votre modificateur de Constitution.",
        ],
      },
      {
        title: "Points de vie bonus",
        content: [
          "Utilisez ce champ pour enregistrer tous les points de vie bonus divers que vous souhaitez ajouter à votre maximum normal de points de vie. Ces points de vie sont différents des points de vie temporaires, que vous pouvez ajouter sur votre feuille de personnage en cours de partie.",
        ],
      },
      {
        title: "Remplacer les PVs",
        content: [
          "Utilisez ce champ pour remplacer votre maximum de points de vie typique. Le nombre que vous entrez ici s'affichera comme votre maximum de points de vie sur votre feuille de personnage.",
        ],
      },
    ],
  },
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: ActionTextFr.save,
  },
};
