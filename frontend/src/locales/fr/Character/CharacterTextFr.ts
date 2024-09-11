import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterListOverviewTextFr } from "./CharacterListOverviewTextFr";
import { CharacterAttributesTextFr } from "./CharacterAttributesTextFr";
import { CharacterActionsTextFr } from "./CharacterActionsTextFr";
import { CharacterFormTextFr } from "./CharacterFormTextFr";

export const CharacterTextFr: CharacterText = {
  pageTitle: "Personnages",
  cards: CharacterListOverviewTextFr,
  attributes: CharacterAttributesTextFr,
  form: CharacterFormTextFr,
  actions: CharacterActionsTextFr,
  emptyCharacters: "Aucun personnage",
  emptyCharactersDetail: "Vous pouvez ajouter des personnages",
  messages: {
    deleteSuccess: "Personnage changé suppimé avec succès",
  },
};
