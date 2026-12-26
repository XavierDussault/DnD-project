import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const SCHOOL_OF_EVOCATION: SubClass = {
  name: SubClassName.SCHOOL_OF_EVOCATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.EVOCATION_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Evocation spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort d'Évocation  dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SCULPT_SPELLS,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Sculpt Spells",
          nameFr: "Sculpter les sorts",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you cast an evocation spell that affects other creatures that you can see, you can choose a number of them equal to 1 + the spell's level. The chosen creatures automatically succeed on their saving throws against the spell, and they take no damage if they would normally take half damage on a successful save.",
          shortDescriptionFr:
            "Lorsque vous lancez un sort d'évocation affectant d'autres créatures visibles, vous pouvez en choisir un nombre égal à 1 + le niveau du sort. Les créatures choisies réussissent automatiquement leur jet de sauvegarde contre le sort et ne subissent aucun dégât si elles subissent normalement la moitié des dégâts en cas de sauvegarde réussie.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 2nd level, you can create pockets of relative safety within the effects of your evocation spells. When you cast an evocation spell that affects other creatures that you can see, you can choose a number of them equal to 1 + the spell's level. The chosen creatures automatically succeed on their saving throws against the spell, and they take no damage if they would normally take half damage on a successful save.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez créer des zones de sécurité relative au sein des effets de vos sorts d'évocation. Lorsque vous lancez un sort d'évocation affectant d'autres créatures visibles, vous pouvez en choisir un nombre égal à 1 + le niveau du sort. Les créatures choisies réussissent automatiquement leur jet de sauvegarde contre le sort et ne subissent aucun dégât si elles subissent normalement la moitié des dégâts en cas de sauvegarde réussie.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.POTENT_CANTRIP,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, your damaging cantrips affect even creatures that avoid the brunt of the effect. When a creature succeeds on a saving throw against your cantrip, the creature takes half the cantrip's damage (if any) but suffers no additional effect from the cantrip.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vos tours de magie infligeant des dégâts affectent même les créatures qui évitent l'effet. Lorsqu'une créature réussit un jet de sauvegarde contre votre tour de magie, elle subit la moitié des dégâts du tour de magie (si applicable), mais ne subit aucun effet supplémentaire.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.EMPOWERED_EVOCATION,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, you can add your Intelligence modifier (minimum of +1) to one damage roll of any wizard evocation spell that you cast.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez ajouter votre modificateur d'Intelligence (minimum de +1) à un jet de dégâts de n'importe quel sort d'évocation de magicien que vous lancez.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.OVERCHANNEL,
      levels: [14],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, you can increase the power of your simpler spells. When you cast a wizard spell of 1st through 5th level that deals damage, you can deal maximum damage with that spell.",
              "The first time you do so, you suffer no adverse effect. If you use this feature again before you finish a long rest, you take 2d12 necrotic damage for each level of the spell, immediately after you cast it. Each time you use this feature again before finishing a long rest, the necrotic damage per spell level increases by 1d12. This damage ignores resistance and immunity.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous pouvez augmenter la puissance de vos sorts les plus simples. Lorsque vous lancez un sort de magicien de niveau 1 à 5 infligeant des dégâts, vous pouvez infliger le maximum de dégâts avec ce sort.",
              "La première fois que vous utilisez cette aptitude, vous ne subissez aucun effet néfaste. Si vous réutilisez cette aptitude avant la fin d'un long repos, vous subissez 2d12 dégâts nécrotiques par niveau du sort, immédiatement après son lancement. Chaque fois que vous réutilisez cette aptitude avant la fin d'un long repos, les dégâts nécrotiques par niveau du sort augmentent de 1d12. Ces dégâts ignorent la résistance et l'immunité.",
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
          "You focus your study on magic that creates powerful elemental effects such as bitter cold, searing flame, rolling thunder, crackling lightning, and burning acid. Some evokers find employment in military forces, serving as artillery to blast enemy armies from afar. Others use their spectacular power to protect the weak, while some seek their own gain as bandits, adventurers, or aspiring tyrants.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous concentrez votre étude sur la magie qui crée de puissants effets élémentaires tels que le froid glacial, les flammes brûlantes, le tonnerre grondant, les éclairs crépitants et l'acide brûlant. Certains évocateurs trouvent un emploi dans les forces armées, servant d'artillerie pour détruire les armées ennemies à distance. D'autres utilisent leur pouvoir spectaculaire pour protéger les faibles, tandis que d'autres recherchent leur propre profit en se faisant bandits, aventuriers ou aspirants tyrans.",
        ],
      },
    ],
  },
};
