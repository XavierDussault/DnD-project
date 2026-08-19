import { DISGUISE_KIT, POISONER_KIT } from "~dtos/constants/equipment/tool";
import { SkillName } from "~dtos/enums/skill-name";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const ASSASSIN: SubClass = {
  name: SubClassName.ASSASSIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  proficienciesUpgrades: { tools: [DISGUISE_KIT, POISONER_KIT] },
  features: [
    {
      name: SubClassFeatureName.BONUS_PROFICIENCIES,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this archetype at 3rd level, you gain proficiency with the disguise kit and the poisoner's kit.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez cet archétype au niveau 3, vous gagnez la maîtrise du kit de déguisement et du kit d'empoisonneur.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ASSASSINATE,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 3rd level, you are at your deadliest when you get the drop on your enemies. You have advantage on attack rolls against any creature that hasn't taken a turn in the combat yet. In addition, any hit you score against a creature that is surprised is a critical hit.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 3, vous êtes le plus redoutable lorsque vous prenez l'avantage sur vos ennemis. Vous bénéficiez d'un avantage aux jets d'attaque contre toute créature n'ayant pas encore participé au combat. De plus, toute touche infligée contre une créature surprise est un coup critique.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.INFILTRATION_EXPERTISE,
      levels: [9],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Infiltration Expertise",
          nameFr: "Expert en infiltration",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can unfailingly create false identities for yourself. You must spend seven days and 25 GP to establish the history, profession, and affiliations for an identity. You can't establish an identity that belongs to someone else.",
          shortDescriptionFr:
            "Vous pouvez créer sans erreur de fausses identités pour vous-même. Vous devez passer sept jours et 25 GP pour établir l'histoire, la profession et les affiliations d'une identité. Vous ne pouvez pas établir une identité qui appartient à quelqu'un d'autre.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 9th level, you can unfailingly create false identities for yourself. You must spend seven days and 25 GP to establish the history, profession, and affiliations for an identity. You can't establish an identity that belongs to someone else. For example, you might acquire appropriate clothing, letters of introduction, and official- looking certification to establish yourself as a member of a trading house from a remote city so you can insinuate yourself into the company of other wealthy merchants.",
              "Thereafter, if you adopt the new identity as a disguise, other creatures believe you to be that person until given an obvious reason not to.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 9, vous pouvez sans problème créer de fausses identités. Il vous faudra sept jours et 25 GP pour établir l'histoire, la profession et les affiliations d'une identité. Vous ne pouvez pas créer une identité qui appartient à quelqu'un d'autre. Par exemple, vous pourriez acquérir des vêtements appropriés, des lettres de recommandation et un certificat d'apparence officielle pour vous établir comme membre d'une maison de commerce d'une ville lointaine et ainsi vous infiltrer parmi d'autres riches marchands.",
              "Par la suite, si vous adoptez la nouvelle identité comme déguisement, les autres créatures croiront que vous êtes cette personne jusqu'à ce qu'on leur donne une raison évidente de ne pas le faire.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.IMPOSTER,
      levels: [13],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Imposter",
          nameFr: "Imposteur",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You gain the ability to unerringly mimic another person's speech, writing, and behavior. You must spend at least three hours studying these three components of the person's behavior, listening to speech, examining handwriting, and observing mannerisms.",
          shortDescriptionFr:
            "Vous obtenez la capacité d'imiter avec précision le langage, l'écriture et le comportement d'une autre personne. Vous devez consacrer au moins trois heures à étudier ces trois composantes du comportement de la personne : écouter ses paroles, examiner son écriture et observer ses manières.",
          isGranted: true,
        },
      ],
      skillAdvantage: [
        {
          name: SkillName.DECEPTION,
          en: "to avoid detection",
          fr: "pour éviter d'être repéré",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 13th level, you gain the ability to unerringly mimic another person's speech, writing, and behavior. You must spend at least three hours studying these three components of the person's behavior, listening to speech, examining handwriting, and observing mannerisms.",
              "Your ruse is indiscernible to the casual observer. If a wary creature suspects something is amiss, you have advantage on any Charisma (Deception) check you make to avoid detection.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 13, vous acquérez la capacité d'imiter avec précision le langage, l'écriture et le comportement d'une autre personne. Vous devez consacrer au moins trois heures à étudier ces trois composantes du comportement de la personne : écouter ses paroles, examiner son écriture et observer ses manières.",
              "Votre ruse est indiscernable pour un observateur non averti. Si une créature méfiante soupçonne quelque chose d'anormal, vous bénéficiez d'un avantage sur tout jet de Charisme (Tromperie) que vous effectuez pour éviter d'être repéré.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DEATH_STRIKE,
      levels: [17],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 17th level, you become a master of instant death. When you attack and hit a creature that is surprised, it must make a Constitution saving throw (DC 8 + your Dexterity modifier + your proficiency bonus). On a failed save, double the damage of your attack against the creature.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 17, vous devenez un maître de la mort instantanée. Lorsque vous attaquez et touchez une créature surprise, celle-ci doit effectuer un jet de sauvegarde de Constitution (DC 8 + votre modificateur de Dextérité + votre bonus de maîtrise). En cas d'échec, les dégâts de votre attaque contre la créature sont doublés.",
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
          "You focus your training on the grim art of death. Those who adhere to this archetype are diverse: hired killers, spies, bounty hunters, and even specially anointed priests trained to exterminate the enemies of their deity. Stealth, poison, and disguise help you eliminate your foes with deadly efficiency.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous concentrez votre entraînement sur l'art sinistre de la mort. Ceux qui adhèrent à cet archétype sont divers : tueurs à gages, espions, chasseurs de primes et même prêtres spécialement consacrés, entraînés à exterminer les ennemis de leur divinité. Discrétion, poison et déguisement vous aident à éliminer vos ennemis avec une efficacité redoutable.",
        ],
      },
    ],
  },
};
