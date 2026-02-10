import {
  DISGUISE_KIT,
  FORGERY_KIT,
  HERBALISM_KIT,
  NAVIGATOR_TOOLS,
  THIEVES_TOOLS,
  TOOLS_2014,
  VEHICLES_LAND,
  VEHICLES_WATER,
} from "~dtos/constants/equipment/tool";
import { BackgroundName } from "~dtos/enums/background/background-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { Source } from "~dtos/enums/source";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { HOLY_SYMBOLS_2014 } from "../equipment/2014_rules/holy-symbol-2014";
import { NET, TRIDENT } from "../equipment/weapon-group";
import {
  ACROBATICS,
  ANIMAL_HANDLING,
  ARCANA,
  ATHLETICS,
  DECEPTION,
  HISTORY,
  INSIGHT,
  INTIMIDATION,
  MEDICINE,
  PERCEPTION,
  PERFORMANCE,
  PERSUASION,
  RELIGION,
  SLEIGHT_OF_HAND,
  STEALTH,
  SURVIVAL,
} from "../skills";
import {
  getLanguagesChoices,
  getToolsChoices,
} from "../utils/common-choice-utils";
import {
  ACOLYTE_CHARACTERISTICS,
  CHARLATAN_CHARACTERISTICS,
  CRIMINAL_CHARACTERISTICS,
  ENTERTAINER_CHARACTERISTICS,
  FOLK_HERO_CHARACTERISTICS,
  GUILD_ARTISAN_CHARACTERISTICS,
  HERMIT_CHARACTERISTICS,
  NOBLE_CHARACTERISTICS,
  OUTLANDER_CHARACTERISTICS,
  SAGE_CHARACTERISTICS,
  SAILOR_CHARACTERISTICS,
  SOLDIER_CHARACTERISTICS,
  URCHIN_CHARACTERISTICS,
} from "./backgroud-characteristics";
import { Background } from "./background";
import {
  BAD_REPUTATION,
  BY_POPULAR_DEMAND,
  CITY_SECRETS,
  CRIMINAL_CONTACT,
  DISCOVERY,
  FALSE_IDENTITY,
  GUILD_MEMBERSHIP,
  MLILTARY_RANK,
  POSITION_OF_PRIVILEGE,
  RESEARCHER,
  RETAINERS,
  RUSTIC_HOSPITALITY,
  SHELTER_OF_THE_FAITHFUL,
  SHIPS_PASSAGE,
  WANDERER,
} from "./background-feature";

export const ACOLYTE_2014: Background = {
  name: BackgroundName.ACOLYTE,
  skills: {
    proficiencie: [INSIGHT, RELIGION],
  },
  languages: getLanguagesChoices("background", 2),
  feature: SHELTER_OF_THE_FAITHFUL,
  characteristics: ACOLYTE_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          en: "a holy symbol (a gift to you when you entered the priesthood)",
          fr: "un symbole sacré (un cadeau que vous avez reçu lorsque vous êtes entré dans les ordres)",
          quantity: 1,
          requireProficiency: false,
          choices: {
            type: "holySymbols",
            isInfinite: false,
            section: "equipment",
            options: HOLY_SYMBOLS_2014.map((symbol) => ({
              text: symbol.name,
              value: symbol.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          en: "a prayer book",
          fr: "un livre de prières",
          quantity: 1,
          requireProficiency: false,
        },
        {
          en: "a prayer wheel",
          fr: "un moulin à prières",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "5 sticks of incense",
          fr: "5 bâtons d'encens",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.VESTMENTS,
          en: "vestments",
          fr: "des vêtements de cérémonie",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          en: "a set of common clothes",
          fr: "des habits courants",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have spent your life in the service of a temple to a specific god or pantheon of gods. You act as an intermediary between the realm of the holy and the mortal world, performing sacred rites and offering sacrifices in order to conduct worshipers into the presence of the divine. You are not necessarily a cleric—performing sacred rites is not the same thing as channeling divine power.",
          "Choose a god, a pantheon of gods, or some other quasi-divine being, and work with your DM to detail the nature of your religious service. The Gods of the Multiverse section contains a sample pantheon, from the Forgotten Realms setting. Were you a lesser functionary in a temple, raised from childhood to assist the priests in the sacred rites? Or were you a high priest who suddenly experienced a call to serve your god in a different way? Perhaps you were the leader of a small cult outside of any established temple structure, or even an occult group that served a fiendish master that you now deny.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez passé votre vie au service d'un temple dédié à un dieu particulier ou à un panthéon de dieux. Vous servez d'intermédiaire entre le domaine du sacré et le monde mortel. Vous accomplissez les rites sacrés et faites les sacrifices nécessaires qui vous permettent de mettre les fidèles en présence du divin. Vous n'êtes pas nécessairement un clerc (accomplir des rites sacrés n'est pas la même chose que canaliser la puissance divine).",
          "Choisissez un dieu, un panthéon de dieux ou un être semi-divin parmi la liste proposée dans l'appendice B ou parmi ceux proposés par votre MD, avec qui vous déterminerez la nature exacte de vos tâches religieuses. Étiez-vous un petit fonctionnaire dans la hiérarchie du temple, élevé depuis l'enfance pour assister les prêtres lors des rites sacrés ? Ou bien un grand prêtre qui a soudain ressenti le besoin de servir son dieu différemment ? Peut-être étiez-vous à la tête d'un culte indépendant non affilié à un quelconque temple, ou faisiez-vous partie d'un groupe occulte au service d'un maître démoniaque que vous avez renié.",
        ],
      },
    ],
  },
};

export const CHARLATAN_2014: Background = {
  name: BackgroundName.CHARLATAN,
  skills: {
    proficiencie: [DECEPTION, SLEIGHT_OF_HAND],
  },
  tools: {
    proficiencie: [DISGUISE_KIT, FORGERY_KIT],
  },
  feature: FALSE_IDENTITY,
  characteristics: CHARLATAN_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: EquipmentName.CLOTHES_FINE,
          en: "a set of fine clothes",
          fr: "des beaux habits",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: ToolName.DISGUISE_KIT,
          en: "a disguise kit",
          fr: "des accessoires de déguisement",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "ten stoppered bottles filled with colored liquid",
          fr: "dix bouteilles scellées remplies de liquide coloré",
          quantity: 1,
          requireProficiency: false,
        },
        {
          en: "a set of weighted dice",
          fr: "un jeu de dés pipés",
          quantity: 1,
          requireProficiency: false,
        },
        {
          en: "a deck of marked cards",
          fr: "un jeu de cartes truquées",
          quantity: 1,
          requireProficiency: false,
        },
        {
          en: "a signet ring of an imaginary duke",
          fr: "la chevalière d'un duc imaginaire",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You have always had a way with people. You know what makes them tick, you can tease out their hearts' desires after a few minutes of conversation, and with a few leading questions you can read them like they were children's books. It's a useful talent, and one that you're perfectly willing to use for your advantage.",
          "You know what people want and you deliver, or rather, you promise to deliver. Common sense should steer people away from things that sound too good to be true, but common sense seems to be in short supply when you're around. The bottle of pink colored liquid will surely cure that unseemly rash, this ointment – nothing more than a bit of fat with a sprinkle of silver dust can restore youth and vigor, and there's a bridge in the city that just happens to be for sale. These marvels sound implausible, but you make them sound like the real deal.",
        ],
      },
      {
        title: "Favorite Schemes",
        content: [
          "Every charlatan has an angle they use in preference to other schemes. Choose a favorite scam or roll on the table below.",
          createDescriptionTable(
            ["d6", "Scam"],
            [
              [1, "I cheat at games of chance."],
              [2, "I shave coins or forge documents."],
              [
                3,
                "I insinuate myself into people's lives to prey on their weakness and secure their fortunes.",
              ],
              [4, "I put on new identities like clothes."],
              [5, "I run sleight-of-hand cons on street corners."],
              [
                6,
                "I convince people that worthless junk is worth their hard-earned money.",
              ],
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
          "Vous avez toujours su vous y prendre avec les gens. Vous savez ce qui les motive, il vous suffit de discuter quelques minutes avec eux pour attiser leurs désirs et vous lisez en eux comme dans un livre ouvert après quelques questions bien orientées. Ce sont des talents bien utiles et vous n'hésitez pas à vous en servir à votre avantage.",
          "Vous savez ce que les gens veulent et vous le leur donnez. Ou plutôt vous promettez de le leur donner. Le bon sens devrait les mettre en garde contre ce qui semble trop beau pour être vrai mais, dès que vous êtes dans les parages, ils perdent tout sens commun. Cette bouteille de liquide rose soignera sans doute ces rougeurs disgracieuses, cet onguent (qui n'est rien de plus que de la graisse colorée avec un peu de poudre d'argent) leur rendra vigueur et jeunesse et il se trouve qu'un pont de la ville est en vente. Ces merveilles sont complètement impensables mais, dans votre bouche, elles semblent parfaitement réalistes.",
        ],
      },
      {
        title: "Combine Favorite",
        content: [
          "Tous les charlatans ont une combine qu'ils préfèrent aux autres, choisissez en une ou déterminez-la au hasard grâce à la table suivante.",
          createDescriptionTable(
            ["d6", "Combine"],
            [
              [1, "Je triche aux jeux de hasard."],
              [2, "Je lime les pièces ou contrefaits des documents."],
              [
                3,
                "Je m'insinue dans la vie des gens pour exploiter leurs faiblesses et récupérer leur fortune.",
              ],
              [4, "Je change d'identité comme de chemise."],
              [5, "Je dirige des opérations de pickpockets au coin des rues."],
              [
                6,
                "Je persuade les gens de dépenser leur argent durement acquis pour m'acheter des objets sans valeur.",
              ],
            ],
          ),
        ],
      },
    ],
  },
};

export const CRIMINAL_2014: Background = {
  name: BackgroundName.CRIMINAL,
  skills: {
    proficiencie: [DECEPTION, STEALTH],
  },
  tools: {
    options: getToolsChoices("background", 1, [ToolCategory.GAMING]),
    proficiencie: [THIEVES_TOOLS],
  },
  feature: CRIMINAL_CONTACT,
  characteristics: CRIMINAL_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: EquipmentName.CROWBAR,
          en: "a crowbar",
          fr: "un pied-de-biche",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          en: "a set of dark common clothes including a hood",
          fr: "des vêtements communs sombres incluant une capuche",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You are an experienced criminal with a history of breaking the law. You have spent a lot of time among other criminals and still have contacts within the criminal underworld. You're far closer than most people to the world of murder, theft, and violence that pervades the underbelly of civilization, and you have survived up to this point by flouting the rules and regulations of society.",
        ],
      },
      {
        title: "Criminal Specialty",
        content: [
          "There are many kinds of criminals, and within a thieves' guild or similar criminal organization, individual members have particular specialties. Even criminals who operate outside of such organizations have strong preferences for certain kinds of crimes over others. Choose the role you played in your criminal life, or roll on the table below.",
          createDescriptionTable(
            ["d8", "Speciality"],
            [
              [1, "Blackmailer"],
              [2, "Burglar"],
              [3, "Enforcer"],
              [4, "Fence"],
              [5, "Highway robber"],
              [6, "Hired killer"],
              [7, "Pickpocket"],
              [8, "Smuggler"],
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
          "Vous êtes un criminel expérimenté, connu pour ses antécédents criminels. Vous avez fréquenté de nombreux criminels et conservez des contacts dans le milieu criminel. Vous êtes bien plus proche que la plupart des gens du monde du meurtre, du vol et de la violence qui règnent dans les bas-fonds de la civilisation, et vous avez survécu jusqu'à présent en faisant fi des règles et des réglementations de la société.",
        ],
      },
      {
        title: "Spécialité criminelle",
        content: [
          "Il existe de nombreux types de criminels, et au sein d'une guilde de voleurs ou d'une organisation criminelle similaire, chaque membre possède une spécialité particulière. Même les criminels opérant en dehors de ces organisations ont une préférence marquée pour certains types de crimes. Choisissez le rôle que vous avez joué dans votre vie criminelle ou lancez le dé dans le tableau ci-dessous.",
          createDescriptionTable(
            ["d8", "Spécialité"],
            [
              [1, "Maître-chanteur"],
              [2, "Cambrioleur"],
              [3, "Homme de main"],
              [4, "Receleur"],
              [5, "Voleur de grand chemin"],
              [6, "Tueur à gages"],
              [7, "Pickpocket"],
              [8, "Contrebandier"],
            ],
          ),
        ],
      },
    ],
  },
};

export const SPY_2014: Background = {
  ...CRIMINAL_2014,
  name: BackgroundName.SPY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Although your capabilities are not much different from those of a burglar or smuggler, you learned and practiced them in a very different context: as an espionage agent. You might have been an officially sanctioned agent of the crown, or perhaps you sold the secrets you uncovered to the highest bidder.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Bien que vos capacités ne soient pas très différentes de celles d'un cambrioleur ou d'un contrebandier, vous les avez apprises et pratiquées dans un contexte très différent : celui d'agent d'espionnage. Vous étiez peut-être un agent de la Couronne officiellement reconnu, ou peut-être avez-vous vendu les secrets que vous avez découverts au plus offrant.",
        ],
      },
    ],
  },
};

export const ENTERTAINER_2014: Background = {
  name: BackgroundName.ENTERTAINER,
  skills: {
    proficiencie: [ACROBATICS, PERFORMANCE],
  },
  tools: {
    options: getToolsChoices("background", 1, [ToolCategory.INSTRUMENTS]),
    proficiencie: [DISGUISE_KIT],
  },
  feature: BY_POPULAR_DEMAND,
  characteristics: ENTERTAINER_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "any other musical instrument",
          fr: "n'importe quel autre instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a musical instrument",
          fr: "un instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "the favor of an admirer (love letter)",
          fr: "la faveur d'un admirateur (lettre d'amour)",
        },
        {
          quantity: 1,
          requireProficiency: false,
          en: "the favor of an admirer (lock of hair)",
          fr: "la faveur d'un admirateur (mèche de cheveux)",
        },
        {
          quantity: 1,
          requireProficiency: false,
          en: "the favor of an admirer (trinket)",
          fr: "la faveur d'un admirateur (babiole)",
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COSTUME,
          quantity: 1,
          requireProficiency: false,
          en: "a costume",
          fr: "un costume",
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You thrive in front of an audience. You know how to entrance them, entertain them, and even inspire them. Your poetics can stir the hearts of those who hear you, awakening grief or joy, laughter or anger. Your music raises their spirits or captures their sorrow. Your dance steps captivate, your humor cuts to the quick. Whatever techniques you use, your art is your life.",
        ],
      },
      {
        title: "Entertainer Routines",
        content: [
          "A good entertainer is versatile, spicing up every performance with a variety of different routines. Choose one to three routines or roll on the table below to define your expertise as an entertainer.",
          createDescriptionTable(
            ["d10", "Entertainer Routine"],
            [
              [1, "Actor"],
              [2, "Dancer"],
              [3, "Fire-eater"],
              [4, "Jester"],
              [5, "Juggler"],
              [6, "Instrumentalist"],
              [7, "Poet"],
              [8, "Singer"],
              [9, "Storyteller"],
              [10, "Tumbler"],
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
          "Vous excellez devant un public. Vous savez captiver, divertir et même inspirer. Votre poésie peut toucher le cœur de ceux qui vous écoutent, suscitant chagrin ou joie, rire ou colère. Votre musique leur remonte le moral ou capture leur chagrin. Vos pas de danse captivent, votre humour touche au vif. Quelles que soient vos techniques, votre art est votre vie.",
        ],
      },
      {
        title: "Spécialités d'artiste",
        content: [
          "Un bon artiste est polyvalent et pimente chaque prestation avec des routines variées. Choisissez une à trois routines ou utilisez le tableau ci-dessous pour définir votre expertise en tant qu'artiste.",
          createDescriptionTable(
            ["d10", "Spécialité d'artiste"],
            [
              [1, "Acteur"],
              [2, "Danseur"],
              [3, "Cracheur de feu"],
              [4, "Bouffon"],
              [5, "Jongleur"],
              [6, "Musicien"],
              [7, "Poète"],
              [8, "Chanteur"],
              [9, "Conteur"],
              [10, "Acrobate"],
            ],
          ),
        ],
      },
    ],
  },
};

export const GLADIATOR_2014: Background = {
  ...ENTERTAINER_2014,
  name: BackgroundName.GLADIATOR,
  startingEquipment: {
    groups: [
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "any other musical instrument",
          fr: "n'importe quel autre instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: " an inexpensive but unusual weapon",
          fr: "une arme peu coûteuse mais originale",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: [TRIDENT, NET].map((weapon) => ({
              text: weapon.name,
              value: weapon.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "the favor of an admirer (love letter)",
          fr: "la faveur d'un admirateur (lettre d'amour)",
        },
        {
          quantity: 1,
          requireProficiency: false,
          en: "the favor of an admirer (lock of hair)",
          fr: "la faveur d'un admirateur (mèche de cheveux)",
        },
        {
          quantity: 1,
          requireProficiency: false,
          en: "the favor of an admirer (trinket)",
          fr: "la faveur d'un admirateur (babiole)",
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COSTUME,
          quantity: 1,
          requireProficiency: false,
          en: "a costume",
          fr: "un costume",
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A gladiator is as much an entertainer as any minstrel or circus performer trained to make the arts of combat into a spectacle the crowd can enjoy. This kind of flashy combat is your entertainer routine, though you might also have some skills as a tumbler or actor. Using your By Popular Demand feature, you can find a place to perform in any place that features combat for entertainment-perhaps a gladiatorial arena or secret pit fighting club. You can replace the musical instrument in your equipment package with an inexpensive but unusual weapon, such as a trident or net.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un gladiateur est un artiste aussi comique qu'un ménestrel ou un artiste de cirque, formé pour transformer les arts du combat en spectacles pour le plus grand plaisir du public. Ce genre de combat spectaculaire est votre routine d'artiste, même si vous possédez peut-être aussi des talents de saltimbanque ou d'acteur. Grâce à la fonction « À la demande générale », vous pouvez trouver un lieu où vous produire dans n'importe quel lieu où le combat est un divertissement, comme une arène de gladiateurs ou un club de combat secret. Vous pouvez remplacer l'instrument de musique de votre équipement par une arme peu coûteuse mais originale, comme un trident ou un filet.",
        ],
      },
    ],
  },
};

export const FOLK_HERO_2014: Background = {
  name: BackgroundName.FOLK_HERO,
  skills: {
    proficiencie: [ANIMAL_HANDLING, SURVIVAL],
  },
  tools: {
    options: getToolsChoices("background", 1, [ToolCategory.ARTISAN]),
    proficiencie: [VEHICLES_LAND],
  },
  feature: RUSTIC_HOSPITALITY,
  characteristics: FOLK_HERO_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "any other musical instrument",
          fr: "n'importe quel autre instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a set of artisan’s tools",
          fr: "un ensemble d'outils d'artisan",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.ARTISAN,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          name: EquipmentName.SHOVEL,
          quantity: 1,
          requireProficiency: false,
          en: "a shovel",
          fr: "une pelle",
        },
      ],
      [
        {
          name: EquipmentName.POT_IRON,
          quantity: 1,
          requireProficiency: false,
          en: "an iron pot",
          fr: "un pot en fer",
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          quantity: 1,
          requireProficiency: false,
          en: "a set of common clothes",
          fr: "des vêtements courants",
        },
      ],
      [
        {
          gold: 10,
          en: "a belt pouch containing 10 GP",
          fr: "une bourse contenant 10 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You come from a humble social rank, but you are destined for so much more. Already the people of your home village regard you as their champion, and your destiny calls you to stand against the tyrants and monsters that threaten the common folk everywhere.",
        ],
      },
      {
        title: "Defining Event",
        content: [
          "You previously pursued a simple profession among the peasantry, perhaps as a farmer, miner, servant, shepherd, woodcutter, or gravedigger. But something happened that set you on a different path and marked you for greater things. Choose or randomly determine a defining event that marked you as a hero of the people.",
          createDescriptionTable(
            ["d10", "Defining Event"],
            [
              [1, "I stood up to a tyrant's agents."],
              [2, "I saved people during a natural disaster."],
              [3, "I stood alone against a terrible monster."],
              [4, "I stole from a corrupt merchant to help the poor."],
              [5, "I led a militia to fight off an invading army."],
              [
                6,
                "I broke into a tyrant's castle and stole weapons to arm the people.",
              ],
              [
                7,
                "I trained the peasantry to use farm implements as weapons against a tyrant's soldiers.",
              ],
              [
                8,
                "A lord rescinded an unpopular decree after I led a symbolic act of protest against it.",
              ],
              [
                9,
                "A celestial, fey, or similar creature gave me a blessing or revealed my secret origin.",
              ],
              [
                10,
                "Recruited into a lord's army, I rose to leadership and was commended for my heroism.",
              ],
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
          "Vous venez d'un rang social modeste, mais votre destin est bien plus grand. Les habitants de votre village vous considèrent déjà comme leur champion, et votre destin vous appelle à vous dresser contre les tyrans et les monstres qui menacent le peuple partout dans le monde.",
        ],
      },
      {
        title: "Événement déterminant",
        content: [
          "Vous exerciez autrefois un métier très simple au sein de la paysannerie, comme fermier, mineur, serviteur, berger, bûcheron ou fossoyeur, mais il s'est produit quelque chose qui vous a dirigé sur une autre voie et vous a marqué comme une personne destinée à accomplir de grandes choses. Choisissez l'événement déterminant qui vous a sacré héros du peuple ou lancez le dé dans la table ci-dessous.",
          createDescriptionTable(
            ["d10", "Événement déterminant"],
            [
              [1, "Je me suis dressé contre les agents d'un tyran."],
              [2, "J'ai sauvé des gens pendant une catastrophe naturelle."],
              [3, "Je me suis dressé seul contre un terrible monstre."],
              [4, "J'ai volé un marchand corrompu pour aider les pauvres."],
              [
                5,
                "J'ai pris la tête de la milice pour repousser une armée d'envahisseurs.",
              ],
              [
                6,
                "Je me suis introduit dans le château d'un tyran et j'y ai volé des armes pour équiper le peuple.",
              ],
              [
                7,
                "J'ai entraîné les paysans à se servir de leurs outils comme d'armes pour lutter contre les soldats d'un tyran.",
              ],
              [
                8,
                "Un seigneur a abrogé un décret impopulaire après que j'ai mené une protestation symbolique à son encontre.",
              ],
              [
                9,
                "Un céleste, une fée ou une créature similaire m'a donné sa bénédiction ou m'a révélé mes origines secrètes.",
              ],
              [
                10,
                "Recruté dans l'armée d'un seigneur, j'ai obtenu un poste de commandant et j'ai été félicité pour mon héroïsme.",
              ],
            ],
          ),
        ],
      },
    ],
  },
};

export const GUILD_ARTISAN_2014: Background = {
  name: BackgroundName.GUILD_ARTISAN,
  skills: {
    proficiencie: [INSIGHT, PERSUASION],
  },
  tools: {
    options: getToolsChoices("background", 1, [ToolCategory.ARTISAN]),
    proficiencie: [],
  },
  languages: getLanguagesChoices("background", 1),
  feature: GUILD_MEMBERSHIP,
  characteristics: GUILD_ARTISAN_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "any other musical instrument",
          fr: "n'importe quel autre instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a set of artisan’s tools",
          fr: "un ensemble d'outils d'artisan",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.ARTISAN,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a letter of introduction from your guild",
          fr: "une lettre de recommandation de votre guilde",
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_TRAVELER,
          quantity: 1,
          requireProficiency: false,
          en: "a traveler's clothes",
          fr: "une tenue de voyage",
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You thrive in front of an audience. You know how to entrance them, entertain them, and even inspire them. Your poetics can stir the hearts of those who hear you, awakening grief or joy, laughter or anger. Your music raises their spirits or captures their sorrow. Your dance steps captivate, your humor cuts to the quick. Whatever techniques you use, your art is your life.",
        ],
      },
      {
        title: "Guild Business",
        content: [
          "Guilds are generally found in cities large enough to support several artisans practicing the same trade. However, your guild might instead be a loose network of artisans who each work in a different village within a larger realm. Work with your DM to determine the nature of your guild. You can select your guild business from the Guild Business table or roll randomly.",
          createDescriptionTable(
            ["d20", "Guild Business"],
            [
              [1, "Alchemists and apothecaries"],
              [2, "Armorers, locksmiths, and finesmiths"],
              [3, "Brewers, distillers, and vintners"],
              [4, "Calligraphers, scribes, and scriveners"],
              [5, "Carpenters, roofers, and plasterers"],
              [6, "Cartographers, surveyors, and chart-makers"],
              [7, "Cobblers and shoemakers"],
              [8, "Cooks and bakers"],
              [9, "Glassblowers and glaziers"],
              [10, "Jewelers and gemcutters"],
              [11, "Leatherworkers, skinners, and tanners"],
              [12, "Masons and stonecutters"],
              [13, "Painters, limners, and sign-makers"],
              [14, "Potters and tile-makers"],
              [15, "Shipwrights and sailmakers"],
              [16, "Smiths and metal-forgers"],
              [17, "Tinkers, pewterers, and casters"],
              [18, "Wagon-makers and wheelwrights"],
              [19, "Weavers and dyers"],
              [20, "Woodcarvers, coopers, and bowyers"],
            ],
          ),
          "As a member of your guild, you know the skills needed to create finished items from raw materials (reflected in your proficiency with a certain kind of artisan's tools), as well as the principles of trade and good business practices. The question now is whether you abandon your trade for adventure, or take on the extra effort to weave adventuring and trade together.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous excellez devant un public. Vous savez captiver, divertir et même inspirer. Votre poésie peut toucher le cœur de ceux qui vous écoutent, suscitant chagrin ou joie, rire ou colère. Votre musique leur remonte le moral ou capture leur chagrin. Vos pas de danse captivent, votre humour touche au vif. Quelles que soient vos techniques, votre art est votre vie.",
        ],
      },
      {
        title: "Négoces de guilde",
        content: [
          "On trouve habituellement des guildes dans les villes de taille suffisante pour abriter plusieurs artisans exerçant le même métier. Cependant, la vôtre peut aussi être un réseau d'artisans qui travaillent tous dans des villages différents au sein d'un même royaume. Voyez avec votre MD pour déterminer la nature de votre guilde. Vous pouvez choisir votre métier dans la table des négoces de guilde ou lancer le dé.",
          createDescriptionTable(
            ["d20", "Négoces de guilde"],
            [
              [1, "Alchimistes et apothicaires"],
              [2, "Armuriers, fabricants de serrures et orfèvres"],
              [3, "Distillateurs, brasseurs et vignerons"],
              [4, "Calligraphes et scribes"],
              [5, "Charpentiers, couvreurs et plâtriers"],
              [6, "Cartographes, géomètres et fabricants de cartes"],
              [7, "Cordonniers et fabricants de chaussures"],
              [8, "Cuisiniers et boulangers"],
              [9, "Souffleurs de verre et vitriers"],
              [10, "Joailliers et tailleurs de gemmes"],
              [11, "Maroquiniers, écorcheurs et tanneurs"],
              [12, "Maçons et tailleurs de pierre"],
              [13, "Peintres, enlumineurs et fabricants d'enseignes"],
              [14, "Potiers et fabricants de tuiles"],
              [15, "Fabricants de bateaux et de voiles"],
              [16, "Forgerons et travailleurs du métal"],
              [17, "Rétameurs et réparateurs"],
              [18, "Fabricants de chariots et de roues"],
              [19, "Tisseurs et teinturiers"],
              [20, "Sculpteurs sur bois, tonneliers et fabricants d'arcs"],
            ],
          ),
          "En tant que membre de votre guilde, vous savez comment fabriquer des produits finis à partir de matériaux bruts (ce qui se traduit par votre maîtrise d'un type d'outils d'artisan) et vous connaissez aussi les ficelles du négoce tout comme les bonnes pratiques commerciales. La question est de savoir si vous abandonnez les affaires pour l'aventure ou si vous fournissez des efforts supplémentaires pour coordonner les deux.",
        ],
      },
    ],
  },
};

export const GUILD_MERCHANT_2014: Background = {
  ...GUILD_ARTISAN_2014,
  name: BackgroundName.GUILD_MERCHANT,
  tools: {
    proficiencie: [],
    options: getToolsChoices("background", 1, [ToolCategory.ARTISAN]),
    alternatives: [
      { tools: { proficiencie: [NAVIGATOR_TOOLS] } },
      {
        languages: {
          proficiencie: [],
          options: getLanguagesChoices("background", 1),
        },
      },
    ],
  },
  startingEquipment: {
    groups: [
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "any other musical instrument",
          fr: "n'importe quel autre instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a set of artisan’s tools",
          fr: "un ensemble d'outils d'artisan",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.ARTISAN,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
        {
          quantity: 1,
          requireProficiency: false,
          en: "a mule and a cart",
          fr: "une mule et un chariot",
          bundleItems: [
            { name: EquipmentName.DONKEY_MULE, quantity: 1 },
            { name: EquipmentName.CART, quantity: 1 },
          ],
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a letter of introduction from your guild",
          fr: "une lettre de recommandation de votre guilde",
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_TRAVELER,
          quantity: 1,
          requireProficiency: false,
          en: "a traveler's clothes",
          fr: "une tenue de voyage",
        },
      ],
      [
        {
          gold: 15,
          en: "a belt pouch containing 15 GP",
          fr: "une bourse contenant 15 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Instead of an artisans' guild, you might belong to a guild of traders, caravan masters, or shopkeepers. You don't craft items yourself but earn a living by buying and selling the works of others (or the raw materials artisans need to practice their craft). Your guild might be a large merchant consortium (or family) with interests across the region. Perhaps you transported goods from one place to another, by ship, wagon, or caravan, or bought them from traveling traders and sold them in your own little shop. In some ways, the traveling merchant's life lends itself to adventure far more than the life of an artisan.",
          "Rather than proficiency with artisan's tools, you might be proficient with navigator's tools or an additional language. And instead of artisan's tools, you can start with a mule and a cart.", // TODO gestion equipement
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Au lieu d'une guilde d'artisans, vous pourriez appartenir à une guilde de commerçants, de maîtres de caravanes ou de boutiquiers. Vous ne fabriquez pas vous-même d'objets, mais gagnez votre vie en achetant et en vendant les œuvres d'autrui (ou les matières premières dont les artisans ont besoin pour exercer leur métier). Votre guilde pourrait être un grand consortium (ou une famille) de marchands ayant des intérêts dans toute la région. Vous transportiez peut-être des marchandises d'un endroit à un autre, par bateau, chariot ou caravane, ou les achetiez à des marchands ambulants pour les revendre dans votre propre petite boutique. D'une certaine manière, la vie de marchand ambulant se prête bien plus à l'aventure que celle d'artisan.",
          "Plutôt que de maîtriser les outils d'artisan, vous pourriez maîtriser les outils de navigation ou une autre langue. Et au lieu des outils d'artisan, vous pouvez commencer avec une mule et une charrette.",
        ],
      },
    ],
  },
};

export const HERMIT_2014: Background = {
  name: BackgroundName.HERMIT,
  skills: {
    proficiencie: [MEDICINE, RELIGION],
  },
  tools: {
    proficiencie: [HERBALISM_KIT],
  },
  languages: getLanguagesChoices("background", 1),
  feature: DISCOVERY,
  characteristics: HERMIT_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "any other musical instrument",
          fr: "n'importe quel autre instrument de musique",
          choices: {
            type: "tools",
            isInfinite: false,
            section: "equipment",
            options: TOOLS_2014.filter(
              (tool) => tool.category === ToolCategory.INSTRUMENTS,
            ).map((tool) => ({
              text: tool.name,
              value: tool.name,
            })),
            upgrades: { times: 1 },
          },
        },
      ],
      [
        {
          name: EquipmentName.CASE_MAP_OR_SCROLL,
          quantity: 1,
          requireProficiency: false,
          en: "a scroll case stuffed full of notes from your studies or prayers",
          fr: "un étui à parchemins rempli de notes sur vos études ou vos prières",
        },
      ],
      [
        {
          name: EquipmentName.BLANKET,
          quantity: 1,
          requireProficiency: false,
          en: "a winter blanket",
          fr: "une couverture d'hiver",
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          quantity: 1,
          requireProficiency: false,
          en: "a set of clothes",
          fr: "des vêtements courants",
        },
      ],
      [
        {
          name: ToolName.HERBALISM_KIT,
          quantity: 1,
          requireProficiency: false,
          en: "an herbalism kit",
          fr: "du matériel d'herboriste",
        },
      ],
      [
        {
          gold: 5,
          en: "5 GP",
          fr: "5 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You lived in seclusion – either in a sheltered community such as a monastery, or entirely alone – for a formative part of your life. In your time apart from the clamor of society, you found quiet, solitude, and perhaps some of the answers you were looking for.",
        ],
      },
      {
        title: "Life of Seclusion",
        content: [
          "What was the reason for your isolation, and what changed to allow you to end your solitude? You can work with your DM to determine the exact nature of your seclusion, or you can choose to roll on the table below to determine the reason behind your seclusion.",
          createDescriptionTable(
            ["d8", "Life of Seclusion"],
            [
              [1, "I was searching for spiritual enlightenment."],
              [
                2,
                "I was partaking of communal living in accordance with the dictates of a religious order.",
              ],
              [3, "I was exiled for a crime I didn't commit."],
              [4, "I retreated from society after a life-altering event."],
              [
                5,
                "I needed a quiet place to work on my art, literature, music, or manifesto.",
              ],
              [6, "I needed to commune with nature, far from civilization."],
              [7, "I was the caretaker of an ancient ruin or relic."],
              [
                8,
                "I was a pilgrim in search of a person, place, or relic of spiritual significance.",
              ],
            ],
          ),
        ],
      },
      {
        title: "Other Hermits",
        content: [
          "This hermit background assumes a contemplative sort of seclusion that allows room for study and prayer. If you want to play a rugged wilderness recluse who lives off the land while shunning the company of other people, look at the Outlander background. On the other hand, if you want to go in a more religious direction, the Acolyte might be what you're looking for. Or you could even be a Charlatan, posing as a wise and holy person and letting pious fools support you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez vécu reclus – soit dans une communauté protégée comme un monastère, soit complètement seul – pendant une partie déterminante de votre vie. À l'écart du tumulte de la société, vous avez trouvé le calme, la solitude et peut-être certaines des réponses que vous cherchiez.",
        ],
      },
      {
        title: "Une vie de reclus",
        content: [
          "Pourquoi vous êtes-vous isolé et qu'est-ce qui a changé et vous a permis de mettre un terme à votre solitude ? Vous pouvez travailler avec votre DM pour déterminer la nature exacte de votre isolement ou bien choisir une raison dans la table suivante ou simplement lancer le dé.",
          createDescriptionTable(
            ["d8", "Vie de reclus"],
            [
              [1, "Je cherchais l'illumination spirituelle."],
              [
                2,
                "Je menais une vie communautaire en accord avec les enseignements d'un ordre religieux.",
              ],
              [3, "J'ai été exilé pour un crime que je n'ai pas commis."],
              [
                4,
                "Je me suis retiré de la société suite à un événement qui a bouleversé ma vie.",
              ],
              [
                5,
                "J'avais besoin d'un endroit tranquille pour travailler sur mon art, la littérature, la musique ou un manifeste.",
              ],
              [
                6,
                "J'avais besoin d'entrer en communion avec la nature, loin de la civilisation.",
              ],
              [7, "J'étais le gardien d'une ruine ou d'une relique antique."],
              [
                8,
                "J'étais un pèlerin en quête d'une personne, d'un lieu ou d'une relique d'importance spirituelle.",
              ],
            ],
          ),
        ],
      },
      {
        title: "Les autres ermites",
        content: [
          "Cet historique d'ermite se base sur un isolement contemplatif laissant la part belle à l'étude et la prière. Si vous voulez jouer un reclus bourru qui s'est isolé dans la nature pour vivre des produits de la terre et éviter la compagnie des gens, optez plutôt pour l'historique de sauvageon. En revanche, si vous désirez un historique plus religieux, l'acolyte pourrait mieux vous convenir. Mais vous pouvez aussi choisir un charlatan qui se fait passer pour un homme sage et saint et vit de la bonté des fidèles naïfs.",
        ],
      },
    ],
  },
};

export const NOBLE_2014: Background = {
  name: BackgroundName.NOBLE,
  skills: {
    proficiencie: [HISTORY, PERSUASION],
  },
  tools: {
    options: getToolsChoices("background", 1, [ToolCategory.GAMING]),
    proficiencie: [],
  },
  languages: getLanguagesChoices("background", 1),
  feature: POSITION_OF_PRIVILEGE,
  characteristics: NOBLE_CHARACTERISTICS,
  featureVariant: [RETAINERS],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: EquipmentName.CLOTHES_FINE,
          quantity: 1,
          requireProficiency: false,
          en: "a set of fine clothes",
          fr: "des beaux habits",
        },
      ],
      [
        {
          name: EquipmentName.SIGNET_RING,
          quantity: 1,
          requireProficiency: false,
          en: "a signet ring",
          fr: "une chevalière",
        },
      ],
      [
        {
          quantity: 1,
          requireProficiency: false,
          en: "a scroll of pedigree",
          fr: "un arbre généalogique",
        },
      ],
      [
        {
          gold: 25,
          en: "a purse containing 25 GP",
          fr: "une bourse contenant 25 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You understand wealth, power, and privilege. You carry a noble title, and your family owns land, collects taxes, and wields significant political influence. You might be a pampered aristocrat unfamiliar with work or discomfort, a former merchant just elevated to the nobility, or a disinherited scoundrel with a disproportionate sense of entitlement. Or you could be an honest, hard-working landowner who cares deeply about the people who live and work on your land, keenly aware of your responsibility to them.",
          "Work with your DM to come up with an appropriate title and determine how much authority that title carries. A noble title doesn't stand on its own-it's connected to an entire family, and whatever title you hold, you will pass it down to your own children. Not only do you need to determine your noble title, but you should also work with the DM to describe your family and their influence on you.",
          "Is your family old and established, or was your title only recently bestowed? How much influence do they wield, and over what area? What kind of reputation does your family have among the other aristocrats of the region? How do the common people regard them?",
          "What's your position in the family? Are you the heir to the head of the family? Have you already inherited the title? How do you feel about that responsibility? Or are you so far down the line of inheritance that no one cares what you do, as long as you don't embarrass the family? How does the head of your family feel about your adventuring career? Are you in your family's good graces, or shunned by the rest of your family?",
          "Does your family have a coat of arms? An insignia you might wear on a signet ring? Particular colors you wear all the time? An animal you regard as a symbol of your line or even a spiritual member of the family?",
          "These details help establish your family and your title as features of the world of the campaign.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous disposez d'argent, de pouvoirs et de privilèges. Vous possédez un titre de noblesse et votre famille a des terres, collecte des taxes et dispose d'une influence politique considérable. Vous pouvez être un aristocrate gâté qui ignore ce qu'est le travail et le manque de confort, un ancien marchand qui vient tout juste d'accéder au statut de noble ou un vaurien déshérité bouffi de sa propre importance. Mais vous pouvez aussi être un seigneur honnête et travailleur qui se soucie sincèrement des gens qui vivent et travaillent sur ses terres et prend très au sérieux ses responsabilités à leur égard.",
          "Voyez avec votre DM pour vous choisir un titre approprié et déterminer quelle autorité il vous donne. Un titre de noblesse ne fonctionne pas seul, il est lié à toute votre famille et sera transmis à vos enfants. Vous devez donc définir ce titre mais aussi votre famille et l'influence que ses membres exercent sur vous.",
          "Êtes-vous issu d'une ancienne famille bien établie ou avez-vous tout récemment reçu votre titre ? Quelle influence exerce votre famille et jusqu'où? Quelle est sa réputation parmi le reste de l'aristocratie? Comment les roturiers la considèrent-ils ?",
          "Quelle est votre position au sein de votre famille? Êtes-vous l'héritier du titre ? L'avez-vous déjà reçu ? Comment ressentez- vous une telle responsabilité? Êtes-vous placé si loin dans la ligne de succession que tout Je monde se moque de ce que vous faites tant que vous ne faites pas honte à votre nom ? Que pense votre chef de famille de votre carrière d'aventurier? Êtes-vous dans les bonnes grâces de votre famille ou ses autres membres vous évitent-ils ?",
          "Votre famille a-t-elle des armoiries? Un blason que vous portez peut-être sur une chevalière ? Des couleurs particulières que vous arborez en permanence? Un animal que vousconsidérez comme le symbole de votre lignée ou même comme un membre spirituel de la famille ?",
          "Ces détails vous aideront à définir la place de votre famille et l'importance de votre titre dans le monde du jeu.",
        ],
      },
    ],
  },
};

export const KNIGHT_2014: Background = {
  ...NOBLE_2014,
  name: BackgroundName.KNIGHT,
  feature: RETAINERS,
  featureVariant: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A knighthood is among the lowest noble titles in most societies, but it can be a path to higher status. If you wish to be a knight, choose the Retainers feature below instead of the Position of Privilege feature. One of your commoner retainers is replaced by a noble who serves as your squire, aiding you in exchange for training on his or her own path to knighthood. Your two remaining retainers might include a groom to care for your horse and a servant who polishes your armor (and even helps you put it on).",
          "As an emblem of chivalry and the ideals of courtly love, you might include among your equipment a banner or other token from a noble lord or lady to whom you have given your heart – in a chaste sort of devotion. (This person could be your bond.)",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Dans la plupart des sociétés, chevalier est l'un des titres de noblesse les plus modestes mais il peut donner accès à un statut supérieur. Si vous désirez vous faire chevalier, choisissez l'aptitude Domestiques (voir l'encadré) plutôt que privilégié. I:unde vos serviteurs de basse extraction est remplacé par un noble qui entre à votre service en tant qu'écuyer, en échange de quoi vous le formez à devenir chevalier à son tour. Parmi les deux domestiques qui vous reste, vous pouvez avoir un palefrenier pour prendre soin de votre cheval et un serviteur qui entretient votre armure (et vous aide à la passer).",
          "En tant qu'emblème de la chevalerie et de l'amour courtois, vous pouvez ajouter une bannière à votre équipement ou bien un gage de l'artistocrate à qui vous avez donné votre cceur, dans un élan de chaste dévotion (cette personne peut aussi être votre lien).",
        ],
      },
    ],
  },
};

export const OUTLANDER_2014: Background = {
  name: BackgroundName.OUTLANDER,
  skills: {
    proficiencie: [ATHLETICS, SURVIVAL],
  },
  tools: {
    options: getToolsChoices("background", 1, [ToolCategory.INSTRUMENTS]),
    proficiencie: [],
  },
  languages: getLanguagesChoices("background", 1),
  feature: WANDERER,
  characteristics: OUTLANDER_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: WeaponGroupName.QUARTERSTAFF,
          en: "a staff",
          fr: "un bâton",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.HUNTING_TRAP,
          en: "a hunting trap",
          fr: "un piège à mâchoires",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a trophy from an animal you killed",
          fr: "un trophée pris sur un animal que vous avez tué",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_TRAVELER,
          en: "a set of traveler's clothes",
          fr: "une tenue de voyageur",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          gold: 10,
          en: "a belt pouch containing 10 GP",
          fr: "une bourse contenant 10 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You grew up in the wilds, far from civilization and the comforts of town and technology. You've witnessed the migration of herds larger than forests, survived weather more extreme than any city-dweller could comprehend, and enjoyed the solitude of being the only thinking creature for miles in any direction. The wilds are in your blood, whether you were a nomad, an explorer, a recluse, a hunter-gatherer, or even a marauder. Even in places where you don't know the specific features of the terrain, you know the ways of the wild.",
        ],
      },
      {
        title: "Origin",
        content: [
          "You've been to strange places and seen things that others cannot begin to fathom. Consider some of the distant lands you have visited, and how they impacted you. You can roll on the following table to determine your occupation during your time in the wild, or choose one that best fits your character.",
          createDescriptionTable(
            ["d10", "Origin"],
            [
              [1, "Forester"],
              [2, "Trapper"],
              [3, "Homesteader"],
              [4, "Guide"],
              [5, "Exile or outcast"],
              [6, "Bounty hunter"],
              [7, "Pilgrim"],
              [8, "Tribal nomad"],
              [9, "Hunter-gatherer"],
              [10, "Tribal marauder"],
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
          "Vous avez grandi dans les terres sauvages, loin de la civilisation et du confort des villes et de la technologie. Vous avez assisté à la migration de troupeaux plus Jarges que des forêts, survécu à un climat plus extrême que ce qu'un citadin peut imaginer et goûté au plaisir d'être le seul être intelligent à des kilomètres à la ronde. Vous avez la vie sauvage dans le sang, que vous soyez un nomade, un explorateur, un reclus, un chasseur-cueilleur ou même un maraudeur. Vous comprenez le fonctionnement de la nature, même dans les régions que vous ne connaissez pas.",
        ],
      },
      {
        title: "Origine",
        content: [
          "Vous vous êtes rendu en des lieux étranges et avez vu des choses que les autres gens n'imaginent même pas. Réfléchissez aux terres lointaines que vous avez visitées et aux traces qu'elles ont laissées en vous. Vous pouvez lancer le dé dans la table suivante pour déterminer quelles étaient vos occupations lorsque vous viviez dans la nature ou choisir celles qui correspondent le mieux à votre personnage.",
          createDescriptionTable(
            ["d10", "Origine"],
            [
              [1, "Forestier"],
              [2, "Trappeur"],
              [3, "Gardien de domaine"],
              [4, "Guide"],
              [5, "Exilé ou paria"],
              [6, "Chasseur de primes"],
              [7, "Pélerin"],
              [8, "Nomade tribal"],
              [9, "Chasseu r-cuei lieur"],
              [10, "Maraudeur tribal"],
            ],
          ),
        ],
      },
    ],
  },
};

export const SAGE_2014: Background = {
  name: BackgroundName.SAGE,
  skills: {
    proficiencie: [ARCANA, HISTORY],
  },
  languages: getLanguagesChoices("background", 2),
  feature: RESEARCHER,
  characteristics: SAGE_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: EquipmentName.INK,
          en: "a bottle of black ink",
          fr: "une bouteille d'encre noire",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a quill",
          fr: "une plume",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.SMALL_KNIFE,
          en: "a small knife",
          fr: "un petit couteau",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a letter from a dead colleague posing a question you have not yet been able to answer",
          fr: "une lettre émanant d'un collègue décédé vous posant une question à laquelle vous n'avez pas encore trouvé de réponse",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          quantity: 1,
          requireProficiency: false,
          en: "a set of clothes",
          fr: "des vêtements courants",
        },
      ],
      [
        {
          gold: 10,
          en: "a belt pouch containing 10 GP",
          fr: "une bourse contenant 10 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You spent years learning the lore of the multiverse. You scoured manuscripts, studied scrolls, and listened to the greatest experts on the subjects that interest you. Your efforts have made you a master in your fields of study.",
        ],
      },
      {
        title: "Specialty",
        content: [
          "To determine the nature of your scholarly training, roll a d8 or choose from the options in the table below.",
          createDescriptionTable(
            ["d8", "Specialty"],
            [
              [1, "Alchemist"],
              [2, "Astronomer"],
              [3, "Discredited academic"],
              [4, "Librarian"],
              [5, "Professor"],
              [6, "Researcher"],
              [7, "Wizard's apprentice"],
              [8, "Scribe"],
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
          "Vous avez passé des années à améliorer votre connaissance du multivers. Vous avez étudié des manuscrits et des parchemins et écouté de grands experts parler des sujets qui vous intéressent. Vos efforts ont fait de vous un maître dans votre domaine d'étude.",
        ],
      },
      {
        title: "Spécialité",
        content: [
          "Pour déterminer la nature de vos études, lancez un d8 dans la table ou choisissez l'une des options proposées.",
          createDescriptionTable(
            ["d8", "Spécialité"],
            [
              [1, "Alchimiste"],
              [2, "Astronome"],
              [3, "Académicien discrédité"],
              [4, "Bibliothécaire"],
              [5, "Professeur"],
              [6, "Chercheur"],
              [7, "Apprenti d'un magicien"],
              [8, "Scribe"],
            ],
          ),
        ],
      },
    ],
  },
};

export const SAILOR_2014: Background = {
  name: BackgroundName.SAILOR,
  skills: {
    proficiencie: [ATHLETICS, PERCEPTION],
  },
  tools: {
    proficiencie: [NAVIGATOR_TOOLS, VEHICLES_WATER],
  },
  feature: SHIPS_PASSAGE,
  characteristics: SAILOR_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: WeaponGroupName.CLUB,
          en: "a delaying pin (club)",
          fr: "cabillot (gourdin)",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.ROPE_SILK,
          en: "50 feet of silk rope",
          fr: "50 pieds de corde en soie",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a lucky charm such as a rabbit foot or a small stone with a hole in the center",
          fr: "un porte-bonheur comme un pied de lapin ou une petite pierre avec un trou au centre",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          quantity: 1,
          requireProficiency: false,
          en: "a set of clothes",
          fr: "des vêtements courants",
        },
      ],
      [
        {
          gold: 10,
          en: "a belt pouch containing 10 GP",
          fr: "une bourse contenant 10 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You sailed on a seagoing vessel for years. In that time, you faced down mighty storms, monsters of the deep, and those who wanted to sink your craft to the bottomless depths. Your first love is the distant line of the horizon, but the time has come to try your hand at something new.",
          "Discuss the nature of the ship you previously sailed with your DM. Was it a merchant ship, a naval vessel, a ship of discovery, or a pirate ship? How famous (or infamous) is it? Is it widely traveled? Is it still sailing, or is it missing and presumed lost with all hands?",
          "What were your duties on board – boatswain, captain, navigator, cook, or some other position? Who were the captain and first mate? Did you leave your ship on good terms with your fellows, or on the run?",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez navigué des années en mer et affronté de violentes tempêtes, des monstres surgis des profondeurs et des individus désireux d'envoyer votre bateau par le fond. Votre premier amour restera toujours la ligne d'horizon au loin, mais le temps est venu pour vous de passer à autre chose.",
          "Discutez avec votre DM de la nature du bateau sur lequel vous avez vogué. Était-ce un navire marchand, un vaisseau de guerre, un navire d'exploration ou encore un bateau pirate? Était-il célèbre ou redouté? Voyageait-il au loin? Navigue-t-il encore ou est-il porté disparu et tous ses marins présumés morts?",
          "Quelles étaient vos fonctions à bord ? Maître d'équipage, capitaine, navigateur, cuisinier, autre ? Qui était le capitaine ? Et le second ? Avez-vous quitté votre équipage en bons termes ou vous êtes-vous enfui ?",
        ],
      },
    ],
  },
};

export const PIRATE_2014: Background = {
  ...SAILOR_2014,
  name: BackgroundName.PIRATE,
  featureVariant: [BAD_REPUTATION],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You spent your youth under the sway of a dread pirate, a ruthless cutthroat who taught you how to survive in a world of sharks and savages. You've indulged in larceny on the high seas and sent more than one deserving soul to a briny grave. Fear and bloodshed are no strangers to you, and you've garnered a somewhat unsavory reputation in many a port town.",
          "If you decide that your sailing career involved piracy, you can choose the Bad Reputation feature below instead of the Ship's Passage feature.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez passé votre jeunesse sous le pavillon d'un redoutable pirate, un impitoyable coupe-jarret qui vous a appris à survivre dans un monde peuplé de requins et de sauvages. Vous vous êtes adonné à une vie de larcins en haute mer et avez envoyé plus d'une âme méritante par le fond. La terreur et les effusions de sang ne vous sont pas étrangères et vous avez acquis une réputation peu recommandable dans de nombreuses villes portuaires.",
          "Si vous avez opté pour une carrière de pirate, vous pouvez choisir l'aptitude Mauvaise réputation (voir l'encadré) au lieu de place à bord.",
        ],
      },
    ],
  },
};

export const SOLDIER_2014: Background = {
  name: BackgroundName.SOLDIER,
  skills: {
    proficiencie: [ATHLETICS, INTIMIDATION],
  },
  tools: {
    proficiencie: [VEHICLES_LAND],
    options: getToolsChoices("background", 1, [ToolCategory.GAMING]),
  },
  feature: MLILTARY_RANK,
  characteristics: SOLDIER_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          en: "an insigna of rank",
          fr: "un insigne de grade",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: WeaponGroupName.DAGGER,
          en: "a trophy taken from a fallen enemy  (a dagger)",
          fr: "un trophée pris à un ennemi tombé (un poignard)",
          quantity: 1,
          requireProficiency: false,
        },
        {
          en: "a trophy taken from a fallen enemy  (broken blade)",
          fr: "un trophée pris à un ennemi tombé (une lame brisée)",
          quantity: 1,
          requireProficiency: false,
        },
        {
          en: "a trophy taken from a fallen enemy  (piece of a banner)",
          fr: "un trophée pris à un ennemi tombé (un morceau de bannière)",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: ToolName.DICE_SET,
          en: "a set of bone dice",
          fr: "un jeu de dés en os",
          quantity: 1,
          requireProficiency: false,
        },
        {
          name: ToolName.PLAYING_CARD_SET,
          en: "deck of cards",
          fr: "un jeu de cartes",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          quantity: 1,
          requireProficiency: false,
          en: "a set of clothes",
          fr: "des vêtements courants",
        },
      ],
      [
        {
          gold: 10,
          en: "a belt pouch containing 10 GP",
          fr: "une bourse contenant 10 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "War has been your life for as long as you care to remember. You trained as a youth, studied the use of weapons and armor, learned basic survival techniques, including how to stay alive on the battlefield. You might have been part of a standing national army or a mercenary company, or perhaps a member of a local militia who rose to prominence during a recent war.",
          "When you choose this background, work with your DM to determine which military organization you were a part of, how far through its ranks you progressed, and what kind of experiences you had during your military career. Was it a standing army, a town guard, or a village militia? Or it might have been a noble's or merchant's private army, or a mercenary company.",
        ],
      },
      {
        title: "Specialty",
        content: [
          "During your time as a soldier, you had a specific role to play in your unit or army. Roll a d8 or choose from the options in the table below to determine your role:",
          createDescriptionTable(
            ["d8", "Specialty"],
            [
              [1, "Officer"],
              [2, "Scout"],
              [3, "Infantry"],
              [4, "Cavalry"],
              [5, "Healer"],
              [6, "Quartermaster"],
              [7, "Standard bearer"],
              [8, "Support staff (cook, blacksmith, or the like)"],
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
          "Aussi loin que remontent vos souvenirs, la guerre a toujours fait partie de votre vie. Dans votre jeunesse, vous vous êtes entraîné, vous avez appris à utiliser une arme et une armure et à maîtriser les techniques de survie de base, y compris sur un champ de bataille. Vous faisiez peut-être partie d'une armée régulière ou d'une compagnie de mercenaires ou vous avez peut-être appartenu à une milice locale qui a joué un rôle important lors d'une guerre récente.",
          "Quand vous choisissez cet historique, travaillez avec votre DM pour déterminer à quelle organisation militaire vous apparteniez, quel grade vous avez atteint dans sa hiérarchie et quelles ont été vos expériences durant votre carrière militaire. Apparteniez-vous à une armée régulière, la garde d'une cité ou une milice villageoise? Ou bien serviez-vous dans l'armée privée ou la compagnie mercenaire d'un noble ou d'un marchand ?",
        ],
      },
      {
        title: "Spécialité",
        content: [
          "Quand vous étiez soldat, vous jouiez un rôle spécifique dans votre unité ou votre armée. Lancez un d8 ou choisissez une option dans la table suivante pour déterminer ce rôle.",
          createDescriptionTable(
            ["d8", "Spécialité"],
            [
              [1, "Officier"],
              [2, "Éclaireur"],
              [3, "Infanterie"],
              [4, "Cavalerie"],
              [5, "Guérisseur"],
              [6, "Quartier-maître"],
              [7, "Porte-étendard"],
              [8, "Soutien (cuisinier, forgeron, etc.)"],
            ],
          ),
        ],
      },
    ],
  },
};

export const URCHIN_2014: Background = {
  name: BackgroundName.URCHIN,
  skills: {
    proficiencie: [SLEIGHT_OF_HAND, STEALTH],
  },
  tools: {
    proficiencie: [DISGUISE_KIT, THIEVES_TOOLS],
  },
  feature: CITY_SECRETS,
  characteristics: URCHIN_CHARACTERISTICS,
  featureVariant: [],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  startingEquipment: {
    groups: [
      [
        {
          name: EquipmentName.SMALL_KNIFE,
          en: "a small knife",
          fr: "un petit couteau",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a map of the city you grew up in",
          fr: "une carte de la ville où vous avez grandi",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a pet mouse",
          fr: "une souris domestiquée",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          en: "a token to remember your parents",
          fr: "un souvenir de vos parents",
          quantity: 1,
          requireProficiency: false,
        },
      ],
      [
        {
          name: EquipmentName.CLOTHES_COMMON,
          quantity: 1,
          requireProficiency: false,
          en: "a set of clothes",
          fr: "des vêtements courants",
        },
      ],
      [
        {
          gold: 10,
          en: "a belt pouch containing 10 GP",
          fr: "une bourse contenant 10 PO",
          quantity: 1,
          requireProficiency: false,
        },
      ],
    ],
  },
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You grew up on the streets alone, orphaned, and poor, You had no one to watch over you or to provide for you, so you learned to provide for yourself. You fought fiercely over food and kept a constant watch out for other desperate souls who might steal from you. You slept on rooftops and in alleyways, exposed to the elements, and endured sickness without the advantage of medicine or a place to recuperate. You've survived despite all odds, and did so through cunning, strength, speed, or some combination of each.",
          "You begin your adventuring career with enough money to live modestly but securely for at least ten days. How did you come by that money? What allowed you to break free of your desperate circumstances and embark on a better life?",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous avez grandi dans la rue, seul, orphelin et pauvre. Vous n'aviez personne pour veiller sur vous ni pourvoir à vos besoins, alors vous avez appris à vous débrouiller seul. Vous vous êtes battu férocement pour un peu de nourriture et vous étiez toujours aux aguets à cause d'autres âmes désespérées susceptibles de voler votre pitance. Vous dormiez sur les toits ou dans les allées, exposé aux éléments, et vous avez supporté la maladie sans médecin ni endroit douillet pour vous rétablir. Vous avez survécu malgré tout, grâce à votre ruse, votre force, votre vitesse ou un mélange de tout cela.",
          "Vous commencez votre carrière avec de quoi vivre modestement pendant au moins dix jours. Comment avez-vous trouvé cet argent? Qu'est-ce qui vous a permis de quitter votre vie de misère et de faire route vers des jours meilleurs?",
        ],
      },
    ],
  },
};

export const PLAYER_HANDBOOK__2014_BACKGROUNDS = [
  ACOLYTE_2014,
  CHARLATAN_2014,
  CRIMINAL_2014,
  SPY_2014,
  ENTERTAINER_2014,
  GLADIATOR_2014,
  FOLK_HERO_2014,
  GUILD_ARTISAN_2014,
  GUILD_MERCHANT_2014,
  HERMIT_2014,
  NOBLE_2014,
  KNIGHT_2014,
  OUTLANDER_2014,
  SAILOR_2014,
  SAGE_2014,
  PIRATE_2014,
  SOLDIER_2014,
];
