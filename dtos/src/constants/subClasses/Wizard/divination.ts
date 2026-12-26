import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const SCHOOL_OF_DIVINATION: SubClass = {
  name: SubClassName.SCHOOL_OF_DIVINATION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.DIVINATION_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Divination spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort de Divination dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.PORTENT,
      levels: [2],
      uses: {
        amount: 2,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level when you choose this school, glimpses of the future begin to press in on your awareness. When you finish a long rest, roll two d20s and record the numbers rolled. You can replace any attack roll, saving throw, or ability check made by you or a creature that you can see with one of these foretelling rolls. You must choose to do so before the roll, and you can replace a roll in this way only once per turn.",
              "Each foretelling roll can be used only once. When you finish a long rest, you lose any unused foretelling rolls.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, lorsque vous choisissez cette école, des aperçus du futur commencent à s'imposer à votre conscience. À la fin d'un long repos, lancez deux d20 et notez les résultats obtenus. Vous pouvez remplacer tout jet d'attaque, de sauvegarde ou de caractéristique effectué par vous ou une créature visible par l'un de ces jets de prédiction. Vous devez choisir de le faire avant le jet, et vous ne pouvez remplacer un jet de cette manière qu'une seule fois par tour.",
              "Chaque jet de prédiction ne peut être utilisé qu'une seule fois. À la fin d'un long repos, vous perdez tous vos jets de prédiction non utilisés.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.EXPERT_DIVINATION,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Expert Divination",
          nameFr: "Devin expert",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you cast a divination spell of 2nd level or higher using a spell slot, you regain one expended spell slot. The slot you regain must be of a level lower than the spell you cast and can't be higher than 5th level.",
          shortDescriptionFr:
            "Lorsque vous lancez un sort de divination de niveau 2 ou supérieur en utilisant un emplacement de sort, vous récupérez un emplacement de sort dépensé. L'emplacement récupéré doit être d'un niveau inférieur à celui du sort lancé et ne peut pas être supérieur au niveau 5.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 6th level, casting divination spells comes so easily to you that it expends only a fraction of your spellcasting efforts. When you cast a divination spell of 2nd level or higher using a spell slot, you regain one expended spell slot. The slot you regain must be of a level lower than the spell you cast and can't be higher than 5th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, lancer des sorts de divination est si facile qu'il ne nécessite qu'une fraction de votre effort. Lorsque vous lancez un sort de divination de niveau 2 ou supérieur en utilisant un emplacement de sort, vous récupérez un emplacement de sort dépensé. L'emplacement récupéré doit être d'un niveau inférieur à celui du sort lancé et ne peut pas être supérieur au niveau 5.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.THE_THIRD_EYE,
      levels: [10],
      actionGrants: [
        {
          kind: "action",
          nameEn: "The Third Eye",
          nameFr: "Troisième œil",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to increase your powers of perception. When you do so, choose one of the following benefits, which lasts until you are incapacitated or you take a short or long rest. You can't use the feature again until you finish a short or long rest.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour augmenter vos pouvoirs de perception. Pour ce faire, choisissez l'un des avantages suivants, qui dure jusqu'à ce que vous soyez neutralisé ou que vous preniez un court ou long repos. Vous ne pouvez pas réutiliser cette capacité avant d'avoir terminé un court ou long repos.",
          isGranted: true,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 10th level, you can use your action to increase your powers of perception. When you do so, choose one of the following benefits, which lasts until you are incapacitated or you take a short or long rest. You can't use the feature again until you finish a short or long rest.",
              "<strong>Darkvision.</strong> You gain darkvision out to a range of 60 feet.",
              "<strong>Ethereal Sight.</strong> You can see into the Ethereal Plane within 60 feet of you.",
              "<strong>Greater Comprehension.</strong> You can read any language.",
              "<strong>See Invisibility.</strong> You can see invisible creatures and objects within 10 feet of you that are within line of sight.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez utiliser votre action pour augmenter vos pouvoirs de perception. Pour ce faire, choisissez l'un des avantages suivants, qui dure jusqu'à ce que vous soyez neutralisé ou que vous preniez un court ou long repos. Vous ne pouvez pas réutiliser cette capacité avant d'avoir terminé un court ou long repos.",
              "<strong>Vision dans le noir.</strong> Vous bénéficiez de la vision dans le noir jusqu'à 60 pieds.",
              "<strong>Vision éthérée.</strong> Vous pouvez voir dans le plan éthéré à moins de 60 pieds de vous.",
              "<strong>Comprehension supérieure.</strong> Vous pouvez lire n'importe quelle langue.",
              "<strong>Voir l'invisible.</strong> Vous pouvez voir les créatures et objets invisibles à moins de 10 pieds de vous, s'ils sont dans votre champ de vision.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.GREATER_PORTENT,
      levels: [14],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, the visions in your dreams intensify and paint a more accurate picture in your mind of what is to come. You roll three d20s for your Portent feature, rather than two.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, les visions de vos rêves s'intensifient et vous donnent une image plus précise de ce qui vous attend. Vous lancez trois d20 pour votre capacité Présage, au lieu de deux.",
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
          "The counsel of a diviner is sought by royalty and commoners alike, for all seek a clearer understanding of the past, present, and future. As a diviner, you strive to part the veils of space, time, and consciousness so that you can see clearly. You work to master spells of discernment, remote viewing, supernatural knowledge, and foresight.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les conseils d'un devin sont recherchés aussi bien par les membres de la royauté que par le peuple, car tous aspirent à une meilleure compréhension du passé, du présent et de l'avenir. En tant que devin, vous vous efforcez de dissiper les voiles de l'espace, du temps et de la conscience afin de voir clair. Vous vous efforcez de maîtriser les sorts de discernement, de vision à distance, de connaissance surnaturelle et de prévoyance.",
        ],
      },
    ],
  },
};
