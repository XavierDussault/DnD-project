import ModalsText from "@/locales/interfaces/Modals/ModalsText";
import { ActionTextFr } from "../ActionTextFr";

export const ModalsTextFr: ModalsText = {
  confirmDelete: {
    title: "Êtes-vous sûr de vouloir supprimer ces données?",
    message: "Vous ne pourrez pas restaurer ces données après la suppression.",
    delete: ActionTextFr.delete,
    cancel: ActionTextFr.cancel,
  },
};
