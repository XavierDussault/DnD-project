import SpellManagementText from "@/locales/interfaces/CharacterBuilder/ClassName/SpellManagement/SpellManagementText";
import { SpellCardTextEn } from "./SpellCardTextEn";
import { SpellTextEn } from "@/locales/en/Character/SpellTextEn";

export const SpellManagementTextEn: SpellManagementText = {
  sections: {
    knownSpells: "Known Spells",
    preparedSpells: "Prepared Spells",
    spellbook: "Spellbook",
    addSpells: "Add Spells",
  },
  emptyList: {
    knownSpells: {
      title: "No spells in this list",
      description:
        "You currently have no known spells. Learn spells from your list of available spells below.",
    },
    preparedSpells: {
      title: "No spells in this list",
      description:
        "You currently have no prepared spells. Prepare spells from your list of available spells below.",
    },
    spellbook: {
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
  filters: {
    cantripsKnown: "Cantrips",
    knownSpells: "Known Spells",
    preparedSpells: "Prepared Spells",
    searchLabel: "Filter By Name",
    searchPlaceholder: "Enter Spell Name",
    buttonsLabel: "Filter By Spell Level",
    spellNames: SpellTextEn,
  },
};
