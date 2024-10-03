import CharacterActionsText from "./CharacterActionsText";
import CharacterAttributesText from "./CharacterAttributesText";
import CharacterClassText from "./CharacterClassText";
import CharacterFormText from "./CharacterFormText";
import CharacterListOverviewText from "./CharacterListOverviewText";

export default interface CharacterText {
  pageTitle: string;
  cards: CharacterListOverviewText;
  attributes: CharacterAttributesText;
  classNames: CharacterClassText;
  emptyCharacters: string;
  emptyCharactersDetail: string;
  form: CharacterFormText;
  actions: CharacterActionsText;
  messages: { deleteSuccess: string };
}
