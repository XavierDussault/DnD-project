import Spell from "~dtos/types/spell.type";
import { CANTRIPS_2014 } from "./basic-rules-2014/cantrip";
import { EIGTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/eight-level-spell";
import { FIFTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/fifth-level-spell";
import { FIRST_LEVEL_SPELLS_2014 } from "./basic-rules-2014/first-level-spell";
import { FOURTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/fourth-level-spell";
import { NINTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/ninth-level-spell";
import { SECOND_LEVEL_SPELLS_2014 } from "./basic-rules-2014/second-level-spell";
import { SEVENTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/seventh-level-spell";
import { SIXTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/sixth-level-spell";
import { THIRD_LEVEL_SPELLS_2014 } from "./basic-rules-2014/third-level-spell";

export const SPELLS_2014: Spell[] = [
  CANTRIPS_2014,
  FIRST_LEVEL_SPELLS_2014,
  SECOND_LEVEL_SPELLS_2014,
  THIRD_LEVEL_SPELLS_2014,
  FOURTH_LEVEL_SPELLS_2014,
  FIFTH_LEVEL_SPELLS_2014,
  SIXTH_LEVEL_SPELLS_2014,
  SEVENTH_LEVEL_SPELLS_2014,
  EIGTH_LEVEL_SPELLS_2014,
  NINTH_LEVEL_SPELLS_2014,
].flat();

export const ALL_SPELLS: Spell[] = [SPELLS_2014].flat();
