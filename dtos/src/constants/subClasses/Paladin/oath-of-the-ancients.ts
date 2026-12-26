import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";

export const OATH_OF_THE_ANCIENTS: SubClass = {
  name: SubClassName.OATH_OF_THE_ANCIENTS,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.ENSNARING_STRIKE, SpellName.SPEAK_WITH_ANIMALS],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.MOONBEAM, SpellName.MISTY_STEP],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.PLANT_GROWTH, SpellName.PROTECTION_FROM_ENERGY],
    },
    {
      level: 13,
      action: "learn",
      spells: [SpellName.ICE_STORM, SpellName.STONESKIN],
    },
    {
      level: 17,
      action: "learn",
      spells: [SpellName.COMMUNE_WITH_NATURE, SpellName.TREE_STRIDE],
    },
  ],
  features: [
    {
      name: ClassFeatureName.CHANNEL_DIVINITY,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Nature's Wrath",
          nameFr: "Canalisation d'énergie divine : Colère de la nature",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your Channel Divinity to invoke primeval forces to ensnare a foe. As an action, you can cause spectral vines to spring up and reach for a creature within 10 feet of you that you can see. The creature must succeed on a Strength or Dexterity saving throw (its choice) or be restrained. While restrained by the vines, the creature repeats the saving throw at the end of each of its turns. On a success, it frees itself and the vines vanish.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre Canalisation d'énergie divine pour invoquer des forces primitives et piéger un ennemi. Comme action, vous pouvez faire surgir des lianes spectrales et les attraper sur une créature visible à moins de 10 pieds de vous. La créature doit réussir un jet de sauvegarde de Force ou de Dextérité (au choix) ou être entravée. Tant qu'elle est entravée par les lianes, la créature renouvelle son jet de sauvegarde à la fin de chacun de ses tours. En cas de réussite, elle se libère et les lianes disparaissent.",
          isGranted: true,
          range: 10,
          sharedResourceId: SharedResourceId.PALADIN_CHANNEL_DIVINITY,
        },
        {
          kind: "action",
          nameEn: "Channel Divinity: Turn the Faithless",
          nameFr: "Canalisation d'énergie divine : Tourner les incrédibles",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your Channel Divinity to utter ancient words that are painful for fey and fiends to hear. As an action, you present your holy symbol, and each fey or fiend within 30 feet of you that can hear you must make a Wisdom saving throw. On a failed save, the creature is turned for 1 minute or until it takes damage.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre Canalisation d'énergie divine pour prononcer des mots anciens qui sont douloureux à entendre pour les fées et les démons. Comme action, vous présentez votre symbole sacré, et chaque fée ou démon dans un rayon de 30 pieds autour de vous qui peut vous entendre doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la créature est tournée pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.",
          isGranted: true,
          range: 30,
          sharedResourceId: SharedResourceId.PALADIN_CHANNEL_DIVINITY,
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
              "When you take this oath at 3rd level, you gain the following two Channel Divinity options.",
              createUnorderedListDescription([
                "<strong>Nature's Wrath.</strong> You can use your Channel Divinity to invoke primeval forces to ensnare a foe. As an action, you can cause spectral vines to spring up and reach for a creature within 10 feet of you that you can see. The creature must succeed on a Strength or Dexterity saving throw (its choice) or be restrained. While restrained by the vines, the creature repeats the saving throw at the end of each of its turns. On a success, it frees itself and the vines vanish.",
                "<strong>Turn the Faithless.</strong> You can use your Channel Divinity to utter ancient words that are painful for fey and fiends to hear. As an action, you present your holy symbol, and each fey or fiend within 30 feet of you that can hear you must make a Wisdom saving throw. On a failed save, the creature is turned for 1 minute or until it takes damage.",
              ]),
              "A turned creature must spend its turns trying to move as far away from you as it can, and it can't willingly move to a space within 30 feet of you. It also can't take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If there's nowhere to move, the creature can use the Dodge action.",
              "If the creature's true form is concealed by an illusion, shapeshifting, or other effect, that form is revealed while it is turned.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous prêtez ce serment au niveau 3, vous obtenez les deux options de Canalisation d'énergie divine suivantes.",
              createUnorderedListDescription([
                "<strong>Colère de la Nature.</strong> Vous pouvez utiliser votre Canalisation d'énergie divine pour invoquer des forces primitives et piéger un ennemi. Comme action, vous pouvez faire surgir des lianes spectrales et les attraper sur une créature visible à moins de 10 pieds de vous. La créature doit réussir un jet de sauvegarde de Force ou de Dextérité (au choix) ou être entravée. Tant qu'elle est entravée par les lianes, la créature renouvelle son jet de sauvegarde à la fin de chacun de ses tours. En cas de réussite, elle se libère et les lianes disparaissent.",
                "<strong>Renvoi de l'athée.</strong> Vous pouvez utiliser votre Canalisation d'énergie divine pour prononcer des paroles anciennes, douloureuses à entendre pour les fées et les démons. Comme action, vous présentez votre symbole sacré, et chaque fée ou démon à moins de 30 pieds de vous qui peut vous entendre doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la créature est retournée pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.",
              ]),
              "Une créature retournée doit passer ses tours à essayer de s'éloigner le plus possible de vous, et elle ne peut pas se déplacer volontairement vers une case à moins de 30 pieds de vous. Elle ne peut pas non plus effectuer de réactions. Pour son action, elle ne peut utiliser que l'action Flèche ou tenter d'échapper à un effet qui l'empêche de se déplacer. Si elle n'a nulle part où aller, la créature peut utiliser l'action Esquive.",
              "Si sa véritable forme est dissimulée par une illusion, une métamorphose ou un autre effet, cette forme est révélée pendant la rotation.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.AURA_OF_WARDING,
      levels: [7],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 7th level, ancient magic lies so heavily upon you that it forms an eldritch ward. You and friendly creatures within 10 feet of you have resistance to damage from spells.",
              "At 18th level, the range of this aura increases to 30 feet.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, la magie ancienne vous envahit si profondément qu'elle forme une protection surnaturelle. Vous et les créatures alliées à moins de 10 pieds de vous bénéficiez d'une résistance aux dégâts des sorts.",
              "Au niveau 18, la portée de cette aura augmente à 30 pieds.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.UNDYING_SENTINEL,
      levels: [15],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Undying Sentinel",
          nameFr: "Sentinelle immortelle",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you are reduced to 0 hit points and are not killed outright, you can choose to drop to 1 hit point instead. Once you use this ability, you can't use it again until you finish a long rest.",
          shortDescriptionFr:
            "Lorsque vous êtes réduit à 0 point de vie sans être tué sur le coup, vous pouvez choisir de le réduire à 1 point de vie. Une fois cette capacité utilisée, vous ne pourrez plus la réutiliser avant d'avoir terminé un long repos.",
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
              "Starting at 15th level, when you are reduced to 0 hit points and are not killed outright, you can choose to drop to 1 hit point instead. Once you use this ability, you can't use it again until you finish a long rest.",
              "Additionally, you suffer none of the drawbacks of old age, and you can't be aged magically.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, lorsque vous êtes réduit à 0 point de vie sans être tué sur le coup, vous pouvez choisir de le réduire à 1 point de vie. Une fois cette capacité utilisée, vous ne pourrez plus la réutiliser avant d'avoir terminé un long repos.",
              "De plus, vous ne souffrez d’aucun des inconvénients de la vieillesse et vous ne pouvez pas vieillir comme par magie.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ELDER_CHAMPION,
      levels: [20],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Elder Champion",
          nameFr: "Champion ancestral",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "At 20th level, you can assume the form of an ancient force of nature, taking on an appearance you choose and gaining the power of the ancients.",
          shortDescriptionFr:
            "Au niveau 20, vous pouvez prendre la forme d'une force ancienne de la nature, adoptant l'apparence de votre choix et obtenant le pouvoir des anciens.",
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
              "At 20th level, you can assume the form of an ancient force of nature, taking on an appearance you choose. For example, your skin might turn green or take on a bark-like texture, your hair might become leafy or moss-like, or you might sprout antlers or a lion-like mane.",
              "Using your action, you undergo a transformation. For 1 minute, you gain the following benefits:",
              createUnorderedListDescription([
                "At the start of each of your turns, you regain 10 hit points.",
                "Whenever you cast a paladin spell that has a casting time of 1 action, you can cast it using a bonus action instead.",
                "Enemy creatures within 10 feet of you have disadvantage on saving throws against your paladin spells and Channel Divinity options.",
              ]),
              "Once you use this feature, you can't use it again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous pouvez prendre la forme d'une force ancienne de la nature et adopter l'apparence de votre choix. Par exemple, votre peau peut devenir verte ou prendre une texture semblable à celle de l'écorce, vos cheveux peuvent devenir feuillus ou moussus, ou vous pouvez voir pousser des bois ou une crinière de lion.",
              "Grâce à votre action, vous subissez une transformation. Pendant 1 minute, vous bénéficiez des avantages suivants :",
              createUnorderedListDescription([
                "Au début de chacun de vos tours, vous regagnez 10 points de vie.",
                "À chaque fois que vous lancez un sort de paladin dont le temps d'incantation est d'1 action, vous pouvez le lancer en utilisant une action bonus à la place.",
                "Les créatures ennemies à moins de 10 pieds de vous ont un désavantage aux jets de sauvegarde contre vos sorts de paladin et vos options Canalisation d'énergie divine.",
              ]),
              "Une fois que vous avez utilisé cette aptitude, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un long repos.",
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
          "The Oath of the Ancients is as old as the race of elves and the rituals of the druids. Sometimes called fey knights, green knights, or horned knights, paladins who swear this oath cast their lot with the side of the light in the cosmic struggle against darkness because they love the beautiful and life-giving things of the world, not necessarily because they believe in principles of honor, courage, and justice. They adorn their armor and clothing with images of growing things-leaves, antlers, or flowers-to reflect their commitment to preserving life and light in the world.",
        ],
      },
      {
        title: "Tenets of the Ancients",
        content: [
          "The tenets of the Oath of the Ancients have been preserved for uncounted centuries. This oath emphasizes the principles of good above any concerns of law or chaos. Its four central principles are simple.",
          "<strong>Kindle the Light.</strong> Through your acts of mercy, kindness, and forgiveness, kindle the light of hope in the world, beating back despair.",
          "<strong>Shelter the Light.</strong> Where there is good, beauty, love, and laughter in the world, stand against the wickedness that would swallow it. Where life flourishes, stand against the forces that would render it barren.",
          "<strong>Preserve Your Own Light.</strong> Delight in song and laughter, in beauty and art. If you allow the light to die in your own heart, you can't preserve it in the world.",
          "<strong>Be the Light.</strong> Be a glorious beacon for all who live in despair. Let the light of your joy and courage shine forth in all your deeds.",
        ],
      },
      {
        title: "Oath Spells",
        content: [
          "You gain oath spells at the paladin levels listed.",
          createDescriptionTable(
            ["Paladin Level", "Spells"],
            [
              ["3rd", "Ensnaring Strike, Speak with Animals"],
              ["5th", "Moonbeam, Misty Step"],
              ["9th", "Plant Growth, Protection from Energy"],
              ["13th", "Ice Storm, Stoneskin"],
              ["17th", "Commune with Nature, Tree Stride"],
            ],
          ),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le Serment des Anciens est aussi ancien que la race des elfes et les rituels des druides. Parfois appelés chevaliers féeriques, chevaliers verts ou chevaliers cornus, les paladins qui prêtent ce serment se rangent du côté de la lumière dans la lutte cosmique contre les ténèbres, car ils aiment les choses belles et vivifiantes du monde, et non pas nécessairement par conviction d'honneur, de courage et de justice. Ils ornent leurs armures et leurs vêtements d'images de plantes en croissance – feuilles, bois ou fleurs – pour refléter leur engagement à préserver la vie et la lumière dans le monde.",
        ],
      },
      {
        title: "Préceptes des Anciens",
        content: [
          "Les principes du Serment des Anciens ont été préservés pendant d'innombrables siècles. Ce serment met l'accent sur les principes du bien, au-delà de toute considération de loi ou de chaos. Ses quatre principes fondamentaux sont simples.",
          "<strong>Allumez la lumière.</strong> Par vos actes de miséricorde, de bonté et de pardon, allumez la lumière de l'espoir dans le monde, repoussant le désespoir.",
          "<strong>Protégez la Lumière.</strong> Là où règnent le bien, la beauté, l'amour et le rire, résistez à la méchanceté qui voudrait les engloutir. Là où la vie s'épanouit, résistez aux forces qui la stérilisent.",
          "<strong>Préservez votre propre lumière.</strong> Appréciez le chant et le rire, la beauté et l'art. Si vous laissez la lumière s'éteindre dans votre cœur, vous ne pourrez la préserver dans le monde.",
          "<strong>Devenez lumière.</strong> Soyez un phare pour tous ceux qui vivent dans le désespoir. Que la lumière de votre joie et de votre courage brille dans toutes vos actions.",
        ],
      },
      {
        title: "Sorts de serment",
        content: [
          "Vous obtenez des sorts de serment aux niveaux de paladin indiqués.",
          createDescriptionTable(
            ["Niveau de Paladin", "Sorts"],
            [
              ["3", "Frappe piégeuse, Parler aux animaux"],
              ["5", "Rayon de lune, Pas brumeux"],
              ["9", "Croissance végétale, Protection contre l'énergie"],
              ["13", "Tempête de grêle, Peau de pierre"],
              ["17", "Communion avec la nature, Passage par les arbres"],
            ],
          ),
        ],
      },
    ],
  },
};
