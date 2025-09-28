import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterAttributesTextFr } from "./CharacterAttributesTextFr";
import { CharacterActionsTextFr } from "./CharacterActionsTextFr";
import { CharacterClassTextFr } from "./CharacterClassTextFr";
import { SpeciesNameTextFr } from "../CharacterBuilder/Species/SpeciesNameTextFr";

export const CharacterTextFr: CharacterText = {
  pageTitle: "Personnages",
  slots: "Espaces utilisés",
  attributes: CharacterAttributesTextFr,
  classNames: CharacterClassTextFr,
  species: SpeciesNameTextFr,
  actions: CharacterActionsTextFr,
  emptyCharacters: "Aucun personnage",
  emptyCharactersDetail: "Vous pouvez ajouter un personnage",
  messages: {
    deleteSuccess: "Personnage suppimé avec succès",
  },
};
