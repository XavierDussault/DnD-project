import MemberRulesText from "./MemberRulesText";
import MemberPlaceHolderText from "./MemberPlaceHolderText";

export default interface MemberFormText {
  placeHolders: MemberPlaceHolderText;
  certifications: {
    titlePlaceHolder: string;
    urlPlaceholder: string;
  };
  rules: MemberRulesText;
}
