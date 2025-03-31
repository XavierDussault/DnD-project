import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { SpellCardTextEn } from "./SpellCardTextEn";

export const SpellManagementTextEn: SpellManagementText = {
  sections: {
    knownSpells: "Known Spells",
    addSpells: "Add Spells",
  },
  emptyList: {
    knownSpells: {
      title: "No spells in this list",
      description:
        "You currently have no known spells. Learn spells from your list of available spells below.",
    },
    addSpells: {
      title: "No spells in this list",
      description: "No spells are available to learn yet.",
    },
  },
  card: SpellCardTextEn,
};
