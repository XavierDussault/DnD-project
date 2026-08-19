import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const SCHOOL_OF_ILLUSION: SubClass = {
  name: SubClassName.SCHOOL_OF_ILLUSION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.ILLUSION_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Illusion spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort d'Illusion dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.IMPROVED_MINOR_ILLUSION,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this school at 2nd level, you learn the Minor Illusion cantrip. If you already know this cantrip, you learn a different wizard cantrip of your choice. The cantrip doesn't count against your number of cantrips known.",
              "When you cast Minor Illusion, you can create both a sound and an image with a single casting of the spell.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "En choisissant cette école au niveau 2, vous apprenez le tour de magie Illusion mineure. Si vous connaissez déjà ce tour, vous pouvez en apprendre un autre de votre choix. Ce tour de magie ne compte pas dans le nombre de tours de magie connus.",
              "Lorsque vous lancez Illusion mineure , vous pouvez créer à la fois un son et une image avec un seul lancer du sort.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MALLEABLE_ILLUSIONS,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Malleable Illusions",
          nameFr: "Illusions malléables",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "When you cast an illusion spell that has a duration of 1 minute or longer, you can use your action to change the nature of that illusion (using the spell's normal parameters for the illusion), provided that you can see the illusion.",
          shortDescriptionFr:
            "Lorsque vous lancez un sort d'illusion d'une durée d'1 minute ou plus, vous pouvez utiliser votre action pour changer la nature de cette illusion (en utilisant les paramètres normaux du sort pour l'illusion), à condition que vous puissiez voir l'illusion.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, when you cast an illusion spell that has a duration of 1 minute or longer, you can use your action to change the nature of that illusion (using the spell's normal parameters for the illusion), provided that you can see the illusion.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, lorsque vous lancez un sort d'illusion d'une durée d'1 minute ou plus, vous pouvez utiliser votre action pour changer la nature de cette illusion (en utilisant les paramètres normaux du sort pour l'illusion), à condition que vous puissiez voir l'illusion.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ILLUSORY_SELF,
      levels: [10],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Illusory Self",
          nameFr: "Double illusoire",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When a creature makes an attack roll against you, you can use your reaction to interpose an illusory duplicate of yourself between the attacker and yourself. The attack automatically misses you, then the illusion dissipates.",
          shortDescriptionFr:
            "Lorsqu'une créature effectue un jet d'attaque contre vous, vous pouvez utiliser votre réaction pour interposer une réplique illusoire de vous-même entre l'attaquant et vous. L'attaque vous rate automatiquement, puis l'illusion se dissipe.",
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
              "Beginning at 10th level, you can create an illusory duplicate of yourself as an instant, almost instinctual reaction to danger. When a creature makes an attack roll against you, you can use your reaction to interpose the illusory duplicate between the attacker and yourself. The attack automatically misses you, then the illusion dissipates.",
              "Once you use this feature, you can't use it again until you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez créer une réplique illusoire de vous-même par réaction instantanée, presque instinctive, face au danger. Lorsqu'une créature effectue un jet d'attaque contre vous, vous pouvez utiliser votre réaction pour interposer la réplique illusoire entre l'attaquant et vous. L'attaque vous rate automatiquement, puis l'illusion se dissipe.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un court ou long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ILLUSORY_REALITY,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Illusory Reality",
          nameFr: "Réalité illusoire",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "When you cast an illusion spell of 1st level or higher, you can choose one inanimate, nonmagical object that is part of the illusion and make that object real. You can do this on your turn as a bonus action while the spell is ongoing. The object remains real for 1 minute.",
          shortDescriptionFr:
            "Lorsque vous lancez un sort d'illusion de niveau 1 ou supérieur, vous pouvez choisir un objet inanimé et non magique faisant partie de l'illusion et le rendre réel. Vous pouvez le faire à votre tour, comme action bonus, tant que le sort est en cours. L'objet reste réel pendant 1 minute.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 14th level, you have learned the secret of weaving shadow magic into your illusions to give them a semi-reality. When you cast an illusion spell of 1st level or higher, you can choose one inanimate, nonmagical object that is part of the illusion and make that object real. You can do this on your turn as a bonus action while the spell is ongoing. The object remains real for 1 minute. For example, you can create an illusion of a bridge over a chasm and then make it real long enough for your allies to cross.",
              "The object can't deal damage or otherwise directly harm anyone.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous maîtrisez le secret de l'intégration de la magie des ombres dans vos illusions pour leur donner une semi-réalité. Lorsque vous lancez un sort d'illusion de niveau 1 ou supérieur, vous pouvez choisir un objet inanimé et non magique faisant partie de l'illusion et le rendre réel. Vous pouvez le faire à votre tour, comme action bonus, tant que le sort est en cours. L'objet reste réel pendant 1 minute. Par exemple, vous pouvez créer l'illusion d'un pont au-dessus d'un gouffre, puis le rendre réel suffisamment longtemps pour que vos alliés puissent le traverser.",
              "L'objet ne peut pas infliger de dégâts ni blesser directement qui que ce soit.",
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
          "You focus your studies on magic that dazzles the senses, befuddles the mind, and tricks even the wisest folk. Your magic is subtle, but the illusions crafted by your keen mind make the impossible seem real. Some illusionists – including many gnome wizards – are benign tricksters who use their spells to entertain. Others are more sinister masters of deception, using their illusions to frighten and fool others for their personal gain.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous concentrez vos études sur la magie qui éblouit les sens, embrouille l'esprit et trompe même les plus sages. Votre magie est subtile, mais les illusions créées par votre esprit vif rendent l'impossible réel. Certains illusionnistes – dont de nombreux sorciers gnomes – sont des filous bienveillants qui utilisent leurs sorts pour divertir. D'autres, plus sinistres, sont des maîtres de la tromperie, utilisant leurs illusions pour effrayer et duper autrui à leur profit.",
        ],
      },
    ],
  },
};
