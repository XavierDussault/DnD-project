export default interface ManageXpModalText {
  title: string;
  progression: { xpTotal: string; levelAbr: string };
  form: {
    setLevel: string;
    setXp: string;
    tabs: { addXp: string; removeXp: string };
    xpPlaceholder: string;
  };
  newTotal: (xp: number, level: number) => string;
  xpUpdated: string;
  buttons: { cancelButton: string; confirmButton: string };
}
