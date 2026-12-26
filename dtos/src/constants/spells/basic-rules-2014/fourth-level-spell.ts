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

export const ARCANE_EYE: Spell = {
  name: SpellName.ARCANE_EYE,
  level: 4,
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
      en: "A bit of bat fur",
      fr: "Un peu de fourrure de chauve-souris",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
};

export const AURA_OF_LIFE: Spell = {
  name: SpellName.AURA_OF_LIFE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
};

export const AURA_OF_PURITY: Spell = {
  name: SpellName.AURA_OF_PURITY,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
};

export const BANISHMENT: Spell = {
  name: SpellName.BANISHMENT,
  level: 4,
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
      en: "An item distasteful to the target",
      fr: "Un article déplaisant pour la cible",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.ARTIFICER,
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 5,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const BLIGHT: Spell = {
  name: SpellName.BLIGHT,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  damage: { value: { amount: 8, dieValue: 8 }, type: DamageType.NECROTIC },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 5,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const COMPULSION: Spell = {
  name: SpellName.COMPULSION,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD],
};

export const CONFUSION: Spell = {
  name: SpellName.CONFUSION,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Three nut shells",
      fr: "Trois coquilles de noix",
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
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
  scaling: [
    {
      by: "spellSlot",
      kind: "area",
      startAt: 5,
      every: 1,
      increaseBy: 5,
    },
  ],
};

export const CONJURE_MINOR_ELEMENTALS: Spell = {
  name: SpellName.CONJURE_MINOR_ELEMENTALS,
  level: 4,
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
  available: [ClassName.DRUID, ClassName.WIZARD],
};

export const CONJURE_WOODLAND_BEINGS: Spell = {
  name: SpellName.CONJURE_WOODLAND_BEINGS,
  level: 4,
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
      en: "One holly berry per creature summoned",
      fr: "Une baie de houx par créature invoquée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const CONTROL_WATER: Spell = {
  name: SpellName.CONTROL_WATER,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of water and a pinch of dust",
      fr: "Une goutte d'eau et une pincée de poussière",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.WIZARD],
};

export const DEATH_WARD: Spell = {
  name: SpellName.DEATH_WARD,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
};

export const DIMENSION_DOOR: Spell = {
  name: SpellName.DIMENSION_DOOR,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 500,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const DIVINATION_SPELL: Spell = {
  name: SpellName.DIVINATION,
  level: 4,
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
      en: "Incense and a sacrificial offering appropriate to your religion, together worth at least 25gp, which the spell consumes",
      fr: "De l'encens et une offrande sacrificielle adaptée à votre religion, valant ensemble au moins 25gp, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const DOMINATE_BEAST: Spell = {
  name: SpellName.DOMINATE_BEAST,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 5,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const EVARDS_BLACK_TENTACLES: Spell = {
  name: SpellName.EVARDS_BLACK_TENTACLES,
  level: 4,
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
      en: "A piece of tentacle from a giant octopus or a giant squid",
      fr: "Un morceau de tentacule d'une pieuvre géante ou d'un calmar géant",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  damage: {
    type: DamageType.BLUDGEONING,
    value: { amount: 3, dieValue: 6 },
  },
};

export const FABRICATE: Spell = {
  name: SpellName.FABRICATE,
  level: 4,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 120,
  area: { distance: 0, type: ShapeName.CUBE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
};

export const FIRE_SHIELD: Spell = {
  name: SpellName.FIRE_SHIELD,
  level: 4,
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
      en: "A bit of phosphorus or a firefly",
      fr: "Un peu de phosphore ou une luciole",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  extraDamage: { type: DamageType.NONE, value: { amount: 2, dieValue: 8 } },
};

export const FREEDOM_OF_MOVEMENT: Spell = {
  name: SpellName.FREEDOM_OF_MOVEMENT,
  level: 4,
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
      en: "A leather strap, bound around the arm or a similar appendage",
      fr: "Une lanière de cuir, attachée autour du bras ou d'un appendice similaire",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
};

export const GIANT_INSECT: Spell = {
  name: SpellName.GIANT_INSECT,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const GRASPING_VINE: Spell = {
  name: SpellName.GRASPING_VINE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const GREATER_INVISIBILITY: Spell = {
  name: SpellName.GREATER_INVISIBILITY,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const GUARDIAN_OF_FAITH: Spell = {
  name: SpellName.GUARDIAN_OF_FAITH,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.RADIANT, value: 20 },
};

export const HALLUCINATORY_TERRAIN: Spell = {
  name: SpellName.HALLUCINATORY_TERRAIN,
  level: 4,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 300,
  area: { distance: 150, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A stone, a twig, and a bit of green plant",
      fr: "Une pierre, une brindille et un peu de plante verte",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const ICE_STORM: Spell = {
  name: SpellName.ICE_STORM,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  area: { distance: 20, type: ShapeName.CYLINDER },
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
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.BLUDGEONING, value: { amount: 2, dieValue: 8 } },
  extraDamage: { type: DamageType.COLD, value: { amount: 4, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 5,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const LEOMUNDS_SECRET_CHEST: Spell = {
  name: SpellName.LEOMUNDS_SECRET_CHEST,
  level: 4,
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
      en: "An exquisite chest, 3 feet by 2 feet by 2 feet, constructed from rare materials worth at least 5,000 gp, and a Tiny replica made from the same materials worth at least 50 gp",
      fr: "Un coffre exquis, mesurant 3 pieds sur 2 pieds sur 2 pieds, construit à partir de matériaux rares valant au moins 5 000 po, et une réplique minuscule fabriquée à partir des mêmes matériaux valant au moins 50 po",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
};

export const LOCATE_CREATURE: Spell = {
  name: SpellName.LOCATE_CREATURE,
  level: 4,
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
      en: "A bit of fur from a bloodhound",
      fr: "Un peu de fourrure d'un chien de Saint-Hubert",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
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

export const MORDENKAINENS_FAITHFUL_HOUND: Spell = {
  name: SpellName.MORDENKAINENS_FAITHFUL_HOUND,
  level: 4,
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
      en: "A tiny silver whistle, a piece of bone, and a thread",
      fr: "Un petit sifflet en argent, un morceau d'os et un fil",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
  attackRoll: true,
};

export const MORDENKAINENS_PRIVATE_SANCTUM: Spell = {
  name: SpellName.MORDENKAINENS_PRIVATE_SANCTUM,
  level: 4,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 120,
  area: { distance: 0, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A thin sheet of lead, a piece of opaque glass, a wad of cotton or cloth, and powdered chrysolite",
      fr: "Une fine feuille de plomb, un morceau de verre opaque, une boule de coton ou de tissu et de la chrysolite en poudre",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  scaling: [
    { by: "spellSlot", kind: "area", startAt: 5, every: 1, increaseBy: 100 },
  ],
};

export const OTILUKES_RESILIENT_SPHERE: Spell = {
  name: SpellName.OTILUKES_RESILIENT_SPHERE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 0, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A hemispherical piece of clear crystal and a matching hemispherical piece of gum arabic",
      fr: "Un morceau hémisphérique de cristal clair et un morceau hémisphérique assorti de gomme arabique",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const PHANTASMAL_KILLER: Spell = {
  name: SpellName.PHANTASMAL_KILLER,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
  damage: { type: DamageType.PSYCHIC, value: { amount: 4, dieValue: 10 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 5,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const POLYMORPH: Spell = {
  name: SpellName.POLYMORPH,
  level: 4,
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
      en: "A caterpillar cocoon",
      fr: "Un cocon de chenille",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
};

export const STAGGERING_SMITE: Spell = {
  name: SpellName.STAGGERING_SMITE,
  level: 4,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { type: DamageType.PSYCHIC, value: { amount: 4, dieValue: 6 } },
};

export const STONE_SHAPE: Spell = {
  name: SpellName.STONE_SHAPE,
  level: 4,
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
      en: "Soft clay, which must be worked into roughly the desired shape of the stone object",
      fr: "Argile molle, qui doit être travaillée pour obtenir approximativement la forme souhaitée de l'objet en pierre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const STONESKIN: Spell = {
  name: SpellName.STONESKIN,
  level: 4,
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
      en: "Diamond dust worth 100gp, which the spell consumes",
      fr: "Poussière de diamant d'une valeur de 100gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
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

export const WALL_OF_FIRE: Spell = {
  name: SpellName.WALL_OF_FIRE,
  level: 4,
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
      en: "A small piece of phosphorus",
      fr: "Un petit morceau de phosphore",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 5, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 5,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const FOURTH_LEVEL_SPELLS_2014: Spell[] = [
  ARCANE_EYE,
  AURA_OF_LIFE,
  AURA_OF_PURITY,
  BANISHMENT,
  BLIGHT,
  COMPULSION,
  CONFUSION,
  CONJURE_MINOR_ELEMENTALS,
  CONJURE_WOODLAND_BEINGS,
  CONTROL_WATER,
  DEATH_WARD,
  DIMENSION_DOOR,
  DIVINATION_SPELL,
  DOMINATE_BEAST,
  EVARDS_BLACK_TENTACLES,
  FABRICATE,
  FIRE_SHIELD,
  FREEDOM_OF_MOVEMENT,
  GIANT_INSECT,
  GRASPING_VINE,
  GREATER_INVISIBILITY,
  GUARDIAN_OF_FAITH,
  HALLUCINATORY_TERRAIN,
  ICE_STORM,
  LEOMUNDS_SECRET_CHEST,
  LOCATE_CREATURE,
  MORDENKAINENS_FAITHFUL_HOUND,
  MORDENKAINENS_PRIVATE_SANCTUM,
  OTILUKES_RESILIENT_SPHERE,
  PHANTASMAL_KILLER,
  POLYMORPH,
  STAGGERING_SMITE,
  STONE_SHAPE,
  STONESKIN,
  WALL_OF_FIRE,
];
