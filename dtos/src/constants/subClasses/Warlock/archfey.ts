import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Condition } from "~dtos/enums/conditions";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const THE_ARCHFEY: SubClass = {
  name: SubClassName.THE_ARCHFEY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  conditionImmunity: [{ level: 10, types: [Condition.CHARMED] }],
  spellsUpgrades: [
    {
      action: "expend",
      level: 0,
      spells: [
        SpellName.FAERIE_FIRE,
        SpellName.SLEEP,
        SpellName.CALM_EMOTIONS,
        SpellName.PHANTASMAL_FORCE,
        SpellName.BLINK,
        SpellName.PLANT_GROWTH,
        SpellName.DOMINATE_BEAST,
        SpellName.GREATER_INVISIBILITY,
        SpellName.DOMINATE_PERSON,
        SpellName.SEEMING,
      ],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.FEY_PRESENCE,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Fey Presence",
          nameFr: "Présence féerique",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can cause each creature in a 10-foot cube originating from you to make a Wisdom saving throw against your warlock spell save DC. The creatures that fail their saving throws are all charmed or frightened by you (your choice) until the end of your next turn.",
          shortDescriptionFr:
            "Comme action, vous pouvez forcer chaque créature dans un cube de 10 pieds autour de vous à effectuer un jet de sauvegarde de Sagesse contre le DC de sauvegarde de vos sorts de démoniste. Les créatures qui échouent à leur jet de sauvegarde sont toutes charmées ou effrayées par vous (au choix) jusqu'à la fin de votre prochain tour.",
          isGranted: true,
          range: 10,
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
              "Starting at 1st level, your patron bestows upon you the ability to project the beguiling and fearsome presence of the fey. As an action, you can cause each creature in a 10-foot cube originating from you to make a Wisdom saving throw against your warlock spell save DC. The creatures that fail their saving throws are all charmed or frightened by you (your choice) until the end of your next turn.",
              "Once you use this feature, you can't use it again until you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès le niveau 1, votre protecteur vous confère la capacité de projeter la présence envoûtante et terrifiante des fées. Comme action, vous pouvez forcer chaque créature dans un cube de 10 pieds autour de vous à effectuer un jet de sauvegarde de Sagesse contre le DC de sauvegarde de vos sorts de démoniste. Les créatures qui échouent à leur jet de sauvegarde sont toutes charmées ou effrayées par vous (au choix) jusqu'à la fin de votre prochain tour.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un court ou long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MISTY_ESCAPE,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Misty Escape",
          nameFr: "Échapatoire brumeuse",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When you take damage, you can use your reaction to turn invisible and teleport up to 60 feet to an unoccupied space you can see. You remain invisible until the start of your next turn or until you attack or cast a spell.",
          shortDescriptionFr:
            "Lorsque vous subissez des dégâts, vous pouvez utiliser votre réaction pour devenir invisible et vous téléporter jusqu'à 60 pieds dans un espace libre visible. Vous restez invisible jusqu'au début de votre prochain tour, ou jusqu'à ce que vous attaquiez ou lanciez un sort.",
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
              "Starting at 6th level, you can vanish in a puff of mist in response to harm. When you take damage, you can use your reaction to turn invisible and teleport up to 60 feet to an unoccupied space you can see. You remain invisible until the start of your next turn or until you attack or cast a spell.",
              "Once you use this feature, you can't use it again until you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez disparaître dans un nuage de brume en cas de dégâts. Lorsque vous subissez des dégâts, vous pouvez utiliser votre réaction pour devenir invisible et vous téléporter jusqu'à 60 pieds dans un espace libre visible. Vous restez invisible jusqu'au début de votre prochain tour, ou jusqu'à ce que vous attaquiez ou lanciez un sort.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un court ou long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BEGUILING_DEFENSES,
      levels: [10],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Beguiling Defenses",
          nameFr: "Charmantes défenses",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When you are targeted by an attack or a spell that targets you, you can use your reaction to attempt to turn the attack or spell back on its caster. The caster must succeed on a saving throw against your warlock spell save DC or be affected by the attack or spell.",
          shortDescriptionFr:
            "Lorsque vous êtes la cible d'une attaque ou d'un sort qui vous cible, vous pouvez utiliser votre réaction pour tenter de retourner l'attaque ou le sort contre son lanceur. Le lanceur doit réussir un jet de sauvegarde contre le DC de sauvegarde de votre sort de démoniste, sous peine d'être affecté par l'attaque ou le sort.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, your patron teaches you how to turn the mind-affecting magic of your enemies against them. You are immune to being charmed, and when another creature attempts to charm you, you can use your reaction to attempt to turn the charm back on that creature. The creature must succeed on a Wisdom saving throw against your warlock spell save DC or be charmed by you for 1 minute or until the creature takes any damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, votre protecteur vous apprend à retourner contre vous la magie mentale de vos ennemis. Vous êtes immunisé contre les charmes, et lorsqu'une autre créature tente de vous charmer, vous pouvez utiliser votre réaction pour tenter de retourner le charme contre elle. La créature doit réussir un jet de sauvegarde de Sagesse contre le DC de sauvegarde de votre sort de démoniste, sous peine d'être charmée par vous pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DARK_DELIRIUM,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Dark Delirium",
          nameFr: "Sombre délire",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can plunge a creature into an illusory realm. As an action, choose a creature that you can see within 60 feet of you. It must make a Wisdom saving throw against your warlock spell save DC. On a failed save, it is charmed or frightened by you (your choice) for 1 minute or until your concentration is broken (as if you are concentrating on a spell). This effect ends early if the creature takes any damage.",
          shortDescriptionFr:
            "Vous pouvez plonger une créature dans un royaume illusoire. Comme action, choisissez une créature visible à 60 pieds ou moins de vous. Elle doit effectuer un jet de sauvegarde de Sagesse contre le DC de vos sorts de démoniste. En cas d'échec, vous la charmez ou l'effrayez (au choix) pendant 1 minute ou jusqu'à ce que votre concentration soit rompue (comme si vous vous concentriez sur un sort). Cet effet prend fin prématurément si la créature subit des dégâts.",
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
              "Starting at 14th level, you can plunge a creature into an illusory realm. As an action, choose a creature that you can see within 60 feet of you. It must make a Wisdom saving throw against your warlock spell save DC. On a failed save, it is charmed or frightened by you (your choice) for 1 minute or until your concentration is broken (as if you are concentrating on a spell). This effect ends early if the creature takes any damage.",
              "Until this illusion ends, the creature thinks it is lost in a misty realm, the appearance of which you choose. The creature can see and hear only itself, you, and the illusion.",
              "You must finish a short or long rest before you can use this feature again.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous pouvez plonger une créature dans un royaume illusoire. Comme action, choisissez une créature visible à 60 pieds ou moins de vous. Elle doit effectuer un jet de sauvegarde de Sagesse contre le DC de vos sorts de démoniste. En cas d'échec, vous la charmez ou l'effrayez (au choix) pendant 1 minute ou jusqu'à ce que votre concentration soit rompue (comme si vous vous concentriez sur un sort). Cet effet prend fin prématurément si la créature subit des dégâts.",
              "Jusqu'à ce que cette illusion disparaisse, la créature se croit perdue dans un royaume brumeux dont vous choisissez l'apparence. Elle ne peut voir et entendre qu'elle-même, vous et l'illusion.",
              "Vous devez terminer un court ou long repos avant de pouvoir utiliser à nouveau cette fonctionnalité.",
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
          "Your patron is a lord or lady of the fey, a creature of legend who holds secrets that were forgotten before the mortal races were born. This being's motivations are often inscrutable, and sometimes whimsical, and might involve a striving for greater magical power or the settling of age-old grudges. Beings of this sort include the Prince of Frost; the Queen of Air and Darkness, ruler of the Gloaming Court; Titania of the Summer Court; her consort Oberon, the Green Lord; Hyrsam, the Prince of Fools; and ancient hags.",
        ],
      },
      {
        title: "Expanded Spell List",
        content: [
          "The Archfey lets you choose from an expanded list of spells when you learn a warlock spell. The following spells are added to the warlock spell list for you.",
          createDescriptionTable(
            ["Spell Level", "Spells"],
            [
              ["1st", "Faerie Fire, Sleep"],
              ["2nd", "Calm Emotions, Phantasmal Force"],
              ["3rd", "Blink, Plant Growth"],
              ["4th", "Dominate Beast, Greater Invisibility"],
              ["5th", "Dominate Person, Seeming"],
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
          "Votre protecteur est un seigneur ou une dame des fées, une créature légendaire détenant des secrets oubliés avant la naissance des mortels. Ses motivations sont souvent impénétrables, parfois fantaisistes, et peuvent impliquer la quête d'un plus grand pouvoir magique ou le règlement de vieilles rancunes. Parmi ces êtres figurent le Prince du Givre ; la Reine de l'Air et des Ténèbres, souveraine de la Cour du Crépuscule ; Titania de la Cour d'Été ; son époux Obéron, le Seigneur Vert ; Hyrsam, le Prince des Fous ; et d'anciennes sorcières.",
        ],
      },
      {
        title: "Liste de sorts étendue",
        content: [
          "L'Archifée vous permet de choisir parmi une liste étendue de sorts lorsque vous apprenez un sort de démoniste. Les sorts suivants sont ajoutés à la liste de sorts de démoniste.",
          createDescriptionTable(
            ["Spell Level", "Spells"],
            [
              ["1", "Lueur féerique, Sommeil"],
              ["2", "Calmer les émotions, Force fantasmagorique"],
              ["3", "Clignotement, Croissance végétale"],
              ["4", "Dominer une bête, Invisibilité supérieure"],
              ["5", "Dominer un humanoïde, Apparence trompeuse"],
            ],
          ),
        ],
      },
    ],
  },
};
