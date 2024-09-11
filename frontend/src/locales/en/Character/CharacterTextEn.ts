import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterListOverviewTextEn } from "./CharacterListOverviewTextEn";
import { CharacterAttributesTextEn } from "./CharacterAttributesTextEn";
import { CharacterActionsTextEn } from "./CharacterActionsTextEn";
import { CharacterFormTextEn } from "./CharacterFormTextEn";

export const CharacterTextEn: CharacterText = {
  pageTitle: "Characters",
  cards: CharacterListOverviewTextEn,
  attributes: CharacterAttributesTextEn,
  form: CharacterFormTextEn,
  actions: CharacterActionsTextEn,
  emptyCharacters: "No Characters",
  emptyCharactersDetail: "You can begin by adding a member",
  messages: {
    deleteSuccess: "Character deleted successfully",
  },
};
