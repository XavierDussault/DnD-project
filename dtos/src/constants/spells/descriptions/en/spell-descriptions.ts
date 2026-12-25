import { SpellDescriptions } from "../spell-descriptions.type";
import { CANTRIP_DESCRIPTIONS_EN } from "./cantrip";
import { EIGHTH_LEVEL_DESCRIPTIONS_EN } from "./eight-level-spell";
import { FIFTH_LEVEL_DESCRIPTIONS_EN } from "./fifth-level-spell";
import { FIRST_LEVEL_DESCRIPTIONS_EN } from "./first-level-spell";
import { FOURTH_LEVEL_DESCRIPTIONS_EN } from "./fourth-level-spell";
import { NINTH_LEVEL_DESCRIPTIONS_EN } from "./ninth-level-spell";
import { SECOND_LEVEL_DESCRIPTIONS_EN } from "./second-level-spell";
import { SEVENTH_LEVEL_DESCRIPTIONS_EN } from "./seventh-level-spell";
import { SIXTH_LEVEL_DESCRIPTIONS_EN } from "./sixth-level-spell";
import { THIRD_LEVEL_DESCRIPTIONS_EN } from "./third-level-spell";

// Load this module with import(): it holds the text of every spell.
export const SPELL_DESCRIPTIONS_EN: SpellDescriptions = {
  ...CANTRIP_DESCRIPTIONS_EN,
  ...FIRST_LEVEL_DESCRIPTIONS_EN,
  ...SECOND_LEVEL_DESCRIPTIONS_EN,
  ...THIRD_LEVEL_DESCRIPTIONS_EN,
  ...FOURTH_LEVEL_DESCRIPTIONS_EN,
  ...FIFTH_LEVEL_DESCRIPTIONS_EN,
  ...SIXTH_LEVEL_DESCRIPTIONS_EN,
  ...SEVENTH_LEVEL_DESCRIPTIONS_EN,
  ...EIGHTH_LEVEL_DESCRIPTIONS_EN,
  ...NINTH_LEVEL_DESCRIPTIONS_EN,
};
