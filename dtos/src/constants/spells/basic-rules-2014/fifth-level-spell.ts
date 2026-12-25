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

export const ANIMATE_OBJECTS: Spell = {
  name: SpellName.ANIMATE_OBJECTS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  baseCount: 10,
  scaling: [
    { by: "spellSlot", every: 1, increaseBy: 2, kind: "targets", startAt: 6 },
  ],
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const ANTILIFE_SHELL: Spell = {
  name: SpellName.ANTILIFE_SHELL,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const AWAKEN: Spell = {
  name: SpellName.AWAKEN,
  level: 5,
  castingTime: { value: 8, unit: TimeUnit.HOUR },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "An agate worth at least 1,000gp, which the spell consume",
      fr: "Une agate d'une valeur d'au moins 1 000gp, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID],
};

export const BANISHING_SMITE: Spell = {
  name: SpellName.BANISHING_SMITE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { type: DamageType.FORCE, value: { amount: 5, dieValue: 10 } },
};

export const BIGBYS_HAND: Spell = {
  name: SpellName.BIGBYS_HAND,
  level: 5,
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
      en: "An eggshell and a snakeskin glove",
      fr: "Une coquille d'œuf et un gant en peau de serpent",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const CIRCLE_OF_POWER: Spell = {
  name: SpellName.CIRCLE_OF_POWER,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
};

export const CLOUDKILL: Spell = {
  name: SpellName.CLOUDKILL,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.POISON, value: { amount: 5, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 6,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const COMMUNE: Spell = {
  name: SpellName.COMMUNE,
  level: 5,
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
      en: "Incense and a vial of holy or unholy water",
      fr: "De l'encens et une fiole d'eau bénite ou impure",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const COMMUNE_WITH_NATURE: Spell = {
  name: SpellName.COMMUNE_WITH_NATURE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const CONE_OF_COLD: Spell = {
  name: SpellName.CONE_OF_COLD,
  level: 5,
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
      en: "A small crystal or glass cone",
      fr: "Un petit cône en cristal ou en verre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.COLD, value: { amount: 8, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 6,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const CONJURE_ELEMENTAL: Spell = {
  name: SpellName.CONJURE_ELEMENTAL,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 90,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Burning incense for air, soft clay for earth, sulfur and phosphorus for fire, or water and sand for water",
      fr: "De l'encens qui brûle pour l'air, de l'argile molle pour la terre, du soufre et du phosphore pour le feu, ou de l'eau et du sable pour l'eau",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.WIZARD],
};

export const CONJURE_VOLLEY: Spell = {
  name: SpellName.CONJURE_VOLLEY,
  level: 5,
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
      en: "One piece of ammunition or one thrown weapon",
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
  damage: { type: DamageType.NONE, value: { amount: 8, dieValue: 8 } },
};

export const CONTACT_OTHER_PLANE: Spell = {
  name: SpellName.CONTACT_OTHER_PLANE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK, ClassName.WIZARD],
};

export const CONTAGION: Spell = {
  name: SpellName.CONTAGION,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 7, unit: TimeUnit.DAY },
  concentration: false,
  school: NECROMANCY,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.CLERIC, ClassName.DRUID],
};

export const CREATION: Spell = {
  name: SpellName.CREATION,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 30,
  area: {
    distance: 5,
    type: ShapeName.CUBE,
  },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A tiny piece of matter of the same type of the item you plan to create",
      fr: "Un petit morceau de matière du même type que l'objet que vous envisagez de créer",
    },
  },
  duration: { value: 1, unit: TimeUnit.SPECIAL },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  scaling: [
    { by: "spellSlot", kind: "area", startAt: 6, every: 1, increaseBy: 5 },
  ],
};

export const DESTRUCTIVE_WAVE: Spell = {
  name: SpellName.DESTRUCTIVE_WAVE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  area: {
    distance: 30,
    type: ShapeName.SPHERE,
  },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { type: DamageType.THUNDER, value: { amount: 5, dieValue: 6 } },
  extraDamage: { type: DamageType.NONE, value: { amount: 5, dieValue: 6 } },
};

export const DISPEL_EVIL_AND_GOOD: Spell = {
  name: SpellName.DISPEL_EVIL_AND_GOOD,
  level: 5,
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
      en: "Holy water or powdered silver and iron",
      fr: "Eau bénite ou poudre d'argent et de fer",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  attackRoll: true,
};

export const DOMINATE_PERSON: Spell = {
  name: SpellName.DOMINATE_PERSON,
  level: 5,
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
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 6,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const DREAM: Spell = {
  name: SpellName.DREAM,
  level: 5,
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
      en: "A handful of sand, a dab of ink, and a writing quill plucked from a sleeping bird",
      fr: "Une poignée de sable, une goutte d'encre et une plume d'écriture arrachée à un oiseau endormi",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK, ClassName.WIZARD],
};

export const FLAME_STRIKE: Spell = {
  name: SpellName.FLAME_STRIKE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 10, type: ShapeName.CYLINDER },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "Pinch of sulfur",
      fr: "Pincée de soufre",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  damage: { type: DamageType.FIRE, value: { amount: 4, dieValue: 6 } },
  extraDamage: { type: DamageType.RADIANT, value: { amount: 4, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 6,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const GEAS: Spell = {
  name: SpellName.GEAS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 30, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.WIZARD,
  ],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 6,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const GREATER_RESTORATION: Spell = {
  name: SpellName.GREATER_RESTORATION,
  level: 5,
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
      en: "Diamond dust worth at least 100gp, which the spell consumes",
      fr: "Poussière de diamant d'une valeur d'au moins 100gp, que le sort consomme",
    },
  },
  duration: { value: 30, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.ARTIFICER,
  ],
};

export const HALLOW: Spell = {
  name: SpellName.HALLOW,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
      en: "Herbs, oils, and incense worth at least 1,000gp, which the spell consumes",
      fr: "Herbes, huiles et encens d'une valeur d'au moins 1 000gp, que le sort consomme",
    },
  },
  duration: { value: -1 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
};

export const HOLD_MONSTER: Spell = {
  name: SpellName.HOLD_MONSTER,
  level: 5,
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
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 6,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const INSECT_PLAGUE: Spell = {
  name: SpellName.INSECT_PLAGUE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 300,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A few grains of sugar, some kernels of grain, and a smear of fat",
      fr: "Quelques grains de sucre, quelques grains de céréales et une couche de graisse",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.SORCERER],
  damage: { type: DamageType.PIERCING, value: { amount: 4, dieValue: 10 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 6,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const LEGEND_LORE: Spell = {
  name: SpellName.LEGEND_LORE,
  level: 5,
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
      en: "Incense worth at least 250 gp, which the spell consumes, and four ivory strips worth at least 50gp each",
      fr: "De l'encens d'une valeur d'au moins 250 po, que le sort consomme, et quatre bandes d'ivoire d'une valeur d'au moins 50gp chacune",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.WIZARD],
};

export const MASS_CURE_WOUNDS: Spell = {
  name: SpellName.MASS_CURE_WOUNDS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.DRUID],
  damage: { type: DamageType.HEALING, value: { amount: 3, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 6,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
  addModifier: true,
};

export const MISLEAD: Spell = {
  name: SpellName.MISLEAD,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const MODIFY_MEMORY: Spell = {
  name: SpellName.MODIFY_MEMORY,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 6,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const PASSWALL: Spell = {
  name: SpellName.PASSWALL,
  level: 5,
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
      en: "A pinch of sesame seeds",
      fr: "Une pincée de graines de sésame",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const PLANAR_BINDING: Spell = {
  name: SpellName.PLANAR_BINDING,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A jewel worth at least 1,000gp, which the spell consumes",
      fr: "Un bijou d'une valeur d'au moins 1 000gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ABJURATION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WIZARD,
  ],
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 6,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const RAISE_DEAD: Spell = {
  name: SpellName.RAISE_DEAD,
  level: 5,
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
      en: "A diamond worth at least 500gp, which the spell consumes",
      fr: "Un diamant d'une valeur d'au moins 500 po, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.PALADIN],
};

export const RARYS_TELEPTHIC_BOND: Spell = {
  name: SpellName.RARYS_TELEPATHIC_BOND,
  level: 5,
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
      en: "Pieces of eggshell from two different kinds of creatures",
      fr: "Morceaux de coquille d'œuf provenant de deux espèces différentes de créatures",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const REINCARNATE: Spell = {
  name: SpellName.REINCARNATE,
  level: 5,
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
      en: "Rare oils and unguents worth at least 1,000gp, which the spell consumes",
      fr: "Des huiles et onguents rares d'une valeur d'au moins 1 000 po, que le sort consomme",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const SCRYING: Spell = {
  name: SpellName.SCRYING,
  level: 5,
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
      en: "A focus worth at least 1,000gp, such as a crystal ball, a silver mirror, or a font filled with holy water",
      fr: "Un objet de concentration valant au moins 1000gp, comme une boule de cristal, un miroir en argent ou une fontaine remplie d'eau bénite",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const SEEMING: Spell = {
  name: SpellName.SEEMING,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const SWIFT_QUIVER: Spell = {
  name: SpellName.SWIFT_QUIVER,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A quiver containing at least one piece of ammunition",
      fr: "Un carquois contenant au moins une munition",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ILLUSION,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
};

export const TELEKINESIS: Spell = {
  name: SpellName.TELEKINESIS,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const TELEPORTATION_CIRCLE: Spell = {
  name: SpellName.TELEPORTATION_CIRCLE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "Rare chalks and inks infused with precious gems worth 50gp, which the spell consumes",
      fr: "Craies et encres rares infusées de pierres précieuses d'une valeur de 50gp, que le sort consomme",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const TREE_STRIDE: Spell = {
  name: SpellName.TREE_STRIDE,
  level: 5,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
};

export const WALL_OF_FORCE: Spell = {
  name: SpellName.WALL_OF_FORCE,
  level: 5,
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
      en: "A pinch of powder made by crushing a clear gemstone",
      fr: "Une pincée de poudre obtenue en écrasant une pierre précieuse transparente",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const WALL_OF_STONE: Spell = {
  name: SpellName.WALL_OF_STONE,
  level: 5,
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
      en: "A small block of granite",
      fr: "Un petit bloc de granit",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const FIFTH_LEVEL_SPELLS_2014: Spell[] = [
  ANIMATE_OBJECTS,
  ANTILIFE_SHELL,
  AWAKEN,
  BANISHING_SMITE,
  BIGBYS_HAND,
  CIRCLE_OF_POWER,
  CLOUDKILL,
  COMMUNE,
  COMMUNE_WITH_NATURE,
  CONE_OF_COLD,
  CONJURE_ELEMENTAL,
  CONJURE_VOLLEY,
  CONTACT_OTHER_PLANE,
  CONTAGION,
  CREATION,
  DESTRUCTIVE_WAVE,
  DISPEL_EVIL_AND_GOOD,
  DOMINATE_PERSON,
  DREAM,
  FLAME_STRIKE,
  GEAS,
  GREATER_RESTORATION,
  HALLOW,
  HOLD_MONSTER,
  INSECT_PLAGUE,
  LEGEND_LORE,
  MASS_CURE_WOUNDS,
  MISLEAD,
  MODIFY_MEMORY,
  PASSWALL,
  PLANAR_BINDING,
  RAISE_DEAD,
  RARYS_TELEPTHIC_BOND,
  REINCARNATE,
  SCRYING,
  SEEMING,
  SWIFT_QUIVER,
  TELEKINESIS,
  TELEPORTATION_CIRCLE,
  TREE_STRIDE,
  WALL_OF_FORCE,
  WALL_OF_STONE,
];
