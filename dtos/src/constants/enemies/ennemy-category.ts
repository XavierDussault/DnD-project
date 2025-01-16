import { EnnemyType } from "~dtos/enums/ennemies/ennemy-type";
import ExplanationSectionText from "~dtos/utils/ExplanationSectionText";

export interface EnnemyCategory {
  name: EnnemyType;
  descriptionEn: ExplanationSectionText;
  descriptionFr: ExplanationSectionText;
}

export const ABERRATION: EnnemyCategory = {
  name: EnnemyType.ABERRATION,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Aberrations</strong> are utterly alien beings. Many of them have innate magical abilities drawn from the creature's alien mind rather than the mystical forces of the world. The quintessential aberrations are aboleths, and slaadi.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>aberrations</strong> sont des êtres totalement extraterrestres. Beaucoup d'entre elles ont des capacités magiques innées tirées de l'esprit extraterrestre de la créature plutôt que des forces mystiques du monde. Les aberrations par excellence sont les aboleths et les slaadi.",
        ],
      },
    ],
  },
};

export const BEAST: EnnemyCategory = {
  name: EnnemyType.BEAST,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Beasts</strong> are nonhumanoid creatures that are a natural part of the fantasy ecology. Some of them have magical powers, but most are unintelligent and lack any society or language. Beasts include all varieties of ordinary animals, dinosaurs, and giant versions of animals.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>aberrations</strong> sont des créatures non humanoïdes qui font partie intégrante de l'écologie fantastique. Certaines d'entre elles ont des pouvoirs magiques, mais la plupart sont inintelligentes et n'ont ni société ni langage. Les bêtes comprennent toutes les variétés d'animaux ordinaires, les dinosaures et les versions géantes d'animaux.",
        ],
      },
    ],
  },
};

export const CELESTIAL: EnnemyCategory = {
  name: EnnemyType.CELESTIAL,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Celestials</strong> are creatures native to the Upper Planes. Many of them are the servants of deities, employed as messengers or agents in the mortal realm and throughout the planes. Celestials are good by nature, so the exceptional celestial who strays from a good alignment is a horrifying rarity. Celestials include angels, couatls, and pegasi.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>célestes</strong> sont des créatures originaires des Plans Supérieurs. Beaucoup d'entre eux sont les serviteurs des divinités, employés comme messagers ou agents dans le royaume des mortels et à travers les plans. Les Célestes sont bons par nature, donc le céleste exceptionnel qui s'écarte d'un bon alignement est une rareté horrible. Les Célestes incluent les anges, les couatls et les pégases.",
        ],
      },
    ],
  },
};

export const CONSTRUCT: EnnemyCategory = {
  name: EnnemyType.CONSTRUCT,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Constructs</strong> are made, not born. Some are programmed by their creators to follow a simple set of instructions, while others are imbued with sentience and capable of independent thought. Golems are the iconic constructs. Many creatures native to the outer plane of Mechanus, such as modrons, are constructs shaped from the raw material of the plane by the will of more powerful creatures.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>constructions</strong> sont créées, elles ne naissent pas. Certaines sont programmées par leurs créateurs pour suivre un ensemble simple d'instructions, tandis que d'autres sont imprégnées de sensibilité et capables de penser de manière indépendante. Les golems sont les constructions emblématiques. De nombreuses créatures originaires du plan extérieur de Mechanus, comme les modrons, sont des constructions façonnées à partir de la matière première du plan par la volonté de créatures plus puissantes.",
        ],
      },
    ],
  },
};

export const DRAGON: EnnemyCategory = {
  name: EnnemyType.DRAGON,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Dragons</strong> are large reptilian creatures of ancient origin and tremendous power. True dragons, including the good metallic dragons and the evil chromatic dragons, are highly intelligent and have innate magic. Also in this category are creatures distantly related to true dragons, but less powerful, less intelligent, and less magical, such as wyverns and pseudodragons.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>dragons</strong> sont de grandes créatures reptiliennes d'origine ancienne et dotées d'un pouvoir énorme. Les vrais dragons, y compris les bons dragons métalliques et les mauvais dragons chromatiques, sont très intelligents et possèdent une magie innée. Dans cette catégorie se trouvent également des créatures éloignées des vrais dragons, mais moins puissantes, moins intelligentes et moins magiques, comme les wyvernes et les pseudodragons.",
        ],
      },
    ],
  },
};

export const ELEMENTAL: EnnemyCategory = {
  name: EnnemyType.ELEMENTAL,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Elementals</strong> are creatures native to the elemental planes. Some creatures of this type are little more than animate masses of their respective elements, including the creatures simply called elementals. Others have biological forms infused with elemental energy. The races of genies, including djinn and efreet, form the most important civilizations on the elemental planes. Other elemental creatures include azers, invisible stalkers, and water weirds.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>élémentaires</strong> sont des créatures originaires des plans élémentaires. Certaines créatures de ce type ne sont guère plus que des masses animées de leurs éléments respectifs, y compris les créatures simplement appelées élémentaires. D'autres ont des formes biologiques imprégnées d'énergie élémentaire. Les races de génies, dont les djinns et les éfrits, forment les civilisations les plus importantes sur les plans élémentaires. D'autres créatures élémentaires incluent les azers, les traqueurs invisibles et les créatures aquatiques étranges.",
        ],
      },
    ],
  },
};

export const FEY: EnnemyCategory = {
  name: EnnemyType.FEY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Fey</strong> are magical creatures closely tied to the forces of nature. They dwell in twilight groves and misty forests. In some worlds, they are closely tied to the Feywild, also called the Plane of Faerie. Some are also found in the Outer Planes, particularly the planes of Arborea and the Beastlands. Fey include dryads, pixies, and satyrs.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>fées</strong> sont des créatures magiques étroitement liées aux forces de la nature. Elles vivent dans des bosquets crépusculaires et des forêts brumeuses. Dans certains mondes, elles sont étroitement liées au Feywild, également appelé le Plan des Fées. On en trouve également dans les Plans Extérieurs, en particulier les plans d'Arborea et des Beastlands. Les fées comprennent les dryades, les lutins et les satyres.",
        ],
      },
    ],
  },
};

export const FIEND: EnnemyCategory = {
  name: EnnemyType.FIEND,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Fiends</strong> are creatures of wickedness that are native to the Lower Planes. A few are the servants of deities, but many more labor under the leadership of archdevils and demon princes. Evil priests and mages sometimes summon fiends to the material world to do their bidding. If an evil celestial is a rarity, a good fiend is almost inconceivable. Fiends include demons, devils, hell hounds, rakshasas, and yugoloths.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>démons</strong> sont des créatures maléfiques originaires des plans inférieurs. Quelques-uns sont les serviteurs des divinités, mais beaucoup d'autres travaillent sous la direction d'archidiables et de princes démons. Les prêtres et les mages maléfiques invoquent parfois des démons dans le monde matériel pour qu'ils exécutent leurs ordres. Si un céleste maléfique est rare, un bon démon est presque inconcevable. Les démons incluent les démons, les diables, les chiens de l'enfer, les rakshasas et les yugoloths.",
        ],
      },
    ],
  },
};

export const GIANT: EnnemyCategory = {
  name: EnnemyType.GIANT,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Giants</strong> tower over humans and their kind. They are humanlike in shape, though some have multiple heads (ettins) or deformities (fomorians). The six varieties of true giant are hill giants, stone giants, frost giants, fire giants, cloud giants, and storm giants. Besides these, creatures such as ogres and trolls are giants.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>géants</strong> dominent les humains et leurs semblables. Ils ont une forme humaine, bien que certains aient plusieurs têtes (ettins) ou des difformités (fomorians). Les six variétés de vrais géants sont les géants des collines, les géants de pierre, les géants du gel, les géants du feu, les géants des nuages ​​et les géants de la tempête. Outre ceux-ci, des créatures telles que les ogres et les trolls sont des géants.",
        ],
      },
    ],
  },
};

export const HUMANOID: EnnemyCategory = {
  name: EnnemyType.HUMANOID,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Humanoids</strong> are the main peoples of a fantasy gaming world, both civilized and savage, including humans and a tremendous variety of other species. They have language and culture, few if any innate magical abilities (though most humanoids can learn spellcasting), and a bipedal form. The most common humanoid races are the ones most suitable as player characters: humans, dwarves, elves, and halflings. Almost as numerous but far more savage and brutal, and almost uniformly evil, are the races of goblinoids (goblins, hobgoblins, and bugbears), orcs, gnolls, lizardfolk, and kobolds.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>humanoïdes</strong> sont les principaux peuples d'un monde de jeu fantastique, à la fois civilisés et sauvages, comprenant les humains et une grande variété d'autres espèces. Ils ont un langage et une culture, peu voire aucune capacité magique innée (bien que la plupart des humanoïdes puissent apprendre à lancer des sorts) et une forme bipède. Les races humanoïdes les plus courantes sont celles qui conviennent le mieux aux personnages des joueurs : les humains, les nains, les elfes et les halfelins. Presque aussi nombreuses mais beaucoup plus sauvages et brutales, et presque uniformément mauvaises, sont les races de gobelinoïdes (gobelins, hobgobelins et gobelins), d'orques, de gnolls, d'hommes-lézards et de kobolds.",
        ],
      },
    ],
  },
};

export const MONSTROSITY: EnnemyCategory = {
  name: EnnemyType.MONSTROSITY,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Monstrosities</strong> are monsters in the strictest sense -- frightening creatures that are not ordinary, not truly natural, and almost never benign. Some are the results of magical experimentation gone awry (such as owlbears), and others are the product of terrible curses (including minotaurs). They defy categorization, and in some sense serve as a catch-all category for creatures that don't fit into any other type.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>monstruosités</strong> sont des monstres au sens strict : des créatures effrayantes qui ne sont pas ordinaires, pas vraiment naturelles et presque jamais bénignes. Certaines sont le résultat d'expérimentations magiques qui ont mal tourné (comme les hiboux-ours), et d'autres sont le produit de terribles malédictions (y compris les minotaures). Elles défient toute catégorisation et servent en quelque sorte de catégorie fourre-tout pour les créatures qui n'entrent dans aucun autre type.",
        ],
      },
    ],
  },
};

export const OOZE: EnnemyCategory = {
  name: EnnemyType.OOZE,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Oozes</strong> are gelatinous creatures that rarely have a fixed shape. They are mostly subterranean, dwelling in caves and dungeons and feeding on refuse, carrion, or creatures unlucky enough to get in their way. Black puddings and gelatinous cubes are among the most recognizable oozes.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>limons</strong> sont des créatures gélatineuses qui ont rarement une forme fixe. Ils sont principalement souterrains, habitant des grottes et des donjons et se nourrissant de déchets, de charogne ou de créatures assez malchanceuses pour se mettre sur leur chemin. Les boudins noirs et les cubes gélatineux sont parmi les limons les plus reconnaissables.",
        ],
      },
    ],
  },
};

export const PLANT: EnnemyCategory = {
  name: EnnemyType.PLANT,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Plants</strong> in this context are vegetable creatures, not ordinary flora. Most of them are ambulatory, and some are carnivorous. The quintessential plants are the shambling mound and the treant. Fungal creatures such as the gas spore and the myconid also fall into this category.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>plantes</strong>, dans ce contxte, sont des créatures végétales et non des plantes ordinaires. La plupart d'entre elles sont ambulatoires et certaines sont carnivores. Les plantes par excellence sont le monticule ambulant et le tréant. Les créatures fongiques telles que la spore gazeuse et le myconide entrent également dans cette catégorie.",
        ],
      },
    ],
  },
};

export const UNDEAD: EnnemyCategory = {
  name: EnnemyType.UNDEAD,
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "<strong>Undead</strong> are once-living creatures brought to a horrifying state of undeath through the practice of necromantic magic or some unholy curse. Undead include walking corpses, such as vampires and zombies, as well as bodiless spirits, such as ghosts and specters.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Les <strong>morts-vivants</strong> sont des créatures autrefois vivantes amenées à un horrible état de non-mort par la pratique de la magie nécromantique ou d'une malédiction impie. Les morts-vivants comprennent des cadavres ambulants, tels que des vampires et des zombies, ainsi que des esprits sans corps, tels que des fantômes et des spectres.",
        ],
      },
    ],
  },
};

export const ENNEMY_CATEGORIES: EnnemyCategory[] = [
  ABERRATION,
  BEAST,
  CELESTIAL,
  CONSTRUCT,
  DRAGON,
  ELEMENTAL,
  FEY,
  FIEND,
  GIANT,
  HUMANOID,
  MONSTROSITY,
  OOZE,
  PLANT,
  UNDEAD,
];
