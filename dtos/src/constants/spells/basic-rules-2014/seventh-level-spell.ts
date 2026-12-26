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
  EVOCATION,
  ILLUSION,
  NECROMANCY,
  TRANSMUTATION,
} from "../school-of-magic";
import { SpellName } from "./spell-name";

export const CONJURE_CELESTIAL: Spell = {
  name: SpellName.CONJURE_CELESTIAL,
  level: 7,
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
  available: [ClassName.CLERIC],
};

export const DELAYED_BLAST_FIREBALL: Spell = {
  name: SpellName.DELAYED_BLAST_FIREBALL,
  level: 7,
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
      en: "A tiny ball of bat guano and sulfur",
      fr: "Une petite boule de guano de chauve-souris et de soufre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.FIRE, value: { amount: 12, dieValue: 6 } },
  extraDamage: { type: DamageType.FIRE, value: { amount: 1, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 8,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const DIVINE_WORD: Spell = {
  name: SpellName.DIVINE_WORD,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const ETHEREALNESS: Spell = {
  name: SpellName.ETHEREALNESS,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  baseCount: 1,
  scaling: [
    { by: "spellSlot", kind: "targets", startAt: 8, every: 1, increaseBy: 3 },
  ],
};

export const FINGER_OF_DEATH: Spell = {
  name: SpellName.FINGER_OF_DEATH,
  level: 7,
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
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  damage: { type: DamageType.NECROTIC, value: { amount: 7, dieValue: 8 } },
  damageBonus: 30,
};

export const FIRE_STORM: Spell = {
  name: SpellName.FIRE_STORM,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 150,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.SORCERER],
  damage: { type: DamageType.FIRE, value: { amount: 7, dieValue: 10 } },
};

export const FORCECAGE: Spell = {
  name: SpellName.FORCECAGE,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 100,
  area: { distance: 0, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Ruby dust worth 1500GP",
      fr: "Poussière de rubis d'une valeur de 1500GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: EVOCATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK, ClassName.WIZARD],
};

export const MIRAGE_ARCANE: Spell = {
  name: SpellName.MIRAGE_ARCANE,
  level: 7,
  castingTime: { value: 10, unit: TimeUnit.MINUTE },
  ritual: false,
  range: -2,
  area: { distance: 5280, type: ShapeName.SQUARE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.WIZARD],
};

export const MORDENKAINENS_MAGNIFICIENT_MANSION: Spell = {
  name: SpellName.MORDENKAINENS_MAGNIFICIENT_MANSION,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 300,
  area: { distance: 0, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A miniature portal carved from ivory, a small piece of polished marble, and a tiny silver spoon, each item worth at least 5GP",
      fr: "Un portail miniature sculpté dans de l'ivoire, un petit morceau de marbre poli et une petite cuillère en argent, chaque objet valant au moins 5GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const MORDENKAINENS_SWORD: Spell = {
  name: SpellName.MORDENKAINENS_SWORD,
  level: 7,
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
      en: "A miniature platinum sword with a grip and pommel of copper and zinc, worth 250GP",
      fr: "Une épée miniature en platine avec une poignée et un pommeau en cuivre et en zinc, d'une valeur de 250GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.BARD, ClassName.WIZARD],
  damage: { type: DamageType.FORCE, value: { amount: 3, dieValue: 10 } },
};

export const PLANE_SHIFT: Spell = {
  name: SpellName.PLANE_SHIFT,
  level: 7,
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
      en: "A forked, metal rod worth at least 250GP, attuned to a particular plane of existence",
      fr: "Une tige métallique fourchue d'une valeur d'au moins 250 GP, adaptée à un plan d'existence particulier",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const PRISMATIC_SPRAY: Spell = {
  name: SpellName.PRISMATIC_SPRAY,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  area: { distance: 60, type: ShapeName.CONE },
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
};

export const PROJECT_IMAGE: Spell = {
  name: SpellName.PROJECT_IMAGE,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 2640000,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small replica of you made from materials worth at least 5GP",
      fr: "Une petite réplique de vous réalisée à partir de matériaux valant au moins 5GP",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const REGENERATE: Spell = {
  name: SpellName.REGENERATE,
  level: 7,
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
      en: "A prayer wheel and holy water",
      fr: "Un moulin à prières et de l'eau bénite",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.DRUID],
  damage: { type: DamageType.HEALING, value: { amount: 4, dieValue: 8 } },
  damageBonus: 15,
};

export const RESURRECTION: Spell = {
  name: SpellName.RESURRECTION,
  level: 7,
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
      en: "A diamond worth at least 1000GP, which the spell consumes",
      fr: "Un diamant d'une valeur d'au moins 1000GP, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC],
};

export const REVERSE_GRAVITY: Spell = {
  name: SpellName.REVERSE_GRAVITY,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 100,
  area: { distance: 50, type: ShapeName.CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A lodestone and iron filings",
      fr: "Une pierre d'aimant et de la limaille de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.SORCERER, ClassName.WIZARD],
};

export const SEQUESTER: Spell = {
  name: SpellName.SEQUESTER,
  level: 7,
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
      en: "A powder composed of diamond, emerald, ruby, and sapphire dust worth at least 5000GP, which the spell consumes",
      fr: "Une poudre composée de poussière de diamant, d'émeraude, de rubis et de saphir d'une valeur d'au moins 5000GP, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const SIMULACRUM: Spell = {
  name: SpellName.SIMULACRUM,
  level: 7,
  castingTime: { value: 12, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Snow or ice in quantities sufficient to make a life-size copy of the duplicated creature; some hair, fingernail clippings, or other piece of that creature's body placed inside the snow or ice; and powdered ruby worth 1500GP, sprinkled over the duplicate and consumed by the spell",
      fr: "De la neige ou de la glace en quantité suffisante pour faire une copie grandeur nature de la créature dupliquée ; des cheveux, des coupures d'ongles ou un autre morceau du corps de cette créature placés à l'intérieur de la neige ou de la glace; et du rubis en poudre d'une valeur de 1500GP, saupoudré sur la copie et consommé par le sort",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const SYMBOL: Spell = {
  name: SpellName.SYMBOL,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 0,
  area: { distance: 60, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Mercury, phosphorus, and powdered diamond and opal with a total value of at least 1000GP, which the spell consumes",
      fr: "Mercure, phosphore, poudre de diamant et d'opale d'une valeur totale d'au moins 1000GP, que le sort consomme",
    },
  },
  duration: { value: -2 },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.WIZARD],
};

export const TELEPORT: Spell = {
  name: SpellName.TELEPORT,
  level: 7,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const SEVENTH_LEVEL_SPELLS_2014: Spell[] = [
  CONJURE_CELESTIAL,
  DELAYED_BLAST_FIREBALL,
  DIVINE_WORD,
  ETHEREALNESS,
  FINGER_OF_DEATH,
  FIRE_STORM,
  FORCECAGE,
  MIRAGE_ARCANE,
  MORDENKAINENS_MAGNIFICIENT_MANSION,
  MORDENKAINENS_SWORD,
  PLANE_SHIFT,
  PRISMATIC_SPRAY,
  PROJECT_IMAGE,
  REGENERATE,
  RESURRECTION,
  REVERSE_GRAVITY,
  SEQUESTER,
  SIMULACRUM,
  SYMBOL,
  TELEPORT,
];
