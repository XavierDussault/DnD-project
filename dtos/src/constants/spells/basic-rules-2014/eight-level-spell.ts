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
  ENCHANTMENT,
  EVOCATION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";
import { SpellName } from "./spell-name";

export const ANIMAL_SHAPES: Spell = {
  name: SpellName.ANIMAL_SHAPES,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const ANTIMAGIC_FIELD: Spell = {
  name: SpellName.ANTIMAGIC_FIELD,
  level: 8,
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
      en: "A pinch of powdered iron or iron filings",
      fr: "Une pincée de poudre de fer ou de limaille de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.WIZARD],
};

export const ANTIPATHY_SYMPATHY: Spell = {
  name: SpellName.ANTIPATHY_SYMPATHY,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 60,
  area: { distance: 200, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Either a lump of alum soaked in vinegar for the antipathy effect or a drop of honey for the sympathy effect",
      fr: "Soit un morceau d'alun trempé dans du vinaigre pour l'effet d'antipathie, soit une goutte de miel pour l'effet de sympathie",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
};

export const CLONE: Spell = {
  name: SpellName.CLONE,
  level: 8,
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
      en: "A diamond worth at least 1000GP that is to be cloned, which the spell consumes, and a vessel worth at least 2000GP that has a sealable lid and is large enough to hold the creature being cloned, such as a huge urn, coffin, mud- filled cyst in the ground, or crystal container filled with salt water",
      fr: "Un diamant d'une valeur d'au moins 1000GP qui doit être cloné, que le sort consomme, et un récipient d'une valeur d'au moins 2000GP qui a un couvercle scellable et est suffisamment grand pour contenir la créature clonée, comme une énorme urne, un cercueil, un kyste rempli de boue dans le sol ou un récipient en cristal rempli d'eau salée",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const CONTROL_WEATHER: Spell = {
  name: SpellName.CONTROL_WEATHER,
  level: 8,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -1,
  area: { distance: 26400, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense and bits of earth and wood mixed in water",
      fr: "Brûler de l'encens et des morceaux de terre et de bois mélangés à de l'eau",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.WIZARD],
};

export const DEMIPLANE: Spell = {
  name: SpellName.DEMIPLANE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
};

export const DOMINATE_MONSTER: Spell = {
  name: SpellName.DOMINATE_MONSTER,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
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
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 9,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const EARTHQUAKE: Spell = {
  name: SpellName.EARTHQUAKE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 500,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of dirt, a piece of rock, and a lump of clay",
      fr: "Une pincée de terre, un morceau de roche et un morceau d'argile",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.SORCERER],
  extraDamage: {
    type: DamageType.BLUDGEONING,
    value: { amount: 5, dieValue: 6 },
  },
};

export const FEEBLEMIND: Spell = {
  name: SpellName.FEEBLEMIND,
  level: 8,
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
      en: "A handful of clay, crystal, glass, or mineral spheres",
      fr: "Une poignée de sphères d'argile, de cristal, de verre ou de minéraux",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.INTELLIGENCE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  damage: { type: DamageType.PSYCHIC, value: { amount: 4, dieValue: 6 } },
};

export const GLIBNESS: Spell = {
  name: SpellName.GLIBNESS,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK],
};

export const HOLY_AURA: Spell = {
  name: SpellName.HOLY_AURA,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny reliquary worth at least 1000GP containing a sacred relic, such as a scrap of cloth from a saint's robe or a piece of parchment from a religious text",
      fr: "Un petit reliquaire valant au moins 1000GP contenant une relique sacrée, comme un morceau de tissu de la robe d'un saint ou un morceau de parchemin d'un texte religieux",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const INCENDIARY_CLOUD: Spell = {
  name: SpellName.INCENDIARY_CLOUD,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 10, dieValue: 8 } },
};

export const MAZE: Spell = {
  name: SpellName.MAZE,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const MIND_BLANK: Spell = {
  name: SpellName.MIND_BLANK,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const POWER_WORD_STUN: Spell = {
  name: SpellName.POWER_WORD_STUN,
  level: 8,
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

export const SUNBURST: Spell = {
  name: SpellName.SUNBURST,
  level: 8,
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
      en: "Fire and a piece of sunstone",
      fr: "Du feu et un morceau de pierre solaire",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.RADIANT, value: { amount: 12, dieValue: 6 } },
};

export const TELEPATHY: Spell = {
  name: SpellName.TELEPATHY,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -3,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pair of linked silver rings",
      fr: "Une paire d'anneaux en argent liés",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const TSUNAMI: Spell = {
  name: SpellName.TSUNAMI,
  level: 8,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -2,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 6, unit: TimeUnit.ROUND },
  concentration: true,
  school: CONJURATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  damage: { type: DamageType.BLUDGEONING, value: { amount: 6, dieValue: 10 } },
  extraDamage: {
    type: DamageType.BLUDGEONING,
    value: { amount: 5, dieValue: 10 },
  },
};

export const EIGTH_LEVEL_SPELLS_2014: Spell[] = [
  ANIMAL_SHAPES,
  ANTIMAGIC_FIELD,
  ANTIPATHY_SYMPATHY,
  CLONE,
  CONTROL_WEATHER,
  DEMIPLANE,
  DOMINATE_MONSTER,
  EARTHQUAKE,
  FEEBLEMIND,
  GLIBNESS,
  HOLY_AURA,
  INCENDIARY_CLOUD,
  MAZE,
  MIND_BLANK,
  POWER_WORD_STUN,
  SUNBURST,
  TELEPATHY,
  TSUNAMI,
];
