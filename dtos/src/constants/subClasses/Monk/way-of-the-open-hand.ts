import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";

export const WAY_OF_THE_OPEN_HAND: SubClass = {
  name: SubClassName.WAY_OF_THE_OPEN_HAND,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.OPEN_HAND_TECHNIQUE,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Open Hand Technique",
          nameFr: "Technique de la main ouverte",
          actionTime: TimeUnit.SPECIAL,
          isGranted: true,
          shortDescriptionEn:
            "Whenever you hit with one of your Flurry of Blows attacks, you can impose one of the following effects on that target: fall prone if it fails a DEX saving throw, get pushed up to 15 ft. if it fails a STR saving throw, or it can't take reaction until the end of your next turn.",
          shortDescriptionFr:
            "Chaque fois que vous touchez une créature avec l'une des attaques conférées par votre Déluge de Coups, vous pouvez lui infliger l'un des effets suivants : elle tombe à terre si elle échoue un jet de sauvegarde de DEX, elle est repoussée jusqu'à 15 pieds si elle échoue un jet de sauvegarde de FOR, ou elle ne peut pas prendre de réaction jusqu'à la fin de votre prochain tour.",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting when you choose this tradition at 3rd level, you can manipulate your enemy's ki when you harness your own. Whenever you hit a creature with one of the attacks granted by your Flurry of Blows, you can impose one of the following effects on that target:",
              createUnorderedListDescription([
                "It must succeed on a Dexterity saving throw or be knocked prone.",
                "It must make a Strength saving throw. If it fails, you can push it up to 15 feet away from you.",
                "It can't take reactions until the end of your next turn.",
              ]),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès que vous choisissez cette tradition au niveau 3, vous pouvez manipuler le ki de votre ennemi en maîtrisant le vôtre. Chaque fois que vous touchez une créature avec l'une des attaques conférées par votre Déluge de Coups, vous pouvez lui infliger l'un des effets suivants :",
              createUnorderedListDescription([
                "Il doit réussir un jet de sauvegarde de Dextérité ou être mis à terre.",
                "Il doit effectuer un jet de sauvegarde de Force. En cas d'échec, vous pouvez le repousser jusqu'à 15 pieds de vous.",
                "Il ne peut pas prendre de réactions jusqu'à la fin de votre prochain tour.",
              ]),
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.WHOLENESS_OF_BODY,
      levels: [6],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you gain the ability to heal yourself. As an action, you can regain hit points equal to three times your monk level. You must finish a long rest before you can use this feature again.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous obtenez la capacité de vous soigner. Comme action, vous pouvez récupérer un nombre de points de vie égal à trois fois votre niveau de moine. Vous devez terminer un long repos avant de pouvoir réutiliser cette capacité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.TRANQUILITY,
      levels: [11],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 11th level, you can enter a special meditation that surrounds you with an aura of peace. At the end of a long rest, you gain the effect of a Sanctuary spell that lasts until the start of your next long rest (the spell can end early as normal). The saving throw DC for the spell equals 8 + your Wisdom modifier + your proficiency bonus.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 11, vous pouvez entrer dans une méditation spéciale qui vous enveloppe d'une aura de paix. À la fin d'un long repos, vous bénéficiez de l'effet du sort Sanctuaire qui dure jusqu'au début de votre prochain long repos (le sort peut se terminer plus tôt que d'habitude). Le DC du jet de sauvegarde est égal à 8 + votre modificateur de Sagesse + votre bonus de maîtrise.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.QUIVERING_PALM,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Quivering Palm",
          nameFr: "Paume vibrante",
          actionTime: TimeUnit.SPECIAL,
          isGranted: true,
          shortDescriptionEn:
            "When you hit a creature with an unarmed strike, you can spend 3 ki points to start these imperceptible vibrations, which last for a number of days equal to your monk level.",
          shortDescriptionFr:
            "Lorsque vous frappez une créature à mains nues, vous pouvez dépenser 3 points de ki pour déclencher ces vibrations imperceptibles, qui durent un nombre de jours égal à votre niveau de moine.",
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, you gain the ability to set up lethal vibrations in someone's body. When you hit a creature with an unarmed strike, you can spend 3 ki points to start these imperceptible vibrations, which last for a number of days equal to your monk level. The vibrations are harmless unless you use your action to end them. To do so, you and the target must be on the same plane of existence. When you use this action, the creature must make a Constitution saving throw. If it fails, it is reduced to 0 hit points. If it succeeds, it takes 10d10 necrotic damage.",
              "You can have only one creature under the effect of this feature at a time. You can choose to end the vibrations harmlessly without using an action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous obtenez la capacité d'infliger des vibrations mortelles au corps d'une créature. Lorsque vous frappez une créature à mains nues, vous pouvez dépenser 3 points de ki pour déclencher ces vibrations imperceptibles, qui durent un nombre de jours égal à votre niveau de moine. Ces vibrations sont inoffensives, sauf si vous utilisez votre action pour les arrêter. Pour ce faire, vous et la cible devez être sur le même plan d'existence. Lorsque vous utilisez cette action, la créature doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, ses points de vie sont réduits à 0. En cas de réussite, elle subit 10d10 dégâts nécrotiques.",
              "Vous ne pouvez avoir qu'une seule créature sous l'effet de cette capacité à la fois. Vous pouvez choisir de mettre fin aux vibrations sans commettre d'action.",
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
          "Monks of the Way of the Open Hand are the ultimate masters of martial arts combat, whether armed or unarmed. They learn techniques to push and trip their opponents, manipulate ki to heal damage to their bodies, and practice advanced meditation that can protect them from harm.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les moines de la Voie de la Main Ouverte sont les maîtres suprêmes des arts martiaux, armés ou non. Ils apprennent des techniques pour pousser et faire trébucher leurs adversaires, manipulent le ki pour soigner leurs blessures et pratiquent une méditation avancée qui les protège des dangers.",
        ],
      },
    ],
  },
};
