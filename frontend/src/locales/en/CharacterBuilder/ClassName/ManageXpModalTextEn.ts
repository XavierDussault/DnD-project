import ManageXpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageXpModalText";
import { ActionTextEn } from "../../ActionTextEn";

export const ManageXpModalTextEn: ManageXpModalText = {
  title: "Manage XP",
  progression: {
    xpTotal: "Current XP Total: {{xp}} (Level {{level}})",
    levelAbr: "LVL",
  },
  form: {
    setLevel: "Set Level",
    setXp: "Set XP",
    tabs: {
      addXp: "Add XP",
      removeXp: "Remove XP",
    },
    xpPlaceholder: "Type XP Value",
  },
  newTotal: (xp, level) => `New XP Total: ${xp} (Level ${level})`,
  xpUpdated: "XP updated",
  buttons: {
    cancelButton: ActionTextEn.cancel,
    confirmButton: ActionTextEn.save,
  },
};
