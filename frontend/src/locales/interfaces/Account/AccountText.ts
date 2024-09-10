export default interface AccountText {
  changeRoleTitle: string;
  instructions: string;
  roles: {
    removeRole: string;
    removeRoleDanger: string;
  };
  actions: {
    changeRole: string;
    addUser: string;
    save: string;
    cancel: string;
  };
  upgrade: string;
  contactUs: string;
  mail: { success: string };
  success: string;
}
