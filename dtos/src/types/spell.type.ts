import { AreaShape } from "~dtos/constants/spells/area-shape";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SchoolOfMagic } from "~dtos/constants/spells/school-of-magic";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { TimeUnit } from "~dtos/enums/time-unit";
import DescriptionText, { ShortDescription } from "~dtos/utils/DescriptionText";
import RuleReference from "./rule-reference.type";

export interface SpellDuration {
  value: number;
  unit?: TimeUnit;
}

export default interface Spell extends DescriptionText, RuleReference {
  name: SpellName;
  level: number;
  castingTime: SpellDuration;
  ritual: boolean;
  range: number;
  area?: { distance: number; type: AreaShape };
  components: {
    values: SpellComponent[];
    material?: ShortDescription;
  };
  duration: SpellDuration;
  concentration: boolean;
  school: SchoolOfMagic;
  save?: Ability;
  available: ClassName[];
  attackRoll?: boolean;
}
