import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ShapeName } from "~dtos/enums/shape-name";
import { Source } from "~dtos/enums/source";
import { SpellComponent } from "~dtos/enums/spells/spellComponents";
import { TimeUnit } from "~dtos/enums/time-unit";
import Spell from "~dtos/types/spell.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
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

export const ACID_SPLASH: Spell = {
  name: SpellName.ACID_SPLASH,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 60,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You hurl a bubble of acid. Choose one or two creatures you can see within range. If you choose two, they must be within 5 feet of each other. A target must succeed on a Dexterity saving throw or take 1d6 acid damage.",
          "This spell’s damage increases by 1d6 when you reach 5th level (2d6), 11th level (3d6), and 17th level (4d6).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous lancez une bulle d'acide. Choisissez une ou deux créatures que vous pouvez voir à portée. Si vous en choisissez deux, elles doivent être à moins de 5 pieds l'une de l'autre. Une cible doit réussir un jet de sauvegarde de Dextérité ou subir 1d6 dégâts d'acide.",
          "Les dégâts de ce sort augmentent de 1d6 lorsque vous atteignez le niveau 5 (2d6), le niveau 11 (3d6) et le niveau 17 (4d6).",
        ],
      },
    ],
  },
};

export const BLADE_WARD: Spell = {
  name: SpellName.BLADE_WARD,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
  available: [ClassName.BARD, ClassName.SORCERER, ClassName.WARLOCK],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You extend your hand and trace a sigil of warding in the air. Until the end of your next turn, you have resistance against bludgeoning, piercing, and slashing damage dealt by weapon attacks",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous étendez votre main et tracez un sceau de protection dans l'air. Jusqu'à la fin de votre prochain tour, vous avez une résistance contre les dégâts contondants, perforants et tranchants infligés par les attaques d'armes",
        ],
      },
    ],
  },
};

export const CHILL_TOUCH: Spell = {
  name: SpellName.CHILL_TOUCH,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 120,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: false,
  school: NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a ghostly, skeletal hand in the space of a creature within range. Make a ranged spell attack against the creature to assail it with the chill of the grave. On a hit, the target takes 1d8 necrotic damage, and it can't regain hit points until the start of your next turn. Until then, the hand clings to the target.",
          "If you hit an undead target, it also has disadvantage on attack rolls against you until the end of your next turn.",
          "This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez une main fantomatique et squelettique dans l'espace d'une créature à portée. Lancez une attaque de sort à distance contre la créature pour l'assaillir avec le froid de la tombe. En cas de succès, la cible subit 1d8 dégâts nécrotiques et ne peut pas regagner de points de vie avant le début de votre prochain tour. Jusqu'à ce moment, la main s'accroche à la cible.",
          "Si vous touchez une cible morte-vivante, elle subit également un désavantage sur les jets d'attaque contre vous jusqu'à la fin de votre prochain tour.",
          "Les dégâts de ce sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
};

export const DANCING_LIGHTS: Spell = {
  name: SpellName.DANCING_LIGHTS,
  level: 0,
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
      en: "(A bit of phosphorus or wychwood, or a glowworm)",
      fr: "(Un peu de phosphore ou de bois de wychwood, ou un ver luisant)",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: EVOCATION,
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
          "You create up to four torch-sized lights within range, making them appear as torches, lanterns, or glowing orbs that hover in the air for the duration. You can also combine the four lights into one glowing vaguely humanoid form of Medium size. Whichever form you choose, each light sheds dim light in a 10-foot radius.",
          "As a bonus action on your turn, you can move the lights up to 60 feet to a new spot within range. A light must be within 20 feet of another light created by this spell, and a light winks out if it exceeds the spell's range.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez jusqu'à quatre lumières de la taille d'une torche à portée, les faisant apparaître comme des torches, des lanternes ou des orbes lumineuses qui flottent dans les airs pendant la durée du sort. Vous pouvez également combiner les quatre lumières en une seule forme vaguement humanoïde lumineuse de taille moyenne. Quelle que soit la forme que vous choisissez, chaque lumière diffuse une faible lumière dans un rayon de 10 pieds.",
          "En tant qu'action bonus lors de votre tour, vous pouvez déplacer les lumières jusqu'à 60 pieds vers un nouvel endroit à portée. Une lumière doit se trouver à moins de 20 pieds d'une autre lumière créée par ce sort, et une lumière s'éteint si elle dépasse la portée du sort.",
        ],
      },
    ],
  },
};

export const DRUIDCRAFT: Spell = {
  name: SpellName.DRUIDCRAFT,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Whispering to the spirits of nature, you create one of the following effects within range:",
          createUnorderedListDescription([
            "You create a tiny, harmless sensory effect that predicts what the weather will be at your location for the next 24 hours. The effect might manifest as a golden orb for clear skies, a cloud for rain, falling snowflakes for snow, and so on. This effect persists for 1 round.",
            "You instantly make a flower blossom, a seed pod open, or a leaf bud bloom.",
            "You create an instantaneous, harmless sensory effect, such as falling leaves, a puff of wind, the sound of a small animal, or the faint odor of skunk. The effect must fit in a 5-foot cube.",
            "You instantly light or snuff out a candle, a torch, or a small campfire.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En chuchotant aux esprits de la nature, vous créez l'un des effets suivants à portée :",
          createUnorderedListDescription([
            "Vous créez un effet sensoriel minuscule et inoffensif qui prédit le temps qu'il fera à votre emplacement pour les prochaines 24 heures. L'effet peut se manifester par un orbe doré pour un ciel dégagé, un nuage pour la pluie, des flocons de neige qui tombent pour la neige, etc. Cet effet persiste pendant 1 tour.",
            "Vous faites instantanément fleurir une fleur, ouvrir une gousse ou faire fleurir un bourgeon de feuille.",
            "Vous créez un effet sensoriel instantané et inoffensif, comme des feuilles qui tombent, une bouffée de vent, le bruit d'un petit animal ou la faible odeur d'une mouffette. L'effet doit tenir dans un cube de 5 pied.",
            "Vous allumez ou éteignez instantanément une bougie, une torche ou un petit feu de camp.",
          ]),
        ],
      },
    ],
  },
};

export const ELDRITCH_BLAST: Spell = {
  name: SpellName.ELDRITCH_BLAST,
  level: 0,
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
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A beam of crackling energy streaks toward a creature within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 force damage.",
          "The spell creates more than one beam when you reach higher levels: two beams at 5th level, three beams at 11th level, and four beams at 17th level. You can direct the beams at the same target or at different ones. Make a separate attack roll for each beam.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon d'énergie crépitante se dirige vers une créature à portée. Lancez une attaque à distance contre la cible. En cas de succès, la cible subit 1d10 dégâts de force.",
          "Le sort crée plusieurs rayons lorsque vous atteignez des niveaux supérieurs : deux rayons au niveau 5, trois rayons au niveau 11 et quatre rayons au niveau 17. Vous pouvez diriger les rayons vers la même cible ou vers des cibles différentes. Effectuez un jet d'attaque distinct pour chaque rayon.",
        ],
      },
    ],
  },
};

export const FRIENDS: Spell = {
  name: SpellName.FRIENDS,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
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
          "For the duration, you have advantage on all Charisma checks directed at one creature of your choice that isn’t hostile toward you. W hen the spell ends, the creature realizes that you used magic to influence its mood and becomes hostile towards you. A creature proneto violence might attack you. Another creature might seek retribution in other ways (at the DM ’s discretion),depending on the nature of your interaction with it",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée du sort, vous bénéficiez d'un avantage sur tous les tests de Charisme dirigés contre une créature de votre choix qui n'est pas hostile envers vous. Lorsque le sort se termine, la créature réalise que vous avez utilisé la magie pour influencer son humeur et devient hostile envers vous. Une créature encline à la violence peut vous attaquer. Une autre créature peut chercher à se venger d'une autre manière (à la discrétion du DM), en fonction de la nature de votre interaction avec elle",
        ],
      },
    ],
  },
};

export const FIRE_BOLT: Spell = {
  name: SpellName.FIRE_BOLT,
  level: 0,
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
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You hurl a mote of fire at a creature or object within range. Make a ranged spell attack against the target. On a hit, the target takes 1d10 fire damage. A flammable object hit by this spell ignites if it isn't being worn or carried.",
          "This spell's damage increases by 1d10 when you reach 5th level (2d10), 11th level (3d10), and 17th level (4d10).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous lancez une particule de feu sur une créature ou un objet à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit 1d10 dégâts de feu. Un objet inflammable touché par ce sort s'enflamme s'il n'est pas porté ou transporté.",
          "Les dégâts de ce sort augmentent de 1d10 lorsque vous atteignez le niveau 5 (2d10), le niveau 11 (3d10) et le niveau 17 (4d10).",
        ],
      },
    ],
  },
};

export const GUIDANCE: Spell = {
  name: SpellName.GUIDANCE,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 0,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: true,
  school: DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch one willing creature. Once before the spell ends, the target can roll a d4 and add the number rolled to one ability check of its choice. It can roll the die before or after making the ability check. The spell then ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Une fois avant la fin du sort, la cible peut lancer un d4 et ajouter le nombre obtenu à un test d'attribut de son choix. Elle peut lancer le dé avant ou après avoir effectué le test d'attribut. Le sort se termine alors.",
        ],
      },
    ],
  },
};

export const LIGHT: Spell = {
  name: SpellName.LIGHT,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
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
  concentration: false,
  school: EVOCATION,
  save: Ability.DEXTERITY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch one object that is no larger than 10 feet in any dimension. Until the spell ends, the object sheds bright light in a 20-foot radius and dim light for an additional 20 feet. The light can be colored as you like. Completely covering the object with something opaque blocks the light. The spell ends if you cast it again or dismiss it as an action.",
          "If you target an object held or worn by a hostile creature, that creature must succeed on a Dexterity saving throw to avoid the spell.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez un objet qui ne dépasse pas 10 pieds dans aucune dimension. Jusqu'à la fin du sort, l'objet émet une lumière vive dans un rayon de 20 pieds et une lumière tamisée sur 20 pieds supplémentaires. La lumière peut être colorée comme vous le souhaitez. Recouvrir complètement l'objet avec quelque chose d'opaque bloque la lumière. Le sort se termine si vous le relancez ou l'annulez comme action.",
          "Si vous ciblez un objet tenu ou porté par une créature hostile, cette créature doit réussir un jet de sauvegarde de Dextérité pour éviter le sort.",
        ],
      },
    ],
  },
};

export const MAGE_HAND: Spell = {
  name: SpellName.MAGE_HAND,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A spectral, floating hand appears at a point you choose within range. The hand lasts for the duration or until you dismiss it as an action. The hand vanishes if it is ever more than 30 feet away from you or if you cast this spell again.",
          "You can use your action to control the hand. You can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out of a vial. You can move the hand up to 30 feet each time you use it.",
          "The hand can't attack, activate magic items, or carry more than 10 pounds.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une main spectrale flottante apparaît à un point que vous choisissez dans la portée. La main dure pendant toute la durée du sort ou jusqu'à ce que vous la rejetiez comme action. La main disparaît si elle se trouve à plus de 30 pieds de vous ou si vous lancez à nouveau ce sort.",
          "Vous pouvez utiliser votre action pour contrôler la main. Vous pouvez utiliser la main pour manipuler un objet, ouvrir une porte ou un conteneur déverrouillé, ranger ou récupérer un objet d'un conteneur ouvert ou verser le contenu d'une fiole. Vous pouvez déplacer la main jusqu'à 30 pieds à chaque fois que vous l'utilisez.",
          "La main ne peut pas attaquer, activer des objets magiques ou porter plus de 10 livres.",
        ],
      },
    ],
  },
};

export const MENDING: Spell = {
  name: SpellName.MENDING,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.MINUTE },
  ritual: false,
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
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.CLERIC,
    ClassName.DRUID,
    ClassName.SORCERER,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell repairs a single break or tear in an object you touch, such as a broken chain link, two halves of a broken key, a torn cloak, or a leaking wineskin. As long as the break or tear is no larger than 1 foot in any dimension, you mend it, leaving no trace of the former damage.",
          "This spell can physically repair a magic item or construct, but the spell can't restore magic to such an object.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort répare une seule cassure ou déchirure dans un objet que vous touchez, comme un maillon de chaîne brisé, deux moitiés d'une clé cassée, une cape déchirée ou une outre qui fuit. Tant que la cassure ou la déchirure ne dépasse pas 1 pied dans n'importe quelle dimension, vous la réparez, ne laissant aucune trace des dégâts antérieurs.",
          "Ce sort peut réparer physiquement un objet magique ou une construction, mais le sort ne peut pas restaurer la magie d'un tel objet.",
        ],
      },
    ],
  },
};

export const MESSAGE: Spell = {
  name: SpellName.MESSAGE,
  level: 0,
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
      en: "A short piece of copper wire",
      fr: "Un petit morceau de fil de cuivre",
    },
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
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
          "You point your finger toward a creature within range and whisper a message. The target (and only the target) hears the message and can reply in a whisper that only you can hear.",
          "You can cast this spell through solid objects if you are familiar with the target and know it is beyond the barrier. Magical silence, 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood blocks the spell. The spell doesn't have to follow a straight line and can travel freely around corners or through openings.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pointez votre doigt vers une créature à portée et murmurez un message. La cible (et seulement la cible) entend le message et peut répondre dans un murmure que vous seul pouvez entendre.",
          "Vous pouvez lancer ce sort à travers des objets solides si vous connaissez la cible et savez qu'elle se trouve au-delà de la barrière. Un silence magique, 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois bloquent le sort. Le sort n'a pas besoin de suivre une ligne droite et peut se déplacer librement dans les coins ou à travers les ouvertures.",
        ],
      },
    ],
  },
};

export const MINOR_ILLUSION: Spell = {
  name: SpellName.MINOR_ILLUSION,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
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
  concentration: false,
  school: ILLUSION,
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
          "You create a sound or an image of an object within range that lasts for the duration. The illusion also ends if you dismiss it as an action or cast this spell again.",
          "If you create a sound, its volume can range from a whisper to a scream. It can be your voice, someone else's voice, a lion's roar, a beating of drums, or any other sound you choose. The sound continues unabated throughout the duration, or you can make discrete sounds at different times before the spell ends.",
          "If you create an image of an object--such as a chair, muddy footprints, or a small chest--it must be no larger than a 5-foot cube. The image can't create sound, light, smell, or any other sensory effect. Physical interaction with the image reveals it to be an illusion, because things can pass through it.",
          "If a creature uses its action to examine the sound or image, the creature can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the illusion becomes faint to the creature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un son ou une image d'un objet à portée qui dure toute la durée du sort. L'illusion prend également fin si vous l'annulez comme action ou si vous relancez ce sort.",
          "Si vous créez un son, son volume peut aller d'un murmure à un cri. Il peut s'agir de votre voix, de celle de quelqu'un d'autre, du rugissement d'un lion, d'un battement de tambour ou de tout autre son de votre choix. Le son continue sans interruption pendant toute la durée du sort, ou vous pouvez émettre des sons discrets à différents moments avant la fin du sort.",
          "Si vous créez une image d'un objet, comme une chaise, des empreintes de pas boueuses ou un petit coffre, elle ne doit pas être plus grande qu'un cube de 5 pieds. L'image ne peut pas créer de son, de lumière, d'odeur ou tout autre effet sensoriel. Une interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des objets peuvent la traverser.",
          "Si une créature utilise son action pour examiner le son ou l'image, elle peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, l'illusion devient faible pour la créature.",
        ],
      },
    ],
  },
};

export const POISON_SPRAY: Spell = {
  name: SpellName.POISON_SPRAY,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 0 },
  concentration: false,
  school: CONJURATION,
  save: Ability.CONSTITUTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You extend your hand toward a creature you can see within range and project a puff of noxious gas from your palm. The creature must succeed on a Constitution saving throw or take 1d12 poison damage.",
          "This spell's damage increases by 1d12 when you reach 5th level (2d12), 11th level (3d12), and 17th level (4d12).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous étendez votre main vers une créature que vous pouvez voir à portée et projetez une bouffée de gaz nocif depuis votre paume. La créature doit réussir un jet de sauvegarde de Constitution ou subir 1d12 dégâts de poison.",
          "Les dégâts de ce sort augmentent de 1d12 lorsque vous atteignez le niveau 5 (2d12), le niveau 11 (3d12) et le niveau 17 (4d12).",
        ],
      },
    ],
  },
};

export const PRESTIGITATION: Spell = {
  name: SpellName.PRESTIGITATION,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 10,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.HOUR },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [
    ClassName.BARD,
    ClassName.SORCERER,
    ClassName.WARLOCK,
    ClassName.WIZARD,
    ClassName.ARTIFICER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "This spell is a minor magical trick that novice spellcasters use for practice. You create one of the following magical effects within range:",
          createUnorderedListDescription([
            "You create an instantaneous, harmless sensory effect, such as a shower of sparks, a puff of wind, faint musical notes, or an odd odor.",
            "You instantaneously light or snuff out a candle, a torch, or a small campfire.",
            "You instantaneously clean or soil an object no larger than 1 cubic foot.",
            "You chill, warm, or flavor up to 1 cubic foot of nonliving material for 1 hour.",
            "You make a color, a small mark, or a symbol appear on an object or a surface for 1 hour.",
            "You create a nonmagical trinket or an illusory image that can fit in your hand and that lasts until the end of your next turn.",
          ]),
          "If you cast this spell multiple times, you can have up to three of its non-instantaneous effects active at a time, and you can dismiss such an effect as an action.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Ce sort est un tour de magie mineur que les lanceurs de sorts novices utilisent pour s'entraîner. Vous créez l'un des effets magiques suivants à portée :",
          createUnorderedListDescription([
            "Vous créez un effet sensoriel instantané et inoffensif, comme une pluie d'étincelles, une bouffée de vent, de faibles notes de musique ou une odeur étrange.",
            "Vous allumez ou éteignez instantanément une bougie, une torche ou un petit feu de camp.",
            "Vous nettoyez ou salissez instantanément un objet ne dépassant pas 1 pied cube.",
            "Vous refroidissez, réchauffez ou aromatisez jusqu'à 1 pied cube de matière non vivante pendant 1 heure.",
            "Vous faites apparaître une couleur, une petite marque ou un symbole sur un objet ou une surface pendant 1 heure.",
            "Vous créez un bibelot non magique ou une image illusoire qui peut tenir dans votre main et qui dure jusqu'à la fin de votre prochain tour.",
          ]),
          "Si vous lancez ce sort plusieurs fois, vous pouvez avoir jusqu'à trois de ses effets non instantanés actifs à la fois, et vous pouvez annuler un tel effet en tant qu'action.",
        ],
      },
    ],
  },
};

export const PRODUCE_FLAME: Spell = {
  name: SpellName.PRODUCE_FLAME,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: -1,
  components: {
    values: [SpellComponent.VERBAL, SpellComponent.SOMMATIC],
  },
  duration: { value: 10, unit: TimeUnit.MINUTE },
  concentration: false,
  school: CONJURATION,
  source: Source.PLAYER_HANDBOOK,
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A flickering flame appears in your hand. The flame remains there for the duration and harms neither you nor your equipment. The flame sheds bright light in a 10-foot radius and dim light for an additional 10 feet. The spell ends if you dismiss it as an action or if you cast it again.",
          "You can also attack with the flame, although doing so ends the spell. When you cast this spell, or as an action on a later turn, you can hurl the flame at a creature within 30 feet of you. Make a ranged spell attack. On a hit, the target takes 1d8 fire damage.",
          "This spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Une flamme vacillante apparaît dans votre main. La flamme reste là pendant toute la durée du sort et ne vous blesse ni vous ni votre équipement. La flamme projette une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires. Le sort prend fin si vous l'annulez comme action ou si vous le relancez.",
          "Vous pouvez également attaquer avec la flamme, bien que cela mette fin au sort. Lorsque vous lancez ce sort, ou comme action lors d'un tour ultérieur, vous pouvez lancer la flamme sur une créature à 30 pieds ou moins de vous. Lancez une attaque de sort à distance. En cas de succès, la cible subit 1d8 dégâts de feu.",
          "Les dégâts de ce sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
};

export const RAY_OF_FROST: Spell = {
  name: SpellName.RAY_OF_FROST,
  level: 0,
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
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A frigid beam of blue-white light streaks toward a creature within range. Make a ranged spell attack against the target. On a hit, it takes 1d8 cold damage, and its speed is reduced by 10 feet until the start of your next turn.",
          "The spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière bleu-blanc glaciale jaillit vers une créature à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, elle subit 1d8 dégâts de froid et sa vitesse est réduite de 10 pieds jusqu'au début de votre prochain tour.",
          "Les dégâts du sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
};

export const RESISTANCE: Spell = {
  name: SpellName.RESISTANCE,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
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
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC, ClassName.DRUID, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch one willing creature. Once before the spell ends, the target can roll a d4 and add the number rolled to one saving throw of its choice. It can roll the die before or after making the saving throw. The spell then ends.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Une fois avant la fin du sort, la cible peut lancer un d4 et ajouter le nombre obtenu à un jet de sauvegarde de son choix. Elle peut lancer le dé avant ou après avoir effectué le jet de sauvegarde. Le sort se termine alors.",
        ],
      },
    ],
  },
};

export const SACRED_FLAME: Spell = {
  name: SpellName.SACRED_FLAME,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Flame-like radiance descends on a creature that you can see within range. The target must succeed on a Dexterity saving throw or take 1d8 radiant damage. The target gains no benefit from cover for this saving throw.",
          "The spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un rayonnement semblable à celui d'une flamme descend sur une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Dextérité ou subir 1d8 dégâts radiants. La cible ne bénéficie d'aucun avantage de couverture pour ce jet de sauvegarde.",
          "Les dégâts du sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
};

export const SHILLELAGH: Spell = {
  name: SpellName.SHILLELAGH,
  level: 0,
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
      en: "Mistletoe, a shamrock leaf, and a club or quarterstaff",
      fr: "Du gui, une feuille de trèfle et une massue ou un bâton",
    },
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  attackRoll: true,
  edition: 2014,
  available: [ClassName.DRUID],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The wood of a club or quarterstaff you are holding is imbued with nature's power. For the duration, you can use your spellcasting ability instead of Strength for the attack and damage rolls of melee attacks using that weapon, and the weapon's damage die becomes a d8. The weapon also becomes magical, if it isn't already. The spell ends if you cast it again or if you let go of the weapon.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le bois d'une massue ou d'un bâton que vous tenez est imprégné de la puissance de la nature. Pendant la durée du sort, vous pouvez utiliser votre capacité de lancer de sorts au lieu de la Force pour les jets d'attaque et de dégâts des attaques au corps à corps utilisant cette arme, et le dé de dégâts de l'arme devient un d8. L'arme devient également magique, si ce n'est pas déjà le cas. Le sort prend fin si vous le lancez à nouveau ou si vous lâchez l'arme.",
        ],
      },
    ],
  },
};

export const SHOCKING_GRASP: Spell = {
  name: SpellName.SHOCKING_GRASP,
  level: 0,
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
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Lightning springs from your hand to deliver a shock to a creature you try to touch. Make a melee spell attack against the target. You have advantage on the attack roll if the target is wearing armor made of metal. On a hit, the target takes 1d8 lightning damage, and it can't take reactions until the start of its next turn.",
          "The spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "La foudre jaillit de votre main pour infliger un choc électrique à une créature que vous essayez de toucher. Lancez une attaque de sort au corps à corps contre la cible. Vous avez l'avantage sur le jet d'attaque si la cible porte une armure en métal. En cas de coup, la cible subit 1d8 dégâts de foudre et ne peut pas subir de réactions avant le début de son prochain tour.",
          "Les dégâts du sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
};

export const SPARE_THE_DYING: Spell = {
  name: SpellName.SPARE_THE_DYING,
  level: 0,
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
  available: [ClassName.CLERIC, ClassName.ARTIFICER],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You touch a living creature that has 0 hit points. The creature becomes stable. This spell has no effect on undead or constructs.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature vivante qui a 0 point de vie. La créature devient stable. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
        ],
      },
    ],
  },
};

export const THAUMATURGY: Spell = {
  name: SpellName.THAUMATURGY,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.VERBAL],
  },
  duration: { value: 1, unit: TimeUnit.MINUTE },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  available: [ClassName.CLERIC],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You manifest a minor wonder, a sign of supernatural power, within range. You create one of the following magical effects within range:",
          createUnorderedListDescription([
            "Your voice booms up to three times as loud as normal for 1 minute.",
            "You cause flames to flicker, brighten, dim, or change color for 1 minute.",
            "You cause harmless tremors in the ground for 1 minute.",
            "You create an instantaneous sound that originates from a point of your choice within range, such as a rumble of thunder, the cry of a raven, or ominous whispers.",
            "You instantaneously cause an unlocked door or window to fly open or slam shut.",
            "You alter the appearance of your eyes for 1 minute.",
          ]),
          "If you cast this spell multiple times, you can have up to three of its 1-minute effects active at a time, and you can dismiss such an effect as an action.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous manifestez une merveille mineure, un signe de pouvoir surnaturel, à portée. Vous créez l'un des effets magiques suivants à portée :",
          createUnorderedListDescription([
            "Votre voix résonne jusqu'à trois fois plus fort que d'habitude pendant 1 minute.",
            "Vous faites scintiller, s'éclaircir, s'atténuer ou changer de couleur les flammes pendant 1 minute.",
            "Vous provoquez des tremblements inoffensifs dans le sol pendant 1 minute.",
            "Vous créez un son instantané qui provient d'un point de votre choix à portée, comme un grondement de tonnerre, le cri d'un corbeau ou des murmures inquiétants.",
            "Vous faites instantanément s'ouvrir ou se fermer brusquement une porte ou une fenêtre déverrouillée.",
            "Vous modifiez l'apparence de vos yeux pendant 1 minute.",
          ]),
          "Si vous lancez ce sort plusieurs fois, vous pouvez avoir jusqu'à trois de ses effets d'une minute actifs en même temps temps, et vous pouvez rejeter un tel effet comme action.",
        ],
      },
    ],
  },
};

export const THORN_WHIP: Spell = {
  name: SpellName.THORN_WHIP,
  level: 0,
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
      en: "The stem o f a plant with thorns",
      fr: "La tige d'une plante avec des épines",
    },
  },
  duration: { value: 0 },
  concentration: false,
  school: TRANSMUTATION,
  source: Source.PLAYER_HANDBOOK,
  attackRoll: true,
  edition: 2014,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You create a long, vine-like whip covered in thorns that lashes out at your com m and toward a creature in range. Make a m elee spell attack against the target. If the attack hits, the creature takes 1d6 piercing damage, and if the creature is Large or smaller, you pull the creature up to 10 feet closer to you.",
          "This spell’s damage increases by 1d6 w hen you reach 5th level (2d6), 11th level (3d6), and 17th level (4d6).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous créez un long fouet semblable à une vigne, couvert d'épines, qui frappe votre commandant et une créature à portée. Lancez une attaque de mêlée contre la cible. Si l'attaque touche, la créature subit 1d6 dégâts perforants, et si la créature est de taille Grande ou plus petite, vous attirez la créature jusqu'à 10 pieds plus près de vous.",
          "Les dégâts de ce sort augmentent de 1d6 lorsque vous atteignez le niveau 5 (2d6), le niveau 11 (3d6) et le niveau 17 (4d6).",
        ],
      },
    ],
  },
};

export const TRUE_STRIKE: Spell = {
  name: SpellName.TRUE_STRIKE,
  level: 0,
  castingTime: { value: 1, unit: TimeUnit.ACTION },
  ritual: false,
  range: 30,
  components: {
    values: [SpellComponent.SOMMATIC],
  },
  duration: { value: 1, unit: TimeUnit.ROUND },
  concentration: true,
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
          "You point a finger at a target in range. Your magic grants you a brief insight into the target's defenses. On your next turn, you gain advantage on your first attack roll against the target, provided that this spell hasn't ended.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pointez un doigt vers une cible à portée. Votre magie vous donne un bref aperçu des défenses de la cible. Lors de votre prochain tour, vous obtenez un avantage sur votre premier jet d'attaque contre la cible, à condition que ce sort ne soit pas terminé.",
        ],
      },
    ],
  },
};

export const VICIOUS_MOCKERY: Spell = {
  name: SpellName.VICIOUS_MOCKERY,
  level: 0,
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
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You unleash a string of insults laced with subtle enchantments at a creature you can see within range. If the target can hear you (though it need not understand you), it must succeed on a Wisdom saving throw or take 1d4 psychic damage and have disadvantage on the next attack roll it makes before the end of its next turn.",
          "This spell's damage increases by 1d4 when you reach 5th level (2d4), 11th level (3d4), and 17th level (4d4).",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous lancez une série d'insultes mêlées de subtils enchantements sur une créature que vous pouvez voir à portée. Si la cible peut vous entendre (bien qu'elle n'ait pas besoin de vous comprendre), elle doit réussir un jet de sauvegarde de Sagesse ou subir 1d4 dégâts psychiques et avoir un désavantage sur le prochain jet d'attaque qu'elle effectue avant la fin de son prochain tour.",
          "Les dégâts de ce sort augmentent de 1d4 lorsque vous atteignez le niveau 5 (2d4), le niveau 11 (3d4) et le niveau 17 (4d4).",
        ],
      },
    ],
  },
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
