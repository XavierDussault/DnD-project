import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const SCHOOL_OF_ABJURATION: SubClass = {
  name: SubClassName.SCHOOL_OF_ABJURATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.ABJURATION_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy an Abjuration spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort d'abjuration dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ARCANE_WARD,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Arcane Ward",
          nameFr: "Protection magique",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you cast an abjuration spell of 1st level or higher, you can create a magical ward on yourself that lasts until you finish a long rest. The ward has hit points equal to twice your wizard level + your Intelligence modifier. Whenever you take damage, the ward takes the damage instead. If this damage reduces the ward to 0 hit points, you take any remaining damage.",
          shortDescriptionFr:
            "Lorsque vous lancez un sort d'abjuration de niveau 1 ou supérieur, vous pouvez créer une protection magique sur vous-même qui dure jusqu'à la fin d'un long repos. La protection possède un nombre de points de vie égal à deux fois votre niveau de magicien + votre modificateur d'Intelligence. Chaque fois que vous subissez des dégâts, la protection les subit à votre place. Si ces dégâts réduisent la protection à 0 point de vie, vous subissez les dégâts restants.",
          isGranted: true,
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
              "Starting at 2nd level, you can weave magic around yourself for protection. When you cast an abjuration spell of 1st level or higher, you can simultaneously use a strand of the spell's magic to create a magical ward on yourself that lasts until you finish a long rest. The ward has hit points equal to twice your wizard level + your Intelligence modifier. Whenever you take damage, the ward takes the damage instead. If this damage reduces the ward to 0 hit points, you take any remaining damage.",
              "While the ward has 0 hit points, it can't absorb damage, but its magic remains. Whenever you cast an abjuration spell of 1st level or higher, the ward regains a number of hit points equal to twice the level of the spell.",
              "Once you create the ward, you can't create it again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez vous protéger par la magie. Lorsque vous lancez un sort d'abjuration de niveau 1 ou supérieur, vous pouvez utiliser simultanément un brin de magie du sort pour créer une protection magique qui dure jusqu'à la fin d'un long repos. Cette protection possède un nombre de points de vie égal à deux fois votre niveau de magicien + votre modificateur d'Intelligence. Chaque fois que vous subissez des dégâts, la protection les subit à votre place. Si ces dégâts réduisent la protection à 0 point de vie, vous subissez les dégâts restants.",
              "Tant que la protection n'a aucun point de vie, elle ne peut pas absorber de dégâts, mais sa magie demeure. Chaque fois que vous lancez un sort d'abjuration de niveau 1 ou supérieur, la protection récupère un nombre de points de vie égal au double du niveau du sort.",
              "Une fois que vous avez créé la protection, vous ne pouvez pas la créer à nouveau avant d'avoir terminé un long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.PROJECTED_WARD,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Projected Ward",
          nameFr: "Transmission de protection",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When a creature that you can see within 30 feet of you takes damage, you can use your reaction to cause your Arcane Ward to absorb that damage. If this damage reduces the ward to 0 hit points, the warded creature takes any remaining damage.",
          shortDescriptionFr:
            "Lorsqu'une créature visible à moins de 30 pieds de vous subit des dégâts, vous pouvez utiliser votre réaction pour que votre Protection projetée absorbe ces dégâts. Si ces dégâts réduisent la protection à 0 point de vie, la créature protégée subit les dégâts restants.",
          isGranted: true,
          range: 30,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, when a creature that you can see within 30 feet of you takes damage, you can use your reaction to cause your Arcane Ward to absorb that damage. If this damage reduces the ward to 0 hit points, the warded creature takes any remaining damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, lorsqu'une créature visible à moins de 30 pieds de vous subit des dégâts, vous pouvez utiliser votre réaction pour que votre Transmission de protection absorbe ces dégâts. Si ces dégâts réduisent la protection à 0 point de vie, la créature protégée subit les dégâts restants.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.IMPROVED_ABJURATION,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, when you cast an abjuration spell that requires you to make an ability check as a part of casting that spell (as in Counterspell and Dispel Magic), you add your proficiency bonus to that ability check.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, lorsque vous lancez un sort d'abjuration qui nécessite un test de caractéristique dans le cadre du lancement de ce sort (comme dans Contre-sort et Dissipation de la magie ), vous ajoutez votre bonus de maîtrise à ce test de caractéristique.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SPELL_RESISTANCE,
      levels: [14],
      spellSavingThrowAdvantage: true,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, you have advantage on saving throws against spells.",
              "Furthermore, you have resistance against the damage of spells.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous avez un avantage sur les jets de sauvegarde contre les sorts.",
              "De plus, vous avez une résistance contre les dégâts des sorts.",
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
          "The School of Abjuration emphasizes magic that blocks, banishes, or protects. Detractors of this school say that its tradition is about denial, negation rather than positive assertion. You understand, however, that ending harmful effects, protecting the weak, and banishing evil influences is anything but a philosophical void. It is a proud and respected vocation.",
          "Called abjurers, members of this school are sought when baleful spirits require exorcism, when important locations must be guarded against magical spying, and when portals to other planes of existence must be closed.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'École d'Abjuration met l'accent sur la magie qui bloque, bannit ou protège. Ses détracteurs affirment que sa tradition privilégie le déni et la négation plutôt que l'affirmation positive. Vous comprenez cependant que mettre fin aux effets néfastes, protéger les faibles et bannir les influences maléfiques est tout sauf un vide philosophique. C'est une vocation fière et respectée.",
          "Appelés abjurateurs, les membres de cette école sont recherchés lorsque des esprits maléfiques nécessitent un exorcisme, lorsque des lieux importants doivent être protégés contre l'espionnage magique et lorsque des portails vers d'autres plans d'existence doivent être fermés.",
        ],
      },
    ],
  },
};
