import AccountText from "@/locales/interfaces/Account/AccountText";
import { ActionTextFr } from "../ActionTextFr";

export const AccountTextFr: AccountText = {
  changeRoleTitle: "Changer le rôle de",
  instructions:
    "En ajoutant un utilisateur, vous augmentez le nombre d'utilisateurs abonnés dans votre plan, ce qui affectera votre facturation.",
  roles: {
    removeRole: "Désabonner utilisateur",
    removeRoleDanger:
      "Cet utilisateur ne pourra plus accéder l'application eSquad, cette action affectera votre facturation.",
  },
  actions: {
    changeRole: "Changer rôle",
    addUser: "Ajouter utilisateur",
    save: ActionTextFr.save,
    cancel: ActionTextFr.cancel,
  },
  upgrade:
    "Vous n'avez pas de sièges disponibles dans votre plan actuel. Veuillez contacter le support eSquad pour mettre à niveau votre plan.",
  contactUs: "Nous contacter",
  mail: {
    success: "Email envoyé avec succès",
  },
  success: "Rôle changé avec succès",
};
