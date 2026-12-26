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

export const ASTRAL_PROJECTION: Spell = {
  name: SpellName.ASTRAL_PROJECTION,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "For each creature you affect with this spell, you must provide one jacinth worth at least 1000GP and one ornately carved bar of silver worth at least 100GP, all of which the spell consumes",
      fr: "Pour chaque créature que vous affectez avec ce sort, vous devez fournir une jacinthe d'une valeur d'au moins 1000GP et une barre d'argent sculptée d'une valeur d'au moins 100GP, le tout consommé par le sort.",
    },
  },
  duration: { value: -3 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WARLOCK, ClassName.WIZARD],
};

export const FORESIGHT: Spell = {
  name: SpellName.FORESIGHT,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A hummingbird feather",
      fr: "Une plume de colibri",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const GATE: Spell = {
  name: SpellName.GATE,
  level: 9,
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
      en: "A diamond worth at least 5000GP",
      fr: "Un diamant d'une valeur d'au moins 5000GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.SORCERER, ClassName.WIZARD],
};

export const IMPRISONMENT: Spell = {
  name: SpellName.IMPRISONMENT,
  level: 9,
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
      en: "A vellum depiction or a carved statuette in the likeness of the target, and a special component that varies according to the version of the spell you choose, worth at least 500GP per Hit Die of the target",
      fr: "Une représentation sur vélin ou une statuette sculptée à l'image de la cible, et un composant spécial qui varie selon la version du sort que vous choisissez, d'une valeur d'au moins 500GP par dé de vie de la cible",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ABJURATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
};

export const MASS_HEAL: Spell = {
  name: SpellName.MASS_HEAL,
  level: 9,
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
  available: [ClassName.CLERIC],
  damage: { type: DamageType.HEALING, value: 700 },
};

export const METEOR_SWARM: Spell = {
  name: SpellName.METEOR_SWARM,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 5280,
  area: { distance: 0, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 20, dieValue: 6 } },
  extraDamage: {
    type: DamageType.BLUDGEONING,
    value: { amount: 20, dieValue: 6 },
  },
};

export const POWER_WORD_HEAL: Spell = {
  name: SpellName.POWER_WORD_HEAL,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD],
};

export const POWER_WORD_KILL: Spell = {
  name: SpellName.POWER_WORD_KILL,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const PRISMATIC_WALL: Spell = {
  name: SpellName.PRISMATIC_WALL,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ABJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const SHAPECHANGE: Spell = {
  name: SpellName.SHAPECHANGE,
  level: 9,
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
      en: "A jade circlet worth at least 1500GP, which you must place on your head before you cast the spell",
      fr: "Un cercle de jade d'une valeur d'au moins 1500GP, que vous devez placer sur votre tête avant de lancer le sort",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
};

export const STORM_OF_VENGENCE: Spell = {
  name: SpellName.STORM_OF_VENGENCE,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -2,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const TIME_STOP: Spell = {
  name: SpellName.TIME_STOP,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const TRUE_POLYMORPH: Spell = {
  name: SpellName.TRUE_POLYMORPH,
  level: 9,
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
      en: "A drop of mercury, a dollop of gum arabic, and a wisp of smoke",
      fr: "Une goutte de mercure, une noisette de gomme arabique et un filet de fumée",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK, ClassName.WIZARD],
};

export const TRUE_RESURECTION: Spell = {
  name: SpellName.TRUE_RESURECTION,
  level: 9,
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
      en: "A sprinkle of holy water and diamonds worth at least 25000GP, which the spell consumes",
      fr: "Une pincée d'eau bénite et des diamants d'une valeur d'au moins 25000GP, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
};

export const WEIRD: Spell = {
  name: SpellName.WEIRD,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 30, type: ShapeName.SPHERE },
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
};

export const WISH: Spell = {
  name: SpellName.WISH,
  level: 9,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const NINTH_LEVEL_SPELLS_2014: Spell[] = [
  ASTRAL_PROJECTION,
  FORESIGHT,
  GATE,
  IMPRISONMENT,
  MASS_HEAL,
  METEOR_SWARM,
  POWER_WORD_HEAL,
  POWER_WORD_KILL,
  PRISMATIC_WALL,
  SHAPECHANGE,
  STORM_OF_VENGENCE,
  TIME_STOP,
  TRUE_POLYMORPH,
  TRUE_RESURECTION,
  WEIRD,
  WISH,
];
