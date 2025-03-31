import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { SpellCardTextFr } from "./SpellCardTextFr";

export const SpellManagementTextFr: SpellManagementText = {
  sections: {
    knownSpells: "Sorts appris",
    addSpells: "Ajouter un sort",
  },
  emptyList: {
    knownSpells: {
      title: "Aucun sort dans la liste",
      description:
        "Vous n'avez actuellement appris aucun sort connu. Apprenez-en un parmi ceux disponibles ci-dessous.",
    },
    addSpells: {
      title: "Aucun sort dans la liste",
      description: "Aucun sort n'est encore disponible à apprendre.",
    },
  },
  card: SpellCardTextFr,
};
