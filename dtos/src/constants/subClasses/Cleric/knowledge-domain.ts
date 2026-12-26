import { ARCANA, HISTORY, NATURE, RELIGION } from "~dtos/constants/skills";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { getLanguagesChoices } from "~dtos/enums/languages/languages.options";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { getPotentSpellCastingFeature } from "./clericHelper";

export const KNOWLEDGE_DOMAIN: SubClass = {
  name: SubClassName.KNOWLEDGE_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.COMMAND, SpellName.IDENTIFY],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.AUGURY, SpellName.SUGGESTION],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.NONDETECTION, SpellName.SPEAK_WITH_DEAD],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.ARCANE_EYE, SpellName.CONFUSION],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.LEGEND_LORE, SpellName.SCRYING],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.BLESSINGS_OF_KNOWLEDGE,
      levels: [1],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "skills",
          options: [ARCANA, HISTORY, NATURE, RELIGION].map((skill) => ({
            text: skill.name,
            value: skill.name,
          })),
          upgrades: { level: 0, times: 2 },
        },
        getLanguagesChoices("classSelection", 2),
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 1st level, you learn two languages of your choice. You also become proficient in your choice of two of the following skills: Arcana, History, Nature, or Religion.",
              "Your proficiency bonus is doubled for any ability check you make that uses either of those skills.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, vous apprenez deux langues de votre choix. Vous maîtrisez également deux habiletés parmi celles proposées: Arcanes, Histoire, Nature ou Religion.",
              "Votre bonus de maîtrise est doublé pour tout test de capacité que vous effectuez qui utilise l'une de ces habiletés.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.KNOWLEDGE_OF_THE_AGES,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Knowledge of the Ages",
          nameFr: " Canalisation d'énergie divine: Connaissance du passé",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you choose one skill or tool. For 10 minutes, you have proficiency with the chosen skill or tool.",
          shortDescriptionFr:
            "Comme action, vous choisissez une habileté ou un outil. Pendant 10 minutes, vous maîtrisez l'habileté ou l'outil choisi.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to tap into a divine well of knowledge. As an action, you choose one skill or tool. For 10 minutes, you have proficiency with the chosen skill or tool.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour accéder à une source divine de connaissance. Comme action, vous choisissez une habilté ou un outil. Pendant 10 minutes, vous maîtrisez l'habileté ou l'outil choisi.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.READ_THOUGHTS,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Read Thoughts",
          nameFr: " Canalisation d'énergie divine: Lecture des pensées",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, choose one creature that you can see within 60 feet of you. If it fails its saving throw, you can read its surface thoughts for 1 minute.",
          shortDescriptionFr:
            "Comme action, choisissez une créature visible à 60 pieds ou moins de vous. Si elle échoue à son jet de sauvegarde, vous pouvez lire ses pensées superficielles pendant 1 minute.",
          isGranted: true,
          range: 60,
          sharedResourceId: SharedResourceId.CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you can use your Channel Divinity to read a creature's thoughts. You can then use your access to the creature's mind to command it.",
              "As an action, choose one creature that you can see within 60 feet of you. That creature must make a Wisdom saving throw. If the creature succeeds on the saving throw, you can't use this feature on it again until you finish a long rest.",
              "If the creature fails its save, you can read its surface thoughts (those foremost in its mind, reflecting its current emotions and what it is actively thinking about) when it is within 60 feet of you. This effect lasts for 1 minute.",
              "During that time, you can use your action to end this effect and cast the Suggestion spell on the creature without expending a spell slot. The target automatically fails its saving throw against the spell.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous pouvez utiliser votre Canalisation d'énergie divine pour lire les pensées d'une créature. Vous pouvez ensuite utiliser votre accès à son esprit pour la commander.",
              "Comme action, choisissez une créature visible à 60 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Sagesse. Si elle réussit son jet de sauvegarde, vous ne pouvez plus utiliser cette capacité sur elle avant d'avoir terminé un long repos.",
              "Si la créature échoue son jet de sauvegarde, vous pouvez lire ses pensées superficielles (celles qui sont au premier plan dans son esprit, reflétant ses émotions actuelles et ses pensées actives) lorsqu'elle se trouve à 60 pieds ou moins de vous. Cet effet dure 1 minute.",
              "Pendant ce temps, vous pouvez utiliser votre action pour mettre fin à cet effet et lancer le sort Suggestion sur la créature sans dépenser d'emplacement de sort. La cible rate automatiquement son jet de sauvegarde contre le sort.",
            ],
          },
        ],
      },
    },
    getPotentSpellCastingFeature(),
    {
      name: SubClassFeatureName.VISIONS_OF_THE_PAST,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Visions of the Past",
          nameFr: "Visions du passé",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can call up visions of the past that relate to an object you hold or your immediate surroundings. You spend at least 1 minute in meditation and prayer, then receive dreamlike, shadowy glimpses of recent events. You can meditate in this way for a number of minutes equal to your Wisdom score and must maintain concentration during that time, as if you were casting a spell.",
          shortDescriptionFr:
            "Comme action, vous pouvez invoquer des visions du passé liées à un objet que vous tenez ou à votre environnement immédiat. Vous passez au moins 1 minute en méditation et en prière, puis recevez des aperçus oniriques et obscurs d'événements récents. Vous pouvez méditer ainsi pendant un nombre de minutes égal à votre valeur de Sagesse et devez maintenir votre concentration pendant ce temps, comme si vous lanciez un sort.",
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
              "Starting at 17th level, you can call up visions of the past that relate to an object you hold or your immediate surroundings. You spend at least 1 minute in meditation and prayer, then receive dreamlike, shadowy glimpses of recent events. You can meditate in this way for a number of minutes equal to your Wisdom score and must maintain concentration during that time, as if you were casting a spell.",
              "Once you use this feature, you can't use it again until you finish a short or long rest.",
              "<strong>Object Reading.</strong> Holding an object as you meditate, you can see visions of the object's previous owner. After meditating for 1 minute, you learn how the owner acquired and lost the object, as well as the most recent significant event involving the object and that owner. If the object was owned by another creature in the recent past (within a number of days equal to your Wisdom score), you can spend 1 additional minute for each owner to learn the same information about that creature.",
              "<strong>Area Reading.</strong> As you meditate, you see visions of recent events in your immediate vicinity (a room, street, tunnel, clearing, or the like, up to a 50-foot cube), going back a number of days equal to your Wisdom score. For each minute you meditate, you learn about one significant event, beginning with the most recent. Significant events typically involve powerful emotions, such as battles and betrayals, marriages and murders, births and funerals. However, they might also include more mundane events that are nevertheless important in your current situation.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 17, vous pouvez invoquer des visions du passé liées à un objet que vous tenez ou à votre environnement immédiat. Vous passez au moins 1 minute en méditation et en prière, puis recevez des aperçus oniriques et obscurs d'événements récents. Vous pouvez méditer ainsi pendant un nombre de minutes égal à votre valeur de Sagesse et devez maintenir votre concentration pendant ce temps, comme si vous lanciez un sort.",
              "Une fois cette capacité utilisée, vous ne pouvez plus la réutiliser avant d'avoir terminé un court ou long repos.",
              "<strong>Lecture d'objet.</strong> En tenant un objet pendant que vous méditez, vous pouvez voir des visions de son précédent propriétaire. Après 1 minute de méditation, vous apprenez comment le propriétaire a acquis et perdu l'objet, ainsi que l'événement important le plus récent impliquant l'objet et son propriétaire. Si l'objet a appartenu à une autre créature dans un passé récent (dans un délai égal à votre valeur de Sagesse), vous pouvez consacrer 1 minute supplémentaire à chaque propriétaire pour obtenir les mêmes informations sur cette créature.",
              "<strong>Zone Lecture.</strong> En méditant, vous voyez des visions d'événements récents dans votre voisinage immédiat (une pièce, une rue, un tunnel, une clairière, etc., jusqu'à un cube de 50 pieds), remontant à un nombre de jours égal à votre score de Sagesse. Pour chaque minute de méditation, vous apprenez à connaître un événement important, en commençant par le plus récent. Les événements importants impliquent généralement des émotions fortes, comme des batailles et des trahisons, des mariages et des meurtres, des naissances et des funérailles. Cependant, ils peuvent aussi inclure des événements plus banals, néanmoins importants dans votre situation actuelle.",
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
          "The gods of knowledge – including Oghma, Boccob, Gilean, Aureon, and Thoth – value learning and understanding above all. Some teach that knowledge is to be gathered and shared in libraries and universities, or promote the practical knowledge of craft and invention. Some deities hoard knowledge and keep its secrets to themselves. And some promise their followers that they will gain tremendous power if they unlock the secrets of the multiverse. Followers of these gods study esoteric lore, collect old tomes, delve into the secret places of the earth, and learn all they can. Some gods of knowledge promote the practical knowledge of craft and invention, including smith deities like Gond, Reorx, Onatar, Moradin, Hephaestus, and Goibhniu.",
          "In Amonkhet, knowledge is the second virtue of society. Kefnet’s task is to pass on this teaching of the God-Pharaoh and elucidate its meaning. He teaches that the afterlife will be inhabited only by those who have proved by their wits that they are worthy of dwelling in the glorious presence of the God-Pharaoh. He trains acolytes and initiates to push their limits and challenge their mental capacity with spells of ever-greater power.",
        ],
      },
      {
        title: "Knowledge Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Command, Identify"],
              ["3rd", "Augury, Suggestion"],
              ["5th", "Nondetection, Speak with Dead"],
              ["7th", "Arcane Eye, Confusion"],
              ["9th", "Legend Lore, Scrying"],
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
          "Les dieux du savoir, dont Oghma, Boccob, Gilean, Aureon et Thot, valorisent l'apprentissage et la compréhension par-dessus tout. Certains enseignent que le savoir doit être collecté et partagé dans les bibliothèques et les universités, ou promeuvent la connaissance pratique de l'artisanat et de l'invention. Certaines divinités amassent le savoir et gardent ses secrets pour elles-mêmes. D'autres promettent à leurs fidèles un pouvoir immense s'ils parviennent à percer les secrets du multivers. Les fidèles de ces dieux étudient les traditions ésotériques, collectionnent les vieux livres, explorent les recoins secrets de la terre et apprennent tout ce qu'ils peuvent. Certains dieux du savoir promeuvent la connaissance pratique de l'artisanat et de l'invention, notamment les divinités forgeronnes comme Gond, Reorx, Onatar, Moradin, Héphaïstos et Goibhniu.",
          "À Amonkhet, la connaissance est la deuxième vertu de la société. La tâche de Kefnet est de transmettre cet enseignement du Dieu-Pharaon et d'en éclairer le sens. Il enseigne que l'au-delà ne sera habité que par ceux qui auront prouvé par leur intelligence qu'ils sont dignes de résider en la présence glorieuse du Dieu-Pharaon. Il forme acolytes et initiés à repousser leurs limites et à mettre à l'épreuve leurs capacités mentales grâce à des sorts d'une puissance toujours plus grande.",
        ],
      },
      {
        title: "Sorts du Domaine du Savoir",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Ordre, Identification"],
              ["3", "Augure, Suggestion"],
              ["5", "Non-détection, Parler aux morts"],
              ["7", "Œil arcanique, Confusion"],
              ["9", "Légende, Scrutation"],
            ],
          ),
        ],
      },
    ],
  },
};
