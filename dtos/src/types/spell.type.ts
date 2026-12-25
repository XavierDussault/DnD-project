import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SchoolOfMagic } from "~dtos/constants/spells/school-of-magic";
import { Damage } from "~dtos/dto/damage";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { ShapeName } from "~dtos/enums/shape-name";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { TimeUnit } from "~dtos/enums/time-unit";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import RuleReference from "./rule-reference.type";

export interface SpellDuration {
  value: number;
  unit?: TimeUnit;
}

export interface SpellScaling {
  by: "characterLevel" | "spellSlot";
  kind:
    | "damage"
    | "damageBonus"
    | "extraDamage"
    | "rays"
    | "targets"
    | "area"
    | "duration";
  startAt: number;
  every: number;
  increaseBy: Damage["value"];
  max?: Damage["value"];
  extendsDuration?: boolean;
}

// The description texts live in constants/spells/descriptions, keyed by name.
export default interface Spell extends RuleReference {
  name: SpellName;
  level: number;
  castingTime: SpellDuration;
  ritual: boolean;
  range: number;
  area?: { distance: number; type: ShapeName };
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
  baseCount?: number;
  damage?: Damage;
  healing?: boolean;
  addModifier?: boolean;
  damageBonus?: number;
  extraDamage?: Damage;
  scaling?: SpellScaling[];
}
