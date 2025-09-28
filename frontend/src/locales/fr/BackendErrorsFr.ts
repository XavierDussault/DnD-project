import BackendErrorsText from "../interfaces/BackendErrorsText";

export const BackendErrorsFr: BackendErrorsText = {
  unexpected: {
    title: "Erreur inattendue",
    message:
      "Oups, quelqu'un a lancé un Nat 1 pendant le développement de l'app!",
    actionLabel: "Retour à l'accueil",
  },
  expected: {
    title: "Erreur",
    message:
      "Désolé, vous avez échoué votre jet de perception pour accéder à cette ressource.",
    actionLabel: "Retour à l'accueil",
  },
  Forbidden: {
    title: "Accès restreint",
    message:
      "Désolé, vous avez échoué votre jet de persuasion pour accéder à cette ressource.",
  },
  AccountNotFoundException: {
    title: "Compte introuvable",
  },
  CharacterNotFoundException: {
    title: "Personnage introuvable",
  },
  UnhandledActionException: { title: "Choix intraitable" },
  TooMuchCharacterException: { title: "Trop de personnages" },
};
