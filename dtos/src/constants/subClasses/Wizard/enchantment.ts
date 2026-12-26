import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const SCHOOL_OF_ENCHANTMENT: SubClass = {
  name: SubClassName.SCHOOL_OF_ENCHANTMENT,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.ENCHANTMENT_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Enchantment spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort d'Enchantement  dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.HYPNOTIC_GAZE,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Hypnotic Gaze",
          nameFr: "Regard hypnotique",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, choose one creature that you can see within 5 feet of you. If the target can see or hear you, it must succeed on a Wisdom saving throw against your wizard spell save DC or be charmed by you until the end of your next turn. The charmed creature's speed drops to 0, and the creature is incapacitated and visibly dazed. On subsequent turns, you can use your action to maintain this effect, extending its duration until the end of your next turn. However, the effect ends if you move more than 5 feet away from the creature, if the creature can neither see nor hear you, or if the creature takes damage. Once the effect ends, or if the creature succeeds on its initial saving throw against this effect, you can't use this feature on that creature again until you finish a long rest.",
          shortDescriptionFr:
            "Comme action, choisissez une créature visible à 5 pieds ou moins de vous. Si la cible vous voit ou vous entend, elle doit réussir un jet de sauvegarde de Sagesse contre le DC de sauvegarde de votre sort de magicien, sous peine d'être charmée par vous jusqu'à la fin de votre prochain tour. La vitesse de la créature charmée tombe à 0, et elle est neutralisée et visiblement hébétée. Lors des tours suivants, vous pouvez utiliser votre action pour maintenir cet effet et prolonger sa durée jusqu'à la fin de votre prochain tour. Cependant, l'effet prend fin si vous vous éloignez de plus de 5 pieds de la créature, si elle ne vous voit ni ne vous entend, ou si elle subit des dégâts. Une fois l'effet terminé, ou si la créature réussit son jet de sauvegarde initial contre cet effet, vous ne pouvez plus utiliser cette capacité sur cette créature jusqu'à ce que vous ayez terminé un long repos.",
          isGranted: true,
          range: 5,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level when you choose this school, your soft words and enchanting gaze can magically enthrall another creature. As an action, choose one creature that you can see within 5 feet of you. If the target can see or hear you, it must succeed on a Wisdom saving throw against your wizard spell save DC or be charmed by you until the end of your next turn. The charmed creature's speed drops to 0, and the creature is incapacitated and visibly dazed.",
              "On subsequent turns, you can use your action to maintain this effect, extending its duration until the end of your next turn. However, the effect ends if you move more than 5 feet away from the creature, if the creature can neither see nor hear you, or if the creature takes damage.",
              "Once the effect ends, or if the creature succeeds on its initial saving throw against this effect, you can't use this feature on that creature again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, lorsque vous choisissez cette école, vos paroles douces et votre regard enchanteur peuvent envoûter une autre créature par magie. Comme action, choisissez une créature visible à 5 pieds ou moins de vous. Si la cible vous voit ou vous entend, elle doit réussir un jet de sauvegarde de Sagesse contre le DC de sauvegarde de votre sort de magicien, sous peine d'être charmée par vous jusqu'à la fin de votre prochain tour. La vitesse de la créature charmée tombe à 0, et elle est neutralisée et visiblement hébétée.",
              "Lors des tours suivants, vous pouvez utiliser votre action pour maintenir cet effet et prolonger sa durée jusqu'à la fin de votre prochain tour. Cependant, l'effet prend fin si vous vous éloignez de plus de 5 pieds de la créature, si elle ne vous voit ni ne vous entend, ou si elle subit des dégâts.",
              "Une fois l'effet terminé, ou si la créature réussit son jet de sauvegarde initial contre cet effet, vous ne pouvez plus utiliser cette capacité sur cette créature jusqu'à ce que vous ayez terminé un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.INSTINCTIVE_CHARM,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Instinctive Charm",
          nameFr: "Charme instinctif",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "When a creature you can see within 30 feet of you makes an attack roll against you, you can use your action to divert the attack, provided that another creature is within the attack's range.",
          shortDescriptionFr:
            "Lorsqu'une créature visible à moins de 30 pieds de vous effectue un jet d'attaque contre vous, vous pouvez utiliser votre action pour dévier l'attaque, à condition qu'une autre créature se trouve à portée.",
          isGranted: true,
          range: 30,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 6th level, when a creature you can see within 30 feet of you makes an attack roll against you, you can use your reaction to divert the attack, provided that another creature is within the attack's range. The attacker must make a Wisdom saving throw against your wizard spell save DC. On a failed save, the attacker must target the creature that is closest to it, not including you or itself. If multiple creatures are closest, the attacker chooses which one to target.",
              "On a successful save, you can't use this feature on the attacker again until you finish a long rest.",
              "You must choose to use this feature before knowing whether the attack hits or misses. Creatures that can't be charmed are immune to this effect.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, lorsqu'une créature visible à moins de 30 pieds de vous effectue un jet d'attaque contre vous, vous pouvez utiliser votre réaction pour dévier l'attaque, à condition qu'une autre créature se trouve à portée. L'attaquant doit effectuer un jet de sauvegarde de Sagesse contre le DC de sauvegarde de votre sort de magicien. En cas d'échec, l'attaquant doit cibler la créature la plus proche, à l'exclusion de vous et de lui-même. Si plusieurs créatures sont les plus proches, l'attaquant choisit celle qu'il cible.",
              "En cas de sauvegarde réussie, vous ne pouvez plus utiliser cette fonctionnalité sur l'attaquant jusqu'à ce que vous ayez terminé un long repos.",
              "Vous devez choisir d'utiliser cette capacité avant de savoir si l'attaque touche ou rate. Les créatures qui ne peuvent pas être charmées sont immunisées contre cet effet.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SPLIT_ENCHANTMENT,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 10th level, when you cast an enchantment spell of 1st level or higher that targets only one creature, you can have it target a second creature.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, lorsque vous lancez un sort d'enchantement de niveau 1 ou supérieur qui cible une seule créature, vous pouvez le faire cibler une deuxième créature.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ALTER_MEMORIES,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Alter Memories",
          nameFr: "Modification des souvenirs",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can make a creature unaware of your magical influence on it. When you cast an enchantment spell to charm one or more creatures, you can alter one creature's understanding so that it remains unaware of being charmed. Additionally, once before the spell expires, you can use your action to try to make the chosen creature forget some of the time it spent charmed.",
          shortDescriptionFr:
            "Vous pouvez rendre une créature inconsciente de votre influence magique sur elle. Lorsque vous lancez un sort d'enchantement pour charmer une ou plusieurs créatures, vous pouvez modifier la compréhension d'une créature afin qu'elle reste inconsciente d'être charmée. De plus, une fois avant l'expiration du sort, vous pouvez utiliser votre action pour tenter de faire oublier à la créature choisie une partie du temps qu'elle a passé sous le charme.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 14th level, you gain the ability to make a creature unaware of your magical influence on it. When you cast an enchantment spell to charm one or more creatures, you can alter one creature's understanding so that it remains unaware of being charmed.",
              "Additionally, once before the spell expires, you can use your action to try to make the chosen creature forget some of the time it spent charmed. The creature must succeed on an Intelligence saving throw against your wizard spell save DC or lose a number of hours of its memories equal to 1 + your Charisma modifier (minimum 1). You can make the creature forget less time, and the amount of time can't exceed the duration of your enchantment spell.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous obtenez la capacité de rendre une créature inconsciente de votre influence magique. Lorsque vous lancez un sort d'enchantement pour charmer une ou plusieurs créatures, vous pouvez modifier leur perception afin qu'elles restent inconscientes de leur charme.",
              "De plus, une fois avant l'expiration du sort, vous pouvez utiliser votre action pour tenter de faire oublier à la créature choisie une partie du temps passé sous le charme. La créature doit réussir un jet de sauvegarde d'Intelligence contre le DC de votre sort de magicien, sous peine de perdre un nombre d'heures de ses souvenirs égal à 1 + votre modificateur de Charisme (minimum 1). Vous pouvez réduire le temps d'oubli de la créature, sans dépasser la durée de votre sort d'Enchantement.",
            ],
          },
        ],
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a member of the School of Enchantment, you have honed your ability to magically entrance and beguile other people and monsters. Some enchanters are peacemakers who bewitch the violent to lay down their arms and charm the cruel into showing mercy. Others are tyrants who magically bind the unwilling into their service. Most enchanters fall somewhere in between.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que membre de l'École d'Enchantement, vous avez perfectionné votre capacité à envoûter et séduire par magie les autres et les monstres. Certains enchanteurs sont des pacificateurs qui ensorcellent les violents pour qu'ils déposent les armes et charment les cruels pour qu'ils fassent preuve de clémence. D'autres sont des tyrans qui lient magiquement les réticents à leur service. La plupart des enchanteurs se situent entre les deux.",
        ],
      },
    ],
  },
};
