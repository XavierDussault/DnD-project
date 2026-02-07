import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { SpellCardTextFr } from "./SpellCardTextFr";
import { SpellTextFr } from "@/locales/fr/Character/SpellTextFr";

export const SpellManagementTextFr: SpellManagementText = {
  sections: {
    knownSpells: "Sorts connus",
    preparedSpells: "Sorts préparés",
    spellbook: "Grimoire",
    addSpells: "Ajouter un sort",
  },
  emptyList: {
    knownSpells: {
      title: "Aucun sort dans la liste",
      description:
        "Vous n'avez actuellement préparé aucun sort connu. Préparez-en un parmi ceux disponibles ci-dessous.",
    },
    preparedSpells: {
      title: "Aucun sort dans la liste",
      description:
        "Vous n'avez actuellement appris aucun sort connu. Apprenez-en un parmi ceux disponibles ci-dessous.",
    },
    spellbook: {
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
  filters: {
    cantripsKnown: "Tours de magie",
    knownSpells: "Sorts connus",
    preparedSpells: "Sorts préparés",
    searchLabel: "Filtrer par nom",
    searchPlaceholder: "Entrez un nom de sort",
    buttonsLabel: "Filtrer par niveau",
    spellNames: SpellTextFr,
  },
};
