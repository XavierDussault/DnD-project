import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const CANTRIP_DESCRIPTIONS_FR = {
  [SpellName.ACID_SPLASH]: {
    paragraphs: [
      {
        content: [
          "Vous lancez une bulle d'acide. Choisissez une ou deux créatures que vous pouvez voir à portée. Si vous en choisissez deux, elles doivent être à moins de 5 pieds l'une de l'autre. Une cible doit réussir un jet de sauvegarde de Dextérité ou subir 1d6 dégâts d'acide.",
          "Les dégâts de ce sort augmentent de 1d6 lorsque vous atteignez le niveau 5 (2d6), le niveau 11 (3d6) et le niveau 17 (4d6).",
        ],
      },
    ],
  },
  [SpellName.BLADE_WARD]: {
    paragraphs: [
      {
        content: [
          "Vous étendez votre main et tracez un sceau de protection dans l'air. Jusqu'à la fin de votre prochain tour, vous avez une résistance contre les dégâts contondants, perforants et tranchants infligés par les attaques d'armes",
        ],
      },
    ],
  },
  [SpellName.CHILL_TOUCH]: {
    paragraphs: [
      {
        content: [
          "Vous créez une main fantomatique et squelettique dans l'espace d'une créature à portée. Lancez une attaque de sort à distance contre la créature pour l'assaillir avec le froid de la tombe. En cas de succès, la cible subit 1d8 dégâts nécrotiques et ne peut pas regagner de points de vie avant le début de votre prochain tour. Jusqu'à ce moment, la main s'accroche à la cible.",
          "Si vous touchez une cible morte-vivante, elle subit également un désavantage sur les jets d'attaque contre vous jusqu'à la fin de votre prochain tour.",
          "Les dégâts de ce sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
  [SpellName.DANCING_LIGHTS]: {
    paragraphs: [
      {
        content: [
          "Vous créez jusqu'à quatre lumières de la taille d'une torche à portée, les faisant apparaître comme des torches, des lanternes ou des orbes lumineuses qui flottent dans les airs pendant la durée du sort. Vous pouvez également combiner les quatre lumières en une seule forme vaguement humanoïde lumineuse de taille moyenne. Quelle que soit la forme que vous choisissez, chaque lumière diffuse une faible lumière dans un rayon de 10 pieds.",
          "En tant qu'action bonus lors de votre tour, vous pouvez déplacer les lumières jusqu'à 60 pieds vers un nouvel endroit à portée. Une lumière doit se trouver à moins de 20 pieds d'une autre lumière créée par ce sort, et une lumière s'éteint si elle dépasse la portée du sort.",
        ],
      },
    ],
  },
  [SpellName.DRUIDCRAFT]: {
    paragraphs: [
      {
        content: [
          "En chuchotant aux esprits de la nature, vous créez l'un des effets suivants à portée :",
          createUnorderedListDescription([
            "Vous créez un effet sensoriel minuscule et inoffensif qui prédit le temps qu'il fera à votre emplacement pour les prochaines 24 heures. L'effet peut se manifester par un orbe doré pour un ciel dégagé, un nuage pour la pluie, des flocons de neige qui tombent pour la neige, etc. Cet effet persiste pendant 1 tour.",
            "Vous faites instantanément fleurir une fleur, ouvrir une gousse ou faire fleurir un bourgeon de feuille.",
            "Vous créez un effet sensoriel instantané et inoffensif, comme des feuilles qui tombent, une bouffée de vent, le bruit d'un petit animal ou la faible odeur d'une mouffette. L'effet doit tenir dans un cube de 5 pied.",
            "Vous allumez ou éteignez instantanément une bougie, une torche ou un petit feu de camp.",
          ]),
        ],
      },
    ],
  },
  [SpellName.ELDRITCH_BLAST]: {
    paragraphs: [
      {
        content: [
          "Un rayon d'énergie crépitante se dirige vers une créature à portée. Lancez une attaque à distance contre la cible. En cas de succès, la cible subit 1d10 dégâts de force.",
          "Le sort crée plusieurs rayons lorsque vous atteignez des niveaux supérieurs : deux rayons au niveau 5, trois rayons au niveau 11 et quatre rayons au niveau 17. Vous pouvez diriger les rayons vers la même cible ou vers des cibles différentes. Effectuez un jet d'attaque distinct pour chaque rayon.",
        ],
      },
    ],
  },
  [SpellName.FRIENDS]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée du sort, vous bénéficiez d'un avantage sur tous les tests de Charisme dirigés contre une créature de votre choix qui n'est pas hostile envers vous. Lorsque le sort se termine, la créature réalise que vous avez utilisé la magie pour influencer son humeur et devient hostile envers vous. Une créature encline à la violence peut vous attaquer. Une autre créature peut chercher à se venger d'une autre manière (à la discrétion du DM), en fonction de la nature de votre interaction avec elle",
        ],
      },
    ],
  },
  [SpellName.FIRE_BOLT]: {
    paragraphs: [
      {
        content: [
          "Vous lancez une particule de feu sur une créature ou un objet à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit 1d10 dégâts de feu. Un objet inflammable touché par ce sort s'enflamme s'il n'est pas porté ou transporté.",
          "Les dégâts de ce sort augmentent de 1d10 lorsque vous atteignez le niveau 5 (2d10), le niveau 11 (3d10) et le niveau 17 (4d10).",
        ],
      },
    ],
  },
  [SpellName.GUIDANCE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Une fois avant la fin du sort, la cible peut lancer un d4 et ajouter le nombre obtenu à un test d'attribut de son choix. Elle peut lancer le dé avant ou après avoir effectué le test d'attribut. Le sort se termine alors.",
        ],
      },
    ],
  },
  [SpellName.LIGHT]: {
    paragraphs: [
      {
        content: [
          "Vous touchez un objet qui ne dépasse pas 10 pieds dans aucune dimension. Jusqu'à la fin du sort, l'objet émet une lumière vive dans un rayon de 20 pieds et une lumière tamisée sur 20 pieds supplémentaires. La lumière peut être colorée comme vous le souhaitez. Recouvrir complètement l'objet avec quelque chose d'opaque bloque la lumière. Le sort se termine si vous le relancez ou l'annulez comme action.",
          "Si vous ciblez un objet tenu ou porté par une créature hostile, cette créature doit réussir un jet de sauvegarde de Dextérité pour éviter le sort.",
        ],
      },
    ],
  },
  [SpellName.MAGE_HAND]: {
    paragraphs: [
      {
        content: [
          "Une main spectrale flottante apparaît à un point que vous choisissez dans la portée. La main dure pendant toute la durée du sort ou jusqu'à ce que vous la rejetiez comme action. La main disparaît si elle se trouve à plus de 30 pieds de vous ou si vous lancez à nouveau ce sort.",
          "Vous pouvez utiliser votre action pour contrôler la main. Vous pouvez utiliser la main pour manipuler un objet, ouvrir une porte ou un conteneur déverrouillé, ranger ou récupérer un objet d'un conteneur ouvert ou verser le contenu d'une fiole. Vous pouvez déplacer la main jusqu'à 30 pieds à chaque fois que vous l'utilisez.",
          "La main ne peut pas attaquer, activer des objets magiques ou porter plus de 10 livres.",
        ],
      },
    ],
  },
  [SpellName.MENDING]: {
    paragraphs: [
      {
        content: [
          "Ce sort répare une seule cassure ou déchirure dans un objet que vous touchez, comme un maillon de chaîne brisé, deux moitiés d'une clé cassée, une cape déchirée ou une outre qui fuit. Tant que la cassure ou la déchirure ne dépasse pas 1 pied dans n'importe quelle dimension, vous la réparez, ne laissant aucune trace des dégâts antérieurs.",
          "Ce sort peut réparer physiquement un objet magique ou une construction, mais le sort ne peut pas restaurer la magie d'un tel objet.",
        ],
      },
    ],
  },
  [SpellName.MESSAGE]: {
    paragraphs: [
      {
        content: [
          "Vous pointez votre doigt vers une créature à portée et murmurez un message. La cible (et seulement la cible) entend le message et peut répondre dans un murmure que vous seul pouvez entendre.",
          "Vous pouvez lancer ce sort à travers des objets solides si vous connaissez la cible et savez qu'elle se trouve au-delà de la barrière. Un silence magique, 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois bloquent le sort. Le sort n'a pas besoin de suivre une ligne droite et peut se déplacer librement dans les coins ou à travers les ouvertures.",
        ],
      },
    ],
  },
  [SpellName.MINOR_ILLUSION]: {
    paragraphs: [
      {
        content: [
          "Vous créez un son ou une image d'un objet à portée qui dure toute la durée du sort. L'illusion prend également fin si vous l'annulez comme action ou si vous relancez ce sort.",
          "Si vous créez un son, son volume peut aller d'un murmure à un cri. Il peut s'agir de votre voix, de celle de quelqu'un d'autre, du rugissement d'un lion, d'un battement de tambour ou de tout autre son de votre choix. Le son continue sans interruption pendant toute la durée du sort, ou vous pouvez émettre des sons discrets à différents moments avant la fin du sort.",
          "Si vous créez une image d'un objet, comme une chaise, des empreintes de pas boueuses ou un petit coffre, elle ne doit pas être plus grande qu'un cube de 5 pieds. L'image ne peut pas créer de son, de lumière, d'odeur ou tout autre effet sensoriel. Une interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des objets peuvent la traverser.",
          "Si une créature utilise son action pour examiner le son ou l'image, elle peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, l'illusion devient faible pour la créature.",
        ],
      },
    ],
  },
  [SpellName.POISON_SPRAY]: {
    paragraphs: [
      {
        content: [
          "Vous étendez votre main vers une créature que vous pouvez voir à portée et projetez une bouffée de gaz nocif depuis votre paume. La créature doit réussir un jet de sauvegarde de Constitution ou subir 1d12 dégâts de poison.",
          "Les dégâts de ce sort augmentent de 1d12 lorsque vous atteignez le niveau 5 (2d12), le niveau 11 (3d12) et le niveau 17 (4d12).",
        ],
      },
    ],
  },
  [SpellName.PRESTIGITATION]: {
    paragraphs: [
      {
        content: [
          "Ce sort est un tour de magie mineur que les lanceurs de sorts novices utilisent pour s'entraîner. Vous créez l'un des effets magiques suivants à portée :",
          createUnorderedListDescription([
            "Vous créez un effet sensoriel instantané et inoffensif, comme une pluie d'étincelles, une bouffée de vent, de faibles notes de musique ou une odeur étrange.",
            "Vous allumez ou éteignez instantanément une bougie, une torche ou un petit feu de camp.",
            "Vous nettoyez ou salissez instantanément un objet ne dépassant pas 1 pied cube.",
            "Vous refroidissez, réchauffez ou aromatisez jusqu'à 1 pied cube de matière non vivante pendant 1 heure.",
            "Vous faites apparaître une couleur, une petite marque ou un symbole sur un objet ou une surface pendant 1 heure.",
            "Vous créez un bibelot non magique ou une image illusoire qui peut tenir dans votre main et qui dure jusqu'à la fin de votre prochain tour.",
          ]),
          "Si vous lancez ce sort plusieurs fois, vous pouvez avoir jusqu'à trois de ses effets non instantanés actifs à la fois, et vous pouvez annuler un tel effet en tant qu'action.",
        ],
      },
    ],
  },
  [SpellName.PRODUCE_FLAME]: {
    paragraphs: [
      {
        content: [
          "Une flamme vacillante apparaît dans votre main. La flamme reste là pendant toute la durée du sort et ne vous blesse ni vous ni votre équipement. La flamme projette une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires. Le sort prend fin si vous l'annulez comme action ou si vous le relancez.",
          "Vous pouvez également attaquer avec la flamme, bien que cela mette fin au sort. Lorsque vous lancez ce sort, ou comme action lors d'un tour ultérieur, vous pouvez lancer la flamme sur une créature à 30 pieds ou moins de vous. Lancez une attaque de sort à distance. En cas de succès, la cible subit 1d8 dégâts de feu.",
          "Les dégâts de ce sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
  [SpellName.RAY_OF_FROST]: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière bleu-blanc glaciale jaillit vers une créature à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, elle subit 1d8 dégâts de froid et sa vitesse est réduite de 10 pieds jusqu'au début de votre prochain tour.",
          "Les dégâts du sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
  [SpellName.RESISTANCE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Une fois avant la fin du sort, la cible peut lancer un d4 et ajouter le nombre obtenu à un jet de sauvegarde de son choix. Elle peut lancer le dé avant ou après avoir effectué le jet de sauvegarde. Le sort se termine alors.",
        ],
      },
    ],
  },
  [SpellName.SACRED_FLAME]: {
    paragraphs: [
      {
        content: [
          "Un rayonnement semblable à celui d'une flamme descend sur une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Dextérité ou subir 1d8 dégâts radiants. La cible ne bénéficie d'aucun avantage de couverture pour ce jet de sauvegarde.",
          "Les dégâts du sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
  [SpellName.SHILLELAGH]: {
    paragraphs: [
      {
        content: [
          "Le bois d'une massue ou d'un bâton que vous tenez est imprégné de la puissance de la nature. Pendant la durée du sort, vous pouvez utiliser votre capacité de lancer de sorts au lieu de la Force pour les jets d'attaque et de dégâts des attaques au corps à corps utilisant cette arme, et le dé de dégâts de l'arme devient un d8. L'arme devient également magique, si ce n'est pas déjà le cas. Le sort prend fin si vous le lancez à nouveau ou si vous lâchez l'arme.",
        ],
      },
    ],
  },
  [SpellName.SHOCKING_GRASP]: {
    paragraphs: [
      {
        content: [
          "La foudre jaillit de votre main pour infliger un choc électrique à une créature que vous essayez de toucher. Lancez une attaque de sort au corps à corps contre la cible. Vous avez l'avantage sur le jet d'attaque si la cible porte une armure en métal. En cas de coup, la cible subit 1d8 dégâts de foudre et ne peut pas subir de réactions avant le début de son prochain tour.",
          "Les dégâts du sort augmentent de 1d8 lorsque vous atteignez le niveau 5 (2d8), le niveau 11 (3d8) et le niveau 17 (4d8).",
        ],
      },
    ],
  },
  [SpellName.SPARE_THE_DYING]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature vivante qui a 0 point de vie. La créature devient stable. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
        ],
      },
    ],
  },
  [SpellName.THAUMATURGY]: {
    paragraphs: [
      {
        content: [
          "Vous manifestez une merveille mineure, un signe de pouvoir surnaturel, à portée. Vous créez l'un des effets magiques suivants à portée :",
          createUnorderedListDescription([
            "Votre voix résonne jusqu'à trois fois plus fort que d'habitude pendant 1 minute.",
            "Vous faites scintiller, s'éclaircir, s'atténuer ou changer de couleur les flammes pendant 1 minute.",
            "Vous provoquez des tremblements inoffensifs dans le sol pendant 1 minute.",
            "Vous créez un son instantané qui provient d'un point de votre choix à portée, comme un grondement de tonnerre, le cri d'un corbeau ou des murmures inquiétants.",
            "Vous faites instantanément s'ouvrir ou se fermer brusquement une porte ou une fenêtre déverrouillée.",
            "Vous modifiez l'apparence de vos yeux pendant 1 minute.",
          ]),
          "Si vous lancez ce sort plusieurs fois, vous pouvez avoir jusqu'à trois de ses effets d'une minute actifs en même temps temps, et vous pouvez rejeter un tel effet comme action.",
        ],
      },
    ],
  },
  [SpellName.THORN_WHIP]: {
    paragraphs: [
      {
        content: [
          "Vous créez un long fouet semblable à une vigne, couvert d'épines, qui frappe votre commandant et une créature à portée. Lancez une attaque de mêlée contre la cible. Si l'attaque touche, la créature subit 1d6 dégâts perforants, et si la créature est de taille Grande ou plus petite, vous attirez la créature jusqu'à 10 pieds plus près de vous.",
          "Les dégâts de ce sort augmentent de 1d6 lorsque vous atteignez le niveau 5 (2d6), le niveau 11 (3d6) et le niveau 17 (4d6).",
        ],
      },
    ],
  },
  [SpellName.TRUE_STRIKE]: {
    paragraphs: [
      {
        content: [
          "Vous pointez un doigt vers une cible à portée. Votre magie vous donne un bref aperçu des défenses de la cible. Lors de votre prochain tour, vous obtenez un avantage sur votre premier jet d'attaque contre la cible, à condition que ce sort ne soit pas terminé.",
        ],
      },
    ],
  },
  [SpellName.VICIOUS_MOCKERY]: {
    paragraphs: [
      {
        content: [
          "Vous lancez une série d'insultes mêlées de subtils enchantements sur une créature que vous pouvez voir à portée. Si la cible peut vous entendre (bien qu'elle n'ait pas besoin de vous comprendre), elle doit réussir un jet de sauvegarde de Sagesse ou subir 1d4 dégâts psychiques et avoir un désavantage sur le prochain jet d'attaque qu'elle effectue avant la fin de son prochain tour.",
          "Les dégâts de ce sort augmentent de 1d4 lorsque vous atteignez le niveau 5 (2d4), le niveau 11 (3d4) et le niveau 17 (4d4).",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
