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

export const ALARM: Spell = {
  name: SpellName.ALARM,
  level: 1,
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
      en: "A tiny bell and a piece of fine silver wire",
      fr: "Une petite cloche et un morceau de fil d'argent fin",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const ANIMAL_FRIENDSHIP: Spell = {
  name: SpellName.ANIMAL_FRIENDSHIP,
  level: 1,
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
      en: "A morsel of food",
      fr: "Un morceau de nourriture",
    },
  },
  duration: { value: 1, unit: TimeUnit.DAY },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const ARMOR_OF_AGATHYS: Spell = {
  name: SpellName.ARMOR_OF_AGATHYS,
  level: 1,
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
      en: "A cup of water",
      fr: "Une tasse d'eau",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK],
  damage: { type: DamageType.HEALING, value: 5 },
  extraDamage: { type: DamageType.COLD, value: 5 },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: 5,
    },
    {
      by: "spellSlot",
      kind: "extraDamage",
      startAt: 2,
      every: 1,
      increaseBy: 5,
    },
  ],
};

export const ARMS_OF_HADAR: Spell = {
  name: SpellName.ARMS_OF_HADAR,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 10, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK],
  damage: { type: DamageType.NECROTIC, value: { amount: 2, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const BANE: Spell = {
  name: SpellName.BANE,
  level: 1,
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
      en: "A drop of blood",
      fr: "Une goutte de sang",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.CHARISMA,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.CLERIC],
  baseCount: 3,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const BLESS: Spell = {
  name: SpellName.BLESS,
  level: 1,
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
      en: "A sprinkling of holy water",
      fr: "Une aspersion d'eau bénite",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  baseCount: 3,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const BURNING_HANDS: Spell = {
  name: SpellName.BURNING_HANDS,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 15, type: ShapeName.CONE },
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
  damage: { type: DamageType.FIRE, value: { amount: 3, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const CHARM_PERSON: Spell = {
  name: SpellName.CHARM_PERSON,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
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
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const CHROMATIC_ORB: Spell = {
  name: SpellName.CHROMATIC_ORB,
  level: 1,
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
      en: "A diamond worth at least 50gp",
      fr: "Un diamant d'une valeur d'au moins 50gp",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { type: DamageType.NONE, value: { amount: 3, dieValue: 8 } },
  scaling: [
    {
      by: "spellSlot",
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
      kind: "damage",
      startAt: 2,
    },
  ],
};

export const COLOR_SPRAY: Spell = {
  name: SpellName.COLOR_SPRAY,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  area: { distance: 15, type: ShapeName.CONE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of powder or sand that is colored red, yellow, and blue",
      fr: "Une pincée de poudre ou de sable coloré en rouge, jaune et bleu",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const COMMAND: Spell = {
  name: SpellName.COMMAND,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const COMPELLED_DUEL: Spell = {
  name: SpellName.COMPELLED_DUEL,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
};

export const COMPREHEND_LANGUAGES: Spell = {
  name: SpellName.COMPREHEND_LANGUAGES,
  level: 1,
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
      en: "A pinch of soot and salt",
      fr: "Une pincée de suie et de sel",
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
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const CREATE_OR_DESTROY_WATER: Spell = {
  name: SpellName.CREATE_OR_DESTROY_WATER,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  area: { distance: 30, type: ShapeName.CUBE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A drop of water if creating water or a few grains of sand if destroying it",
      fr: "Une goutte d'eau pour créer de l'eau ou quelques grains de sable pour la détruire",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID],
};

export const CURE_WOUNDS: Spell = {
  name: SpellName.CURE_WOUNDS,
  level: 1,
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
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.ARTIFICER,
  ],
  damage: { type: DamageType.HEALING, value: { amount: 1, dieValue: 8 } },
  addModifier: true,
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const DETECT_EVIL_AND_GOOD: Spell = {
  name: SpellName.DETECT_EVIL_AND_GOOD,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
};

export const DETECT_MAGIC: Spell = {
  name: SpellName.DETECT_MAGIC,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.ARTIFICER,
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
};

export const DETECT_POISON_AND_DISEASE: Spell = {
  name: SpellName.DETECT_POISON_AND_DISEASE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A yew leaf",
      fr: "Une feuille d'if",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.RANGER,
  ],
};

export const DISGUISE_SELF: Spell = {
  name: SpellName.DISGUISE_SELF,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const DISSONANT_WHISPERS: Spell = {
  name: SpellName.DISSONANT_WHISPERS,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 0 },
  concentration: false,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD],
  damage: { type: DamageType.PSYCHIC, value: { amount: 3, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const DIVINE_FAVOR: Spell = {
  name: SpellName.DIVINE_FAVOR,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  extraDamage: { type: DamageType.RADIANT, value: { amount: 1, dieValue: 4 } },
};

export const ENSNARING_STRIKE: Spell = {
  name: SpellName.ENSNARING_STRIKE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  damage: { type: DamageType.PIERCING, value: { amount: 1, dieValue: 6 } },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const ENTANGLE: Spell = {
  name: SpellName.ENTANGLE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  area: { distance: 20, type: ShapeName.SQUARE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  save: Ability.STRENGTH,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
};

export const EXPEDITIOUS_RETREAT: Spell = {
  name: SpellName.EXPEDITIOUS_RETREAT,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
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
};

export const FAERIE_FIRE: Spell = {
  name: SpellName.FAERIE_FIRE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 20, type: ShapeName.CUBE },
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.ARTIFICER],
};

export const FALSE_LIFE: Spell = {
  name: SpellName.FALSE_LIFE,
  level: 1,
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
      en: "A small amount of alcohol or distilled spirits",
      fr: "Une petite quantité d'alcool ou de spiritueux distillés",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD, ClassName.ARTIFICER],
  damage: { type: DamageType.HEALING, value: { amount: 1, dieValue: 4 } },
  damageBonus: 4,
  scaling: [
    {
      by: "spellSlot",
      kind: "damageBonus",
      startAt: 2,
      every: 1,
      increaseBy: 5,
    },
  ],
};

export const FEATHER_FALL: Spell = {
  name: SpellName.FEATHER_FALL,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.REACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.MATERIAL],
    material: {
      en: "A small feather or piece of down",
      fr: "Une petite plume ou un morceau de duvet",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
};

export const FIND_FAMILIAR: Spell = {
  name: SpellName.FIND_FAMILIAR,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.HOUR },
  ritual: true,
  range: 10,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "10 gp worth of charcoal, incense, and herbs that must be consumed by fire in a brass brazier",
      fr: "Une valeur de 10gp de charbon de bois, d'encens et d'herbes qui doivent être consumés par le feu dans un brasero en laiton",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const FOG_CLOUD: Spell = {
  name: SpellName.FOG_CLOUD,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
  scaling: [
    {
      by: "spellSlot",
      kind: "area",
      startAt: 2,
      every: 1,
      increaseBy: 20,
    },
  ],
};

export const GOODBERRY: Spell = {
  name: SpellName.GOODBERRY,
  level: 1,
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
      en: "A sprig of mistletoe",
      fr: "Un brin de gui",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID, ClassName.RANGER],
  damage: { type: DamageType.HEALING, value: 1 },
};

export const GREASE: Spell = {
  name: SpellName.GREASE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 10, type: ShapeName.SQUARE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of pork rind or butter",
      fr: "Un peu de couenne de porc ou de beurre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD, ClassName.ARTIFICER],
};

export const GUIDING_BOLT: Spell = {
  name: SpellName.GUIDING_BOLT,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.CLERIC],
  damage: { value: { amount: 4, dieValue: 6 }, type: DamageType.RADIANT },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const HAIL_OF_THORNS: Spell = {
  name: SpellName.HAIL_OF_THORNS,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  damage: { value: { amount: 1, dieValue: 10 }, type: DamageType.PIERCING },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
      max: { amount: 6, dieValue: 10 },
    },
  ],
};

export const HEALING_WORD: Spell = {
  name: SpellName.HEALING_WORD,
  level: 1,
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
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.DRUID],
  damage: { type: DamageType.HEALING, value: { amount: 1, dieValue: 4 } },
  addModifier: true,
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 4 },
    },
  ],
};

export const HELLISH_REBUKE: Spell = {
  name: SpellName.HELLISH_REBUKE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.REACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK],
  damage: { value: { amount: 2, dieValue: 10 }, type: DamageType.FIRE },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const HEROISM: Spell = {
  name: SpellName.HEROISM,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.PALADIN],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const HEX: Spell = {
  name: SpellName.HEX,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 90,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "The petrified eye of a newt",
      fr: "L'œil pétrifié d'un triton",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WARLOCK],
  extraDamage: { value: { amount: 1, dieValue: 6 }, type: DamageType.NECROTIC },
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 2,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const HUNTERS_MARK: Spell = {
  name: SpellName.HUNTERS_MARK,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 90,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.RANGER],
  extraDamage: { value: { amount: 1, dieValue: 6 }, type: DamageType.NONE },
  scaling: [
    {
      by: "spellSlot",
      kind: "duration",
      startAt: 2,
      every: 1,
      increaseBy: 0,
      extendsDuration: true,
    },
  ],
};

export const IDENTIFY: Spell = {
  name: SpellName.IDENTIFY,
  level: 1,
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
      en: "A pearl worth at least 100 gp and an owl feather",
      fr: "Une perle d'une valeur d'au moins 100gp et une plume de hibou",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD, ClassName.ARTIFICER],
};

export const ILLUSORY_SCRIPT: Spell = {
  name: SpellName.ILLUSORY_SCRIPT,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: true,
  range: 0,
  components: {
    values: [SpellComponent.SOMMATIC, SpellComponent.MATERIAL],
    material: {
      en: "A lead-based ink worth at least 10 gp, which the spell consumes",
      fr: "Une encre à base de plomb d'une valeur d'au moins 10gp, que le sort consomme",
    },
  },
  duration: { value: 10, unit: TimeUnit.DAY },
  concentration: false,
  school: ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK, ClassName.WIZARD],
};

export const INFLICT_WOUNDS: Spell = {
  name: SpellName.INFLICT_WOUNDS,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.CLERIC],
  damage: { value: { amount: 3, dieValue: 10 }, type: DamageType.NECROTIC },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 10 },
    },
  ],
};

export const JUMP: Spell = {
  name: SpellName.JUMP,
  level: 1,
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
      en: "A grasshopper's hind leg",
      fr: "La patte arrière d'une sauterelle",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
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

export const LONGSTRIDER: Spell = {
  name: SpellName.LONGSTRIDER,
  level: 1,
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
      en: "A pinch of dirt",
      fr: "Une pincée de terre",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.RANGER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  baseCount: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "targets",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const MAGE_ARMOR: Spell = {
  name: SpellName.MAGE_ARMOR,
  level: 1,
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
      en: "A piece of cured leather",
      fr: "Un morceau de cuir durci",
    },
  },
  duration: { value: 8, unit: TimeUnit.HOUR },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const MAGIC_MISSILE: Spell = {
  name: SpellName.MAGIC_MISSILE,
  level: 1,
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
  available: [ClassName.SORCERER, ClassName.WIZARD],
  baseCount: 3,
  damage: { value: { amount: 1, dieValue: 4 }, type: DamageType.FORCE },
  damageBonus: 1,
  scaling: [
    {
      by: "spellSlot",
      kind: "rays",
      startAt: 2,
      every: 1,
      increaseBy: 1,
    },
  ],
};

export const PROTECTION_FROM_EVIL_AND_GOOD: Spell = {
  name: SpellName.PROTECTION_FROM_EVIL_AND_GOOD,
  level: 1,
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
      en: "Holy water or powdered silver and iron, which the spell consumes",
      fr: "De l'eau bénite ou de la poudre d'argent et de fer, que le sort consomme",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.PALADIN,
    ClassName.WARLOCK,
    ClassName.WIZARD,
  ],
};

export const PURIFY_FOOD_AND_DRINK: Spell = {
  name: SpellName.PURIFY_FOOD_AND_DRINK,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 10,
  area: { distance: 5, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.ARTIFICER,
  ],
};

export const RAY_OF_SICKNESS: Spell = {
  name: SpellName.RAY_OF_SICKNESS,
  level: 1,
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
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WIZARD],
  damage: { value: { amount: 2, dieValue: 8 }, type: DamageType.POISON },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const SANCTUARY: Spell = {
  name: SpellName.SANCTUARY,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small silver mirror",
      fr: "Un petit miroir argenté",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ABJURATION,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.ARTIFICER],
};

export const SEARING_SMITE: Spell = {
  name: SpellName.SEARING_SMITE,
  level: 1,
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
  damage: { value: { amount: 1, dieValue: 6 }, type: DamageType.FIRE },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 6 },
    },
  ],
};

export const SHIELD: Spell = {
  name: SpellName.SHIELD,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.REACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.SORCERER, ClassName.WIZARD],
};

export const SHIELD_OF_FAITH: Spell = {
  name: SpellName.SHIELD_OF_FAITH,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A small parchment with a bit of holy text written on it",
      fr: "Un petit parchemin avec un texte sacré écrit dessus",
    },
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
};

export const SILENT_IMAGE: Spell = {
  name: SpellName.SILENT_IMAGE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  area: { distance: 15, type: ShapeName.CUBE },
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
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const SLEEP: Spell = {
  name: SpellName.SLEEP,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 90,
  area: { distance: 20, type: ShapeName.SPHERE },
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A pinch of fine sand, rose petals, or a cricket",
      fr: "Une pincée de sable fin, des pétales de rose ou un grillon",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WIZARD],
};

export const SPEAK_WITH_ANIMALS: Spell = {
  name: SpellName.SPEAK_WITH_ANIMALS,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.DRUID, ClassName.RANGER],
};

export const TASHAS_HIDEOUS_LAUGHTER: Spell = {
  name: SpellName.TASHAS_HIDEOUS_LAUGHTER,
  level: 1,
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
      en: "Tiny tarts and a feather that is waved in the air",
      fr: "Des petites tartelettes et une plume qui flotte dans l'air",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: ENCHANTMENT,
  save: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WIZARD],
};

export const TENSERS_FLOATING_DISK: Spell = {
  name: SpellName.TENSERS_FLOATING_DISK,
  level: 1,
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
      en: "A drop of mercury",
      fr: "Une goutte de mercure",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.WIZARD],
};

export const THUNDEROUS_SMITE: Spell = {
  name: SpellName.THUNDEROUS_SMITE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  save: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.PALADIN],
  damage: { value: { amount: 2, dieValue: 6 }, type: DamageType.THUNDER },
};

export const THUNDERWAVE: Spell = {
  name: SpellName.THUNDERWAVE,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 15, type: ShapeName.CUBE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: EVOCATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
  ],
  damage: { value: { amount: 2, dieValue: 8 }, type: DamageType.THUNDER },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 8 },
    },
  ],
};

export const UNSEEN_SERVANT: Spell = {
  name: SpellName.UNSEEN_SERVANT,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
    material: {
      en: "A bit of string and of wood",
      fr: "Un peu de ficelle et de bois",
    },
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.BARD, ClassName.WARLOCK, ClassName.WIZARD],
};

export const WITCH_BOLT: Spell = {
  name: SpellName.WITCH_BOLT,
  level: 1,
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
      en: "A twig from a tree that has been struck by lightning",
      fr: "Une brindille d'un arbre frappé par la foudre",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  attackRoll: true,
  available: [ClassName.SORCERER, ClassName.WARLOCK, ClassName.WIZARD],
  damage: { value: { amount: 1, dieValue: 12 }, type: DamageType.LIGHTNING },
  scaling: [
    {
      by: "spellSlot",
      kind: "damage",
      startAt: 2,
      every: 1,
      increaseBy: { amount: 1, dieValue: 12 },
    },
  ],
};

export const WRATHFUL_SMITE: Spell = {
  name: SpellName.WRATHFUL_SMITE,
  level: 1,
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
  damage: { type: DamageType.PSYCHIC, value: { amount: 1, dieValue: 6 } },
};

export const FIRST_LEVEL_SPELLS_2014: Spell[] = [
  ALARM,
  ANIMAL_FRIENDSHIP,
  ARMOR_OF_AGATHYS,
  ARMS_OF_HADAR,
  BANE,
  BLESS,
  BURNING_HANDS,
  CHARM_PERSON,
  CHROMATIC_ORB,
  COLOR_SPRAY,
  COMMAND,
  COMPELLED_DUEL,
  COMPREHEND_LANGUAGES,
  CREATE_OR_DESTROY_WATER,
  CURE_WOUNDS,
  DETECT_EVIL_AND_GOOD,
  DETECT_MAGIC,
  DETECT_POISON_AND_DISEASE,
  DISGUISE_SELF,
  DISSONANT_WHISPERS,
  DIVINE_FAVOR,
  ENSNARING_STRIKE,
  ENTANGLE,
  EXPEDITIOUS_RETREAT,
  FAERIE_FIRE,
  FALSE_LIFE,
  FEATHER_FALL,
  FIND_FAMILIAR,
  FOG_CLOUD,
  GOODBERRY,
  GREASE,
  GUIDING_BOLT,
  HAIL_OF_THORNS,
  HEALING_WORD,
  HELLISH_REBUKE,
  HEROISM,
  HEX,
  HUNTERS_MARK,
  IDENTIFY,
  ILLUSORY_SCRIPT,
  INFLICT_WOUNDS,
  JUMP,
  LONGSTRIDER,
  MAGE_ARMOR,
  MAGIC_MISSILE,
  PROTECTION_FROM_EVIL_AND_GOOD,
  PURIFY_FOOD_AND_DRINK,
  RAY_OF_SICKNESS,
  SANCTUARY,
  SEARING_SMITE,
  SHIELD,
  SHIELD_OF_FAITH,
  SILENT_IMAGE,
  SLEEP,
  SPEAK_WITH_ANIMALS,
  TASHAS_HIDEOUS_LAUGHTER,
  TENSERS_FLOATING_DISK,
  THUNDEROUS_SMITE,
  THUNDERWAVE,
  UNSEEN_SERVANT,
  WITCH_BOLT,
  WRATHFUL_SMITE,
];
