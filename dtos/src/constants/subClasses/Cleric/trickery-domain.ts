import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { DamageType } from "~dtos/enums/damage-type";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { getDivineStrikeFeature } from "./clericHelper";

export const TRICKERY_DOMAIN: SubClass = {
  name: SubClassName.TRICKERY_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.CHARM_PERSON, SpellName.DISGUISE_SELF],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.MIRROR_IMAGE, SpellName.PASS_WITHOUT_TRACE],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.BLINK, SpellName.DISPEL_MAGIC],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.DIMENSION_DOOR, SpellName.POLYMORPH],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.DOMINATE_PERSON, SpellName.MODIFY_MEMORY],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.BLESSING_OF_THE_TRICKSTER,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Blessing of the Trickster",
          nameFr: "Bénédiction de l'escroc",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Starting when you choose this domain at 1st level, you can use your action to touch a willing creature other than yourself to give it advantage on Dexterity (Stealth) checks. This blessing lasts for 1 hour or until you use this feature again.",
          shortDescriptionFr:
            "Dès que vous choisissez ce domaine au niveau 1, vous pouvez utiliser votre action pour toucher une créature consentante autre que vous-même afin de lui conférer un avantage aux tests de Dextérité (Discrétion). Cette bénédiction dure 1 heure ou jusqu'à ce que vous utilisiez à nouveau cette capacité.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting when you choose this domain at 1st level, you can use your action to touch a willing creature other than yourself to give it advantage on Dexterity (Stealth) checks. This blessing lasts for 1 hour or until you use this feature again.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès que vous choisissez ce domaine au niveau 1, vous pouvez utiliser votre action pour toucher une créature consentante autre que vous-même afin de lui conférer un avantage aux tests de Dextérité (Discrétion). Cette bénédiction dure 1 heure ou jusqu'à ce que vous utilisiez à nouveau cette capacité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.INVOKE_DUPLICITY,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Invoke Duplicity",
          nameFr: "Canalisation d'énergie divine : Invocation de duplicata",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Starting at 2nd level, you can use your Channel Divinity to create an illusory duplicate of yourself.",
          shortDescriptionFr:
            "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour créer un duplicata illusoire de vous-même.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to create an illusory duplicate of yourself.",
              "As an action, you create a perfect illusion of yourself that lasts for 1 minute, or until you lose your concentration (as if you were concentrating on a spell). The illusion appears in an unoccupied space that you can see within 30 feet of you. As a bonus action on your turn, you can move the illusion up to 30 feet to a space you can see, but it must remain within 120 feet of you.",
              "For the duration, you can cast spells as though you were in the illusion's space, but you must use your own senses. Additionally, when both you and your illusion are within 5 feet of a creature that can see the illusion, you have advantage on attack rolls against that creature, given how distracting the illusion is to the target.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour créer un duplicata illusoire de vous-même.",
              "Comme action, vous créez une illusion parfaite de vous-même qui dure 1 minute, ou jusqu'à ce que vous perdiez votre concentration (comme si vous vous concentriez sur un sort). L'illusion apparaît dans un espace libre que vous pouvez voir à moins de 30 pieds de vous. Comme action bonus à votre tour, vous pouvez déplacer l'illusion jusqu'à 30 pieds vers un espace que vous pouvez voir, mais elle doit rester à moins de 120 pieds de vous.",
              "Pendant toute la durée du sort, vous pouvez lancer des sorts comme si vous étiez dans l'espace de l'illusion, mais vous devez utiliser vos sens. De plus, lorsque vous et votre illusion êtes à moins de 5 pieds d'une créature qui peut la voir, vous bénéficiez d'un avantage aux jets d'attaque contre cette créature, compte tenu de la distraction que l'illusion exerce sur la cible.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CLOAK_OF_SHADOWS,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Cloak of Shadows",
          nameFr: "Canalisation d'énergie divine : Linceul d'ombres",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your Channel Divinity to vanish. As an action, you become invisible until the end of your next turn. You become visible if you attack or cast a spell.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre Canalisation d'énergie divine pour disparaître. Comme action, vous devenez invisible jusqu'à la fin de votre prochain tour. Vous devenez visible si vous attaquez ou lancez un sort.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you can use your Channel Divinity to vanish.",
              "As an action, you become invisible until the end of your next turn. You become visible if you attack or cast a spell.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez utiliser votre Canalisation d'énergie divine pour disparaître.",
              "Comme action, vous devenez invisible jusqu'à la fin de votre prochain tour. Vous devenez visible si vous attaquez ou lancez un sort.",
            ],
          },
        ],
      },
    },
    getDivineStrikeFeature(
      DamageType.POISON,
      "poison damage",
      "de poison supplémentaires",
    ),
    {
      name: SubClassFeatureName.IMPROVED_DUPLICITY,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Improved Duplicity",
          nameFr: "Duplicité améliorée",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "At 17th level, you can create up to four duplicates of yourself, instead of one, when you use Invoke Duplicity. As a bonus action on your turn, you can move any number of them up to 30 feet, to a maximum range of 120 feet.",
          shortDescriptionFr:
            "Au niveau 17, vous pouvez créer jusqu'à quatre copies de vous-même, au lieu d'une, en utilisant Invocation de Duplicité. Comme action bonus à votre tour, vous pouvez déplacer autant de copies que vous le souhaitez jusqu'à 30 pieds, avec une portée maximale de 120 pieds.",
          isGranted: true,
          range: 120,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, you can create up to four duplicates of yourself, instead of one, when you use Invoke Duplicity. As a bonus action on your turn, you can move any number of them up to 30 feet, to a maximum range of 120 feet.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous pouvez créer jusqu'à quatre copies de vous-même, au lieu d'une, en utilisant Invocation de Duplicité. Comme action bonus à votre tour, vous pouvez déplacer autant de copies que vous le souhaitez jusqu'à 30 pieds, avec une portée maximale de 120 pieds.",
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
          "Gods of trickery – such as Tymora, Beshaba, Olidammara, the Traveler, Garl Glittergold, and Loki – are mischief-makers and instigators who stand as a constant challenge to the accepted order among both gods and mortals. They're patrons of thieves, scoundrels, gamblers, rebels, and liberators. Their clerics are a disruptive force in the world, puncturing pride, mocking tyrants, stealing from the rich, freeing captives, and flouting hollow traditions. They prefer subterfuge, pranks, deception, and theft rather than direct confrontation.",
        ],
      },
      {
        title: "Trickery Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Charm Person, Disguise Self"],
              ["3rd", "Mirror Image, Pass without Trace"],
              ["5th", "Blink, Dispel Magic"],
              ["7th", "Dimension Door, Polymorph"],
              ["9th", "Dominate Person, Modify Memory"],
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
          "Les dieux de la tromperie – tels que Tymora, Beshaba, Olidammara, le Voyageur, Garl Glittergold et Loki – sont des fauteurs de troubles et des instigateurs qui défient constamment l'ordre établi, tant chez les dieux que chez les mortels. Ils protègent les voleurs, les scélérats, les joueurs, les rebelles et les libérateurs. Leurs clercs sont une force perturbatrice dans le monde, brisant l'orgueil, se moquant des tyrans, volant les riches, libérant les captifs et bafouant les traditions creuses. Ils préfèrent les subterfuges, les farces, la tromperie et le vol à la confrontation directe.",
        ],
      },
      {
        title: "Sorts du Domaine de la Ruse",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Charme-personne, Déguisement"],
              ["3", "Image miroir, Passage sans trace"],
              ["5", "Clignotement, Dissipation de la magie"],
              ["7", "Porte dimensionnelle, Polymorphe"],
              ["9", "Dominer un humanoïde, Modifier la mémoire"],
            ],
          ),
        ],
      },
    ],
  },
};
