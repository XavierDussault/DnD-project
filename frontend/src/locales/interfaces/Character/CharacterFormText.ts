import CharacterRulesText from "./CharacterRulesText";
import CharacterPlaceHolderText from "./CharacterPlaceHolderText";

export default interface CharacterFormText {
  placeHolders: CharacterPlaceHolderText;
  certifications: {
    titlePlaceHolder: string;
    urlPlaceholder: string;
  };
  rules: CharacterRulesText;
}
