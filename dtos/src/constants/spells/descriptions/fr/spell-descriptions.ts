import { SpellDescriptions } from "../spell-descriptions.type";
import { CANTRIP_DESCRIPTIONS_FR } from "./cantrip";
import { EIGHTH_LEVEL_DESCRIPTIONS_FR } from "./eight-level-spell";
import { FIFTH_LEVEL_DESCRIPTIONS_FR } from "./fifth-level-spell";
import { FIRST_LEVEL_DESCRIPTIONS_FR } from "./first-level-spell";
import { FOURTH_LEVEL_DESCRIPTIONS_FR } from "./fourth-level-spell";
import { NINTH_LEVEL_DESCRIPTIONS_FR } from "./ninth-level-spell";
import { SECOND_LEVEL_DESCRIPTIONS_FR } from "./second-level-spell";
import { SEVENTH_LEVEL_DESCRIPTIONS_FR } from "./seventh-level-spell";
import { SIXTH_LEVEL_DESCRIPTIONS_FR } from "./sixth-level-spell";
import { THIRD_LEVEL_DESCRIPTIONS_FR } from "./third-level-spell";

// Load this module with import(): it holds the text of every spell.
export const SPELL_DESCRIPTIONS_FR: SpellDescriptions = {
  ...CANTRIP_DESCRIPTIONS_FR,
  ...FIRST_LEVEL_DESCRIPTIONS_FR,
  ...SECOND_LEVEL_DESCRIPTIONS_FR,
  ...THIRD_LEVEL_DESCRIPTIONS_FR,
  ...FOURTH_LEVEL_DESCRIPTIONS_FR,
  ...FIFTH_LEVEL_DESCRIPTIONS_FR,
  ...SIXTH_LEVEL_DESCRIPTIONS_FR,
  ...SEVENTH_LEVEL_DESCRIPTIONS_FR,
  ...EIGHTH_LEVEL_DESCRIPTIONS_FR,
  ...NINTH_LEVEL_DESCRIPTIONS_FR,
};
