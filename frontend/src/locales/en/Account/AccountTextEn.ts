import AccountText from "@/locales/interfaces/Account/AccountText";
import { ActionTextEn } from "../ActionTextEn";

export const AccountTextEn: AccountText = {
  changeRoleTitle: "Change The Role Of",
  instructions:
    "By adding a user, you are increasing the number of subscribed users in your plan, which will affect your billing",
  roles: {
    removeRole: "Unsubscribe user",
    removeRoleDanger:
      "This user will no longer be able to access the eSquad application; this action will affect your billing.",
  },
  actions: {
    changeRole: "Change role",
    addUser: "Add User",
    save: ActionTextEn.save,
    cancel: ActionTextEn.cancel,
  },
  upgrade:
    "You don't have any available seats in you current plan. Please contact eSquad support to upgrade your plan.",
  contactUs: "Contact Us",
  mail: {
    success: "Email sent successfully",
  },
  success: "Role changed successfully",
};
