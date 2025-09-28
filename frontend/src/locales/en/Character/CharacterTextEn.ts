import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterAttributesTextEn } from "./CharacterAttributesTextEn";
import { CharacterActionsTextEn } from "./CharacterActionsTextEn";
import { CharacterClassTextEn } from "./CharacterClassTextEn";
import { SpeciesNameTextEn } from "../CharacterBuilder/Species/SpeciesNameTextEn";

export const CharacterTextEn: CharacterText = {
  pageTitle: "Characters",
  slots: "Used Slots",
  attributes: CharacterAttributesTextEn,
  classNames: CharacterClassTextEn,
  species: SpeciesNameTextEn,
  actions: CharacterActionsTextEn,
  emptyCharacters: "No Characters",
  emptyCharactersDetail: "You can begin by adding a character",
  messages: {
    deleteSuccess: "Character deleted successfully",
  },
};
