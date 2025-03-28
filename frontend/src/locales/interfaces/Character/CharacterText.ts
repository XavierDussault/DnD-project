import CharacterActionsText from "./CharacterActionsText";
import CharacterAttributesText from "./CharacterAttributesText";
import CharacterClassText from "./CharacterClassText";

export default interface CharacterText {
  pageTitle: string;
  attributes: CharacterAttributesText;
  classNames: CharacterClassText;
  emptyCharacters: string;
  emptyCharactersDetail: string;
  actions: CharacterActionsText;
  messages: { deleteSuccess: string };
}
