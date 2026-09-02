import SpellText from "@/locales/interfaces/Character/SpellText";
import SpellCardText from "./SpellCardText";

export default interface SpellManagementText {
  sections: {
    knownSpells: string;
    preparedSpells: string;
    spellbook: string;
    addSpells: string;
  };
  emptyList: {
    knownSpells: { title: string; description: string };
    preparedSpells: { title: string; description: string };
    spellbook: { title: string; description: string };
    addSpells: { title: string; description: string };
  };
  card: SpellCardText;
  filters: {
    cantripsKnown: string;
    knownSpells: string;
    preparedSpells: string;
    buttonsLabel: string;
    spellNames: SpellText;
    searchLabel: string;
    searchPlaceholder: string;
  };
}
