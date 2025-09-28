import SpeciesNameText from "../CharacterBuilder/Species/SpeciesNameText";
import CharacterActionsText from "./CharacterActionsText";
import CharacterAttributesText from "./CharacterAttributesText";
import CharacterClassText from "./CharacterClassText";

export default interface CharacterText {
  pageTitle: string;
  slots: string;
  attributes: CharacterAttributesText;
  classNames: CharacterClassText;
  species: SpeciesNameText;
  emptyCharacters: string;
  emptyCharactersDetail: string;
  actions: CharacterActionsText;
  messages: { deleteSuccess: string };
}
