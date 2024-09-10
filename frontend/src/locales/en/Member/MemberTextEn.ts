import MemberText from "@/locales/interfaces/Member/MemberText";
import { MemberListOverviewTextEn } from "./MemberListOverviewTextEn";
import { MemberAttributesTextEn } from "./MemberAttributesTextEn";
import { MemberActionsTextEn } from "./MemberActionsTextEn";
import { MemberFormTextEn } from "./MemberFormTextEn";

export const MemberTextEn: MemberText = {
  pageTitle: "Members",
  cards: MemberListOverviewTextEn,
  attributes: MemberAttributesTextEn,
  form: MemberFormTextEn,
  actions: MemberActionsTextEn,
  careerGoals: {
    emptyGoals: "No Career Goals",
    careerGoalsNotFound: "You can edit this member to add career goals",
    addGoal: "You can add career goals here",
    completed: "Completed",
    ongoing: "Ongoing",
  },
  certification: {
    emptyCertification: "No Certifications",
    certificationsNotFound: "You can edit this member to add certifications",
    view: "View Certification",
    addCertification: "You can add certifications here",
  },
  emptyMembers: "No Members",
  emptyMembersDetail: "You can begin by adding a member",
  messages: {
    setInactiveSuccess: "Member successfully set inactive",
  },
  noSeat: {
    title: "Member without seat",
    content: "You must give a seat before consulting this member.",
  },
};
