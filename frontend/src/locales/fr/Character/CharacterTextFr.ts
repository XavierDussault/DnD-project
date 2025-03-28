import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterAttributesTextFr } from "./CharacterAttributesTextFr";
import { CharacterActionsTextFr } from "./CharacterActionsTextFr";
import { CharacterClassTextFr } from "./CharacterClassTextFr";

export const CharacterTextFr: CharacterText = {
  pageTitle: "Personnages",
  attributes: CharacterAttributesTextFr,
  classNames: CharacterClassTextFr,
  actions: CharacterActionsTextFr,
  emptyCharacters: "Aucun personnage",
  emptyCharactersDetail: "Vous pouvez ajouter un personnage",
  messages: {
    deleteSuccess: "Personnage suppimé avec succès",
  },
};
