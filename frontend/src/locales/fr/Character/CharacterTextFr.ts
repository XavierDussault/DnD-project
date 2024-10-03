import CharacterText from "@/locales/interfaces/Character/CharacterText";
import { CharacterListOverviewTextFr } from "./CharacterListOverviewTextFr";
import { CharacterAttributesTextFr } from "./CharacterAttributesTextFr";
import { CharacterActionsTextFr } from "./CharacterActionsTextFr";
import { CharacterFormTextFr } from "./CharacterFormTextFr";
import { CharacterClassTextFr } from "./CharacterClassTextFr";

export const CharacterTextFr: CharacterText = {
  pageTitle: "Personnages",
  cards: CharacterListOverviewTextFr,
  attributes: CharacterAttributesTextFr,
  classNames: CharacterClassTextFr,
  form: CharacterFormTextFr,
  actions: CharacterActionsTextFr,
  emptyCharacters: "Aucun personnage",
  emptyCharactersDetail: "Vous pouvez ajouter un personnage",
  messages: {
    deleteSuccess: "Personnage suppimé avec succès",
  },
};
