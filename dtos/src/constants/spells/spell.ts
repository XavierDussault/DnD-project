import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { SpellName } from "~dtos/enums/spell-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { AreaShape } from "./area-shape";
import { Source } from "~dtos/enums/source";
import { SchoolOfMagic } from "./school-of-magic";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";
import { SubClassName } from "~dtos/enums/subclass-name";
import { Condition } from "~dtos/enums/conditions";

interface Duration {
  value: number;
  unit?: TimeUnit;
}

export enum SpellComponent {
  VERBAL = "Verbal",
  SOMMATIC = "Sommatic",
  MATERIAL = "Material",
}

export enum SpellTag {
  BANISHMENT = "Banishment",
  BUFF = "Buff",
  COMMUNICATION = "Communication",
  CONTROL = "Control",
  CREATION = "Creation",
  DAMAGE = "Damage",
  DEBUFF = "Debuff",
  DECEPTION = "Deception",
  DETECTION = "Detection",
  ENVIRONMENT = "Environment",
  EXPLORATION = "Exploration",
  FOREKNOWLEDGE = "Foreknowledge",
  HEALING = "Healing",
  MOVEMENT = "Movement",
  NEGATION = "Negation",
  SCRYING = "Scrying",
  SHAPECHANGING = "Shapechanging",
  SOCIAL = "Social",
  SUMMONING = "Summoning",
  TELEPORTATION = "Teleprtation",
  UTILITY = "Utility",
  WARDING = "Warding",
}

export enum SpellType {
  MELEE = "Melee",
  RANGED = "Ranges",
}

export default interface Spell {
  name: SpellName;
  level: number;
  castingTime: Duration;
  ritual: boolean;
  range: number;
  area?: { distance: number; type: AreaShape };
  components: {
    values: SpellComponent[];
    material?: { en: string; fr: string };
  };
  duration: Duration;
  concentration: boolean;
  school: SchoolOfMagic;
  attack?: SpellType;
  save?: Ability;
  damage?: DamageType;
  condition?: Condition | Condition[] | { or: Condition[] };
  tags: SpellTag[];
  source: Source;
  edition: 2014 | 2024;
  available: (ClassName | SubClassName)[];
  descriptionEn: ExplanationSectionText;
  descriptionFr: ExplanationSectionText;
}
