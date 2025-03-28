import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterAttributesTextEn } from "./CharacterAttributesTextEn";
import { CharacterActionsTextEn } from "./CharacterActionsTextEn";
import { CharacterClassTextEn } from "./CharacterClassTextEn";

export const CharacterTextEn: CharacterText = {
  pageTitle: "Characters",
  attributes: CharacterAttributesTextEn,
  classNames: CharacterClassTextEn,
  actions: CharacterActionsTextEn,
  emptyCharacters: "No Characters",
  emptyCharactersDetail: "You can begin by adding a character",
  messages: {
    deleteSuccess: "Character deleted successfully",
  },
};
