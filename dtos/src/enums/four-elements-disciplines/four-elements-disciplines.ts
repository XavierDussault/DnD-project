import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { ActionGrant } from "~dtos/types/action-grant";
import { OptionEffects, SpellGrant } from "~dtos/types/feature-effects.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import DescriptionText from "~dtos/utils/DescriptionText";
import { ClassName } from "../class-name";
import { SharedResourceId } from "../shared-resource-id";
import { TimeUnit } from "../time-unit";
import { FourElementsDisciplineName } from "./four-elements-disciplines-name";

export interface FourElementsDiscipline extends DescriptionText, OptionEffects {
  name: FourElementsDisciplineName;
  level?: number;
  actionGrants?: ActionGrant[];
}

const KI_UPCAST_MIN_LEVEL = 5;

const getMaxKiPerSpell = (character: Character) => {
  const monkLevel =
    character.classes.find(({ name }) => name === ClassName.MONK)?.level ?? 0;

  return monkLevel < KI_UPCAST_MIN_LEVEL
    ? undefined
    : Math.floor((monkLevel - 1) / 4) + 2;
};

const getKiSpellGrant = (spellName: SpellName, cost: number): SpellGrant => ({
  spellName,
  casting: {
    kind: "resource",
    resourceId: SharedResourceId.MONK_KI_POINTS,
    cost,
    getMaxCost: getMaxKiPerSpell,
  },
});

export const BREATH_OF_WINTER: FourElementsDiscipline = {
  name: FourElementsDisciplineName.BREATH_OF_WINTER,
  level: 17,
  spellGrants: [getKiSpellGrant(SpellName.CONE_OF_COLD, 6)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 6 ki points to cast Cone of Cold."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 6 points de ki pour lancer Cône de froid.",
        ],
      },
    ],
  },
};

export const CLENCH_OF_THE_NORTH_WIND: FourElementsDiscipline = {
  name: FourElementsDisciplineName.CLENCH_OF_THE_NORTH_WIND,
  level: 6,
  spellGrants: [getKiSpellGrant(SpellName.HOLD_PERSON, 3)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 3 ki points to cast Hold Person."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 3 points de ki pour lancer Immobiliser un humanoïde.",
        ],
      },
    ],
  },
};

export const ELEMENTAL_ATTUNEMENT: FourElementsDiscipline = {
  name: FourElementsDisciplineName.ELEMENTAL_ATTUNEMENT,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Elemental Attunement",
      nameFr: "Harmonisation élémentaire",
      shortDescriptionEn:
        "You can use your action to briefly control elemental forces within 30 feet of you",
      shortDescriptionFr:
        "Vous pouvez utiliser votre action pour contrôler brièvement les forces élémentaires à moins de 30 pieds de vous.",
      actionTime: TimeUnit.ACTION,
      range: 30,
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can use your action to briefly control elemental forces within 30 feet of you, causing one of the following effects of your choice:",
          createUnorderedListDescription([
            "Create a harmless, instantaneous sensory effect related to air, earth, fire, or water such as a shower of sparks, a puff of wind, a spray of light mist, or a gentle rumbling of stone.",
            "Instantaneously light or snuff out a candle, a torch, or a small campfire.",
            "Chill or warm up to 1 pound of nonliving material for up to 1 hour.",
            "Cause earth, fire, water, or mist that can fit within a 1-foot cube to shape itself into a crude form you designate for 1 minute.",
          ]),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez utiliser votre action pour contrôler brièvement les forces élémentaires à moins de 30 pieds de vous, provoquant l'un des effets suivants de votre choix :",
          createUnorderedListDescription([
            "Créez un effet sensoriel instantané et inoffensif lié à l'air, à la terre, au feu ou à l'eau, comme une pluie d'étincelles, une bouffée de vent, un jet de brume légère ou un doux grondement de pierre.",
            "Allumez ou éteignez instantanément une bougie, une torche ou un petit feu de camp.",
            "Réfrigérer ou réchauffer jusqu’à 1 livre de matière non vivante pendant 1 heure maximum.",
            "Faites en sorte que la terre, le feu, l'eau ou la brume qui peuvent tenir dans un cube de 1 pied se façonnent en une forme brute que vous désignez pendant 1 minute.",
          ]),
        ],
      },
    ],
  },
};

export const ETERNAL_MOUNTAIN_DEFENSE: FourElementsDiscipline = {
  name: FourElementsDisciplineName.ETERNAL_MOUNTAIN_DEFENSE,
  level: 17,
  spellGrants: [getKiSpellGrant(SpellName.STONESKIN, 5)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can spend 5 ki points to cast Stoneskin, targeting yourself.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 5 points de ki pour lancer Peau de pierre en vous ciblant vous-même.",
        ],
      },
    ],
  },
};

export const FANGS_OF_THE_FIRE_SNAKE: FourElementsDiscipline = {
  name: FourElementsDisciplineName.FANGS_OF_THE_FIRE_SNAKE,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Fangs of the Fire Snake",
      nameFr: "Crochets du serpent de feu",
      shortDescriptionEn:
        "When you use the Attack action on your turn, you can spend 1 ki point to cause tendrils of flame to stretch out from your fists and feet.",
      shortDescriptionFr:
        "Lorsque vous utilisez l'action Attaquer pendant votre tour, vous pouvez dépenser 1 point de ki pour faire jaillir des flammes de vos poings et de vos pieds.",
      actionTime: TimeUnit.ACTION,
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you use the Attack action on your turn, you can spend 1 ki point to cause tendrils of flame to stretch out from your fists and feet. Your reach with your unarmed strikes increases by 10 feet for that action, as well as the rest of the turn. A hit with such an attack deals fire damage instead of bludgeoning damage, and if you spend 1 ki point when the attack hits, it also deals an extra 1d10 fire damage.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous utilisez l'action Attaquer pendant votre tour, vous pouvez dépenser 1 point de ki pour faire jaillir des flammes de vos poings et de vos pieds. Votre portée à mains nues augmente de 10 pieds pour cette action, ainsi que pour le reste du tour. Une telle attaque inflige des dégâts de feu au lieu de dégâts contondants, et si vous dépensez 1 point de ki au moment de l'attaque, elle inflige également 1d10 dégâts de feu supplémentaires.",
        ],
      },
    ],
  },
};

export const FIST_OF_FOUR_THUNDERS: FourElementsDiscipline = {
  name: FourElementsDisciplineName.FIST_OF_FOUR_THUNDERS,
  spellGrants: [getKiSpellGrant(SpellName.THUNDERWAVE, 2)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 2 ki points to cast Thunderwave."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 2 points de ki pour lancer Vague Tonnante.",
        ],
      },
    ],
  },
};

export const FIST_OF_UNBROKEN_AIR: FourElementsDiscipline = {
  name: FourElementsDisciplineName.FIST_OF_UNBROKEN_AIR,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Fist of the Unbroken Air",
      nameFr: "Poing de l'air comprimé",
      shortDescriptionEn:
        "You can create a blast of compressed air that strikes like a mighty fist. As an action, you can spend 2 ki points and choose a creature within 30 feet of you. That creature must make a Strength saving throw. On a failed save, the creature takes 3d10 bludgeoning damage, plus an extra 1d10 bludgeoning damage for each additional ki point you spend, and you can push the creature up to 20 feet away from you and knock it prone. On a successful save, the creature takes half as much damage, and you don't push it or knock it prone.",
      shortDescriptionFr:
        "Vous pouvez créer une explosion d'air comprimé aussi puissante qu'un poing puissant. Comme action, vous pouvez dépenser 2 points de ki et choisir une créature à 30 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Force. En cas d'échec, la créature subit 3d10 dégâts contondants, plus 1d10 dégâts contondants supplémentaires pour chaque point de ki supplémentaire dépensé. Vous pouvez également la repousser jusqu'à 20 pieds et la mettre à terre. En cas de réussite, la créature subit la moitié des dégâts, et vous ne la poussez pas et ne la mettez pas à terre.",
      actionTime: TimeUnit.ACTION,
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can create a blast of compressed air that strikes like a mighty fist. As an action, you can spend 2 ki points and choose a creature within 30 feet of you. That creature must make a Strength saving throw. On a failed save, the creature takes 3d10 bludgeoning damage, plus an extra 1d10 bludgeoning damage for each additional ki point you spend, and you can push the creature up to 20 feet away from you and knock it prone. On a successful save, the creature takes half as much damage, and you don't push it or knock it prone.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez créer une explosion d'air comprimé aussi puissante qu'un poing puissant. Comme action, vous pouvez dépenser 2 points de ki et choisir une créature à 30 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Force. En cas d'échec, la créature subit 3d10 dégâts contondants, plus 1d10 dégâts contondants supplémentaires pour chaque point de ki supplémentaire dépensé. Vous pouvez également la repousser jusqu'à 20 pieds et la mettre à terre. En cas de réussite, la créature subit la moitié des dégâts, et vous ne la poussez pas et ne la mettez pas à terre.",
        ],
      },
    ],
  },
};

export const FLAMES_OF_THE_PHOENIX: FourElementsDiscipline = {
  name: FourElementsDisciplineName.FLAMES_OF_THE_PHOENIX,
  level: 11,
  spellGrants: [getKiSpellGrant(SpellName.FIREBALL, 4)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 4 ki points to cast Fireball."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 4 points de ki pour lancer Boule de feu.",
        ],
      },
    ],
  },
};

export const GONG_OF_THE_SUMMIT: FourElementsDiscipline = {
  name: FourElementsDisciplineName.GONG_OF_THE_SUMMIT,
  level: 6,
  spellGrants: [getKiSpellGrant(SpellName.SHATTER, 3)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 3 ki points to cast Shatter."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 3 points de ki pour lancer le sort Briser.",
        ],
      },
    ],
  },
};

export const MIST_STANCE: FourElementsDiscipline = {
  name: FourElementsDisciplineName.MIST_STANCE,
  level: 11,
  spellGrants: [getKiSpellGrant(SpellName.GASEOUS_FORM, 4)],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can spend 4 ki points to cast Gaseous Form, targeting yourself.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 4 points de ki pour lancer Forme gazeuse en vous ciblant vous-même.",
        ],
      },
    ],
  },
};

export const RIDE_THE_WIND: FourElementsDiscipline = {
  name: FourElementsDisciplineName.RIDE_THE_WIND,
  level: 11,
  spellGrants: [getKiSpellGrant(SpellName.FLY, 4)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 4 ki points to cast Fly, targeting yourself."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 4 points de ki pour lancer Vol en vous ciblant vous-même.",
        ],
      },
    ],
  },
};

export const RIVER_OF_HUNGRY_FLAMES: FourElementsDiscipline = {
  name: FourElementsDisciplineName.RIVER_OF_HUNGRY_FLAMES,
  level: 17,
  spellGrants: [getKiSpellGrant(SpellName.WALL_OF_FIRE, 5)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 5 ki points to cast Wall of Fire."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 5 points de ki pour lancer Mur de feu.",
        ],
      },
    ],
  },
};

export const RUSH_OF_THE_GALE_SPIRITS: FourElementsDiscipline = {
  name: FourElementsDisciplineName.RUSH_OF_THE_GALE_SPIRITS,
  spellGrants: [getKiSpellGrant(SpellName.GUST_OF_WIND, 2)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 2 ki points to cast Gust of Wind."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 2 points de ki pour lancer le sort Bourrasque.",
        ],
      },
    ],
  },
};

export const SHAPE_THE_FLOWING_RIVER: FourElementsDiscipline = {
  name: FourElementsDisciplineName.SHAPE_THE_FLOWING_RIVER,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Shape the Flowing River",
      nameFr: "Façonnage de la rivière",
      shortDescriptionEn:
        "As an action, you can spend 1 ki point to choose an area of ice or water no larger than 30 feet on a side within 120 feet of you. You can change water to ice within the area and vice versa, and you can reshape ice in the area in any manner you choose.",
      shortDescriptionFr:
        "Comme action, vous pouvez dépenser 1 point de ki pour choisir une zone de glace ou d'eau ne dépassant pas 30 pieds de côté dans un rayon de 120 pieds autour de vous. Vous pouvez transformer l'eau en glace dans cette zone et inversement, et vous pouvez remodeler la glace comme bon vous semble.",
      actionTime: TimeUnit.ACTION,
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As an action, you can spend 1 ki point to choose an area of ice or water no larger than 30 feet on a side within 120 feet of you. You can change water to ice within the area and vice versa, and you can reshape ice in the area in any manner you choose. You can raise or lower the ice's elevation, create or fill in a trench, erect or flatten a wall, or form a pillar. The extent of any such changes can't exceed half the area's largest dimension. For example, if you affect a 30-foot square, you can create a pillar up to 15 feet high, raise or lower the square's elevation by up to 15 feet, dig a trench up to 15 feet deep, and so on. You can't shape the ice to trap or injure a creature in the area.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Comme action, vous pouvez dépenser 1 point de ki pour choisir une zone de glace ou d'eau ne dépassant pas 30 pieds de côté dans un rayon de 120 pieds autour de vous. Vous pouvez transformer l'eau en glace dans cette zone et inversement, et vous pouvez remodeler la glace comme bon vous semble. Vous pouvez augmenter ou diminuer la hauteur de la glace, créer ou combler une tranchée, ériger ou aplanir un mur, ou former un pilier. L'étendue de ces modifications ne peut excéder la moitié de la plus grande dimension de la zone. Par exemple, si vous affectez une case de 30 pieds, vous pouvez créer un pilier jusqu'à 15 pieds de haut, augmenter ou diminuer la hauteur de la case jusqu'à 15 pieds, creuser une tranchée jusqu'à 15 pieds de profondeur, etc. Vous ne pouvez pas modeler la glace pour piéger ou blesser une créature dans la zone.",
        ],
      },
    ],
  },
};

export const SWEEPING_CINDER_STRIKE: FourElementsDiscipline = {
  name: FourElementsDisciplineName.SWEEPING_CINDER_STRIKE,
  spellGrants: [getKiSpellGrant(SpellName.BURNING_HANDS, 2)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 2 ki points to cast Burning Hands."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 2 points de ki pour lancer Mains brûlantes.",
        ],
      },
    ],
  },
};

export const WATER_WHIP: FourElementsDiscipline = {
  name: FourElementsDisciplineName.WATER_WHIP,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Water Whip",
      nameFr: "Fouet d'eau",
      shortDescriptionEn:
        "You can spend 2 ki points as an action to create a whip of water that shoves and pulls a creature to unbalance it.",
      shortDescriptionFr:
        "Vous pouvez dépenser 2 points de ki par action pour créer un fouet d'eau qui pousse et tire une créature pour la déséquilibrer.",
      actionTime: TimeUnit.ACTION,
      range: 30,
      isGranted: true,
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can spend 2 ki points as an action to create a whip of water that shoves and pulls a creature to unbalance it. A creature that you can see that is within 30 feet of you must make a Dexterity saving throw. On a failed save, the creature takes 3d10 bludgeoning damage, plus an extra 1d10 bludgeoning damage for each additional ki point you spend, and you can either knock it prone or pull it up to 25 feet closer to you. On a successful save, the creature takes half as much damage, and you don't pull it or knock it prone.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 2 points de ki par action pour créer un fouet d'eau qui pousse et tire une créature pour la déséquilibrer. Une créature visible à moins de 30 pieds de vous doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 3d10 dégâts contondants, plus 1d10 dégâts contondants supplémentaires pour chaque point de ki supplémentaire dépensé. Vous pouvez la mettre à terre ou la rapprocher jusqu'à 25 pieds de vous. En cas de réussite, la créature subit la moitié des dégâts, et vous ne la tirez pas et ne la mettez pas à terre.",
        ],
      },
    ],
  },
};

export const WAVE_OF_ROLLING_EARTH: FourElementsDiscipline = {
  name: FourElementsDisciplineName.WAVE_OF_ROLLING_EARTH,
  level: 17,
  spellGrants: [getKiSpellGrant(SpellName.WALL_OF_STONE, 6)],
  descriptionEn: {
    paragraphs: [
      {
        content: ["You can spend 6 ki points to cast Wall of Stone."],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser 6 points ki pour lancer Mur de pierre.",
        ],
      },
    ],
  },
};

export const ELEMENT_DISCIPLINES: FourElementsDiscipline[] = [
  BREATH_OF_WINTER,
  CLENCH_OF_THE_NORTH_WIND,
  ELEMENTAL_ATTUNEMENT,
  ETERNAL_MOUNTAIN_DEFENSE,
  FANGS_OF_THE_FIRE_SNAKE,
  FIST_OF_FOUR_THUNDERS,
  FIST_OF_UNBROKEN_AIR,
  FLAMES_OF_THE_PHOENIX,
  GONG_OF_THE_SUMMIT,
  MIST_STANCE,
  RIDE_THE_WIND,
  RIVER_OF_HUNGRY_FLAMES,
  RUSH_OF_THE_GALE_SPIRITS,
  SHAPE_THE_FLOWING_RIVER,
  SWEEPING_CINDER_STRIKE,
  WATER_WHIP,
  WAVE_OF_ROLLING_EARTH,
];
