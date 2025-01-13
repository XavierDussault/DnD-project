import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { AreaShape } from "./area-shape";
import { Source } from "~dtos/enums/source";
import { SchoolOfMagic } from "./school-of-magic";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { SubClassName } from "~dtos/enums/subclass-name";

export interface SpellDuration {
  value: number;
  unit?: TimeUnit;
}

export enum SpellComponent {
  VERBAL = "Verbal",
  SOMMATIC = "Sommatic",
  MATERIAL = "Material",
}

export default interface Spell {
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
  descriptionEn: ExplanationSectionText;
  descriptionFr: ExplanationSectionText;
}
