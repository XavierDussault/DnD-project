import {
  createAbilityScoreIncreaseFeature,
  createDarkvisionFeature,
  createLanguagesFeature,
  createSuperiorDarkvisionFeature,
} from "~dtos/constants/utils/species-feature-utils";
import { Ability } from "~dtos/enums/ability";
import {
  COMMON,
  DRACONIC,
  DWARVISH,
  ELVISH,
  GNOMISH,
  HALFLING as HALFLING_LANGUAGE,
  INFERNAL,
  ORC,
} from "~dtos/enums/languages/languages";
import { Size } from "~dtos/enums/size";
import { Source } from "~dtos/enums/source";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { Specie, SpecieCore } from "~dtos/types/species.type";
import {
  ARTIFICERS_LORE,
  BRAVE,
  BREATH_WEAPON,
  CANTRIP,
  DAMAGE_RESISTANCE,
  DRACONIC_ANCESTRY,
  DROW_MAGIC,
  DROW_WEAPON_TRAINING,
  DWARVEN_ARMOR_TRAINING,
  DWARVEN_COMBAT_TRAINING,
  DWARVEN_RESILIENCE,
  DWARVEN_TOUGHNESS,
  ELF_WEAPON_TRAINING,
  EXTRA_LANGUAGE,
  FEAT,
  FEY_ANCESTRY,
  FLEET_OF_FOOT,
  GNOME_CUNNING,
  HALFLING_NIMBLENESS,
  HELLISH_RESISTANCE,
  INFERNAL_LEGACY,
  KEEN_SENSES,
  LUCKY,
  MASK_OF_THE_WILD,
  MENACING,
  NATURAL_ILLUSIONIST,
  NATURALLY_STEALTHY,
  RELENTLESS_ENDURANCE,
  SAVAGE_ATTACKS,
  SKILL_VERSATILITY,
  SKILLS,
  SPEAK_WITH_SMALL_BEASTS,
  STONECUNNING,
  STOUT_RESILIENCE,
  SUNLIGHT_SENSITIVITY,
  TINKER,
  TOOL_PROFICIENCY,
  TRANCE,
} from "./speciesFeature";

const HILL_DWARF: SpecieCore = {
  name: SpeciesName.HILL_DWARF,
  image:
    "https://www.dndbeyond.com/avatars/9/363/636327456259204263.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.WISDOM], score: 1 },
    ]),
    DWARVEN_TOUGHNESS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a hill dwarf, you have keen senses, deep intuition, and remarkable resilience. The gold dwarves of Faerûn in their mighty southern kingdom are hill dwarves, as are the exiled Neidar and the debased Klar of Krynn in the Dragonlance setting.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que nain des collines, vous possédez des sens aiguisés, une intuition profonde et une résilience remarquable. Les nains d'or de Féérune, dans leur puissant royaume du sud, sont des nains des collines, tout comme Neidar, exilé, et Klar, avili, de Krynn, dans l'univers de Dragonlance.",
        ],
      },
    ],
  },
};

const MOUNTAIN_DWARF: SpecieCore = {
  name: SpeciesName.MOUNTAIN_DWARF,
  image:
    "https://www.dndbeyond.com/avatars/9/364/636327456390157492.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.STRENGTH], score: 2 },
    ]),
    DWARVEN_ARMOR_TRAINING,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a mountain dwarf, you're strong and hardy, accustomed to a difficult life in rugged terrain. You're probably on the tall side (for a dwarf), and tend toward lighter coloration, The shield dwarves of northern Faerun, as well as the ruling Hylar clan and the noble Daewar clan of Dragonlance, are mountain dwarves.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que nain des montagnes, vous êtes fort et robuste, habitué à une vie difficile en terrain accidenté. Vous êtes probablement plutôt grand (pour un nain) et avez tendance à avoir une couleur plus claire. Les nains d'écu du nord de Faerûn, ainsi que le clan Hylar au pouvoir et le noble clan Daewar de Dragonlance, sont des nains des montagnes.",
        ],
      },
    ],
  },
};

const DWARF: Specie = {
  name: SpeciesName.DWARF,
  image:
    "https://www.dndbeyond.com/avatars/9/364/636327456390157492.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 25, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, DWARVISH] },
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.CONSTITUTION], score: 2 },
    ]),
    createDarkvisionFeature(
      60,
      "Accustom ed to life underground, you have superior vision in dark and dim conditions.",
      "Habitué à la vie sous terre, vous avez une vision supérieure dans l'obscurité et la pénombre.",
    ),
    DWARVEN_RESILIENCE,
    DWARVEN_COMBAT_TRAINING,
    TOOL_PROFICIENCY,
    STONECUNNING,
  ],
  subSpecies: [HILL_DWARF, MOUNTAIN_DWARF],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Kingdoms rich in ancient grandeur, halls carved into the roots of mountains, the echoing of picks and hammers in deep mines and blazing forges, a commitment to clan and tradition, and a burning hatred of goblins and orcs – these common threads unite all dwarves.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Des royaumes riches en grandeur ancienne, des salles creusées dans les racines des montagnes, l'écho des pioches et des marteaux dans les mines profondes et les forges flamboyantes, un engagement envers le clan et la tradition, et une haine brûlante des gobelins et des orcs - ces points communs unissent tous les nains.",
        ],
      },
    ],
  },
};

const HIGH_ELF: SpecieCore = {
  name: SpeciesName.HIGH_ELF,
  image:
    "https://www.dndbeyond.com/avatars/316/807/636620993866733375.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.INTELLIGENCE], score: 1 },
    ]),
    ELF_WEAPON_TRAINING,
    CANTRIP,
    EXTRA_LANGUAGE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a high elf, you have a keen mind and a mastery of at least the basics of magic. In many of the worlds of D&D, there are two kinds of high elves. One type (which includes the gray elves and valley elves of Greyhawk, the Silvanesti of Dragonlance, and the sun elves of the Forgotten Realms) is haughty and reclusive, believing themselves to be superior to non-elves and even other elves. The other type (including the high elves of Greyhawk. the Qualinesti of Dragonlance, and the moon elves of the Forgotten Realms) are more common and more friendly, and often encountered among humans and other races.",
          "The sun elves of Faerun (also called gold elves or sunrise elves) have bronze skin and hair of copper, black, or golden blood. Their eyes are golden, silver, or black. Moon elves (also called silver elves or gray elves) are much paler, with alabaster skin sometimes tinged with blue. They often have hair of silver-while, black, or blue, but various shades of blond, brown, and red are not uncommon. Their eyes are blue or green and flecked with gold.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que Haut-Elfe, vous possédez un esprit vif et maîtrisez au moins les bases de la magie. Dans de nombreux mondes de D&D, il existe deux types de Hauts-Elfes. Le premier (qui comprend les Elfes gris et les Elfes de la vallée de Faucongris, les Silvanesti de Lancedragon et les Elfes du soleil des Royaumes Oubliés) est hautain et solitaire, se croyant supérieur aux non-elfes, voire aux autres elfes. Le second type (qui comprend les Hauts-Elfes de Faucongris, les Qualinesti de Lancedragon et les Elfes de la lune des Royaumes Oubliés) est plus commun et plus amical, et se rencontre souvent parmi les humains et les autres races.",
          "Les elfes du soleil de Faerûn (aussi appelés elfes d'or ou elfes du lever du soleil) ont la peau bronze et les cheveux couleur cuivre, noir ou or. Leurs yeux sont dorés, argentés ou noirs. Les elfes de la lune (aussi appelés elfes d'argent ou elfes gris) sont beaucoup plus pâles, avec une peau couleur albâtre parfois teintée de bleu. Leurs cheveux sont souvent blanc argenté, noirs ou bleus, mais diverses nuances de blond, de brun et de roux ne sont pas rares. Leurs yeux sont bleus ou verts et tachetés d'or.",
        ],
      },
    ],
  },
};

const WOOD_ELF: SpecieCore = {
  name: SpeciesName.WOOD_ELF,
  image:
    "https://www.dndbeyond.com/avatars/9/367/636327456923059326.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.WISDOM], score: 1 },
    ]),
    ELF_WEAPON_TRAINING,
    FLEET_OF_FOOT,
    MASK_OF_THE_WILD,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a wood elf, you have keen senses and intuition, and your fleet feet carry you quickly and stealthily through your native forests. This category includes the wild elves (grugach) of Greyhawk and the Kagonesti of Dragonlance, as well as the races called wood elves in Greyhawk and the Forgotten Realms. In Faerun, wood elves (also called wild elves. green elves, or forest elves) are reclusive and distrusting of non-elves.",
          "Wood elves' skin tends to be copperish in hue, sometimes with traces of green. Their hair tends toward browns and blacks, but it is occasionally blond or copper-colored. Their eyes are green, brown, or hazel.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant qu'elfe des bois, vous possédez des sens aiguisés et une intuition perçante, et vos pas agiles vous permettent de traverser rapidement et furtivement vos forêts natales. Cette catégorie comprend les elfes sauvages (grugach) de Faucongris et les Kagonesti de Lancedragon, ainsi que les races appelées elfes des bois de Faucongris et des Royaumes Oubliés. À Faerûn, les elfes des bois (aussi appelés elfes sauvages, elfes verts ou elfes des forêts) sont solitaires et méfiants envers les non-elfes.",
          "La peau des elfes des bois est généralement cuivrée, parfois teintée de vert. Leurs cheveux tirent vers le brun et le noir, mais sont parfois blonds ou cuivrés. Leurs yeux sont verts, bruns ou noisette.",
        ],
      },
    ],
  },
};

const DROW: SpecieCore = {
  name: SpeciesName.DROW,
  image:
    "https://www.dndbeyond.com/avatars/17/466/636377891294116113.jpeg?width=150&height=150&fit=crop&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.CHARISMA], score: 1 },
    ]),
    createSuperiorDarkvisionFeature(60, 120),
    SUNLIGHT_SENSITIVITY,
    DROW_MAGIC,
    DROW_WEAPON_TRAINING,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Descended from an earlier subrace of dark-skinned elves, the drow were banished from the surface world for following the goddess Lolth down the path to evil and corruption. Now they have built their own civilization in the depths of the Underdark, patterned after the Way of Lolth. Also called dark elves. The drow have black skin that resembles polished obsidian and stark white or pale yellow hair. They commonly have very pale eyes (so pale as to be mistaken for white) in shades of lilac, silver, pink, red, and blue. They lend to be smaller and thinner than most elves.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Descendants d'une ancienne sous-race d'elfes à la peau sombre, les drows furent bannis de la surface pour avoir suivi la déesse Lolth sur le chemin du mal et de la corruption. Aujourd'hui, ils ont bâti leur propre civilisation dans les profondeurs de l'Outreterre, inspirée de la Voie de Lolth. Aussi appelés elfes noirs, les drows ont une peau noire semblable à de l'obsidienne polie et des cheveux d'un blanc éclatant ou d'un jaune pâle. Ils ont généralement des yeux très clairs (tellement pâles qu'on les confond avec du blanc) dans des tons de lilas, d'argent, de rose, de rouge et de bleu. Ils sont généralement plus petits et plus minces que la plupart des elfes.",
        ],
      },
    ],
  },
};

const ELF: Specie = {
  name: SpeciesName.ELF,
  image:
    "https://www.dndbeyond.com/avatars/316/807/636620993866733375.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 30, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, ELVISH] },
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.DEXTERITY], score: 2 },
    ]),
    createDarkvisionFeature(
      60,
      "Accustomed to twilit forests and the night sky, you have superior vision in dark and dim conditions.",
      "Habitué aux forêts crépusculaires et au ciel nocturne, vous avez une vision supérieure dans l'obscurité et la pénombre.",
    ),
    FEY_ANCESTRY,
    TRANCE,
    KEEN_SENSES,
  ],
  subSpecies: [HIGH_ELF, WOOD_ELF, DROW],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Elves are a magical people of otherworldly grace, living in places of ethereal beauty, in the midst of ancient forests or in silvery spires glittering with faerie light, where soft music drifts through the air and gentle fragrances waft on the breeze. Elves love nature and magic, art and artistry, music and poetry.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les elfes sont un peuple magique d'une grâce surnaturelle, vivant dans des lieux d'une beauté éthérée, au cœur de forêts anciennes ou dans des clochers argentés scintillant d'une lumière féerique, où une douce musique flotte dans l'air et où de délicats parfums flottent dans la brise. Les elfes aiment la nature et la magie, l'art et le talent artistique, la musique et la poésie.",
        ],
      },
    ],
  },
};

const LIGHTFOOT_HALFLING: SpecieCore = {
  name: SpeciesName.LIGHTFOOT_HALFLING,
  image:
    "https://www.dndbeyond.com/avatars/316/816/636620994265008086.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.CHARISMA], score: 1 },
    ]),
    NATURALLY_STEALTHY,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a lightfoot halfling, you can easily hide from notice, even using other people as cover. You're inclined to be affable and get along well with others. In the Forgotten Realms, lightfoot halflings have spread the farthest and thus are the most common variety.",
          "Lightfoots are more prone to wanderlust than other halflings, and often dwell alongside other races or take up a nomadic life. In the world of Grayhawk, these halflings are called hairfeet or tallfellows.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que halfelin pied-léger, vous pouvez facilement passer inaperçu, même en utilisant d'autres personnes comme couverture. Vous êtes affable et vous vous entendez bien avec les autres. Dans les Royaumes Oubliés, les halfelins pied-léger sont ceux qui se sont le plus répandus et constituent donc la variété la plus répandue.",
          "Les Pieds-Légers sont plus enclins à l'errance que les autres halfelins et vivent souvent aux côtés d'autres races ou adoptent une vie nomade. Dans le monde de Grayhawk, ces halfelins sont appelés Pieds-Cheveux ou Grands-Fils.",
        ],
      },
    ],
  },
};

const STOUT_HALFLING: SpecieCore = {
  name: SpeciesName.STOUT_HALFLING,
  image:
    "https://www.dndbeyond.com/avatars/9/384/636327460414027388.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.CONSTITUTION], score: 1 },
    ]),
    STOUT_RESILIENCE,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a stout halfling, you're hardier than average and have some resistance to poison. Some say that stouts have dwarven blood. In the Forgotten Realms, these halflings are called stronghearts, and they're most common in the south.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que halfelin robuste, vous êtes plus résistant que la moyenne et avez une certaine résistance au poison. Certains disent que les halfelins robustes ont du sang nain. Dans les Royaumes Oubliés, ces halfelins sont appelés « cœurs forts » et sont plus fréquents dans le sud.",
        ],
      },
    ],
  },
};

const HALFLING: Specie = {
  name: SpeciesName.HALFLING,
  image:
    "https://www.dndbeyond.com/avatars/316/816/636620994265008086.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.SMALL,
  speed: { Walking: 25, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, HALFLING_LANGUAGE] },
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.DEXTERITY], score: 2 },
    ]),
    LUCKY,
    BRAVE,
    HALFLING_NIMBLENESS,
  ],
  subSpecies: [LIGHTFOOT_HALFLING, STOUT_HALFLING],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "The comforts of home are the goals of most halflings' lives: a place to settle in peace and quiet, far from marauding monsters and clashing armies. Others form nomadic bands that travel constantly, lured by the open road and the wide horizon to discover the wonders of new lands and peoples. Halflings work readily with others, and they are loyal to their friends, whether halfling or otherwise. They can display remarkable ferocity when their friends, families, or communities are threatened.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le confort d'un foyer est le but de la vie de la plupart des halfelins : un endroit où s'installer en paix et en tranquillité, loin des monstres pillards et des armées en guerre. D'autres forment des bandes nomades qui voyagent sans cesse, attirés par la route et le vaste horizon, à la découverte des merveilles de nouvelles terres et de nouveaux peuples. Les halfelins travaillent volontiers en équipe et sont loyaux envers leurs amis, qu'ils soient halfelins ou non. Ils peuvent faire preuve d'une férocité remarquable lorsque leurs amis, leur famille ou leur communauté sont menacés.",
        ],
      },
    ],
  },
};

const HUMAN_SUBSPECIE: SpecieCore = {
  name: SpeciesName.HUMAN,
  image:
    "https://www.dndbeyond.com/avatars/316/819/636620994416798583.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [],
      },
    ],
  },
};

const HUMAN_VARIANT: SpecieCore = {
  name: SpeciesName.HUMAN_VARIANT,
  image:
    "https://www.dndbeyond.com/avatars/9/387/636327460929201730.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: [],
        score: 1,
        options: {
          isInfinite: false,
          section: "species",
          type: "abilityScores",
          options: Object.values(Ability).map((ability) => ({
            text: ability,
            value: ability,
          })),
          upgrades: { times: 2 },
        },
      },
    ]),
    SKILLS,
    FEAT,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [],
      },
    ],
  },
};

const HUMAN: Specie = {
  name: SpeciesName.HUMAN,
  image:
    "https://www.dndbeyond.com/avatars/316/819/636620994416798583.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 30, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON] },
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: Object.values(Ability),
        score: 1,
      },
    ]),
    createLanguagesFeature(
      "You can speak, read, and write Common and one extra language of your choice. Humans typically learn the languages of other peoples they deal with, including obscure dialects. They are fond of sprinkling their speech with words borrowed from other tongues: Orc curses, Elvish musical expressions, Dwarvish military phrases, and so on.",
      "Vous pouvez parler, lire et écrire le commun, ainsi qu'une langue supplémentaire de votre choix. Les humains apprennent généralement les langues des autres peuples avec lesquels ils interagissent, y compris les dialectes obscurs. Ils aiment parsemer leur discours de mots empruntés à d'autres langues : jurons orques, expressions musicales elfiques, phrases militaires naines, etc.",
      [COMMON],
    ),
  ],
  subSpecies: [HUMAN_SUBSPECIE, HUMAN_VARIANT],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "In the reckonings of most worlds, humans are the youngest of the common races, late to arrive on the world scene and short-lived in comparison to dwarves, elves, and dragons. Perhaps it is because of their shorter lives that they strive to achieve as much as they can in the years they are given. Or maybe they feel they have something to prove to the elder races, and that's why they build their mighty empires on the foundation of conquest and trade. Whatever drives them, humans are the innovators, the achievers, and the pioneers of the worlds.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Dans la plupart des mondes, les humains sont les plus jeunes des races communes, arrivés tardivement sur la scène mondiale et ayant une espérance de vie plus courte que celle des nains, des elfes et des dragons. Peut-être est-ce en raison de leur courte durée de vie qu'ils s'efforcent d'accomplir le plus possible dans les années qui leur sont imparties. Ou peut-être estiment-ils avoir quelque chose à prouver aux races plus anciennes, et c'est pourquoi ils bâtissent leurs puissants empires sur la conquête et le commerce. Quelles que soient leurs motivations, les humains sont les innovateurs, les bâtisseurs et les pionniers des mondes.",
        ],
      },
    ],
  },
};

const DRAGONORN: Specie = {
  name: SpeciesName.DRAGONORN,
  image:
    "https://www.dndbeyond.com/avatars/9/361/636327455772826858.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 30, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, DRACONIC] },
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: [Ability.STRENGTH],
        score: 2,
      },
      {
        abilities: [Ability.CHARISMA],
        score: 1,
      },
    ]),
    DRACONIC_ANCESTRY,
    BREATH_WEAPON,
    DAMAGE_RESISTANCE,
  ],
  subSpecies: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Born of dragons, as their name proclaims, the dragonborn walk proudly through a world that greets them with fearful incomprehension. Shaped by draconic gods or the dragons themselves, dragonborn originally hatched from dragon eggs as a unique race, combining the best attributes of dragons and humanoids. Some dragonborn are faithful servants to true dragons, others form the ranks of soldiers in great wars, and still others find themselves adrift, with no clear calling in life.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Nés de dragons, comme leur nom l'indique, les drakéides parcourent fièrement un monde qui les accueille avec une incompréhension effrayante. Façonnés par les dieux draconiques ou par les dragons eux-mêmes, les drakéides sont issus d'œufs de dragon et constituent une race unique, combinant les meilleurs attributs des dragons et des humanoïdes. Certains drakéides sont de fidèles serviteurs de véritables dragons, d'autres forment les rangs des soldats lors de grandes guerres, et d'autres encore se retrouvent à la dérive, sans vocation précise.",
        ],
      },
    ],
  },
};

const FOREST_GNOME: SpecieCore = {
  name: SpeciesName.FOREST_GNOME,
  image:
    "https://www.dndbeyond.com/avatars/17/460/636377890745985870.jpeg?width=150&height=150&fit=crop&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.DEXTERITY], score: 1 },
    ]),
    NATURAL_ILLUSIONIST,
    SPEAK_WITH_SMALL_BEASTS,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a forest gnome, you have a natural knack for illusion and inherent quickness and stealth. In the worlds of D&D, forest gnomes are rare and secretive. They gather in hidden communities in sylvan forests, using illusions and trickery to conceal themselves from threats or to mask their escape should they be detected. Forest gnomes tend to be friendly with other good-spirited woodland folk, and they regard elves and good fey as their most important allies. These gnomes also befriend small forest animals and rely on them for information about threats that might prowl their lands.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que gnome des forêts, vous possédez un don naturel pour l'illusion, ainsi qu'une rapidité et une discrétion innées. Dans l'univers de D&D, les gnomes des forêts sont rares et secrets. Ils se rassemblent en communautés cachées dans les forêts sylvestres, utilisant illusions et ruses pour se dissimuler des menaces ou pour masquer leur fuite s'ils sont repérés. Les gnomes des forêts ont tendance à être amicaux avec les autres habitants des bois à l'esprit bienveillant, et ils considèrent les elfes et les fées bonnes comme leurs alliés les plus précieux. Ils se lient également d'amitié avec les petits animaux de la forêt et comptent sur eux pour obtenir des informations sur les menaces qui pourraient rôder sur leurs terres.",
        ],
      },
    ],
  },
};

const ROCK_GNOME: SpecieCore = {
  name: SpeciesName.ROCK_GNOME,
  image:
    "https://www.dndbeyond.com/avatars/9/375/636327458223897714.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  features: [
    createAbilityScoreIncreaseFeature([
      { abilities: [Ability.CONSTITUTION], score: 1 },
    ]),
    ARTIFICERS_LORE,
    TINKER,
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a rock gnome, you have a natural inventiveness and hardiness beyond that of other gnomes. Most gnomes in the worlds of D&D are rock gnomes, including the tinker gnomes of the Dragonlance setting.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant que gnome des rochers, vous possédez une inventivité et une robustesse naturelles supérieures à celles des autres gnomes. La plupart des gnomes de D&D sont des gnomes des rochers, y compris les gnomes bricoleurs de l'univers Dragonlance.",
        ],
      },
    ],
  },
};

const GNOME: Specie = {
  name: SpeciesName.GNOME,
  image:
    "https://www.dndbeyond.com/avatars/17/460/636377890745985870.jpeg?width=150&height=150&fit=crop&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.SMALL,
  speed: { Walking: 25, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, GNOMISH] },
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: [Ability.INTELLIGENCE],
        score: 2,
      },
    ]),
    createDarkvisionFeature(
      60,
      "Accustomed to life underground, you have superior vision in dark and dim conditions.",
      "Habitué à la vie sous terre, vous avez une vision supérieure dans l'obscurité et la pénombre.",
    ),
    GNOME_CUNNING,
  ],
  subSpecies: [FOREST_GNOME, ROCK_GNOME],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "A constant hum of busy activity pervades the warrens and neighborhoods where gnomes form their close-knit communities. Louder sounds punctuate the hum: a crunch of grinding gears here, a minor explosion there, a yelp of surprise or triumph, and especially bursts of laughter. Gnomes take delight in life, enjoying every moment of invention, exploration, investigation, creation, and play.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Un bourdonnement constant d'activité intense imprègne les garennes et les quartiers où les gnomes forment leurs communautés soudées. Des sons plus forts ponctuent ce bourdonnement : un grincement d'engrenages ici, une petite explosion là, un cri de surprise ou de triomphe, et surtout des éclats de rire. Les gnomes prennent plaisir à la vie, savourant chaque instant d'invention, d'exploration, d'investigation, de création et de jeu.",
        ],
      },
    ],
  },
};

const HALF_ELF: Specie = {
  name: SpeciesName.HALF_ELF,
  image:
    "https://www.dndbeyond.com/avatars/9/381/636327459940259125.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 30, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, ELVISH] },
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: [Ability.CHARISMA],
        score: 2,
      },
      {
        abilities: [],
        score: 1,
        options: {
          isInfinite: false,
          section: "species",
          type: "abilityScores",
          options: Object.values(Ability).map((ability) => ({
            text: ability,
            value: ability,
          })),
          upgrades: { times: 2 },
        },
      },
    ]),
    createDarkvisionFeature(
      60,
      "Thanks to your elven heritage, you have superior vision in dark and dim conditions.",
      "Grâce à votre héritage elfique, vous avez une vision supérieure dans l'obscurité et la pénombre.",
    ),
    FEY_ANCESTRY,
    SKILL_VERSATILITY,
    createLanguagesFeature(
      "You can read, speak, and write Common, Elven, and one language of your choice.",
      "Vous pouvez lire, parler et écrire le commun, l'elfique et une langue de votre choix.",
      [COMMON, ELVISH],
    ),
  ],
  subSpecies: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Walking in two worlds but truly belonging to neither, half-elves combine what some say are the best qualities of their elf and human parents: human curiosity, inventiveness, and ambition tempered by the refined senses, love of nature, and artistic tastes of the elves.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Marchant dans deux mondes mais n'appartenant véritablement à aucun des deux, les demi-elfes combinent ce que certains disent être les meilleures qualités de leurs parents elfes et humains : la curiosité humaine, l'inventivité et l'ambition tempérées par les sens raffinés, l'amour de la nature et les goûts artistiques des elfes.",
        ],
      },
    ],
  },
};

const HALF_ORC: Specie = {
  name: SpeciesName.HALF_ORC,
  image:
    "https://www.dndbeyond.com/avatars/9/385/636327460616726799.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 30, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, ORC] },
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: [Ability.STRENGTH],
        score: 2,
      },
      {
        abilities: [Ability.CONSTITUTION],
        score: 1,
      },
    ]),
    createDarkvisionFeature(
      60,
      "Thanks to your orc blood, you have superior vision in dark and dim conditions.",
      "Grâce à votre sang d'orc, vous avez une vision supérieure dans l'obscurité et la pénombre.",
    ),
    MENACING,
    RELENTLESS_ENDURANCE,
    SAVAGE_ATTACKS,
  ],
  subSpecies: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When alliances between humans and orcs are sealed by marriages, half-orcs are born. Some half-orcs rise to become proud chiefs of orc tribes, their human blood giving them an edge over their full-blooded orc rivals. Some venture into the world to prove their worth among humans and other more civilized races. Many of these become adventurers, achieving greatness for their mighty deeds and notoriety for their barbaric customs and savage fury.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque les alliances entre humains et orques sont scellées par des mariages, naissent les demi-orques. Certains demi-orques s'élèvent jusqu'à devenir de fiers chefs de tribus orques, leur sang humain leur conférant un avantage sur leurs rivaux orques pur-sang. Certains s'aventurent à travers le monde pour prouver leur valeur aux humains et aux autres races plus civilisées. Nombre d'entre eux deviennent des aventuriers, s'illustrant par leurs hauts faits et se faisant connaître par leurs coutumes barbares et leur fureur sauvage.",
        ],
      },
    ],
  },
};

// TODO Tiefling has subspecies in other books and changes abilityscores
const TIEFLING: Specie = {
  name: SpeciesName.TIEFLING,
  image:
    "https://www.dndbeyond.com/avatars/9/388/636327461109911160.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  edition: 2014,
  source: Source.PLAYER_HANDBOOK,
  size: Size.MEDIUM,
  speed: { Walking: 30, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
  languages: { proficiencie: [COMMON, INFERNAL] },
  features: [
    createAbilityScoreIncreaseFeature([
      {
        abilities: [Ability.CHARISMA],
        score: 2,
      },
      {
        abilities: [Ability.INTELLIGENCE],
        score: 1,
      },
    ]),
    createDarkvisionFeature(
      60,
      "Thanks to your infernal heritage, you have superior vision in dark and dim conditions.",
      "Grâce à votre héritage infernal, vous avez une vision supérieure dans l'obscurité et la pénombre.",
    ),
    HELLISH_RESISTANCE,
    INFERNAL_LEGACY,
  ],
  subSpecies: [],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "To be greeted with stares and whispers, to suffer violence and insult on the street, to see mistrust and fear in every eye: this is the lot of the tiefling. And to twist the knife, tieflings know that this is because a pact struck generations ago infused the essence of Asmodeus, overlord of the Nine Hells (and many of the other powerful devils serving under him) into their bloodline. Their appearance and their nature are not their fault but the result of an ancient sin, for which they and their children and their children's children will always be held accountable.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Être accueilli par des regards et des murmures, subir violence et insultes dans la rue, voir la méfiance et la peur dans tous les yeux : tel est le lot des tieffelins. Et pour couronner le tout, les tieffelins savent que c'est parce qu'un pacte conclu il y a des générations a infusé l'essence d'Asmodée, seigneur des Neuf Enfers (et de nombreux autres puissants diables à son service) dans leur lignée. Leur apparence et leur nature ne sont pas de leur faute, mais le résultat d'un péché ancien, dont eux, leurs enfants et leurs petits-enfants seront toujours tenus responsables.",
        ],
      },
    ],
  },
};

export const PLAYER_HANDBOOK_2014_SPECIES: Specie[] = [
  DWARF,
  ELF,
  HALFLING,
  HUMAN,
  DRAGONORN,
  GNOME,
  HALF_ELF,
  HALF_ORC,
  TIEFLING,
];
