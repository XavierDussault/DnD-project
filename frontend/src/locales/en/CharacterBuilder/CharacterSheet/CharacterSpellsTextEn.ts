import CharacterSpellsText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSpellsText";
import { AbilityTextEn } from "../../Character/AbilityTextEn";
import { CharacterClassTextEn } from "../../Character/CharacterClassTextEn";
import { CharacterSubClassTextEn } from "../../Character/CharacterSubClassTextEn";
import { DamageTypeTextEn } from "../../Character/DamageTypeTextEn";
import { TimeUnitTextEn } from "../../Character/TimeUnitTextEn";
import { SpellCardTextEn } from "../ClassName/SpellManagement/SpellCardTextEn";
import { ArmorCategoryTextEn } from "../Equipment/ArmorCategoryTextEn";
import { EquipmentNameTextEn } from "../Equipment/EquipmentNameTextEn";
import { ToolsTextEn } from "../Equipment/ToolsTextEn";
import { WeaponsTextEn } from "../Equipment/WeaponsTextEn";

export const CharacterSpellsTextEn: CharacterSpellsText = {
  spells: "Spells",
  all: "All",
  slots: "Slots",
  pact: "Pact",
  spellSlots: "Spell Slots",
  pactMagic: "Pact Magic",
  manageSpells: "Manage Spells",
  modifier: "Modifier",
  spellAttack: "Spell Attack",
  saveDc: "Save DC",
  searchLabel: "Search",
  searchPlaceholder: "Search...",
  atWill: "At Will",
  ritual: "Ritual",
  ki: "Ki",
  cast: "Cast",
  count: "Count",
  targets: "Targets",
  extendedDuration: "Ext. D: (See Description)",
  charges: "Charges",
  feet: "ft.",
  table: {
    name: "Name",
    time: "Time",
    range: "Range",
    hitAndDc: "Hit/DC",
    effect: "Effect",
    notes: "Notes",
    noSpellsForLevel: "No Spells Match the Current Filter",
  },
  emptyData: {
    title: "No Spells Available",
    description:
      "The spells that appear for your character are gained through class features, species traits, feats, or items.",
  },
  emptySlideoverData: {
    title: "No Spellcasting Classes Available",
    description:
      "You do not have spellcasting or pact magic spells to manage. The spells that appear for your character were gained through other class features, species traits, feats, or items.",
  },
  spellCard: SpellCardTextEn,
  classes: { ...CharacterClassTextEn, ...CharacterSubClassTextEn },
  timeUnits: TimeUnitTextEn,
  damageTypes: DamageTypeTextEn,
  equipmentNames: {
    ...EquipmentNameTextEn,
    ...ArmorCategoryTextEn,
    ...WeaponsTextEn,
    ...ToolsTextEn,
  },
  abilityNames: AbilityTextEn,
};
