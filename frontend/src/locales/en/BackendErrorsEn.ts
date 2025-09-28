import BackendErrorsText from "../interfaces/BackendErrorsText";

export const BackendErrorsEn: BackendErrorsText = {
  unexpected: {
    title: "Unexpected Error",
    message: "Oops, someone rolled a Nat 1 during the app development!",
    actionLabel: "Return To Home",
  },
  expected: {
    title: "Error",
    message: "Sorry, you failed your perception check on this resource.",
    actionLabel: "Return To Home",
  },
  Forbidden: {
    title: "Access Restricted",
    message: "Sorry, you failed your persuasion check on this resource.",
  },
  AccountNotFoundException: {
    title: "Account not found",
  },
  CharacterNotFoundException: {
    title: "Character not found",
  },
  UnhandledActionException: { title: "Choice not handled" },
  TooMuchCharacterException: { title: "Too much characters" },
};
