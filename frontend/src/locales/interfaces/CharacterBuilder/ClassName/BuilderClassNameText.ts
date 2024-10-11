import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import ClassModalText from "./ClassModalText";
import CharacterClassText from "../../Character/CharacterClassText";
import ManageXpModalText from "./ManageXpModalText";
import ManageHpModalText from "./ManageHpModalText";

export default interface BuilderClassNameText {
  title: string;
  coreRules: string;
  legacy: string;
  otherSource: string;
  characterLevel: string;
  manageXp: string;
  milestoneAdvancement: string;
  maxHitPoints: string;
  hitDice: string;
  manageHp: string;
  classModal: ClassModalText;
  xpModal: ManageXpModalText;
  hpModal: ManageHpModalText;
  classNames: CharacterClassText;
  explanations: ExplanationSectionText[];
}
