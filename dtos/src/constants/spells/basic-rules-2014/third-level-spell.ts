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
  EVOCATION,
  ILLUSION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";

export const ANIMATE_DEAD: Spell = {
  name: SpellName.ANIMATE_DEAD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of blood, a piece of flesh, and a pinch of bone dust",
      fr: "Une goutte de sang, un morceau de chair et une pincée de poussière d'os",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD],
  baseCount: 1,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 4, every: 1, increaseBy: 2 },
  ],
};

export const AURA_OF_VITALITY: Spell = {
  name: SpellName.AURA_OF_VITALITY,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.PALADIN],
};

export const BEACON_OF_HOPE: Spell = {
  name: SpellName.BEACON_OF_HOPE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const BESTOW_CURSE: Spell = {
  name: SpellName.BESTOW_CURSE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.WIZARD],
  extraDamage: { type: DamageType.NECROTIC, value: { amount: 1, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 4,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const BLINDING_SMITE: Spell = {
  name: SpellName.BLINDING_SMITE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { type: DamageType.RADIANT, value: { amount: 3, dieValue: 8 } },
};

export const BLINK: Spell = {
  name: SpellName.BLINK,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const CALL_LIGHTNING: Spell = {
  name: SpellName.CALL_LIGHTNING,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 60, type: ShapeName.CYLINDER },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  damage: { type: DamageType.LIGHTNING, value: { amount: 3, dieValue: 10 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const CLAIRVOYANCE: Spell = {
  name: SpellName.CLAIRVOYANCE,
  level: 3,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 5280,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A focus worth at least 100gp, either a jeweled horn for hearing or a glass eye for seeing",
      fr: "Un focus d'une valeur d'au moins 100gp, soit une corne sertie de joyaux pour entendre, soit un œil de verre pour voir",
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
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
};

export const CONJURE_ANIMALS: Spell = {
  name: SpellName.CONJURE_ANIMALS,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const CONJURE_BARRAGE: Spell = {
  name: SpellName.CONJURE_BARRAGE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 60, type: ShapeName.CONE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "One piece of ammunition or a thrown weapon",
      fr: "Une munition ou une arme de jet",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  damage: { type: DamageType.NONE, value: { amount: 3, dieValue: 8 } },
};

export const COUNTERSPELL: Spell = {
  name: SpellName.COUNTERSPELL,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.REACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
};

export const CREATE_FOOD_AND_WATER: Spell = {
  name: SpellName.CREATE_FOOD_AND_WATER,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
  available: [ClassName.CLERIC, ClassName.PALADIN, ClassName.ARTIFICER],
};

export const CRUSADERS_MANTLE: Spell = {
  name: SpellName.CRUSADERS_MANTLE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
  damage: { type: DamageType.RADIANT, value: { amount: 1, dieValue: 4 } },
};

export const DAYLIGHT: Spell = {
  name: SpellName.DAYLIGHT,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 60, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.SORCERER,
  ],
};

export const DISPEL_MAGIC: Spell = {
  name: SpellName.DISPEL_MAGIC,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.ARTIFICER,
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const ELEMENTAL_WEAPON: Spell = {
  name: SpellName.ELEMENTAL_WEAPON,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
  available: [
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
  extraDamage: { type: DamageType.NONE, value: { amount: 1, dieValue: 4 } },
};

export const FEAR: Spell = {
  name: SpellName.FEAR,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: {
    distance: 30,
    type: ShapeName.CONE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A white feather or the heart of a hen",
      fr: "Une plume blanche ou le cœur d'une poule",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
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

export const FEIGN_DEATH: Spell = {
  name: SpellName.FEIGN_DEATH,
  level: 3,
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
      en: "A pinch of graveyard dirt",
      fr: "Une pincée de terre de cimetière",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
  ],
};

export const FIREBALL: Spell = {
  name: SpellName.FIREBALL,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: {
    distance: 20,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny ball of bat guano and sulfur",
      fr: "Une petite boule d'excrément de chauve-souris et de soufre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 8, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const FLY: Spell = {
  name: SpellName.FLY,
  level: 3,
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
      en: "A wing feather from any bird",
      fr: "Une plume d'aile de n'importe quel oiseau",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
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
  baseCount: 1,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 4, every: 1, increaseBy: 1 },
  ],
};

export const GASEOUS_FORM: Spell = {
  name: SpellName.GASEOUS_FORM,
  level: 3,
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
      en: "A bit of gauze and a wisp of smoke",
      fr: "Un peu de gaze et un filet de fumée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
};

export const GLYPH_OF_WARDING: Spell = {
  name: SpellName.GLYPH_OF_WARDING,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Incense and powdered diamond worth at least 200gp, which the spell consumes",
      fr: "Encens et poudre de diamant d'une valeur d'au moins 200gp, que le sort consomme",
    },
  },
  duration: { value: -2 },
  concentration: false,
  school: ABJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  damage: { type: DamageType.NONE, value: { amount: 5, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const HASTE: Spell = {
  name: SpellName.HASTE,
  level: 3,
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
      en: "A shaving of licorice root",
      fr: "Un copeau de racine de réglisse",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const HUNGER_OF_HADAR: Spell = {
  name: SpellName.HUNGER_OF_HADAR,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pickled octopus tentacle",
      fr: "Un tentacule de poulpe mariné",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK],
  damage: { type: DamageType.COLD, value: { amount: 2, dieValue: 6 } },
  extraDamage: { type: DamageType.ACID, value: { amount: 2, dieValue: 6 } },
};

export const HYPNOTIC_PATTERN: Spell = {
  name: SpellName.HYPNOTIC_PATTERN,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 30, type: ShapeName.CUBE },
  components: {
    values: [SpellComponent.SOMMATIC, SpellComponent.MATERIAL],
    material: {
      en: "A glowing stick of incense or a crystal vial filled with phosphorescent material",
      fr: "Un bâton d'encens lumineux ou une fiole en cristal remplie de matière phosphorescente",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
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

export const LEOMUNDS_TINY_HUT: Spell = {
  name: SpellName.LEOMUNDS_TINY_HUT,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A crystal bead",
      fr: "Une perle de cristal",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const LIGHTNING_ARROW: Spell = {
  name: SpellName.LIGHTNING_ARROW,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  damage: { type: DamageType.LIGHTNING, value: { amount: 4, dieValue: 8 } },
  extraDamage: {
    type: DamageType.LIGHTNING,
    value: { amount: 2, dieValue: 8 },
  },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const LIGHTNING_BOLT: Spell = {
  name: SpellName.LIGHTNING_BOLT,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 100, type: ShapeName.LINE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fur and a rod of amber, crystal, or glass",
      fr: "Un peu de fourrure et une tige d'ambre, de cristal ou de verre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.LIGHTNING, value: { amount: 8, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const MAGIC_CIRCLE: Spell = {
  name: SpellName.MAGIC_CIRCLE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  area: { distance: 10, type: ShapeName.CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Holy water or powdered silver and iron worth at least 100gp, which the spell consumes",
      fr: "De l'eau bénite ou de la poudre d'argent et de fer d'une valeur d'au moins 100gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 4,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const MAJOR_IMAGE: Spell = {
  name: SpellName.MAJOR_IMAGE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 20, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fleece",
      fr: "Un peu de toison",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 4,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const MASS_HEALING_WORD: Spell = {
  name: SpellName.MASS_HEALING_WORD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.HEALING, value: { amount: 1, dieValue: 4 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 4 },
    },
  ],
  addModifier: true,
};

export const MELD_INTO_STONE: Spell = {
  name: SpellName.MELD_INTO_STONE,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
};

export const NONDETECTION: Spell = {
  name: SpellName.NONDETECTION,
  level: 3,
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
      en: "A pinch of diamond dust worth 25gp sprinkled over the target, which the spell consumes",
      fr: "Une pincée de poussière de diamant d'une valeur de 25gp saupoudrée sur la cible, que le sort consomme",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.RANGER, ClassName.WIZARD],
};

export const PHANTOM_STEED: Spell = {
  name: SpellName.PHANTOM_STEED,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const PLANT_GROWTH: Spell = {
  name: SpellName.PLANT_GROWTH,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.SPECIAL },
  ritual: false,
  range: 150,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
};

export const PROTECTION_FROM_ENERGY: Spell = {
  name: SpellName.PROTECTION_FROM_ENERGY,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const REMOVE_CURSE: Spell = {
  name: SpellName.REMOVE_CURSE,
  level: 3,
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
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const REVIVIFY: Spell = {
  name: SpellName.REVIVIFY,
  level: 3,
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
      en: "Diamonds worth 300gp, which the spell consumes",
      fr: "Des diamants d'une valeur de 300gp, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN, ClassName.ARTIFICER],
};

export const SENDING: Spell = {
  name: SpellName.SENDING,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -2,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A short piece of fine copper wire",
      fr: "Un petit morceau de fil de cuivre fin",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.WIZARD],
};

export const SLEET_STORM: Spell = {
  name: SpellName.SLEET_STORM,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 40, type: ShapeName.CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of dust and a few drops of water",
      fr: "Une pincée de poussière et quelques gouttes d'eau",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
};

export const SLOW: Spell = {
  name: SpellName.SLOW,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 40, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of molasses",
      fr: "Une goutte de mélasse",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const SPEAK_WITH_DEAD: Spell = {
  name: SpellName.SPEAK_WITH_DEAD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense",
      fr: "De l'encens qui brûle",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC],
};

export const SPEAK_WITH_PLANTS: Spell = {
  name: SpellName.SPEAK_WITH_PLANTS,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
};

export const SPIRIT_GUARDIANS: Spell = {
  name: SpellName.SPIRIT_GUARDIANS,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: {
    distance: 15,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A holy symbol",
      fr: "Un symbole sacré",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.NONE, value: { amount: 3, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const STINKING_CLOUD: Spell = {
  name: SpellName.STINKING_CLOUD,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  area: {
    distance: 20,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A rotten egg or several skunk cabbage leaves",
      fr: "Un œuf pourri ou plusieurs feuilles de chou puant",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const TONGUES: Spell = {
  name: SpellName.TONGUES,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A small clay model of a ziggurat",
      fr: "Un petit modèle en argile d'une ziggourat",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const VAMPIRIC_TOUCH: Spell = {
  name: SpellName.VAMPIRIC_TOUCH,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
  damage: { type: DamageType.NECROTIC, value: { amount: 3, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 4,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const WATER_BREATING: Spell = {
  name: SpellName.WATER_BREATING,
  level: 3,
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
      en: "A short reed or piece of straw",
      fr: "Un roseau court ou un morceau de paille",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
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

export const WATER_WALK: Spell = {
  name: SpellName.WATER_WALK,
  level: 3,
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
      en: "A piece of cork",
      fr: "Un morceau de liège",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.ARTIFICER,
  ],
};

export const WIND_WALL: Spell = {
  name: SpellName.WIND_WALL,
  level: 3,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny fan and a feather of exotic origin",
      fr: "Un petit éventail et une plume d'origine exotique",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  damage: { type: DamageType.BLUDGEONING, value: { amount: 3, dieValue: 8 } },
};

export const THIRD_LEVEL_SPELLS_2014: Spell[] = [
  ANIMATE_DEAD,
  AURA_OF_VITALITY,
  BEACON_OF_HOPE,
  BESTOW_CURSE,
  BLINDING_SMITE,
  BLINK,
  CALL_LIGHTNING,
  CLAIRVOYANCE,
  CONJURE_ANIMALS,
  CONJURE_BARRAGE,
  COUNTERSPELL,
  CREATE_FOOD_AND_WATER,
  CRUSADERS_MANTLE,
  DAYLIGHT,
  DISPEL_MAGIC,
  ELEMENTAL_WEAPON,
  FEAR,
  FEIGN_DEATH,
  FIREBALL,
  FLY,
  GASEOUS_FORM,
  GLYPH_OF_WARDING,
  HASTE,
  HUNGER_OF_HADAR,
  HYPNOTIC_PATTERN,
  LEOMUNDS_TINY_HUT,
  LIGHTNING_ARROW,
  LIGHTNING_BOLT,
  MAGIC_CIRCLE,
  MAJOR_IMAGE,
  MASS_HEALING_WORD,
  MELD_INTO_STONE,
  NONDETECTION,
  PHANTOM_STEED,
  PLANT_GROWTH,
  PROTECTION_FROM_ENERGY,
  REMOVE_CURSE,
  REVIVIFY,
  SENDING,
  SLEET_STORM,
  SLOW,
  SPEAK_WITH_DEAD,
  SPEAK_WITH_PLANTS,
  SPIRIT_GUARDIANS,
  STINKING_CLOUD,
  TONGUES,
  VAMPIRIC_TOUCH,
  WATER_BREATING,
  WATER_WALK,
  WIND_WALL,
];
