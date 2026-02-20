import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import { ActionTextFr } from "../../ActionTextFr";

export const ManageXpModalTextFr: ManageXpModalText = {
  title: "Gérer l'XP",
  progression: {
    xpTotal: "XP total actuel: {{xp}} (niveau {{level}})",
    levelAbr: "NIV",
  },
  form: {
    setLevel: "Fixer le niveau",
    setXp: "Fixer l'XP",
    tabs: {
      addXp: "Ajouter l'XP",
      removeXp: "Retirer l'XP",
    },
    xpPlaceholder: "Inscrire la valeur d'XP",
  },
  newTotal: (xp, level) => `Nouveau XP total: ${xp} (niveau ${level})`,
  xpUpdated: "XP mis à jour",
  buttons: {
    cancelButton: ActionTextFr.cancel,
    confirmButton: ActionTextFr.save,
  },
};
