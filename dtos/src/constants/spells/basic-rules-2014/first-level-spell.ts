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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You set an alarm against unwanted intrusion. Choose a door, a window, or an area within range that is no larger than a 20-foot cube. Until the spell ends, an alarm alerts you whenever a Tiny or larger creature touches or enters the warded area. When you cast the spell, you can designate creatures that won't set off the alarm. You also choose whether the alarm is mental or audible.",
          "A mental alarm alerts you with a ping in your mind if you are within 1 mile of the warded area. This ping awakens you if you are sleeping.",
          "An audible alarm produces the sound of a hand bell for 10 seconds within 60 feet.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous définissez une alarme contre toute intrusion indésirable. Choisissez une porte, une fenêtre ou une zone à portée qui ne dépasse pas un cube de 20 pieds. Jusqu'à la fin du sort, une alarme vous avertit chaque fois qu'une créature de taille minuscule ou plus grande touche ou entre dans la zone protégée. Lorsque vous lancez le sort, vous pouvez désigner des créatures qui ne déclencheront pas l'alarme. Vous choisissez également si l'alarme est mentale ou sonore.",
          "Une alarme mentale vous avertit par un ping dans votre esprit si vous êtes à moins de 1 mile de la zone protégée. Ce ping vous réveille si vous dormez.",
          "Une alarme sonore produit le son d'une clochette pendant 10 secondes dans un rayon de 60 pieds.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell lets you convince a beast that you mean it no harm. Choose a beast that you can see within range. It must see and hear you. If the beast's Intelligence is 4 or higher, the spell fails. Otherwise, the beast must succeed on a Wisdom saving throw or be charmed by you for the spell's duration. If you or one of your companions harms the target, the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can affect one additional beast for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort vous permet de convaincre une bête que vous ne lui voulez aucun mal. Choisissez une bête que vous pouvez voir à portée. Elle doit vous voir et vous entendre. Si l'intelligence de la bête est de 4 ou plus, le sort échoue. Sinon, la bête doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Si vous ou l'un de vos compagnons blessez la cible, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou plus, vous pouvez affecter une bête supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A protective magical force surrounds you, manifesting as a spectral frost that covers you and your gear. You gain 5 temporary hit points for the duration. If a creature hits you with a melee attack while you have these hit points, the creature takes 5 cold damage.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, both the temporary hit points and the cold damage increase by 5 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une force magique protectrice vous entoure, se manifestant par un givre spectral qui vous recouvre, vous et votre équipement. Vous gagnez 5 points de vie temporaires pendant la durée de l'effet. Si une créature vous touche avec une attaque au corps à corps alors que vous avez ces points de vie, la créature subit 5 dégâts de froid.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les points de vie temporaires et les dégâts de froid augmentent de 5 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You invoke the power of Hadar, the Dark Hunger. Tendrils of dark energy erupt from you and batter all creatures within 10 feet of you. Each creature in that area must make a Strength saving throw. On a failed save, a target takes 2d6 necrotic damage and can’t take reactions until its next turn. On a successful save, the creature takes half damage, but suffers no other effect",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous invoquez le pouvoir de Hadar, la Faim Obscure. Des vrilles d'énergie noire jaillissent de vous et frappent toutes les créatures à moins de 10 pieds de vous. Chaque créature dans cette zone doit effectuer un jet de sauvegarde de Force. En cas d'échec, une cible subit 2d6 dégâts nécrotiques et ne peut pas prendre de réactions jusqu'à son prochain tour. En cas de réussite, la créature subit la moitié des dégâts, mais ne subit aucun autre effet",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Up to three creatures of your choice that you can see within range must make Charisma saving throws. Whenever a target that fails this saving throw makes an attack roll or a saving throw before the spell ends, the target must roll a d4 and subtract the number rolled from the attack roll or saving throw.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à trois créatures de votre choix que vous pouvez voir à portée doivent effectuer des jets de sauvegarde de Charisme. Chaque fois qu'une cible qui échoue à ce jet de sauvegarde effectue un jet d'attaque ou un jet de sauvegarde avant la fin du sort, la cible doit lancer un d4 et soustraire le nombre obtenu au jet d'attaque ou au jet de sauvegarde.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  available: [ClassName.BARD, ClassName.CLERIC, ClassName.PALADIN],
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You bless up to three creatures of your choice within range. Whenever a target makes an attack roll or a saving throw before the spell ends, the target can roll a d4 and add the number rolled to the attack roll or saving throw.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous bénissez jusqu'à trois créatures de votre choix à portée. Chaque fois qu'une cible effectue un jet d'attaque ou un jet de sauvegarde avant la fin du sort, la cible peut lancer un d4 et ajouter le nombre obtenu au jet d'attaque ou au jet de sauvegarde.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As you hold your hands with thumbs touching and fingers spread, a thin sheet of flames shoots forth from your outstretched fingertips. Each creature in a 15-foot cone must make a Dexterity saving throw. A creature takes 3d6 fire damage on a failed save, or half as much damage on a successful one.",
          "The fire ignites any flammable objects in the area that aren't being worn or carried.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Alors que vous tenez vos mains, les pouces se touchant et les doigts écartés, une fine nappe de flammes jaillit du bout de vos doigts tendus. Chaque créature dans un cône de 15 pieds doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 3d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le feu enflamme tous les objets inflammables dans la zone qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to charm a humanoid you can see within range. It must make a Wisdom saving throw, and does so with advantage if you or your companions are fighting it. If it fails the saving throw, it is charmed by you until the spell ends or until you or your companions do anything harmful to it. The charmed creature regards you as a friendly acquaintance. When the spell ends, the creature knows it was charmed by you.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st. The creatures must be within 30 feet of each other when you target them.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de charmer un humanoïde que vous pouvez voir à portée. Il doit réussir un jet de sauvegarde de Sagesse, et le fait avec avantage si vous ou vos compagnons le combattez. S'il rate le jet de sauvegarde, vous le charmez jusqu'à ce que le sort se termine ou jusqu'à ce que vous ou vos compagnons lui fassiez quelque chose de mal. La créature charmée vous considère comme une connaissance amicale. Lorsque le sort se termine, la créature sait qu'elle a été charmée par vous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er. Les créatures doivent être à moins de 30 pieds l'une de l'autre lorsque vous les ciblez.",
        ],
      },
    ],
  },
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
  save: Ability.WISDOM,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You hurl a 4-inch-diameter sphere of energy at a creature that you can see within range. You choose acid, cold, fire, lightning, poison, or thunder for the type of orb you create, and then make a ranged spell attack against the target. If the attack hits, the creature takes 3d8 of the type you chose.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d8 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous lancez une sphère d'énergie de 4 pouces de diamètre sur une créature que vous pouvez voir à portée. Vous choisissez l'acide, le froid, le feu, la foudre, le poison ou le tonnerre comme type d'orbe que vous créez, puis effectuez une attaque de sort à distance contre la cible. Si l'attaque touche, la créature subit 3d8 du type que vous avez choisi.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A dazzling array of flashing, colored light springs from your hand. Roll 6d10; the total is how many hit points of creatures this spell can affect. Creatures in a 15-foot cone originating from you are affected in ascending order of their current hit points (ignoring unconscious creatures and creatures that can’t see).",
          "Starting with the creature that has the lowest current hit points, each creature affected by this spell is blinded until the end of your next turn. Subtract each creature’s hit points from the total before moving on to the creature with the next lowest hit points. A creature’s hit points must be equal to or less than the remaining total for that creature to be affected.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, roll an additional 2d10 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un éventail éblouissant de lumières colorées et scintillantes jaillit de votre main. Lancez 6d10; le total correspond au nombre de points de vie des créatures que ce sort peut affecter. Les créatures dans un cône de 15 pieds provenant de vous sont affectées dans l'ordre croissant de leurs points de vie actuels (en ignorant les créatures inconscientes et les créatures qui ne peuvent pas voir).",
          "En commençant par la créature qui a le moins de points de vie actuels, chaque créature affectée par ce sort est aveuglée jusqu'à la fin de votre prochain tour. Soustrayez les points de vie de chaque créature du total avant de passer à la créature avec le plus bas point de vie suivant. Les points de vie d'une créature doivent être égaux ou inférieurs au total restant pour que cette créature soit affectée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, lancez 2d10 supplémentaires pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You speak a one-word command to a creature you can see within range. The target must succeed on a Wisdom saving throw or follow the command on its next turn. The spell has no effect if the target is undead, if it doesn't understand your language, or if your command is directly harmful to it.",
          "Some typical commands and their effects follow. You might issue a command other than one described here. If you do so, the DM determines how the target behaves. If the target can't follow your command, the spell ends.",
          "<strong>Approach.</strong> The target moves toward you by the shortest and most direct route, ending its turn if it moves within 5 feet of you.",
          "<strong>Drop.</strong> The target moves toward you by the shortest and most direct route, ending its turn if it moves within 5 feet of you.",
          "<strong>Flee.</strong> The target spends its turn moving away from you by the fastest available means.",
          "<strong>Grovel.</strong> The target falls prone and then ends its turn.",
          "<strong>Halt.</strong> The target doesn't move and takes no actions. A flying creature stays aloft, provided that it is able to do so. If it must move to stay aloft, it flies the minimum distance needed to remain in the air.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can affect one additional creature for each slot level above 1st. The creatures must be within 30 feet of each other when you target them.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous donnez un ordre d'un seul mot à une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou suivre l'ordre à son prochain tour. Le sort n'a aucun effet si la cible est morte-vivante, si elle ne comprend pas votre langue ou si votre ordre lui est directement nuisible.",
          "Voici quelques ordres typiques et leurs effets. Vous pouvez donner un ordre autre que celui décrit ici. Si vous le faites, le DM détermine comment la cible se comporte. Si la cible ne peut pas suivre votre ordre, le sort prend fin.",
          "<strong>Approche.</strong> La cible se déplace vers vous par le chemin le plus court et le plus direct, mettant fin à son tour si elle se déplace à moins de 5 pieds de vous.",
          "<strong>Laisser tomber.</strong> La cible se déplace vers vous par le chemin le plus court et le plus direct, mettant fin à son tour si elle se déplace à moins de 5 pieds de vous.",
          "<strong>Fuyez.</strong> La cible passe son tour à s'éloigner de vous par le moyen le plus rapide disponible.",
          "<strong>Rampez.</strong> La cible tombe à terre puis termine son tour.",
          "<strong>Arrêt.</strong> La cible ne bouge pas et n'entreprend aucune action. Une créature volante reste en l'air, à condition qu'elle soit capable de le faire. Si elle doit se déplacer pour rester en l'air, elle vole sur la distance minimale nécessaire pour rester dans les airs.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez affecter une créature supplémentaire pour chaque niveau d'emplacement supérieur au 1er. Les créatures doivent être à 30 pieds ou moins l'une de l'autre lorsque vous les ciblez.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You attempt to compel a creature into a duel. One creature that you can see within range must make a Wisdom saving throw. On a failed save, the creature is drawn to you, compelled by your divine demand. For the duration, it has disadvantage on attack rolls against creatures other than you, and must make a Wisdom saving throw each time it attempts to move into a space that is more than 30 feet away from you; if it succeeds on this saving throw, the spell doesn't restrict the target's movement for that turn.",
          "The spell ends if you attack any other creature, if you cast a spell that targets a hostile creature other than the target, if a creature friendly to you damages the target or casts a harmful spell on it, or if you end your turn more than 30 feet away from the target.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous tentez de contraindre une créature à un duel. Une créature que vous pouvez voir à portée doit faire un jet de sauvegarde de Sagesse. En cas d'échec, la créature est attirée vers vous, forcée par votre demande divine. Pendant la durée du sort, elle a un désavantage sur les jets d'attaque contre les créatures autres que vous, et doit faire un jet de sauvegarde de Sagesse chaque fois qu'elle tente de se déplacer dans un espace situé à plus de 30 pieds de vous ; si elle réussit ce jet de sauvegarde, le sort ne restreint pas le mouvement de la cible pour ce tour.",
          "Le sort prend fin si vous attaquez une autre créature, si vous lancez un sort qui cible une créature hostile autre que la cible, si une créature amie envers vous blesse la cible ou lui lance un sort nuisible, ou si vous terminez votre tour à plus de 30 pieds de la cible.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you understand the literal meaning of any spoken language that you hear. You also understand any written language that you see, but you must be touching the surface on which the words are written. It takes about 1 minute to read one page of text.",
          "This spell doesn't decode secret messages in a text or a glyph, such as an arcane sigil, that isn't part of a written language.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée du sort, vous comprenez le sens littéral de toute langue parlée que vous entendez. Vous comprenez également toute langue écrite que vous voyez, mais vous devez toucher la surface sur laquelle les mots sont écrits. Il faut environ 1 minute pour lire une page de texte.",
          "Ce sort ne décode pas les messages secrets dans un texte ou un glyphe, comme un sceau arcanique, qui ne fait pas partie d'une langue écrite.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You either create or destroy water.",
          "Some typical commands and their effects follow. You might issue a command other than one described here. If you do so, the DM determines how the target behaves. If the target can't follow your command, the spell ends.",
          "<strong>Create Water.</strong> You create up to 10 gallons of clean water within range in an open container. Alternatively, the water falls as rain in a 30-foot cube within range, extinguishing exposed flames in the area.",
          "<strong>Destroy Water.</strong> You destroy up to 10 gallons of water in an open container within range. Alternatively, you destroy fog in a 30-foot cube within range.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you create or destroy 10 additional gallons of water, or the size of the cube increases by 5 feet, for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez ou détruisez de l'eau.",
          "Voici quelques commandes typiques et leurs effets. Vous pouvez émettre une commande autre que celle décrite ici. Si vous le faites, le DM détermine le comportement de la cible. Si la cible ne peut pas suivre votre commande, le sort prend fin.",
          "<strong>Créer de l'eau.</strong> Vous créez jusqu'à 10 gallons d'eau propre à portée dans un récipient ouvert. Alternativement, l'eau tombe sous forme de pluie dans un cube de 30 pieds à portée, éteignant les flammes exposées dans la zone.",
          "<strong>Détruire de l'eau.</strong> Vous détruisez jusqu'à 10 gallons d'eau dans un récipient ouvert à portée. Alternativement, vous détruisez le brouillard dans un cube de 30 pieds à portée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous créez ou détruisez 10 gallons d'eau supplémentaires, ou la taille du cube augmente de 5 pieds, pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d8 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une créature que vous touchez récupère un nombre de points de vie égal à 1d8 + votre modificateur de lancement de sorts. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les soins augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  duration: { value: 0 },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.PALADIN],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you know if there is an aberration, celestial, elemental, fey, fiend, or undead within 30 feet of you, as well as where the creature is located. Similarly, you know if there is a place or object within 30 feet of you that has been magically consecrated or desecrated.",
          "The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée du sort, vous savez s'il y a une aberration, un être céleste, un élémental, une fée, un démon ou un mort-vivant à moins de 30 pieds de vous, ainsi que l'endroit où se trouve la créature. De même, vous savez s'il y a un lieu ou un objet à moins de 30 pieds de vous qui a été consacré ou profané par magie.",
          "Le sort peut pénétrer la plupart des barrières, mais il est bloqué par 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois ou de terre.",
        ],
      },
    ],
  },
};

export const DETECT_MAGIC: Spell = {
  name: SpellName.DETECT_MAGIC,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  area: { distance: 30, type: ShapeName.SPHERE },
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.PALADIN,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you sense the presence of magic within 30 feet of you. If you sense magic in this way, you can use your action to see a faint aura around any visible creature or object in the area that bears magic, and you learn its school of magic, if any.",
          "The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant la durée, vous ressentez la présence de magie dans un rayon de 30 pieds autour de vous. Si vous ressentez de la magie de cette manière, vous pouvez utiliser votre action pour voir une faible aura autour de toute créature ou objet visible dans la zone qui porte de la magie, et vous apprenez son école de magie, le cas échéant.",
          "Le sort peut pénétrer la plupart des barrières, mais il est bloqué par 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois ou de terre.",
        ],
      },
    ],
  },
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
  duration: { value: 0 },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "For the duration, you can sense the presence and location of poisons, poisonous creatures, and diseases within 30 feet of you. You also identify the kind of poison, poisonous creature, or disease in each case.",
          "The spell can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée de l'expérience, vous pouvez détecter la présence et l'emplacement des poisons, des créatures venimeuses et des maladies dans un rayon de 30 pieds de vous. Vous pouvez également identifier le type de poison, de créature venimeuse ou de maladie dans chaque cas.",
          "Le sort peut pénétrer la plupart des barrières, mais il est bloqué par 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois ou de terre.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You make yourself--including your clothing, armor, weapons, and other belongings on your person--look different until the spell ends or until you use your action to dismiss it. You can seem 1 foot shorter or taller and can appear thin, fat, or in between. You can't change your body type, so you must adopt a form that has the same basic arrangement of limbs. Otherwise, the extent of the illusion is up to you.",
          "The changes wrought by this spell fail to hold up to physical inspection. For example, if you use this spell to add a hat to your outfit, objects pass through the hat, and anyone who touches it would feel nothing or would feel your head and hair. If you use this spell to appear thinner than you are, the hand of someone who reaches out to touch you would bump into you while it was seemingly still in midair.",
          "To discern that you are disguised, a creature can use its action to inspect your appearance and must succeed on an Intelligence (Investigation) check against your spell save DC.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous vous faites paraître différent, y compris vos vêtements, votre armure, vos armes et vos autres effets personnels, jusqu'à ce que le sort se termine ou jusqu'à ce que vous utilisiez votre action pour le faire disparaître. Vous pouvez sembler plus petit ou plus grand de 1 pied et paraître mince, gros ou entre les deux. Vous ne pouvez pas changer votre type de corps, vous devez donc adopter une forme qui a la même disposition de base des membres. Sinon, l'étendue de l'illusion dépend de vous.",
          "Les changements apportés par ce sort ne résistent pas à une inspection physique. Par exemple, si vous utilisez ce sort pour ajouter un chapeau à votre tenue, les objets passent à travers le chapeau et quiconque le touche ne sentira rien ou sentira votre tête et vos cheveux. Si vous utilisez ce sort pour paraître plus mince que vous ne l'êtes, la main de quelqu'un qui vous touche vous heurtera alors qu'elle semble toujours en l'air.",
          "Pour discerner que vous êtes déguisé, une créature peut utiliser son action pour inspecter votre apparence et doit réussir un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You whisper a discordant melody that only one creature of your choice within range can hear, wracking it with terrible pain. The target must make a Wisdom saving throw. On a failed save, it takes 3d6 psychic damage and must immediately use its reaction, if available, to move as far as its speed allows away from you. The creature doesn't move into obviously dangerous ground, such as a fire or a pit. On a successful save, the target takes half as much damage and doesn't have to move away. A deafened creature automatically succeeds on the save.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous murmurez une mélodie discordante que seule une créature de votre choix à portée peut entendre, la secouant d'une douleur terrible. La cible doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, elle subit 3d6 dégâts psychiques et doit immédiatement utiliser sa réaction, si elle en a la possibilité, pour s'éloigner de vous aussi loin que sa vitesse le lui permet. La créature ne se déplace pas sur un terrain manifestement dangereux, comme un feu ou une fosse. En cas de réussite, la cible subit la moitié des dégâts et n'a pas à s'éloigner. Une créature assourdie réussit automatiquement son jet de sauvegarde.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your prayer empowers you with divine radiance. Until the spell ends, your weapon attacks deal an extra 1d4 radiant damage on a hit.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre prière vous confère un rayonnement divin. Jusqu'à la fin du sort, vos attaques d'arme infligent 1d4 dégâts radiants supplémentaires à chaque coup.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature with a weapon attack before this spell ends, a writhing mass of thorny vines appears at the point of impact, and the target must succeed on a Strength saving throw or be restrained by the magical vines until the spell ends. A Large or larger creature has advantage on this saving throw. If the target succeeds on the save, the vines shrivel away.",
          "While restrained by this spell, the target takes 1d6 piercing damage at the start of each of its turns. A creature restrained by the vines or one that can touch a creature can use its action to make a Strength check against your spell save DC. On a success, the target is freed.",
          "<strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme avant la fin de ce sort, une masse ondulante de vignes épineuses apparaît au point d'impact, et la cible doit réussir un jet de sauvegarde de Force ou être entravée par les vignes magiques jusqu'à la fin du sort. Une créature de taille Grande ou plus a l'avantage sur ce jet de sauvegarde. Si la cible réussit son jet de sauvegarde, les vignes se dessèchent.",
          "Tant qu'elle est entravée par ce sort, la cible subit 1d6 dégâts perforants au début de chacun de ses tours. Une créature entravée par les vignes ou qui peut toucher une créature peut utiliser son action pour effectuer un test de Force contre le DC de sauvegarde de votre sort. En cas de réussite, la cible est libérée.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Grasping weeds and vines sprout from the ground in a 20-foot square starting from a point within range. For the duration, these plants turn the ground in the area into difficult terrain.",
          "A creature in the area when you cast the spell must succeed on a Strength saving throw or be restrained by the entangling plants until the spell ends. A creature restrained by the plants can use its action to make a Strength check against your spell save DC. On a success, it frees itself.",
          "When the spell ends, the conjured plants wilt away.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Des mauvaises herbes et des vignes envahissantes poussent du sol dans un carré de 20 pieds à partir d'un point à portée. Pendant la durée du sort, ces plantes transforment le sol de la zone en terrain difficile.",
          "Une créature dans la zone lorsque vous lancez le sort doit réussir un jet de sauvegarde de Force ou être retenue par les plantes enchevêtrées jusqu'à la fin du sort. Une créature retenue par les plantes peut utiliser son action pour effectuer un jet de Force contre le DC de sauvegarde de votre sort. En cas de réussite, elle se libère.",
          "Lorsque le sort se termine, les plantes invoquées se fanent.",
        ],
      },
    ],
  },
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
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell allows you to move at an incredible pace. When you cast this spell, and then as a bonus action on each of your turns until the spell ends, you can take the Dash action.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort vous permet de vous déplacer à une vitesse incroyable. Lorsque vous lancez ce sort, puis en tant qu'action bonus à chacun de vos tours jusqu'à la fin du sort, vous pouvez effectuer l'action Dash.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Each object in a 20-foot cube within range is outlined in blue, green, or violet light (your choice). Any creature in the area when the spell is cast is also outlined in light if it fails a Dexterity saving throw. For the duration, objects and affected creatures shed dim light in a 10-foot radius.",
          "Any attack roll against an affected creature or object has advantage if the attacker can see it, and the affected creature or object can't benefit from being invisible.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Chaque objet dans un cube de 20 pieds à portée est entouré d'une lumière bleue, verte ou violette (au choix). Toute créature dans la zone lorsque le sort est lancé est également entourée de lumière si elle échoue à un jet de sauvegarde de Dextérité. Pendant la durée du sort, les objets et les créatures affectées émettent une faible lumière dans un rayon de 10 pieds.",
          "Tout jet d'attaque contre une créature ou un objet affecté a un avantage si l'attaquant peut le voir, et la créature ou l'objet affecté ne peut pas bénéficier de son invisibilité.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Bolstering yourself with a necromantic facsimile of life, you gain 1d4 + 4 temporary hit points for the duration.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you gain 5 additional temporary hit points for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En vous renforçant avec un fac-similé nécromantique de vie, vous gagnez 1d4 + 4 points de vie temporaires pendant la durée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous gagnez 5 points de vie temporaires supplémentaires pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
};

export const FEATHER_FALL: Spell = {
  name: SpellName.FEATHER_FALL,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.REACTION },
  ritual: false,
  range: 60,
  components: {
    values: [
      SpellComponent.VERBAL,
      SpellComponent.SOMMATIC,
      SpellComponent.MATERIAL,
    ],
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Choose up to five falling creatures within range. A falling creature's rate of descent slows to 60 feet per round until the spell ends. If the creature lands before the spell ends, it takes no falling damage and can land on its feet, and the spell ends for that creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Choisissez jusqu'à cinq créatures en chute libre à portée. La vitesse de chute d'une créature en chute libre ralentit à 60 pieds par round jusqu'à la fin du sort. Si la créature atterrit avant la fin du sort, elle ne subit aucun dégât de chute et peut atterrir sur ses pieds, et le sort se termine pour cette créature.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the service of a familiar, a spirit that takes an animal form you choose: bat, cat, crab, frog (toad), hawk, lizard, octopus, owl, poisonous snake, fish (quipper), rat, raven, sea horse, spider, or weasel. Appearing in an unoccupied space within range, the familiar has the statistics of the chosen form, though it is a celestial, fey, or fiend (your choice) instead of a beast.",
          "Your familiar acts independently of you, but it always obeys your commands. In combat, it rolls its own initiative and acts on its own turn. A familiar can't attack, but it can take other actions as normal",
          "When the familiar drops to 0 hit points, it disappears, leaving behind no physical form. It reappears after you cast this spell again. As an action, you can temporarily dismiss the familiar to a pocket dimension. Alternatively, you can dismiss it forever. As an action while it is temporarily dismissed, you can cause it to reappear in any unoccupied space within 30 feet of you. Whenever the familiar drops to 0 hit points or disappears into the pocket dimension, it leaves behind in its space anything it was wearing or carrying.",
          "While your familiar is within 100 feet of you, you can communicate with it telepathically. Additionally, as an action, you can see through your familiar's eyes and hear what it hears until the start of your next turn, gaining the benefits of any special senses that the familiar has. During this time, you are deaf and blind with regard to your own senses.",
          "You can't have more than one familiar at a time. If you cast this spell while you already have a familiar, you instead cause it to adopt a new form. Choose one of the forms from the above list. Your familiar transforms into the chosen creature.",
          "Finally, when you cast a spell with a range of touch, your familiar can deliver the spell as if it had cast the spell. Your familiar must be within 100 feet of you, and it must use its reaction to deliver the spell when you cast it. If the spell requires an attack roll, you use your attack modifier for the roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez le service d'un familier, un esprit qui prend une forme animale de votre choix : chauve-souris, chat, crabe, grenouille (crapaud), faucon, lézard, pieuvre, hibou, serpent venimeux, poisson (quipper), rat, corbeau, hippocampe, araignée ou belette. Apparaissant dans un espace inoccupé à portée, le familier a les statistiques de la forme choisie, bien qu'il soit un céleste, une fée ou un démon (votre choix) au lieu d'une bête.",
          "Votre familier agit indépendamment de vous, mais il obéit toujours à vos ordres. En combat, il lance sa propre initiative et agit à son tour. Un familier ne peut pas attaquer, mais il peut effectuer d'autres actions normalement",
          "Lorsque le familier tombe à 0 point de vie, il disparaît, ne laissant derrière lui aucune forme physique. Il réapparaît après que vous ayez lancé à nouveau ce sort. En tant qu'action, vous pouvez renvoyer temporairement le familier dans une dimension de poche. Alternativement, vous pouvez le renvoyer pour toujours. En tant qu'action pendant qu'il est temporairement renvoyé, vous pouvez le faire réapparaître dans n'importe quelle dimension ",
          "Tant que votre familier est à moins de 100 pieds de vous, vous pouvez communiquer avec lui par télépathie. De plus, en tant qu'action, vous pouvez voir à travers les yeux de votre familier et entendre ce qu'il entend jusqu'au début de votre prochain tour, gagnant les avantages de tous les sens spéciaux que le familier possède. Pendant ce temps, vous êtes sourd et aveugle en ce qui concerne vos propres sens.",
          "Vous ne pouvez pas avoir plus d'un familier à la fois. Si vous lancez ce sort alors que vous avez déjà un familier, vous lui faites adopter une nouvelle forme. Choisissez l'une des formes de la liste ci-dessus. Votre familier se transforme en la créature choisie.",
          "Enfin, lorsque vous lancez un sort avec une portée de contact, votre familier peut lancer le sort comme s'il l'avait lancé. Votre familier doit être à moins de 100 pieds de vous et il doit utiliser sa réaction pour lancer le sort lorsque vous le lancez. Si le sort nécessite un jet d'attaque, vous utilisez votre modificateur d'attaque pour le jet. ",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a 20-foot-radius sphere of fog centered on a point within range. The sphere spreads around corners, and its area is heavily obscured. It lasts for the duration or until a wind of moderate or greater speed (at least 10 miles per hour) disperses it.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the radius of the fog increases by 20 feet for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de brouillard de 20 pieds de rayon centrée sur un point à portée. La sphère s'étend dans les coins et sa zone est fortement obscurcie. Elle dure pendant toute la durée du sort ou jusqu'à ce qu'un vent de vitesse modérée ou supérieure (au moins 10 miles/h) la disperse.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, le rayon du brouillard augmente de 20 pieds pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Up to ten berries appear in your hand and are infused with magic for the duration. A creature can use its action to eat one berry. Eating a berry restores 1 hit point, and the berry provides enough nourishment to sustain a creature for one day.",
          "The berries lose their potency if they have not been consumed within 24 hours of the casting of this spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à dix baies apparaissent dans votre main et sont imprégnées de magie pendant la durée du sort. Une créature peut utiliser son action pour manger une baie. Manger une baie restaure 1 point de vie et la baie fournit suffisamment de nourriture pour nourrir une créature pendant une journée.",
          "Les baies perdent leur puissance si elles n'ont pas été consommées dans les 24 heures suivant le lancement de ce sort.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Slick grease covers the ground in a 10-foot square centered on a point within range and turns it into difficult terrain for the duration.",
          "When the grease appears, each creature standing in its area must succeed on a Dexterity saving throw or fall prone. A creature that enters the area or ends its turn there must also succeed on a Dexterity saving throw or fall prone.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "De la graisse glissante recouvre le sol dans un carré de 10 pieds centré sur un point à portée et le transforme en terrain difficile pendant la durée du sort.",
          "Lorsque la graisse apparaît, chaque créature se tenant dans sa zone doit réussir un jet de sauvegarde de Dextérité ou tomber à terre. Une créature qui entre dans la zone ou y termine son tour doit également réussir un jet de sauvegarde de Dextérité ou tomber à terre.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A flash of light streaks toward a creature of your choice within range. Make a ranged spell attack against the target. On a hit, the target takes 4d6 radiant damage, and the next attack roll made against this target before the end of your next turn has advantage, thanks to the mystical dim light glittering on the target until then.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un éclair de lumière jaillit vers une créature de votre choix à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit 4d6 dégâts radiants, et le prochain jet d'attaque effectué contre cette cible avant la fin de votre prochain tour bénéficie d'un avantage, grâce à la faible lumière mystique scintillant sur la cible jusqu'à ce moment-là.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature with a ranged weapon attack before this spell ends, this spell creates a rain of thorns that sprouts from your ranged weapon or ammunition. In addition to the normal effects of the attack, the target of the attack and each creature within 5 feet of it must make a Dexterity saving throw. A creature takes 1d10 piercing damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> If you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d10 for each slot level above 1st (to a maximum of 6d10).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous touchez une créature avec une attaque d'arme à distance avant la fin de ce sort, ce sort crée une pluie d'épines qui jaillit de votre arme à distance ou de vos munitions. En plus des effets normaux de l'attaque, la cible de l'attaque et chaque créature à 5 pieds d'elle doivent effectuer un jet de sauvegarde de Dextérité. Une créature subit 1d10 dégâts perforants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du 1er (jusqu'à un maximum de 6d10).",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A creature of your choice that you can see within range regains hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d4 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une créature de votre choix que vous pouvez voir à portée récupère des points de vie égaux à 1d4 + votre modificateur de lancement de sorts. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les soins augmentent de 1d4 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You point your finger, and the creature that damaged you is momentarily surrounded by hellish flames. The creature must make a Dexterity saving throw. It takes 2d10 fire damage on a failed save, or half as much damage on a successful one.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d10 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pointez votre doigt, et la créature qui vous a blessé est momentanément entourée de flammes infernales. La créature doit réussir un jet de sauvegarde de Dextérité. Elle subit 2d10 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A willing creature you touch is imbued with bravery. Until the spell ends, the creature is immune to being frightened and gains temporary hit points equal to your spellcasting ability modifier at the start of each of its turns. When the spell ends, the target loses any remaining temporary hit points from this spell.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une créature consentante que vous touchez est imprégnée de bravoure. Jusqu'à la fin du sort, la créature est immunisée contre la peur et gagne des points de vie temporaires égaux à votre modificateur de capacité de lancement de sorts au début de chacun de ses tours. Lorsque le sort se termine, la cible perd tous les points de vie temporaires restants de ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 necrotic damage to the target whenever you hit it with an attack. Also choose one ability when you cast the spell. The target has disadvantage on ability checks made with the chosen ability.",
          "If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to curse a new creature.",
          `A Remove Curse cast on the target ends this spell early.`,
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous jetez une malédiction sur une créature que vous pouvez voir à portée. Jusqu'à la fin du sort, vous infligez 1d6 dégâts nécrotiques supplémentaires à la cible chaque fois que vous la touchez avec une attaque. Choisissez également une capacité lorsque vous lancez le sort. La cible a un désavantage sur les tests de capacité effectués avec la capacité choisie.",
          "Si la cible tombe à 0 point de vie avant la fin de ce sort, vous pouvez utiliser une action bonus lors d'un tour ultérieur pour maudire une nouvelle créature.",
          `Un sort de suppression de malédiction lancé sur la cible met fin à ce sort plus tôt que prévu.`,
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou 4, vous pouvez maintenir votre concentration sur le sort pendant 8 heures maximum. Lorsque vous utilisez un emplacement de sort de niveau 5 ou supérieur, vous pouvez maintenir votre concentration sur le sort pendant 24 heures maximum.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You choose a creature you can see within range and mystically mark it as your quarry. Until the spell ends, you deal an extra 1d6 damage to the target whenever you hit it with a weapon attack, and you have advantage on any Wisdom (Perception) or Wisdom (Survival) check you make to find it. If the target drops to 0 hit points before this spell ends, you can use a bonus action on a subsequent turn of yours to mark a new creature.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 3rd or 4th level, you can maintain your concentration on the spell for up to 8 hours. When you use a spell slot of 5th level or higher, you can maintain your concentration on the spell for up to 24 hours.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous choisissez une créature que vous pouvez voir à portée et la marquez mystiquement comme votre proie. Jusqu'à la fin du sort, vous infligez 1d6 points de dégâts supplémentaires à la cible chaque fois que vous la touchez avec une attaque d'arme, et vous avez l'avantage sur tout test de Sagesse (Perception) ou de Sagesse (Survie) que vous effectuez pour la trouver. Si la cible tombe à 0 point de vie avant la fin de ce sort, vous pouvez utiliser une action bonus lors d'un tour ultérieur pour marquer une nouvelle créature.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou 4, vous pouvez maintenir votre concentration sur le sort pendant 8 heures maximum. Lorsque vous utilisez un emplacement de sort de niveau 5 ou supérieur, vous pouvez maintenir votre concentration sur le sort pendant 24 heures maximum.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You choose one object that you must touch throughout the casting of the spell. If it is a magic item or some other magic-imbued object, you learn its properties and how to use them, whether it requires attunement to use, and how many charges it has, if any. You learn whether any spells are affecting the item and what they are. If the item was created by a spell, you learn which spell created it.",
          "If you instead touch a creature throughout the casting, you learn what spells, if any, are currently affecting it.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous choisissez un objet que vous devez toucher tout au long de l'incantation du sort. S'il s'agit d'un objet magique ou d'un autre objet imprégné de magie, vous apprenez ses propriétés et comment les utiliser, s'il nécessite une harmonisation pour l'utiliser et combien de charges il possède, le cas échéant. Vous apprenez si des sorts affectent l'objet et lesquels. Si l'objet a été créé par un sort, vous apprenez quel sort l'a créé.",
          "Si vous touchez plutôt une créature tout au long de l'incantation, vous apprenez quels sorts, le cas échéant, l'affectent actuellement.",
        ],
      },
    ],
  },
};

export const ILLUSORY_SCRIPT: Spell = {
  name: SpellName.ILLUSORY_SCRIPT,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You write on parchment, paper, or some other suitable writing material and imbue it with a potent illusion that lasts for the duration.",
          "To you and any creatures you designate when you cast the spell, the writing appears normal, written in your hand, and conveys whatever meaning you intended when you wrote the text. To all others, the writing appears as if it were written in an unknown or magical script that is unintelligible. Alternatively, you can cause the writing to appear to be an entirely different message, written in a different hand and language, though the language must be one you know.",
          "Should the spell be dispelled, the original script and the illusion both disappear.",
          "A creature with truesight can read the hidden message.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous écrivez sur du parchemin, du papier ou tout autre support d'écriture approprié et vous l'imprégnez d'une puissante illusion qui dure toute la durée du sort.",
          "Pour vous et toutes les créatures que vous désignez lorsque vous lancez le sort, l'écriture apparaît normale, écrite de votre main, et transmet le sens que vous aviez prévu lorsque vous avez écrit le texte. Pour tous les autres, l'écriture apparaît comme si elle était écrite dans une écriture inconnue ou magique qui est inintelligible. Alternativement, vous pouvez faire en sorte que l'écriture apparaisse comme un message entièrement différent, écrit dans une main et une langue différentes, bien que la langue doive être une langue que vous connaissez.",
          "Si le sort est dissipé, l'écriture originale et l'illusion disparaissent toutes deux.",
          "Une créature dotée de la vision pure peut lire le message caché.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Make a melee spell attack against a creature you can reach. On a hit, the target takes 3d10 necrotic damage.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d10 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lancez une attaque de sort au corps à corps contre une créature que vous pouvez atteindre. En cas de succès, la cible subit 3d10 dégâts nécrotiques.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature. The creature's jump distance is tripled until the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature. La distance de saut de la créature est triplée jusqu'à la fin du sort.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a creature. The target’s speed increases by 10 feet until the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature. La vitesse de la cible augmente de 10 pieds jusqu'à la fin du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a willing creature who isn't wearing armor, and a protective magical force surrounds it until the spell ends. The target's base AC becomes 13 + its Dexterity modifier. The spell ends if the target dons armor or if you dismiss the spell as an action.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante qui ne porte pas d'armure, et une force magique protectrice l'entoure jusqu'à la fin du sort. Le AC de base de la cible devient 13 + son modificateur de Dextérité. Le sort se termine si la cible enfile une armure ou si vous annulez le sort comme action.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create three glowing darts of magical force. Each dart hits a creature of your choice that you can see within range. A dart deals 1d4 + 1 force damage to its target. The darts all strike simultaneously, and you can direct them to hit one creature or several.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the spell creates one more dart for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez trois fléchettes lumineuses de force magique. Chaque fléchette touche une créature de votre choix que vous pouvez voir à portée. Une fléchette inflige 1d4 + 1 point de dégâts de force à sa cible. Les fléchettes frappent toutes simultanément, et vous pouvez les diriger pour toucher une ou plusieurs créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, le sort crée une fléchette supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Until the spell ends, one willing creature you touch is protected against certain types of creatures: aberrations, celestials, elementals, fey, fiends, and undead.",
          "The protection grants several benefits. Creatures of those types have disadvantage on attack rolls against the target. The target also can't be charmed, frightened, or possessed by them. If the target is already charmed, frightened, or possessed by such a creature, the target has advantage on any new saving throw against the relevant effect.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, une créature consentante que vous touchez est protégée contre certains types de créatures : aberrations, célestes, élémentaires, fées, démons et morts-vivants.",
          "La protection confère plusieurs avantages. Les créatures de ces types ont un désavantage sur les jets d'attaque contre la cible. La cible ne peut pas non plus être charmée, effrayée ou possédée par elles. Si la cible est déjà charmée, effrayée ou possédée par une telle créature, la cible a l'avantage sur tout nouveau jet de sauvegarde contre l'effet concerné.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "All nonmagical food and drink within a 5-foot-radius sphere centered on a point of your choice within range is purified and rendered free of poison and disease.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Tous les aliments et boissons non magiques dans une sphère de 5 pieds de rayon centrée sur un point de votre choix à portée sont purifiés et rendus exempts de poison et de maladie.",
        ],
      },
    ],
  },
};

export const RAY_OF_SICKNESS: Spell = {
  name: SpellName.RAY_OF_SICKNESS,
  level: 1,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: true,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A ray of sickening greenish energy lashes out toward a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 2d8 poison damage and must make a Constitution saving throw. On a failed save, it is also poisoned until the end of your next turn.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d8 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon d'énergie verdâtre écœurante se dirige vers une créature à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit 2d8 dégâts de poison et doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, elle est également empoisonnée jusqu'à la fin de votre prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You ward a creature within range against attack. Until the spell ends, any creature who targets the warded creature with an attack or a harmful spell must first make a Wisdom saving throw. On a failed save, the creature must choose a new target or lose the attack or spell. This spell doesn't protect the warded creature from area effects, such as the explosion of a fireball.",
          "If the warded creature makes an attack, casts a spell that affects an enemy, or deals damage to another creature, this spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous protégez une créature à portée contre les attaques. Jusqu'à la fin du sort, toute créature qui cible la créature protégée avec une attaque ou un sort nuisible doit d'abord effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la créature doit choisir une nouvelle cible ou perdre l'attaque ou le sort. Ce sort ne protège pas la créature protégée des effets de zone, comme l'explosion d'une boule de feu.",
          "Si la créature protégée effectue une attaque, lance un sort qui affecte un ennemi ou inflige des blessures à une autre créature, ce sort prend fin.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit a creature wiht a melee weapon attack during the spell's duration, your weapon flares with white-hot intensity, and the attack deals an extra 1d6 fire damage to the target and causes the target to ignite in flames. At the start of each of its turns until the spell ends, the target must make a Constitution saving throw. On a failed save, it takes 1d6 fire damage. On a successful save, the spell ends. If the target or a creature within 5 feet of it uses an action to put out the flames, or if some other effect douses the flames (such as the target being submerged in water), the spell ends.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the initial extra damage dealt by the attack increases by 1d6 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme de mêlée pendant la durée du sort, votre arme s'embrase d'une intensité blanche et l'attaque inflige 1d6 dégâts de feu supplémentaires à la cible et la fait s'enflammer. Au début de chacun de ses tours jusqu'à la fin du sort, la cible doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, elle subit 1d6 dégâts de feu. En cas de réussite, le sort prend fin. Si la cible ou une créature à 5 pieds d'elle utilise une action pour éteindre les flammes, ou si un autre effet éteint les flammes (comme la cible submergée dans l'eau), le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts supplémentaires initiaux infligés par l'attaque augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from magic missile.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une barrière invisible de force magique apparaît et vous protège. Jusqu'au début de votre prochain tour, vous avez un bonus de +5 à la CA, y compris contre l'attaque déclenchante, et vous ne subissez aucun dégât des projectiles magiques.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A shimmering field appears and surrounds a creature of your choice within range, granting it a +2 bonus to AC for the duration.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un champ scintillant apparaît et entoure une créature de votre choix à portée, lui accordant un bonus de +2 à la CA pendant la durée.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create the image of an object, a creature, or some other visible phenomenon that is no larger than a 15-foot cube. The image appears at a spot within range and lasts for the duration. The image is purely visual; it isn't accompanied by sound, smell, or other sensory effects.",
          "You can use your action to cause the image to move to any spot within range. As the image changes location, you can alter its appearance so that its movements appear natural for the image. For example, if you create an image of a creature and move it, you can alter the image so that it appears to be walking.",
          "Physical interaction with the image reveals it to be an illusion, because things can pass through it. A creature that uses its action to examine the image can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the creature can see through the image.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez l'image d'un objet, d'une créature ou d'un autre phénomène visible qui ne dépasse pas un cube de 15 pieds. L'image apparaît à un endroit à portée et dure toute la durée de l'action. L'image est purement visuelle ; elle n'est accompagnée d'aucun son, odeur ou autre effet sensoriel.",
          "Vous pouvez utiliser votre action pour déplacer l'image vers n'importe quel endroit à portée. Lorsque l'image change d'emplacement, vous pouvez modifier son apparence afin que ses mouvements paraissent naturels pour l'image. Par exemple, si vous créez une image d'une créature et la déplacez, vous pouvez modifier l'image afin qu'elle semble marcher.",
          "L'interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des objets peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, la créature peut voir à travers l'image.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell sends creatures into a magical slumber. Roll 5d8; the total is how many hit points of creatures this spell can affect. Creatures within 20 feet of a point you choose within range are affected in ascending order of their current hit points (ignoring unconscious creatures).",
          "Starting with the creature that has the lowest current hit points, each creature affected by this spell falls unconscious until the spell ends, the sleeper takes damage, or someone uses an action to shake or slap the sleeper awake. Subtract each creature’s hit points from the total before moving on to the creature with the next lowest hit points. A creature’s hit points must be equal to or less than the remaining total for that creature to be affected.",
          "Undead and creatures immune to being charmed aren’t affected by this spell.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, roll an additional 2d8 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort plonge les créatures dans un sommeil magique. Lancez 5d8 ; le total correspond au nombre de points de vie des créatures que ce sort peut affecter. Les créatures situées à moins de 20 pieds d'un point que vous choisissez à portée sont affectées dans l'ordre croissant de leurs points de vie actuels (en ignorant les créatures inconscientes).",
          "En commençant par la créature qui a le moins de points de vie actuels, chaque créature affectée par ce sort tombe inconsciente jusqu'à ce que le sort se termine, que le dormeur subisse des dégâts ou que quelqu'un utilise une action pour secouer ou gifler le dormeur pour le réveiller. Soustrayez les points de vie de chaque créature du total avant de passer à la créature ayant le nombre de points de vie le plus bas suivant. Les points de vie d'une créature doivent être égaux ou inférieurs au total restant pour que cette créature soit affectée.",
          "Les morts-vivants et les créatures immunisées contre les charmes ne sont pas affectés par ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, lancez 2d8 supplémentaires pour chaque niveau d'emplacement supérieur au 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You gain the ability to comprehend and verbally communicate with beasts for the duration. The knowledge and awareness of many beasts is limited by their intelligence, but at minimum, beasts can give you information about nearby locations and monsters, including whatever they can perceive or have perceived within the past day. You might be able to persuade a beast to perform a small favor for you, at the DM's discretion.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous obtenez la capacité de comprendre et de communiquer verbalement avec les bêtes pendant la durée du jeu. Les connaissances et la conscience de nombreuses bêtes sont limitées par leur intelligence, mais au minimum, les bêtes peuvent vous donner des informations sur les lieux et les monstres à proximité, y compris tout ce qu'elles peuvent percevoir ou ont perçu au cours de la journée précédente. Vous pourrez peut-être persuader une bête de vous rendre un petit service, à la discrétion du DM.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A creature of your choice that you can see within range perceives everything as hilariously funny and falls into fits of laugher if this spell affects it. The target must succeed on a Wisdom saving throw of fall prone, becoming incapacitated and unable to stand up for the duration. A creature with an Intelligence score of 4 or less isn't affected.",
          "At the end of each of its turns, and each time it takes damage, the target can make another Wisdom saving throw. The target has advantage on the saving throw if it's triggered by damage. On a success, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une créature de votre choix que vous pouvez voir à portée perçoit tout comme hilarant et tombe dans des crises de rire si ce sort l'affecte. La cible doit réussir un jet de sauvegarde de Sagesse de chute à terre, devenant incapable de se relever pendant la durée du sort. Une créature avec une valeur d'Intelligence de 4 ou moins n'est pas affectée.",
          "A la fin de chacun de ses tours, et chaque fois qu'elle subit des dégâts, la cible peut effectuer un autre jet de sauvegarde de Sagesse. La cible a l'avantage sur le jet de sauvegarde s'il est déclenché par des dégâts. En cas de réussite, le sort prend fin.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell creates a circular, horizontal plane of force, 3 feet in diameter and 1 inch thick, that floats 3 feet above the ground in an unoccupied space of your choice that you can see within range. The disk remains for the duration, and can hold up to 500 pounds. If more weight is placed on it, the spell ends, and everything on the disk falls to the ground.",
          "The disk is immobile while you are within 20 feet of it. If you move more than 20 feet away from it, the disk follows you so that it remains within 20 feet of you. It can more across uneven terrain, up or down stairs, slopes and the like, but it can't cross an elevation change of 10 feet or more. For example, the disk can't move across a 10-foot-deep pit, nor could it leave such a pit if it was created at the bottom.",
          "If you move more than 100 feet from the disk (typically because it can't move around an obstacle to follow you), the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort crée un plan de force circulaire et horizontal, de 3 pieds de diamètre et 1 pouce d'épaisseur, qui flotte à 3 pieds au-dessus du sol dans un espace inoccupé de votre choix que vous pouvez voir à portée. Le disque reste pendant toute la durée et peut supporter jusqu'à 500 livres. Si plus de poids est placé dessus, le sort se termine et tout ce qui se trouve sur le disque tombe au sol.",
          "Le disque est immobile tant que vous êtes à moins de 20 pieds de lui. Si vous vous éloignez de plus de 20 pieds de lui, le disque vous suit de sorte qu'il reste à moins de 20 pieds de vous. Il peut traverser un terrain accidenté, monter ou descendre des escaliers, des pentes et autres, mais il ne peut pas franchir un changement d'élévation de 10 pieds ou plus. Par exemple, le disque ne peut pas traverser une fosse de 10 pieds de profondeur, ni quitter une telle fosse s'il a été créé au fond.",
          "Si vous vous éloignez de plus de 100 pieds du disque (généralement parce qu'il ne peut pas contourner un obstacle pour vous suivre), le sort se termine.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The first time you hit with a melee weapon attack during this spell's duration, your weapon rings with thunder that is audible within 300 feet of you, and the attack deals an extra 2d6 thunder damage to the target. Additionally, if the target is a creature, it must succeed on a Strength saving throw or be pushed 10 feet away from you and knocked prone.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La première fois que vous touchez avec une attaque d'arme de mêlée pendant la durée de ce sort, votre arme résonne d'un tonnerre audible à 300 pieds de vous et l'attaque inflige 2d6 dégâts de tonnerre supplémentaires à la cible. De plus, si la cible est une créature, elle doit réussir un jet de sauvegarde de Force ou être poussée à 10 pieds de vous et mise à terre.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A wave of thunderous force sweeps out from you. Each creature in a 15-foot cube originating from you must make a Constitution saving throw. On a failed save, a creature takes 2d8 thunder damage and is pushed 10 feet away from you. On a successful save, the creature takes half as much damage and isn't pushed.",
          "In addition, unsecured objects that are completely within the area of effect are automatically pushed 10 feet away from you by the spell's effect, and the spell emits a thunderous boom audible out to 300 feet.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d8 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une vague de force tonitruante vous balaye. Chaque créature dans un cube de 15 pieds provenant de vous doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 2d8 dégâts de foudre et est poussée à 10 pieds de vous. En cas de réussite, la créature subit la moitié de ces dégâts et n'est pas poussée.",
          "De plus, les objets non sécurisés qui se trouvent entièrement dans la zone d'effet sont automatiquement repoussés à 10 pieds de vous par l'effet du sort, et le sort émet un fracas tonitruant audible jusqu'à 300 pieds.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell creates an invisible, mindless, shapeless, Medium force that performs simple tasks at your command until the spell ends. The servant springs into existence in an unoccupied space on the ground within range. It has AC 10, 1 hit point, and a Strength of 2, and it can't attack. If it drops to 0 hit points, the spell ends.",
          "Once on each of your turns as a bonus action, you can mentally command the servant to move up to 15 feet and interact with an object. The servant can perform simple tasks that a human servant could do, such as fetching things, cleaning, mending, folding clothes, lighting fires, serving food, and pouring wine. Once you give the command, the servant performs the task to the best of its ability until it completes the task, then waits for your next command.",
          "If you command the servant to perform a task that would move it more than 60 feet away from you, the spell ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort crée une force invisible, sans esprit, sans forme, de taille moyenne, qui effectue des tâches simples à votre demande jusqu'à la fin du sort. Le serviteur apparaît dans un espace inoccupé au sol à portée. Il a une AC de 10, 1 point de vie et une force de 2, et il ne peut pas attaquer. S'il tombe à 0 point de vie, le sort prend fin.",
          "Une fois à chacun de vos tours, en tant qu'action bonus, vous pouvez commander mentalement au serviteur de se déplacer jusqu'à 15 pieds et d'interagir avec un objet. Le serviteur peut effectuer des tâches simples qu'un serviteur humain pourrait faire, comme aller chercher des choses, nettoyer, réparer, plier des vêtements, allumer des feux, servir de la nourriture et verser du vin. Une fois que vous avez donné l'ordre, le serviteur exécute la tâche au mieux de ses capacités jusqu'à ce qu'il ait terminé la tâche, puis attend votre prochain ordre.",
          "Si vous ordonnez au serviteur d'effectuer une tâche qui l'éloignerait de plus de 60 pieds de vous, le sort prend fin.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A beam of crackling, blue energy lances out toward a creature within range, forming a sustained arc of lightning between you and the target. Make a ranged spell attack against that creature. On a hit, the target takes 1d12 lightning damage, and on each of your turns for the duration, you can use your action to deal 1d12 lightning damage to the target automatically. The spell ends if you use your action to do anything else. The spell also ends if the target is ever outside the spell's range or if it has total cover from you.",
          "<strong>At Higher Levels.</strong> When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d12 for each slot level above 1st.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon d'énergie bleue crépitante se dirige vers une créature à portée, formant un arc de foudre soutenu entre vous et la cible. Lancez une attaque de sort à distance contre cette créature. En cas de succès, la cible subit 1d12 dégâts de foudre, et à chacun de vos tours pendant la durée du sort, vous pouvez utiliser votre action pour infliger automatiquement 1d12 dégâts de foudre à la cible. Le sort prend fin si vous utilisez votre action pour faire autre chose. Le sort prend également fin si la cible se trouve hors de portée du sort ou si elle est totalement à l'abri de vous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d12 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The next time you hit with a melee weapon attack during this spell's duration, your attack deals an extra 1d6 psychic damage. Additionally, if the target is a creature, it must make a Wisdom saving throw or be frightened of you until the spell ends. As an action, the creature can make a Wisdom check against your spell save DC to steel its resolve and end this spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous touchez avec une attaque d'arme de mêlée pendant la durée de ce sort, votre attaque inflige 1d6 dégâts psychiques supplémentaires. De plus, si la cible est une créature, elle doit réussir un jet de sauvegarde de Sagesse ou avoir peur de vous jusqu'à la fin du sort. En tant qu'action, la créature peut faire un jet de Sagesse contre le DC de sauvegarde de votre sort pour renforcer sa détermination et mettre fin à ce sort.",
        ],
      },
    ],
  },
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
