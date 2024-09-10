import ModalsText from "@/locales/interfaces/Modals/ModalsText";
import { ActionTextEn } from "../ActionTextEn";

export const ModalsTextEn: ModalsText = {
  confirmDelete: {
    title: "Are You Sure?",
    message:
      "Do you really want to delete these records? This process cannot be undone.",
    delete: ActionTextEn.delete,
    cancel: ActionTextEn.cancel,
  },
};
