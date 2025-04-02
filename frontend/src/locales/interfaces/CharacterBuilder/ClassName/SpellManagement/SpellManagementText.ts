import SpellText from "@/locales/interfaces/Character/SpellText";
import SpellCardText from "./SpellCardText";

export default interface SpellManagementText {
  sections: { knownSpells: string; addSpells: string };
  emptyList: {
    knownSpells: { title: string; description: string };
    addSpells: { title: string; description: string };
  };
  card: SpellCardText;
  filters: {
    cantripsKnown: string;
    knownSpells: string;
    inputPlaceholder: string;
    buttonsLabel: string;
    spellNames: SpellText;
  };
}
