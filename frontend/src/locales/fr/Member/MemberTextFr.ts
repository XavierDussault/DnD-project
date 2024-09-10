import MemberText from "@/locales/interfaces/Member/MemberText";
import { MemberListOverviewTextFr } from "./MemberListOverviewTextFr";
import { MemberAttributesTextFr } from "./MemberAttributesTextFr";
import { MemberActionsTextFr } from "./MemberActionsTextFr";
import { MemberFormTextFr } from "./MemberFormTextFr";

export const MemberTextFr: MemberText = {
  pageTitle: "Membres",
  cards: MemberListOverviewTextFr,
  attributes: MemberAttributesTextFr,
  form: MemberFormTextFr,
  actions: MemberActionsTextFr,
  careerGoals: {
    emptyGoals: "Aucun objectif",
    careerGoalsNotFound: "Aucun objectif professionnel",
    addGoal: "Vous pouvez ajouter des objectifs ici",
    completed: "Complété",
    ongoing: "En cours",
  },
  certification: {
    emptyCertification: "Aucune certification",
    certificationsNotFound: "Aucune certification",
    view: "Voir la certification",
    addCertification: "Vous pouvez ajouter des certifications ici",
  },
  emptyMembers: "Aucun membre",
  emptyMembersDetail: "Vous pouvez ajouter des membres",
  messages: {
    setInactiveSuccess: "Membre changé inactif avec succès",
  },
  noSeat: {
    title: "Membre sans siège",
    content:
      "Vous devez donner un siège avant de voir les informations du membre.",
  },
};
