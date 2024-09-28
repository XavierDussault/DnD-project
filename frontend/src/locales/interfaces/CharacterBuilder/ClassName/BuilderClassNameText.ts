import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import ClassModalText from "./ClassModalText";
import CharacterClassText from "../../Character/CharacterClassText";

export default interface BuilderClassNameText {
  title: string;
  modal: ClassModalText;
  classNames: CharacterClassText;
  explanations: ExplanationSectionText[];
}
