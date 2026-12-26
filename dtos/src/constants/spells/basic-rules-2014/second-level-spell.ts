import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ShapeName } from "~dtos/enums/shape-name";
import { Source } from "~dtos/enums/source";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { TimeUnit } from "~dtos/enums/time-unit";
import Spell from "~dtos/types/spell.type";
import {
  ABJURATION,
  CONJURATION,
  DIVINATION,
  ENCHANTMENT,
  EVOCATION,
  ILLUSION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";

export const AID: Spell = {
  name: SpellName.AID,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny strip of white cloth",
      fr: "Une petite bande de tissu blanc",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN, ClassName.ARTIFICER],
  damage: { type: DamageType.HEALING, value: 5 },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: 5,
    },
  ],
};

export const ALTER_SELF: Spell = {
  name: SpellName.ALTER_SELF,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const ANIMAL_MESSENGER: Spell = {
  name: SpellName.ANIMAL_MESSENGER,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A morsel of food",
      fr: "Un morceau de nourriture",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 3,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const ARCANE_LOCK: Spell = {
  name: SpellName.ARCANE_LOCK,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Gold dust worth at least 25gp, which the spell consumes",
      fr: "Poussière d'or d'une valeur d'au moins 25gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
};

export const AUGURY: Spell = {
  name: SpellName.AUGURY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Specially marked sticks, bones, or similar tokens worth at least 25gp",
      fr: "Bâtons, os ou objets similaires spécialement marqués d'une valeur d'au moins 25gp",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const BARKSKIN: Spell = {
  name: SpellName.BARKSKIN,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A handful of oak bark",
      fr: "Une poignée d'écorce de chêne",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const BEAST_SENSE: Spell = {
  name: SpellName.BEAST_SENSE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 0,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const BLIDNESS_DEAFNESS: Spell = {
  name: SpellName.BLIDNESS_DEAFNESS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const BLUR: Spell = {
  name: SpellName.BLUR,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const BRANDING_SMITE: Spell = {
  name: SpellName.BRANDING_SMITE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { type: DamageType.RADIANT, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const CALM_EMOTIONS: Spell = {
  name: SpellName.CALM_EMOTIONS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: {
    distance: 20,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC],
};

export const CLOUD_OF_DAGGERS: Spell = {
  name: SpellName.CLOUD_OF_DAGGERS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sliver of glass",
      fr: "Un éclat de verre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  damage: { type: DamageType.SLASHING, value: { amount: 4, dieValue: 4 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 2, dieValue: 4 },
    },
  ],
};

export const CONTINUAL_FLAME: Spell = {
  name: SpellName.CONTINUAL_FLAME,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Ruby dust worth 50gp, which the spell consumes",
      fr: "Poussière de rubis d'une valeur de 50gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const CORDON_OF_ARROWS: Spell = {
  name: SpellName.CORDON_OF_ARROWS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 5,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Four or more arrows or bolts",
      fr: "Au moins quatre flèches ou carreaux d'arbalète",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  damage: { type: DamageType.PIERCING, value: { amount: 1, dieValue: 6 } },
};

export const CROWN_OF_MADNESS: Spell = {
  name: SpellName.CROWN_OF_MADNESS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const DARKNESS: Spell = {
  name: SpellName.DARKNESS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: {
    distance: 15,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "Bat fur and a drop of pitch or piece of coal",
      fr: "De la fourrure de chauve-souris et une goutte de poix ou un morceau de charbon",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
};

export const DARKVISION: Spell = {
  name: SpellName.DARKVISION,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Either a pinch of dried carrot or an agate",
      fr: "Soit une pincée de carotte séchée, soit une agate",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const DETECT_THOUGHTS: Spell = {
  name: SpellName.DETECT_THOUGHTS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A copper piece",
      fr: "Un morceau de cuivre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const ENHANCE_ABILITY: Spell = {
  name: SpellName.ENHANCE_ABILITY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Fur or a feather from a beast",
      fr: "Fourrure ou plume d'une bête",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.ARTIFICER,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const ENLARGE_REDUCE: Spell = {
  name: SpellName.ENLARGE_REDUCE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of powdered iron",
      fr: "Une pincée de poudre de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const ENTHRALL: Spell = {
  name: SpellName.ENTHRALL,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK],
};

export const FIND_STEED: Spell = {
  name: SpellName.FIND_STEED,
  level: 2,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
};

export const FIND_TRAPS: Spell = {
  name: SpellName.FIND_TRAPS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.RANGER],
};

export const FLAME_BLADE: Spell = {
  name: SpellName.FLAME_BLADE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Leaf of sumac",
      fr: "Feuille de sumac",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.DRUID],
  damage: {
    value: { amount: 3, dieValue: 6 },
    type: DamageType.FIRE,
  },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const FLAMING_SPHERE: Spell = {
  name: SpellName.FLAMING_SPHERE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 5, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of tallow, a pinch of brimstone, and a dusting of powdered iron",
      fr: "Un peu de suif, une pincée de soufre et une pincée de poudre de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const GENTLE_REPOSE: Spell = {
  name: SpellName.GENTLE_REPOSE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of salt and one copper piece placed on each of the corpse's eyes, which must remain there for the duration",
      fr: "Une pincée de sel et un morceau de cuivre placés sur chacun des yeux du cadavre, qui doivent y rester pendant toute la durée",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD],
};

export const GUST_OF_WIND: Spell = {
  name: SpellName.GUST_OF_WIND,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A legume seed",
      fr: "Une graine de légumineuse",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
};

export const HEAT_METAL: Spell = {
  name: SpellName.HEAT_METAL,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A piece of iron and a flame",
      fr: "Un morceau de fer et une flamme",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.ARTIFICER],
  damage: { type: DamageType.FIRE, value: { amount: 2, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const HOLD_PERSON: Spell = {
  name: SpellName.HOLD_PERSON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small, straight piece of iron",
      fr: "Un petit morceau de fer droit",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const INVISIBILITY: Spell = {
  name: SpellName.INVISIBILITY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "An eyelash encased in gum arabic",
      fr: "Un cil enrobé de gomme arabique",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const KNOCK: Spell = {
  name: SpellName.KNOCK,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const LESSER_RESTORATION: Spell = {
  name: SpellName.LESSER_RESTORATION,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
};

export const LEVITATE: Spell = {
  name: SpellName.LEVITATE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Either a small leather loop or a piece of golden wire bent into a cup shape with a long shank on one end",
      fr: "Soit une petite boucle en cuir, soit un morceau de fil doré plié en forme de coupe avec une longue tige à une extrémité",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const LOCATE_ANIMALS_OR_PLANTS: Spell = {
  name: SpellName.LOCATE_ANIMALS_OR_PLANTS,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fur from a bloodhound",
      fr: "Un peu de fourrure d'un chien de Saint-Hubert",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
};

export const LOCATE_OBJECT: Spell = {
  name: SpellName.LOCATE_OBJECT,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A forked twig",
      fr: "Une brindille fourchue",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.WIZARD,
  ],
};

export const MAGIC_MOUTH: Spell = {
  name: SpellName.MAGIC_MOUTH,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small bit of honeycomb and jade dust worth at least 10gp, which the spell consumes",
      fr: "Un petit morceau de nid d'abeille et de poussière de jade d'une valeur d'au moins 10gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const MAGIC_WEAPON: Spell = {
  name: SpellName.MAGIC_WEAPON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const MELFS_ACID_ARROW: Spell = {
  name: SpellName.MELFS_ACID_ARROW,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Powdered rhubarb leaf and an adder’s stomach",
      fr: "Feuille de rhubarbe en poudre et estomac de vipère",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.ACID, value: { amount: 4, dieValue: 4 } },
  extraDamage: { type: DamageType.ACID, value: { amount: 2, dieValue: 4 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 4 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 4 },
    },
  ],
};

export const MIRROR_IMAGE: Spell = {
  name: SpellName.MIRROR_IMAGE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
};

export const MISTY_STEP: Spell = {
  name: SpellName.MISTY_STEP,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
};

export const MOONBEAM: Spell = {
  name: SpellName.MOONBEAM,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: {
    distance: 5,
    type: ShapeName.CYLINDER,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Several seeds of any moonseed plant and a piece of opalescent feldspar",
      fr: "Plusieurs graines de n'importe quelle plante de lune et un morceau de feldspath opalescent",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  damage: { type: DamageType.RADIANT, value: { amount: 2, dieValue: 10 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const NYSTULS_MAGIC_AURA: Spell = {
  name: SpellName.NYSTULS_MAGIC_AURA,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small square of silk",
      fr: "Un petit carré de soie",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const PASS_WITHOUT_TRACE: Spell = {
  name: SpellName.PASS_WITHOUT_TRACE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Ashes from a burned leaf of mistletoe and a sprig of spruce",
      fr: "Cendres d'une feuille de gui brûlée et d'un brin d'épinette",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const PHANTASMAL_FORCE: Spell = {
  name: SpellName.PHANTASMAL_FORCE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "a bit of fleece",
      fr: "Un peu de toison",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.INTELLIGENCE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
  extraDamage: { type: DamageType.PSYCHIC, value: { amount: 1, dieValue: 6 } },
};

export const PRAYER_OF_HEALING: Spell = {
  name: SpellName.PRAYER_OF_HEALING,
  level: 2,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.HEALING, value: { amount: 2, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      increaseBy: { amount: 1, dieValue: 8 },
      startAt: 3,
      every: 1,
      kind: "damage",
    },
  ],
  addModifier: true,
};

export const PROTECTION_FROM_POISON: Spell = {
  name: SpellName.PROTECTION_FROM_POISON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
};

export const RAY_OF_ENFEEBLEMENT: Spell = {
  name: SpellName.RAY_OF_ENFEEBLEMENT,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.ARTIFICER, ClassName.WARLOCK, ClassName.WIZARD],
  attackRoll: true,
};

export const ROPE_TRICK: Spell = {
  name: SpellName.ROPE_TRICK,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Powdered corn extract and a twisted loop of parchment",
      fr: "Extrait de maïs en poudre et une boucle torsadée de parchemin",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
};

export const SCORCHING_RAY: Spell = {
  name: SpellName.SCORCHING_RAY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  baseCount: 3,
  damage: { type: DamageType.FIRE, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "rays",
      startAt: 3,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const SEE_INVISIBILITY: Spell = {
  name: SpellName.SEE_INVISIBILITY,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of talc and a small sprinkling of powdered silver",
      fr: "Une pincée de talc et une petite pincée de poudre d'argent",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const SHATTER: Spell = {
  name: SpellName.SHATTER,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of talc and a small sprinkling of powdered silver",
      fr: "Une pincée de talc et une petite pincée de poudre d'argent",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  damage: { type: DamageType.THUNDER, value: { amount: 3, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const SILENCE: Spell = {
  name: SpellName.SILENCE,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 120,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.RANGER],
};

export const SPIDER_CLIMB: Spell = {
  name: SpellName.SPIDER_CLIMB,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of bitumen and a spider",
      fr: "Une goutte de bitume et une araignée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const SPIKE_GROWTH: Spell = {
  name: SpellName.SPIKE_GROWTH,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Seven sharp thorns or seven small twigs, each sharpened to a point",
      fr: "Sept épines acérées ou sept petites brindilles, chacune aiguisée en pointe",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  extraDamage: { type: DamageType.PIERCING, value: { amount: 2, dieValue: 4 } },
};

export const SPIRITUAL_WEAPON: Spell = {
  name: SpellName.SPIRITUAL_WEAPON,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.FORCE, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 3,
      every: 2,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
  addModifier: true,
};

export const SUGGESTION: Spell = {
  name: SpellName.SUGGESTION,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A snake's tongue and either a bit of honeycomb or a drop of sweet oil",
      fr: "Une langue de serpent et soit un peu de nid d'abeille, soit une goutte d'huile douce",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const WARDING_BOND: Spell = {
  name: SpellName.WARDING_BOND,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pair of platinum rings worth at least 50gp each, which you and the target must wear for the duration",
      fr: "Une paire d'anneaux en platine d'une valeur d'au moins 50gp chacun, que vous et la cible devez porter pendant toute la durée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const WEB: Spell = {
  name: SpellName.WEB,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 20, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of spiderweb",
      fr: "Un peu de toile d'araignée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const ZONE_OF_THRUTH: Spell = {
  name: SpellName.ZONE_OF_THRUTH,
  level: 2,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 15, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.PALADIN],
};

export const SECOND_LEVEL_SPELLS_2014: Spell[] = [
  AID,
  ALTER_SELF,
  ANIMAL_MESSENGER,
  ARCANE_LOCK,
  AUGURY,
  BARKSKIN,
  BEAST_SENSE,
  BLIDNESS_DEAFNESS,
  BLUR,
  BRANDING_SMITE,
  CALM_EMOTIONS,
  CLOUD_OF_DAGGERS,
  CONTINUAL_FLAME,
  CORDON_OF_ARROWS,
  CROWN_OF_MADNESS,
  DARKNESS,
  DARKVISION,
  DETECT_THOUGHTS,
  ENHANCE_ABILITY,
  ENLARGE_REDUCE,
  ENTHRALL,
  FIND_STEED,
  FIND_TRAPS,
  FLAME_BLADE,
  FLAMING_SPHERE,
  GENTLE_REPOSE,
  GUST_OF_WIND,
  HEAT_METAL,
  HOLD_PERSON,
  INVISIBILITY,
  KNOCK,
  LESSER_RESTORATION,
  LEVITATE,
  LOCATE_ANIMALS_OR_PLANTS,
  LOCATE_OBJECT,
  MAGIC_MOUTH,
  MAGIC_WEAPON,
  MELFS_ACID_ARROW,
  MIRROR_IMAGE,
  MISTY_STEP,
  MOONBEAM,
  NYSTULS_MAGIC_AURA,
  PASS_WITHOUT_TRACE,
  PHANTASMAL_FORCE,
  PRAYER_OF_HEALING,
  PROTECTION_FROM_POISON,
  RAY_OF_ENFEEBLEMENT,
  ROPE_TRICK,
  SCORCHING_RAY,
  SEE_INVISIBILITY,
  SHATTER,
  SILENCE,
  SPIDER_CLIMB,
  SPIKE_GROWTH,
  SPIRITUAL_WEAPON,
  SUGGESTION,
  WARDING_BOND,
  WEB,
  ZONE_OF_THRUTH,
];
