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
import { SpellName } from "./spell-name";

export const ARCANE_GATE: Spell = {
  name: SpellName.ARCANE_GATE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 500,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
};

export const BLADE_BARRIER: Spell = {
  name: SpellName.BLADE_BARRIER,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.SLASHING, value: { amount: 6, dieValue: 10 } },
};

export const CHAIN_LIGHTNING: Spell = {
  name: SpellName.CHAIN_LIGHTNING,
  level: 6,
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
      en: "A bit of fur; a piece of amber, glass, or a crystal rod; and three silver pins",
      fr: "Un peu de fourrure, un morceau d'ambre, de verre ou une tige de cristal et trois épingles en argent",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.LIGHTNING, value: { amount: 10, dieValue: 8 } },
  baseCount: 1,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 7, every: 1, increaseBy: 1 },
  ],
};

export const CIRCLE_OF_DEATH: Spell = {
  name: SpellName.CIRCLE_OF_DEATH,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 60, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "The powder of a crushed black pearl worth at least 500GP",
      fr: "La poudre d'une perle noire écrasée vaut au moins 500GP",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  damage: { type: DamageType.NECROTIC, value: { amount: 8, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 2, dieValue: 6 },
    },
  ],
};

export const CONJURE_FEY: Spell = {
  name: SpellName.CONJURE_FEY,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 90,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WARLOCK],
};

export const CONTINGENCY: Spell = {
  name: SpellName.CONTINGENCY,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A statuette of yourself carved from ivory and decorated with gems worth at least 1,500GP",
      fr: "Une statuette de vous-même sculptée en ivoire et décorée de pierres précieuses d'une valeur d'au moins 1 500GP",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const CREATE_UNDEAD: Spell = {
  name: SpellName.CREATE_UNDEAD,
  level: 6,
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
      en: "One clay pot filled with grave dirt, one clay pot filled with brackish water, and one 150GP black onyx stone for each corpse",
      fr: "Un pot en argile rempli de terre funéraire, un pot en argile rempli d'eau saumâtre et une pierre d'onyx noire de 150sGP pour chaque cadavre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WARLOCK, ClassName.WIZARD],
  baseCount: 3,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 7, every: 1, increaseBy: 1 },
  ],
};

export const DISINTEGRATE: Spell = {
  name: SpellName.DISINTEGRATE,
  level: 6,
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
      en: "A lodestone and a pinch of dust",
      fr: "Une pierre d'aimant et une pincée de poussière",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FORCE, value: { amount: 10, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 3, dieValue: 6 },
    },
  ],
  damageBonus: 40,
};

export const DRAWMJIS_INSTANT_SUMMONS: Spell = {
  name: SpellName.DRAWMJIS_INSTANT_SUMMONS,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sapphire worth 1000GP",
      fr: "Un saphir d'une valeur de 1000GP",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const EYEBITE: Spell = {
  name: SpellName.EYEBITE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: NECROMANCY,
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

export const FIND_THE_PATH: Spell = {
  name: SpellName.FIND_THE_PATH,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A set of divinatory tools--such as bones, ivory sticks, cards, teeth, or carved runes--worth 100 gp and an object from the location you wish to find",
      fr: "Un ensemble d'outils divinatoires (tels que des os, des bâtons d'ivoire, des cartes, des dents ou des runes gravées) d'une valeur de 100GP et un objet de l'endroit que vous souhaitez trouver",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.DRUID],
};

export const FLESH_TO_STONE: Spell = {
  name: SpellName.FLESH_TO_STONE,
  level: 6,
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
      en: "A pinch of lime, water, and earth",
      fr: "Une pincée de lime, d'eau et de terre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
};

export const FORBIDDANCE: Spell = {
  name: SpellName.FORBIDDANCE,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 0,
  area: { distance: 40000, type: ShapeName.SQUARE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A sprinkling of holy water, rare incense, and powdered ruby worth at least 1000GP",
      fr: "Une aspersion d'eau bénite, de l'encens rare et du rubis en poudre d'une valeur d'au moins 1000GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.NONE, value: { amount: 5, dieValue: 10 } },
};

export const GLOBE_OF_INVULNERABILITY: Spell = {
  name: SpellName.GLOBE_OF_INVULNERABILITY,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A glass or crystal bead that shatters when the spell ends",
      fr: "Une perle de verre ou de cristal qui se brise lorsque le sort se termine",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const GUARDS_AND_WARDS: Spell = {
  name: SpellName.GUARDS_AND_WARDS,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  area: { distance: 2500, type: ShapeName.SQUARE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense, a small measure of brimstone and oil, a knotted string, a small amount of monster blood, and a small silver rod worth at least 10GP",
      fr: "De l'encens brûlant, une petite mesure de soufre et d'huile, une ficelle nouée, une petite quantité de sang de monstre et une petite tige d'argent d'une valeur d'au moins 10GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const HARM: Spell = {
  name: SpellName.HARM,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.NECROTIC, value: { amount: 14, dieValue: 6 } },
};

export const HEAL: Spell = {
  name: SpellName.HEAL,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
  damage: { type: DamageType.HEALING, value: 70 },
  scaling: [
    { by: "spellSlot", kind: "damage", startAt: 7, every: 1, increaseBy: 10 },
  ],
};

export const HEROES_FEAST: Spell = {
  name: SpellName.HEROES_FEAST,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A gem-encrusted bowl worth at least 1000GP, which the spell consumes",
      fr: "Un bol incrusté de pierres précieuses d'une valeur d'au moins 1000GP, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
};

export const MAGIC_JAR: Spell = {
  name: SpellName.MAGIC_JAR,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A gem, crystal, reliquary, or some other ornamental container worth at least 500GP",
      fr: "Une gemme, un cristal, un reliquaire ou tout autre récipient ornemental valant au moins 500GP",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const MASS_SUGGESTION: Spell = {
  name: SpellName.MASS_SUGGESTION,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A snake's tongue and either a bit of honeycomb or a drop of sweet oil",
      fr: "Une langue de serpent et soit un peu de nid d'abeille, soit une goutte d'huile douce",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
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
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 7,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const MOVE_EARTH: Spell = {
  name: SpellName.MOVE_EARTH,
  level: 6,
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
      en: "An iron blade and a small bag containing a mixture of soils--clay, loam, and sand",
      fr: "Une lame de fer et un petit sac contenant un mélange de sols : argile, limon et sable",
    },
  },
  duration: { value: 2, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
};

export const OTILUKES_FREEZING_SPHERE: Spell = {
  name: SpellName.OTILUKES_FREEZING_SPHERE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  area: { distance: 60, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small crystal sphere",
      fr: "Une petite sphère de cristal",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.COLD, value: { amount: 10, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const OTTOS_IRRESTIBLE_DANCE: Spell = {
  name: SpellName.OTTOS_IRRESTIBLE_DANCE,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const PLANAR_ALLY: Spell = {
  name: SpellName.PLANAR_ALLY,
  level: 6,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const PROGRAMMED_ILLUSION: Spell = {
  name: SpellName.PROGRAMMED_ILLUSION,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 30, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of fleece and jade dust worth at least 25GP",
      fr: "Un peu de toison et de poussière de jade d'une valeur d'au moins 25GP",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const SUNBEAM: Spell = {
  name: SpellName.SUNBEAM,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 60, type: ShapeName.LINE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A magnifying glass",
      fr: "Une loupe",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.RADIANT, value: { amount: 6, dieValue: 8 } },
};

export const TRANSPORT_VIA_PLANTS: Spell = {
  name: SpellName.TRANSPORT_VIA_PLANTS,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const TRUE_SEEING: Spell = {
  name: SpellName.TRUE_SEEING,
  level: 6,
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
      en: "An ointment for the eyes that costs 25GP; is made from mushroom powder, saffron, and fat; and is consumed by the spell",
      fr: "Une pommade pour les yeux qui coûte 25GP ; elle est fabriquée à partir de poudre de champignon, de safran et de graisse ; et est consommée par le sort",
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

export const WALL_OF_ICE: Spell = {
  name: SpellName.WALL_OF_ICE,
  level: 6,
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
      en: "A small piece of quartz",
      fr: "Un petit morceau de quartz",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.COLD, value: { amount: 10, dieValue: 6 } },
  extraDamage: { type: DamageType.COLD, value: { amount: 5, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 2, dieValue: 6 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const WALL_OF_THORNS: Spell = {
  name: SpellName.WALL_OF_THORNS,
  level: 6,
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
      en: "A handful of thorns",
      fr: "Une poignée d'épines",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  damage: { type: DamageType.PIERCING, value: { amount: 7, dieValue: 8 } },
  extraDamage: { type: DamageType.SLASHING, value: { amount: 7, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 7,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const WIND_WALK: Spell = {
  name: SpellName.WIND_WALK,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Feu et eau bénite",
      fr: "Du feu et eau bénite",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const WORD_OF_RECALL: Spell = {
  name: SpellName.WORD_OF_RECALL,
  level: 6,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 5,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const SIXTH_LEVEL_SPELLS_2014: Spell[] = [
  ARCANE_GATE,
  BLADE_BARRIER,
  CHAIN_LIGHTNING,
  CIRCLE_OF_DEATH,
  CONJURE_FEY,
  CONTINGENCY,
  CREATE_UNDEAD,
  DISINTEGRATE,
  DRAWMJIS_INSTANT_SUMMONS,
  EYEBITE,
  FIND_THE_PATH,
  FLESH_TO_STONE,
  FORBIDDANCE,
  GLOBE_OF_INVULNERABILITY,
  GUARDS_AND_WARDS,
  HARM,
  HEAL,
  HEROES_FEAST,
  MAGIC_JAR,
  MASS_SUGGESTION,
  MOVE_EARTH,
  OTILUKES_FREEZING_SPHERE,
  OTTOS_IRRESTIBLE_DANCE,
  PLANAR_ALLY,
  PROGRAMMED_ILLUSION,
  SUNBEAM,
  TRANSPORT_VIA_PLANTS,
  TRUE_SEEING,
  WALL_OF_ICE,
  WALL_OF_THORNS,
  WIND_WALK,
  WORD_OF_RECALL,
];
