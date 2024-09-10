import MemberActionsText from "./MemberActionsText";
import MemberAttributesText from "./MemberAttributesText";
import MemberFormText from "./MemberFormText";
import MemberListOverviewText from "./MemberListOverviewText";

export default interface MemberText {
  pageTitle: string;
  cards: MemberListOverviewText;
  attributes: MemberAttributesText;
  emptyMembers: string;
  emptyMembersDetail: string;
  form: MemberFormText;
  actions: MemberActionsText;
  careerGoals: {
    emptyGoals: string;
    careerGoalsNotFound: string;
    addGoal: string;
    completed: string;
    ongoing: string;
  };
  certification: {
    emptyCertification: string;
    certificationsNotFound: string;
    view: string;
    addCertification: string;
  };
  messages: { setInactiveSuccess: string };
  noSeat: { title: string; content: string };
}
