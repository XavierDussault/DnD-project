import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { AreaShape } from "./area-shape";
import { Source } from "~dtos/enums/source";
import { SchoolOfMagic } from "./school-of-magic";
import { SubClassName } from "~dtos/enums/subclass-name";
import DescriptionText from "~dtos/utils/DescriptionText";
import { CANTRIPS_2014 } from "./basic-rules-2014/cantrip";
import { FIRST_LEVEL_SPELLS_2014 } from "./basic-rules-2014/first-level-spell";
import { SECOND_LEVEL_SPELLS_2014 } from "./basic-rules-2014/second-level-spell";
import { THIRD_LEVEL_SPELLS_2014 } from "./basic-rules-2014/third-level-spell";
import { FOURTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/fourth-level-spell";
import { FIFTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/fifth-level-spell";
import { SIXTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/sixth-level-spell";
import { SEVENTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/seventh-level-spell";
import { EIGTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/eight-level-spell";
import { NINTH_LEVEL_SPELLS_2014 } from "./basic-rules-2014/ninth-level-spell";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { orderSpellsByName } from "~dtos/utils/spellsUtils";

export interface SpellDuration {
  value: number;
  unit?: TimeUnit;
}

export default interface Spell extends DescriptionText {
  name: SpellName;
  level: number;
  castingTime: SpellDuration;
  ritual: boolean;
  range: number;
  area?: { distance: number; type: AreaShape };
  components: {
    values: SpellComponent[];
    material?: { en: string; fr: string };
  };
  duration: SpellDuration;
  concentration: boolean;
  school: SchoolOfMagic;
  save?: Ability;
  source: Source;
  edition?: 2014 | 2024;
  available: (ClassName | SubClassName)[];
}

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

export const ALL_SPELLS: Spell[] = orderSpellsByName([SPELLS_2014].flat());
