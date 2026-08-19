import { SKILLS } from "~dtos/constants/skills";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const LORE: SubClass = {
  name: SubClassName.COLLEGE_OF_LORE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.BONUS_PROFICIENCIES,
      levels: [3],
      options: [
        {
          section: "classSelection",
          type: "skills",
          isInfinite: false,
          options: [
            ...SKILLS.map((skill) => ({ text: skill.name, value: skill.name })),
          ],
          upgrades: {
            level: 0,
            times: 3,
          },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you join the College of Lore at 3rd level, you gain proficiency with three skills of your choice.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous rejoignez le Collège du Savoir au niveau 3, vous maîtrisez trois habiletés de votre choix.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CUTTING_WORDS,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          actionTime: TimeUnit.REACTION,
          nameEn: "Cutting Words",
          nameFr: "Mots cinglants",
          shortDescriptionEn:
            "Use your reaction to expend one use of Bardic Inspiration, rolling a Bardic Inspiration die and subtracting the number rolled from a creature's attack roll, ability check, or damage roll.",
          shortDescriptionFr:
            "Utilisez votre réaction pour dépenser une utilisation d'Inspiration bardique, en lançant un dé d'Inspiration bardique et en soustrayant le résultat du jet d'attaque, du test d'attribut ou du jet de dégâts d'une créature.",
          isGranted: true,
          range: 60,
          sharedResourceId: SharedResourceId.BARD_BARDIC_INSPIRATION,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Also at 3rd level, you learn how to use your wit to distract, confuse, and otherwise sap the confidence and competence of others. When a creature that you can see within 60 feet of you makes an attack roll, an ability check, or a damage roll, you can use your reaction to expend one of your uses of Bardic Inspiration, rolling a Bardic Inspiration die and subtracting the number rolled from the creature's roll. You can choose to use this feature after the creature makes its roll, but before the DM determines whether the attack roll or ability check succeeds or fails, or before the creature deals its damage. The creature is immune if it can't hear you or if it's immune to being charmed.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous apprenez également à utiliser votre ingéniosité pour distraire, embrouiller et saper la confiance et les compétences des autres. Lorsqu'une créature visible à moins de 60 pieds de vous effectue un jet d'attaque, un test d'attribut ou un jet de dégâts, vous pouvez utiliser votre réaction pour dépenser l'une de vos utilisations d'Inspiration bardique en lançant un dé d'Inspiration bardique et en soustrayant le résultat du jet de la créature. Vous pouvez choisir d'utiliser cette capacité après le jet de la créature, mais avant que le DM ne détermine la réussite ou l'échec du jet d'attaque ou du test d'attribut, ou avant que la créature n'inflige ses dégâts. La créature est immunisée si elle ne vous entend pas ou si elle est immunisée contre les charmes.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS,
      levels: [6],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: [],
          upgrades: { level: 0, times: 2 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you learn two spells of your choice from any class. A spell you choose must be of a level you can cast, as shown on the Bard table, or a cantrip. The chosen spells count as bard spells for you but don't count against the number of bard spells you know.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous apprenez deux sorts de votre choix, quelle que soit la classe. Le sort choisi doit être d'un niveau que vous pouvez lancer, comme indiqué dans la table de barde, ou être un tour de magie. Les sorts choisis comptent comme des sorts de barde pour vous, mais ne sont pas comptabilisés dans le nombre de sorts de barde que vous connaissez.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.PEERLESS_SKILL,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          actionTime: TimeUnit.SPECIAL,
          nameEn: "Peerless Skill",
          nameFr: "Habiletés hors-pair",
          shortDescriptionEn:
            "Starting at 14th level, when you make an ability check, you can expend one use of Bardic Inspiration and add the number rolled to your ability check.",
          shortDescriptionFr:
            "À partir du niveau 14, lorsque vous effectuez un test d'attribut, vous pouvez dépenser une utilisation d'Inspiration bardique et ajouter le résultat obtenu à votre test d'attribut.",
          sharedResourceId: SharedResourceId.BARD_BARDIC_INSPIRATION,
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, when you make an ability check, you can expend one use of Bardic Inspiration. Roll a Bardic Inspiration die and add the number rolled to your ability check. You can choose to do so after you roll the die for the ability check, but before the DM tells you whether you succeed or fail.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, lorsque vous effectuez un test d'attribut, vous pouvez dépenser une utilisation d'Inspiration bardique. Lancez un dé d'Inspiration bardique et ajoutez le résultat obtenu à votre test d'attribut. Vous pouvez choisir de le faire après avoir lancé le dé du test d'abilié, mais avant que le DM ne vous annonce votre réussite ou votre échec.",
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
          "Bards of the College of Lore know something about most things, collecting bits of knowledge from sources as diverse as scholarly tomes and peasant tales. Whether singing folk ballads in taverns or elaborate compositions in royal courts, these bards use their gifts to hold audiences spellbound. When the applause dies down, the audience members might find themselves questioning everything they held to be true, from their faith in the priesthood of the local temple to their loyalty to the king.",
          "The loyalty of these bards lies in the pursuit of beauty and truth, not in fealty to a monarch or following the tenets of a deity. A noble who keeps such a bard as a herald or advisor knows that the bard would rather be honest than politic.",
          "The college's members gather in libraries and sometimes in actual colleges, complete with classrooms and dormitories, to share their lore with one another. They also meet at festivals or affairs of state, where they can expose corruption, unravel lies, and poke fun at self-important figures of authority.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les bardes du Collège du Savoir s'y connaissent sur presque tout, recueillant des bribes de connaissances provenant de sources aussi diverses que des ouvrages érudits et des contes paysans. Qu'ils chantent des ballades folkloriques dans les tavernes ou des compositions élaborées à la cour royale, ces bardes utilisent leurs dons pour captiver leur public. Lorsque les applaudissements s'apaisent, le public peut se retrouver à remettre en question tout ce qu'il tenait pour vrai, de sa foi dans le clergé du temple local à sa loyauté envers le roi.",
          "La loyauté de ces bardes réside dans la recherche de la beauté et de la vérité, et non dans la fidélité à un monarque ou aux préceptes d'une divinité. Un noble qui entretient un tel barde comme héraut ou conseiller sait qu'il préfère l'honnêteté à la politique.",
          "Les membres du Collège se réunissent dans les bibliothèques et parfois dans les collèges, avec salles de classe et dortoirs, pour partager leurs connaissances. Ils se réunissent également lors de festivals ou d'affaires d'État, où ils peuvent dénoncer la corruption, démêler les mensonges et se moquer des figures d'autorité prétentieuses.",
        ],
      },
    ],
  },
};
