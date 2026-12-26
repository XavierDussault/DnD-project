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

const BASIC_CANTRIP = {
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
  concentration: false,
};

export const ACID_SPLASH: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.ACID_SPLASH,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: CONJURATION,
  save: Ability.DEXTERITY,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  damage: { type: DamageType.ACID, value: { amount: 1, dieValue: 6 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const BLADE_WARD: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.BLADE_WARD,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  school: ABJURATION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const CHILL_TOUCH: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.CHILL_TOUCH,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  school: NECROMANCY,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  damage: { type: DamageType.NECROTIC, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const DANCING_LIGHTS: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.DANCING_LIGHTS,
  ritual: false,
  range: 120,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "(A bit of phosphorus or wychwood, or a glowworm)",
      fr: "(Un peu de phosphore ou de bois de wychwood, ou un ver luisant)",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const DRUIDCRAFT: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.DRUIDCRAFT,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: TRANSMUTATION,
  available: [ClassName.DRUID],
};

export const ELDRITCH_BLAST: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.ELDRITCH_BLAST,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: EVOCATION,
  attackRoll: true,
  available: [ClassName.WARLOCK],
  baseCount: 1,
  damage: { type: DamageType.FORCE, value: { amount: 1, dieValue: 10 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "rays",
      startAt: 5,
      every: 6,
      increaseBy: 1,
      max: 4,
    },
  ],
};

export const FRIENDS: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.FRIENDS,
  range: -1,
  components: {
    values: [SpellComponent.SOMMATIC, SpellComponent.MATERIAL],
    material: {
      en: "A small amount of makeup appliedto the face as this spell is cast",
      fr: "Une petite quantité de maquillage est appliquée sur le visage pendant que ce sort est lancé.",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const FIRE_BOLT: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.FIRE_BOLT,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: EVOCATION,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  damage: { type: DamageType.FIRE, value: { amount: 1, dieValue: 10 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const GUIDANCE: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.GUIDANCE,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.ARTIFICER],
};

export const LIGHT: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.LIGHT,
  range: 0,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A firefly or phosphorescent moss",
      fr: "Une luciole ou une mousse phosphorescente",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  school: EVOCATION,
  save: Ability.DEXTERITY,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const MAGE_HAND: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.MAGE_HAND,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  school: CONJURATION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const MENDING: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.MENDING,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: { en: "Two lodestones", fr: "Deux pierres d'aimant" },
  },
  duration: { value: 0 },
  school: TRANSMUTATION,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const MESSAGE: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.MESSAGE,
  range: 120,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A short piece of copper wire",
      fr: "Un petit morceau de fil de cuivre",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  school: TRANSMUTATION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const MINOR_ILLUSION: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.MINOR_ILLUSION,
  range: 30,
  area: { distance: 5, type: ShapeName.CUBE },
  components: {
    values: [SpellComponent.SOMMATIC, SpellComponent.MATERIAL],
    material: {
      en: "A bit of fleece",
      fr: "Un peu de toison",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  school: ILLUSION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const POISON_SPRAY: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.POISON_SPRAY,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  damage: { type: DamageType.POISON, value: { amount: 1, dieValue: 12 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 12 },
    },
  ],
};

export const PRESTIGITATION: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.PRESTIGITATION,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  school: TRANSMUTATION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const PRODUCE_FLAME: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.PRODUCE_FLAME,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  school: CONJURATION,
  attackRoll: true,
  available: [ClassName.DRUID],
  damage: { type: DamageType.FIRE, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const RAY_OF_FROST: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.RAY_OF_FROST,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: EVOCATION,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  damage: { type: DamageType.COLD, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const RESISTANCE: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.RESISTANCE,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: { en: "A miniature cloak", fr: "Une cape miniature" },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.ARTIFICER],
};

export const SACRED_FLAME: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.SACRED_FLAME,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: EVOCATION,
  save: Ability.DEXTERITY,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.RADIANT, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const SHILLELAGH: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.SHILLELAGH,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Mistletoe, a shamrock leaf, and a club or quarterstaff",
      fr: "Du gui, une feuille de trèfle et une massue ou un bâton",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  school: TRANSMUTATION,
  attackRoll: true,
  available: [ClassName.DRUID],
};

export const SHOCKING_GRASP: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.SHOCKING_GRASP,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: EVOCATION,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  damage: { type: DamageType.LIGHTNING, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const SPARE_THE_DYING: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.SPARE_THE_DYING,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  school: NECROMANCY,
  available: [ClassName.CLERIC, ClassName.ARTIFICER],
};

export const THAUMATURGY: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.THAUMATURGY,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  school: TRANSMUTATION,
  available: [ClassName.CLERIC],
};

export const THORN_WHIP: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.THORN_WHIP,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "The stem o f a plant with thorns",
      fr: "La tige d'une plante avec des épines",
    },
  },
  duration: { value: 0 },
  school: TRANSMUTATION,
  attackRoll: true,
  available: [ClassName.DRUID, ClassName.ARTIFICER],
  damage: { type: DamageType.PIERCING, value: { amount: 1, dieValue: 6 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const TRUE_STRIKE: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.TRUE_STRIKE,
  range: 30,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: true,
  school: DIVINATION,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const VICIOUS_MOCKERY: Spell = {
  ...BASIC_CANTRIP,
  name: SpellName.VICIOUS_MOCKERY,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  available: [ClassName.BARD],
  damage: { type: DamageType.PSYCHIC, value: { amount: 1, dieValue: 4 } },
  scaling: [
    {
      by: "characterLevel",
      kind: "damage",
      startAt: 5,
      every: 6,
      increaseBy: { amount: 1, dieValue: 4 },
    },
  ],
};

export const CANTRIPS_2014: Spell[] = [
  ACID_SPLASH,
  BLADE_WARD,
  CHILL_TOUCH,
  DANCING_LIGHTS,
  DRUIDCRAFT,
  ELDRITCH_BLAST,
  FIRE_BOLT,
  FRIENDS,
  GUIDANCE,
  LIGHT,
  MAGE_HAND,
  MENDING,
  MESSAGE,
  MINOR_ILLUSION,
  POISON_SPRAY,
  PRESTIGITATION,
  PRODUCE_FLAME,
  RAY_OF_FROST,
  RESISTANCE,
  SACRED_FLAME,
  SHILLELAGH,
  SHOCKING_GRASP,
  SPARE_THE_DYING,
  THAUMATURGY,
  THORN_WHIP,
  TRUE_STRIKE,
  VICIOUS_MOCKERY,
];
