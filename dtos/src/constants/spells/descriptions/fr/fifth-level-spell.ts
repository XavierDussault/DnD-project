import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const FIFTH_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ANIMATE_OBJECTS]: {
    paragraphs: [
      {
        content: [
          "Les objets prennent vie à votre commande. Choisissez jusqu'à dix objets non magiques à portée qui ne sont ni portés ni transportés. Les cibles moyennes comptent pour deux objets, les cibles grandes comptent pour quatre objets, les cibles énormes comptent pour huit objets. Vous ne pouvez pas animer d'objet plus grand que géant. Chaque cible s'anime et devient une créature sous votre contrôle jusqu'à la fin du sort ou jusqu'à ce qu'elle soit réduite à 0 point de vie.",
          "En tant qu'action bonus, vous pouvez commander mentalement n'importe quelle créature que vous avez créée avec ce sort si la créature est à moins de 500 pieds de vous (si vous contrôlez plusieurs créatures, vous pouvez commander une ou toutes en même temps, en donnant le même ordre à chacune d'elles). Vous décidez quelle action la créature va entreprendre et où elle se déplacera pendant son prochain tour, ou vous pouvez donner un ordre général, comme garder une chambre ou un couloir particulier. Si vous ne donnez aucun ordre, la créature se défend uniquement contre les créatures hostiles. Une fois l'ordre donné, la créature continue de le suivre jusqu'à ce que sa tâche soit accomplie.",
        ],
      },
      {
        title: "Animated Object Statistics",
        content: [
          createDescriptionTable(
            ["Taille", "PV", "AC", "For", "Dex", "Attaque"],
            [
              [
                "Minuscule",
                "20",
                "18",
                "4",
                "18",
                "+8 pour toucher, 1d4 + 4 dégâts",
              ],
              [
                "Petit",
                "25",
                "16",
                "6",
                "14",
                "+6 pour toucher, 1d8 + 2 dégâts",
              ],
              [
                "Moyenne",
                "40",
                "13",
                "10",
                "12",
                "+5 pour toucher, 2d6 + 1 dégâts",
              ],
              ["50", "10", "14", "10", "+6 pour toucher, 2d10 + 2 dégâts"],
              [
                "Énorme",
                "80",
                "10",
                "18",
                "6",
                "+8 pour toucher, 2d12 + 4 dégâts",
              ],
            ],
          ),
          "Un objet animé est une construction dont la CA, les points de vie, les attaques, la force et la dextérité sont déterminés par sa taille. Sa Constitution est de 10, son Intelligence et sa Sagesse sont de 3, et son Charisme est de 1. Sa vitesse est de 30 pieds ; si l'objet n'a pas de jambes ou d'autres appendices qu'il peut utiliser pour se déplacer, il a à la place une vitesse de vol de 30 pieds et peut planer. Si l'objet est solidement attaché à une surface ou à un objet plus grand, comme une chaîne boulonnée à un mur, sa vitesse est de 0. Il a la vision aveugle avec un rayon de 30 pieds et est aveugle au-delà de cette distance. Lorsque l'objet animé tombe à 0 point de vie, il revient à sa forme d'objet d'origine, et tous les dégâts restants sont reportés sur sa forme d'objet d'origine.",
          "Si vous ordonnez à un objet d'attaquer, il peut effectuer une seule attaque au corps à corps contre une créature à moins de 5 pieds de lui. Il effectue une attaque de frappe avec un bonus d'attaque et des dégâts contondants déterminés par sa taille. Le DM peut décider qu'un objet spécifique inflige des dégâts tranchants ou perforants en fonction de sa forme.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, vous pouvez animer deux objets supplémentaires pour chaque niveau d'emplacement supérieur au niveau 5.",
        ],
      },
    ],
  },
  [SpellName.ANTILIFE_SHELL]: {
    paragraphs: [
      {
        content: [
          "Une barrière scintillante s'étend sur un rayon de 10 pieds autour de vous et se déplace avec vous, restant centrée sur vous et protégeant les créatures autres que les morts-vivants et les créatures artificielles. La barrière dure toute la durée du sort.",
          "La barrière empêche une créature affectée de passer ou de tendre la main à travers la barrière. Une créature affectée peut lancer des sorts ou effectuer des attaques avec des armes à distance ou à portée à travers la barrière.",
          "Si vous vous déplacez de manière à ce qu'une créature affectée soit forcée de traverser la barrière, le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.AWAKEN]: {
    paragraphs: [
      {
        content: [
          "Après avoir passé le temps d'incantation à tracer des chemins magiques dans une pierre précieuse, vous touchez une bête ou une plante de taille Géante ou plus petite. La cible doit avoir soit aucun score d'Intelligence, soit une Intelligence de 3 ou moins. La cible gagne une Intelligence de 10. La cible gagne également la capacité de parler une langue que vous connaissez. Si la cible est une plante, elle gagne la capacité de bouger ses membres, ses racines, ses vignes, ses lianes, etc., et elle gagne des sens similaires à ceux d'un humain. Votre DM choisit les statistiques appropriées pour la plante éveillée, telles que les statistiques de l'arbuste éveillé ou de l'arbre éveillé.",
          "La bête ou la plante éveillée est charmée par vous pendant 30 jours ou jusqu'à ce que vous ou vos compagnons lui fassiez quelque chose de mal. Lorsque l'état de charme prend fin, la créature éveillée choisit de rester amicale avec vous ou non, en fonction de la façon dont vous l'avez traitée pendant qu'elle était charmée.",
        ],
      },
    ],
  },
  [SpellName.BANISHING_SMITE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme avant la fin de ce sort, votre arme crépite de force et l'attaque inflige 5d10 dégâts de force supplémentaires à la cible. De plus, si cette attaque réduit la cible à 50 points de vie ou moins, vous la bannissez. Si la cible est originaire d'un plan d'existence différent de celui sur lequel vous vous trouvez, elle disparaît et retourne sur son plan d'origine. Si la cible est originaire du plan sur lequel vous vous trouvez, la créature disparaît dans un demi-plan inoffensif. Pendant qu'elle s'y trouve, la cible est neutralisée. Elle y reste jusqu'à la fin du sort, après quoi elle réapparaît dans l'espace qu'elle a quitté ou dans l'espace inoccupé le plus proche si cet espace est occupé.",
        ],
      },
    ],
  },
  [SpellName.BIGBYS_HAND]: {
    paragraphs: [
      {
        content: [
          "Vous créez une grande main de force translucide et chatoyante dans un espace inoccupé que vous pouvez voir à portée. La main dure toute la durée du sort et se déplace à votre commande, imitant les mouvements de votre propre main.",
          "La main est un objet qui a une AC de 20 et des points de vie égaux à votre maximum de points de vie. Si elle tombe à 0 point de vie, le sort se termine. Elle a une Force de 26 (+8) et une Dextérité de 10 (+0). La main ne remplit pas son espace.",
          "Lorsque vous lancez le sort et en tant qu'action bonus lors de vos tours suivants, vous pouvez déplacer la main jusqu'à 60 pieds et provoquer l'un des effets suivants avec elle.",
          "<strong>Poing fermé.</strong> La main frappe une créature ou un objet à 5 pieds d'elle. Lancez une attaque de sort au corps à corps pour la main en utilisant vos statistiques de jeu. En cas de succès, la cible subit 4d8 dégâts de force.",
          "<strong>Main puissante.</strong> La main tente de pousser une créature à 5 pieds d'elle dans une direction que vous choisissez. Effectuez un test avec la Force de la main contestée par le test de Force (Athlétisme) de la cible. Si la cible est de taille Moyenne ou plus petite, vous avez l'avantage sur le test. Si vous réussissez, la main pousse la cible jusqu'à 5 pieds plus un nombre de pieds égal à cinq fois votre modificateur de capacité de lancement de sorts. La main se déplace avec la cible pour rester à 5 pieds d'elle.",
          "<strong>Main saisissante.</strong> La main tente d'agripper une créature de taille Grande ou plus petite à 5 pieds d'elle. Vous utilisez la valeur de Force de la main pour résoudre le test. Si la cible est de taille Moyenne ou plus petite, vous avez l'avantage sur le test. Pendant que la main agrippe la cible, vous pouvez utiliser une action bonus pour que la main l'écrase. Lorsque vous faites cela, la cible subit des dégâts contondants égaux à 2d6 + votre modificateur d'attribut d'incantation.",
          "<strong>Main interposée.</strong> La main s'interpose entre vous et une créature de votre choix jusqu'à ce que vous donniez à la main un ordre différent. La main se déplace pour rester entre vous et la cible, vous fournissant une demi-couverture contre la cible. La cible ne peut pas se déplacer à travers l'espace de la main si sa valeur de Force est inférieure ou égale à la valeur de Force de la main. Si sa valeur de Force est supérieure à la valeur de Force de la main, la cible peut se déplacer vers vous à travers l'espace de la main, mais cet espace est un terrain difficile pour la cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts de l'option poing serré augmentent de 2d8 et les dégâts de la main saisissante augmentent de 2d6 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
  [SpellName.CIRCLE_OF_POWER]: {
    paragraphs: [
      {
        content: [
          "Une énergie divine rayonne de vous, déformant et diffusant l'énergie magique dans un rayon de 30 pieds autour de vous. Jusqu'à la fin du sort, la sphère se déplace avec vous, centrée sur vous. Pendant toute la durée, chaque créature amie dans la zone (y compris vous) a l'avantage sur les jets de sauvegarde contre les sorts et autres effets magiques.",
          "De plus, lorsqu'une créature affectée réussit un jet de sauvegarde contre un sort ou un effet magique qui lui permet de faire un jet de sauvegarde pour ne subir que la moitié des dégâts, elle ne subit aucun dégât si elle réussit le jet de sauvegarde.",
        ],
      },
    ],
  },
  [SpellName.CLOUDKILL]: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de 20 pieds de rayon de brouillard toxique jaune-vert centrée sur un point que vous choisissez à portée. Le brouillard se répand dans les coins. Il dure pendant toute la durée du sort ou jusqu'à ce qu'un vent fort le disperse, mettant fin au sort. Sa zone est fortement obscurcie.",
          "Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, cette créature doit effectuer un jet de sauvegarde de Constitution. La créature subit 5d8 dégâts de poison en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Les créatures sont affectées même si elles retiennent leur souffle ou n'ont pas besoin de respirer.",
          "Le brouillard s'éloigne de 10 pieds de vous au début de chacun de vos tours, roulant sur la surface du sol. Les vapeurs, plus lourdes que l'air, s'enfoncent jusqu'au niveau le plus bas du terrain, se déversant même dans les ouvertures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement supérieur au 5ème.",
        ],
      },
    ],
  },
  [SpellName.COMMUNE]: {
    paragraphs: [
      {
        content: [
          "Vous contactez votre divinité ou un mandataire divin et posez jusqu'à trois questions auxquelles vous pouvez répondre par oui ou par non. Vous devez poser vos questions avant la fin du sort. Vous recevez une réponse correcte pour chaque question.",
          `Les êtres divins ne sont pas nécessairement omniscients, vous pourriez donc recevoir "imprécis" comme réponse si une question concerne des informations qui dépassent les connaissances de la divinité. Dans le cas où une réponse d'un seul mot pourrait être trompeuse ou contraire aux intérêts de la divinité, le DM peut proposer une courte phrase en guise de réponse.`,
          "Si vous lancez le sort deux fois ou plus avant de terminer votre prochain long repos, il y a 25 pour cent de chances cumulatives pour chaque lancement après le premier que vous n'obteniez aucune réponse. Le DM fait ce jet en secret.",
        ],
      },
    ],
  },
  [SpellName.COMMUNE_WITH_NATURE]: {
    paragraphs: [
      {
        content: [
          "Vous ne faites qu'un avec la nature et vous acquérez des connaissances sur le territoire environnant. En extérieur, le sort vous donne des connaissances sur le terrain dans un rayon de 3 miles autour de vous. Dans les grottes et autres environnements souterrains naturels, le rayon est limité à 300 pieds. Le sort ne fonctionne pas là où la nature a été remplacée par des constructions, comme dans les donjons et les villes.",
          "Vous acquérez instantanément des connaissances sur jusqu'à trois faits de votre choix sur l'un des sujets suivants en rapport avec la zone:",
          createUnorderedListDescription([
            "terrain et étendues d'eau",
            "plantes, minéraux, animaux ou peuples répandus",
            "célestes puissants, fées, démons, élémentaux ou morts-vivants",
            "influence d'autres plans d'existence",
            "bâtiments",
          ]),
          "Par exemple, vous pouvez déterminer l'emplacement de puissants morts-vivants dans la zone, l'emplacement des principales sources d'eau potable et l'emplacement de tout élément à proximité villes.",
        ],
      },
    ],
  },
  [SpellName.CONE_OF_COLD]: {
    paragraphs: [
      {
        content: [
          "Une bouffée d'air froid jaillit de vos mains. Chaque créature dans un cône de 60 pieds doit effectuer un jet de sauvegarde de Constitution. Une créature subit 8d8 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Une créature tuée par ce sort devient une statue gelée jusqu'à ce qu'elle dégèle.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
  [SpellName.CONJURE_ELEMENTAL]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un serviteur élémentaire. Choisissez une zone d'air, de terre, de feu ou d'eau qui remplit un cube de 10 pieds à portée. Un élémentaire de niveau de défi 5 ou moins approprié à la zone que vous avez choisie apparaît dans un espace inoccupé à moins de 10 pieds de celui-ci. Par exemple, un élémentaire de feu émerge d'un feu de joie et un élémentaire de terre s'élève du sol. L'élémentaire disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais ne font autrement aucune action.",
          "Si votre concentration est brisée, l'élémentaire ne disparaît pas. Au lieu de cela, vous perdez le contrôle de l'élémentaire, il devient hostile envers vous et vos compagnons, et il peut attaquer. Un élémentaire incontrôlé ne peut pas être renvoyé par vous, et il disparaît 1 heure après que vous l'ayez invoqué. Le DM a les statistiques des créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, le niveau de défi augmente de 1 pour chaque niveau d'emplacement supérieur au 5ème.",
          "<strong>Échantillons d'élémentaires</strong>",
          createDescriptionTable(
            ["CR", "Monstre"],
            [
              ["1/4", "Méphite vapeur"],
              [
                "1/2",
                "Méphite poussière, Méphite glace, Méphite magma, Magmin",
              ],
              ["2", "Azer, Gargouille"],
              [
                "5",
                "Élémentaire d'air, Élémentaire de terre, Élémentaire de feu, Salamandre, Élémentaire d'eau, Xorn",
              ],
              ["6", "Traqueur invisible"],
            ],
          ),
        ],
      },
    ],
  },
  [SpellName.CONJURE_VOLLEY]: {
    paragraphs: [
      {
        content: [
          "Vous tirez une munition non magique avec une arme à distance ou vous lancez une arme non magique en l'air et vous choisissez un point à portée. Des centaines de copies de la munition ou de l'arme tombent en volée d'en haut puis disparaissent. Chaque créature dans un cylindre de 40 pieds de rayon et de 20 pieds de haut centré sur ce point doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 8d8 dégâts en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Le type de dégâts est le même que celui de la munition ou de l'arme.",
        ],
      },
    ],
  },
  [SpellName.CONTACT_OTHER_PLANE]: {
    paragraphs: [
      {
        content: [
          "Vous contactez mentalement un demi-dieu, l'esprit d'un sage mort depuis longtemps ou une autre entité mystérieuse d'un autre plan. Contacter cette intelligence extraplanaire peut mettre à rude épreuve, voire briser votre esprit. Lorsque vous lancez ce sort, effectuez un jet de sauvegarde d'Intelligence DC 15. En cas d'échec, vous subissez 6d6 dégâts psychiques et êtes fou jusqu'à la fin d'un long repos. Tant que vous êtes fou, vous ne pouvez pas agir, ne pouvez pas comprendre ce que disent les autres créatures, ne pouvez pas lire et ne parlez qu'en charabia. Un sort de restauration supérieure lancé sur vous met fin à cet effet.",
          `En cas de sauvegarde réussie, vous pouvez poser jusqu'à cinq questions à l'entité. Vous devez poser vos questions avant la fin du sort. Le DM répond à chaque question par un mot, comme "oui", "non", "peut-être", "jamais", "hors sujet" ou "peu clair" (si l'entité ne connaît pas la réponse à la question). Si une réponse en un seul mot s'avère trompeuse, le DM peut à la place proposer une courte phrase en guise de réponse.`,
        ],
      },
    ],
  },
  [SpellName.CONTAGION]: {
    paragraphs: [
      {
        content: [
          "Votre contact inflige une maladie. Lancez une attaque de sort au corps à corps contre une créature à votre portée. En cas de succès, la cible est empoisonnée.",
          "A la fin de chacun des tours de la cible empoisonnée, la cible doit effectuer un jet de sauvegarde de Constitution. Si la cible réussit trois de ces jets de sauvegarde, elle n'est plus empoisonnée et le sort prend fin. Si la cible échoue trois de ces jets de sauvegarde, la cible n'est plus empoisonnée, mais choisit l'une des maladies ci-dessous. La cible est soumise à la maladie choisie pendant la durée du sort.",
          "Comme ce sort induit une maladie naturelle chez sa cible, tout effet qui supprime une maladie ou améliore les effets d'une maladie s'applique à elle.",
          "<strong>Maladie aveuglante.</strong> La douleur saisit l'esprit de la créature et ses yeux deviennent d'un blanc laiteux. La créature a un désavantage aux tests de Sagesse et aux jets de sauvegarde de Sagesse et est aveuglée.",
          "<strong>Grave fièvre.</strong> Une fièvre rageuse balaie le corps de la créature. La créature a un désavantage aux tests de Force, aux jets de sauvegarde de Force et aux jets d'attaque qui utilisent la Force.",
          "<strong>Pourriture de la chair.</strong> La chair de la créature se décompose. La créature a un désavantage aux tests de Charisme et est vulnérable à tous les dégâts.",
          "<strong>Feu mental.</strong> L'esprit de la créature devient fiévreux. La créature a un désavantage aux tests d'Intelligence et aux jets de sauvegarde d'Intelligence, et la créature se comporte comme si elle était sous les effets du sort de confusion pendant le combat.",
          "<strong>Crise.</strong> La créature est prise de tremblements. La créature a un désavantage aux tests de Dextérité, aux jets de sauvegarde de Dextérité et aux jets d'attaque qui utilisent la Dextérité.",
          "<strong>Destin visqueux.</strong> La créature commence à saigner de manière incontrôlable. La créature a un désavantage aux tests de Constitution et aux jets de sauvegarde de Constitution. De plus, chaque fois que la créature subit des dégâts, elle est étourdie jusqu'à la fin de son prochain tour.",
        ],
      },
    ],
  },
  [SpellName.CREATION]: {
    paragraphs: [
      {
        content: [
          "Vous tirez des volutes de matière d'ombre du Shadowfell pour créer un objet non vivant de matière végétale à portée : des tissus, de la corde, du bois ou quelque chose de similaire. Vous pouvez également utiliser ce sort pour créer des objets minéraux tels que de la pierre, du cristal ou du métal. L'objet créé ne doit pas être plus grand qu'un cube de 5 pieds, et l'objet doit être d'une forme et d'un matériau que vous avez déjà vus.",
          "La durée dépend du matériau de l'objet. Si l'objet est composé de plusieurs matériaux, utilisez la durée la plus courte.",
          createDescriptionTable(
            ["Matériau", "Durée"],
            [
              ["Matière végétale", "1 jour"],
              ["Pierre ou cristal", "12 heures"],
              ["Métaux précieux", "1 heure"],
              ["Gemmes", "10 minutes"],
              ["Adamantine ou mithral", "1 minute"],
            ],
          ),
          "L'utilisation de tout matériau créé par ce sort comme composant matériel d'un autre sort fait échouer ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, le cube augmente de 5 pieds pour chaque niveau d'emplacement au-dessus du 5ème.",
        ],
      },
    ],
  },
  [SpellName.DESTRUCTIVE_WAVE]: {
    paragraphs: [
      {
        content: [
          "Vous frappez le sol, créant une explosion d'énergie divine qui se propage autour de vous. Chaque créature choisie dans un rayon de 30 pieds autour de vous doit réussir un jet de sauvegarde de Constitution, sous peine de subir 5d6 dégâts de foudre, ainsi que 5d6 dégâts radiants ou nécrotiques (au choix), et être mise à terre. Une créature qui réussit son jet de sauvegarde subit la moitié des dégâts et n'est pas mise à terre.",
        ],
      },
    ],
  },
  [SpellName.DISPEL_EVIL_AND_GOOD]: {
    paragraphs: [
      {
        content: [
          "Une énergie chatoyante vous entoure et vous protège des fées, des morts-vivants et des créatures provenant d'au-delà du plan matériel. Pendant la durée du sort, les célestes, les élémentaires, les fées, les démons et les morts-vivants ont un désavantage sur les jets d'attaque contre vous.",
          "Vous pouvez mettre fin au sort plus tôt que prévu en utilisant l'une des fonctions spéciales suivantes.",
          "<strong>Rompre l'enchantement.</strong> En tant qu'action, vous touchez une créature que vous pouvez atteindre qui est charmée, effrayée ou possédée par un céleste, un élémentaire, une fée, un démon ou un mort-vivant. La créature que vous touchez n'est plus charmée, effrayée ou possédée par de telles créatures.",
          "<strong>Renvoi.</strong> En tant qu'action, faites une attaque de sort au corps à corps contre un céleste, un élémentaire, une fée, un démon ou un mort-vivant que vous pouvez atteindre. En cas de succès, vous tentez de renvoyer la créature sur son plan d'origine. La créature doit réussir une Jet de sauvegarde de Charisme ou être renvoyé sur son plan d'origine (s'il n'y est pas déjà). S'ils ne sont pas sur leur plan d'origine, les morts-vivants sont envoyés dans le Shadowfell et les fées sont envoyées dans le Feywild.",
        ],
      },
    ],
  },
  [SpellName.DOMINATE_PERSON]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de séduire un humanoïde que vous pouvez voir à portée. Il doit réussir un jet de sauvegarde de Sagesse ou être charmé par vous pendant la durée du sort. Si vous ou des créatures qui vous sont amies le combattez, il a l'avantage sur le jet de sauvegarde.",
          "Tant que la cible est charmée, vous avez un lien télépathique avec elle tant que vous êtes tous les deux sur le même plan d'existence. Vous pouvez utiliser ce lien télépathique pour donner des ordres à la créature pendant que vous êtes conscient (aucune action requise), auxquels elle fait de son mieux pour obéir. Vous pouvez spécifier une ligne de conduite simple et générale, telle que « Attaquer cette créature », « Courir là-bas » ou « Récupérer cet objet ». Si la créature exécute l'ordre et ne reçoit pas d'autres instructions de votre part, elle se défend et se préserve du mieux qu'elle peut.",
          "Vous pouvez utiliser votre action pour prendre le contrôle total et précis de la cible. Jusqu'à la fin de votre prochain tour, la créature n'entreprend que les actions que vous choisissez et ne fait rien que vous ne lui permettez pas de faire. Pendant ce temps, vous pouvez également faire en sorte que la créature utilise une réaction, mais cela nécessite également que vous utilisiez votre propre réaction.",
          "Chaque fois que la cible subit des dégâts, elle effectue un nouveau jet de sauvegarde de Sagesse contre le sort. Si le jet de sauvegarde réussit, le sort se termine.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6, la durée est concentration, jusqu'à 10 minutes. Lorsque vous utilisez un emplacement de sort de niveau 7, la durée est concentration, jusqu'à 1 heure. Lorsque vous utilisez un emplacement de sort de niveau 8 ou supérieur, la durée est concentration, jusqu'à 8 heures.",
        ],
      },
    ],
  },
  [SpellName.DREAM]: {
    paragraphs: [
      {
        content: [
          "Ce sort façonne les rêves d'une créature. Choisissez une créature que vous connaissez comme cible de ce sort. La cible doit être sur le même plan d'existence que vous. Les créatures qui ne dorment pas, comme les elfes, ne peuvent pas être contactées par ce sort. Vous, ou une créature consentante que vous touchez, entrez dans un état de transe, agissant comme un messager. Pendant la transe, le messager est conscient de son environnement, mais ne peut pas agir ni bouger.",
          "Si la cible est endormie, le messager apparaît dans les rêves de la cible et peut converser avec elle tant qu'elle reste endormie, pendant toute la durée du sort. Le messager peut également façonner l'environnement du rêve, créant des paysages, des objets et d'autres images. Le messager peut sortir de la transe à tout moment, mettant fin à l'effet du sort plus tôt que prévu. La cible se souvient parfaitement du rêve au réveil. Si la cible est éveillée lorsque vous lancez le sort, le messager le sait et peut soit mettre fin à la transe (et au sort) soit attendre que la cible s'endorme, auquel cas le messager se réveille. apparaît dans les rêves de la cible.",
          "Vous pouvez faire apparaître le messager comme monstrueux et terrifiant à la cible. Si vous le faites, le messager peut délivrer un message de dix mots maximum, puis la cible doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, les échos de la monstruosité fantasmatique engendrent un cauchemar qui dure toute la durée du sommeil de la cible et l'empêche de tirer un quelconque bénéfice de ce repos. De plus, lorsque la cible se réveille, elle subit 3d6 dégâts psychiques.",
          "Si vous avez une partie du corps, une mèche de cheveux, une coupure d'ongle ou une partie similaire du corps de la cible, la cible effectue son jet de sauvegarde avec désavantage.",
        ],
      },
    ],
  },
  [SpellName.FLAME_STRIKE]: {
    paragraphs: [
      {
        content: [
          "Une colonne verticale de feu divin descend des cieux à un endroit que vous spécifiez. Chaque créature dans un cylindre de 10 pieds de rayon et de 40 pieds de haut centré sur un point à portée doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 4d6 dégâts de feu et 4d6 dégâts radiants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts de feu ou les dégâts radiants (à votre choix) augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
  [SpellName.GEAS]: {
    paragraphs: [
      {
        content: [
          "Vous donnez un ordre magique à une créature que vous pouvez voir à portée, la forçant à effectuer un service ou à s'abstenir d'une action ou d'une ligne de conduite selon votre choix. Si la créature peut vous comprendre, elle doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Tant que la créature est charmée par vous, elle subit 5d10 dégâts psychiques chaque fois qu'elle agit d'une manière directement contraire à vos instructions, mais pas plus d'une fois par jour. Une créature qui ne peut pas vous comprendre n'est pas affectée par le sort.",
          "Vous pouvez donner n'importe quel ordre de votre choix, à moins qu'il ne s'agisse d'une activité qui entraînerait une mort certaine. Si vous donnez un ordre suicidaire, le sort prend fin.",
          "Vous pouvez mettre fin au sort plus tôt en utilisant une action pour l'annuler. Un sort de suppression de malédiction, de restauration supérieure ou de souhait le met également fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou 8, la durée est de 1 an. Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 9 niveau, le sort dure jusqu'à ce qu'il soit terminé par l'un des sorts mentionnés ci-dessus.",
        ],
      },
    ],
  },
  [SpellName.GREATER_RESTORATION]: {
    paragraphs: [
      {
        content: [
          "Vous imprégnez une créature que vous touchez d'énergie positive pour annuler un effet débilitant. Vous pouvez réduire le niveau d'épuisement de la cible de un, ou mettre fin à l'un des effets suivants sur la cible :",
          createUnorderedListDescription([
            "Un effet qui a charmé ou pétrifié la cible",
            "Une malédiction, y compris l'harmonisation de la cible avec un objet magique maudit",
            "Toute réduction de l'une des valeurs d'attribut de la cible",
            "Un effet réduisant le maximum de points de vie de la cible",
          ]),
        ],
      },
    ],
  },
  [SpellName.HALLOW]: {
    paragraphs: [
      {
        content: [
          "Vous touchez un point et imprégnez une zone autour de lui d'un pouvoir sacré (ou impie). La zone peut avoir un rayon allant jusqu'à 60 pieds, et le sort échoue si le rayon inclut une zone déjà sous l'effet d'un sort de sanctification. La zone affectée est sujette aux effets suivants.",
          "Premièrement, les célestes, les élémentaires, les fées, les démons et les morts-vivants ne peuvent pas entrer dans la zone, et ces créatures ne peuvent pas non plus charmer, effrayer ou posséder les créatures qui s'y trouvent. Toute créature charmée, effrayée ou possédée par une telle créature n'est plus charmée, effrayée ou possédée en entrant dans la zone. Vous pouvez exclure un ou plusieurs de ces types de créatures de cet effet.",
          "Deuxièmement, vous pouvez lier un effet supplémentaire à la zone. Choisissez l'effet dans la liste suivante, ou choisissez un effet proposé par le DM. Certains de ces effets s'appliquent aux créatures de la zone ; vous pouvez désigner si l'effet s'applique à toutes les créatures, aux créatures qui suivent une divinité ou un chef spécifique, ou aux créatures d'un type spécifique, comme les orcs ou les trolls. Lorsqu'une créature qui devrait être affectée entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, elle peut effectuer un jet de sauvegarde de Charisme. En cas de réussite, la créature ignore l'effet supplémentaire jusqu'à ce qu'elle quitte la zone.",
          "<strong>Courage.</strong> Les créatures affectées ne peuvent pas être effrayées tant qu'elles se trouvent dans la zone.",
          "<strong>Ténèbres.</strong> Les ténèbres remplissent la zone. La lumière normale, ainsi que la lumière magique créée par des sorts d'un niveau inférieur à celui de l'emplacement que vous avez utilisé pour lancer ce sort, ne peuvent pas éclairer la zone.",
          "<strong>Lumière du jour.</strong> Une lumière vive remplit la zone. Les ténèbres magiques créées par des sorts d'un niveau inférieur à celui de l'emplacement que vous avez utilisé pour lancer ce sort ne peuvent pas éteindre la lumière.",
          "<strong>Protection énergétique.</strong> Les créatures affectées dans la zone ont une résistance à un type de dégâts de votre choix, à l'exception des dégâts contondants, perforants ou tranchants.",
          "<strong>Vulnérabilité énergétique.</strong> Les créatures affectées dans la zone ont une vulnérabilité à un type de dégâts de votre choix, à l'exception des dégâts contondants, perforants ou tranchants.",
          "<strong>Repos éternel.</strong> Les cadavres enterrés dans la zone ne peuvent pas être transformés en morts-vivants.",
          "<strong>Interférence extradimensionnelle.</strong> Les créatures affectées ne peuvent pas se déplacer ou voyager en utilisant la téléportation ou par des moyens extradimensionnels ou interplanaires.",
          "<strong>Peur.</strong> Les créatures affectées sont effrayées lorsqu'elles se trouvent dans la zone.",
          "<strong>Silence.</strong> Aucun son ne peut émaner de la zone, et aucun son ne peut ",
          "<strong>Langues.</strong> Les créatures affectées peuvent communiquer avec n'importe quelle autre créature de la zone, même si elles ne partagent pas une langue commune.",
        ],
      },
    ],
  },
  [SpellName.HOLD_MONSTER]: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou être paralysée pendant la durée. Ce sort n'a aucun effet sur les morts-vivants. À la fin de chacun de ses tours, la cible peut effectuer un autre jet de sauvegarde de Sagesse. En cas de réussite, le sort se termine sur la cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du niveau 5. Les créatures doivent être à moins de 30 pieds les unes des autres lorsque vous les ciblez.",
        ],
      },
    ],
  },
  [SpellName.INSECT_PLAGUE]: {
    paragraphs: [
      {
        content: [
          "Des essaims de sauterelles mordantes remplissent une sphère de 20 pieds de rayon centrée sur un point que vous choisissez à portée. La sphère s'étend dans les coins. La sphère reste en place pendant toute la durée du sort et sa zone est légèrement obscurcie. La zone de la sphère est un terrain difficile.",
          "Lorsque la zone apparaît, chaque créature qui s'y trouve doit effectuer un jet de sauvegarde de Constitution. Une créature subit 4d10 dégâts perforants en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature doit également effectuer ce jet de sauvegarde lorsqu'elle entre dans la zone du sort pour la première fois au cours d'un tour ou y termine son tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
  [SpellName.LEGEND_LORE]: {
    paragraphs: [
      {
        content: [
          "Nommez ou décrivez une personne, un lieu ou un objet. Le sort vous rappelle un bref résumé des traditions importantes concernant la chose que vous avez nommée. Ces traditions peuvent être constituées de contes actuels, d'histoires oubliées ou même de traditions secrètes qui n'ont jamais été largement connues. Si la chose que vous avez nommée n'a pas d'importance légendaire, vous n'obtenez aucune information. Plus vous avez d'informations sur la chose, plus les informations que vous recevez sont précises et détaillées.",
          `Les informations que vous apprenez sont exactes mais peuvent être formulées dans un langage figuré. Par exemple, si vous avez une mystérieuse hache magique sous la main, le sort peut vous donner cette information : « Malheur au malfaiteur dont la main touche la hache, car même le manche tranche la main des méchants. Seul un véritable Enfant de Pierre, amoureux et bien-aimé de Moradin, peut éveiller les véritables pouvoirs de la hache, et seulement avec le mot sacré Rudnogg sur les lèvres. "`,
        ],
      },
    ],
  },
  [SpellName.MASS_CURE_WOUNDS]: {
    paragraphs: [
      {
        content: [
          "Une vague d'énergie de guérison jaillit d'un point de votre choix à portée. Choisissez jusqu'à six créatures dans une sphère de 30 pieds de rayon centrée sur ce point. Chaque cible récupère des points de vie égaux à 3d8 + votre modificateur de capacité d'incantation. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, les soins augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 5.",
        ],
      },
    ],
  },
  [SpellName.MISLEAD]: {
    paragraphs: [
      {
        content: [
          "Vous devenez invisible en même temps qu'un double illusoire de vous-même apparaît là où vous vous trouvez. Le double dure toute la durée du sort, mais l'invisibilité prend fin si vous attaquez ou lancez un sort.",
          "Vous pouvez utiliser votre action pour déplacer votre double illusoire jusqu'à deux fois votre vitesse et le faire gesticuler, parler et se comporter comme vous le souhaitez.",
          "Vous pouvez voir à travers ses yeux et entendre à travers ses oreilles comme si vous vous trouviez à l'endroit où il se trouve. À chacun de vos tours, en tant qu'action bonus, vous pouvez passer de l'utilisation de ses sens à l'utilisation des vôtres, ou inversement. Pendant que vous utilisez ses sens, vous êtes aveuglé et assourdi par rapport à votre propre environnement.",
        ],
      },
    ],
  },
  [SpellName.MODIFY_MEMORY]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de remodeler les souvenirs d'une autre créature. Une créature que vous pouvez voir doit réussir un jet de sauvegarde de Sagesse. Si vous combattez la créature, elle a l'avantage sur le jet de sauvegarde. En cas d'échec, la cible est charmée par vous pendant la durée du sort. La cible charmée est neutralisée et inconsciente de son environnement, mais elle peut toujours vous entendre. Si elle subit des dégâts ou est ciblée par un autre sort, ce sort prend fin et aucun des souvenirs de la cible n'est modifié.",
          "Pendant que ce charme dure, vous pouvez affecter la mémoire de la cible d'un événement qu'elle a vécu au cours des dernières 24 heures et qui n'a pas duré plus de 10 minutes. Vous pouvez éliminer définitivement tout souvenir de l'événement, permettre à la cible de se souvenir de l'événement avec une clarté parfaite et des détails précis, modifier sa mémoire des détails de l'événement ou créer un souvenir d'un autre événement.",
          "Vous devez parler à la cible pour lui décrire comment ses souvenirs sont affectés, et elle doit être capable de comprendre votre langue pour que les souvenirs modifiés prennent racine. Son esprit comble les lacunes dans les détails de votre description. Si le sort se termine avant que vous ayez fini de décrire les souvenirs modifiés, la mémoire de la créature n'est pas altérée. Sinon, les souvenirs modifiés prennent le dessus lorsque le sort se termine.",
          "Un souvenir modifié n'affecte pas nécessairement le comportement d'une créature, en particulier si le souvenir contredit les inclinations naturelles, l'alignement ou les croyances de la créature. Un souvenir modifié illogique, comme l'implantation d'un souvenir de combien la créature a aimé s'arroser d'acide, est rejeté, peut-être comme un mauvais rêve. Le DM pourrait considérer qu'un souvenir modifié est trop absurde pour affecter une créature de manière significative.",
          "Un sort de suppression de malédiction ou de restauration supérieure lancé sur la cible restaure la véritable mémoire de la créature.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, vous pouvez modifier les souvenirs de la cible d'un événement qui a eu lieu il y a 7 jours maximum (niveau 6), 30 jours (niveau 7), 1 an (niveau 8) ou n'importe quel moment dans le passé de la créature (niveau 9).",
        ],
      },
    ],
  },
  [SpellName.PASSWALL]: {
    paragraphs: [
      {
        content: [
          "Un passage apparaît à un endroit de votre choix que vous pouvez voir sur une surface en bois, en plâtre ou en pierre (comme un mur, un plafond ou un sol) à portée, et dure toute la durée du sort. Vous choisissez les dimensions de l'ouverture : jusqu'à 1,50 m de large, 2,40 m de haut et 6 m de profondeur. Le passage ne crée aucune instabilité dans une structure qui l'entoure.",
          "Lorsque l'ouverture disparaît, toutes les créatures ou objets encore présents dans le passage créé par le sort sont éjectés en toute sécurité vers un espace inoccupé le plus proche de la surface sur laquelle vous avez lancé le sort.",
        ],
      },
    ],
  },
  [SpellName.PLANAR_BINDING]: {
    paragraphs: [
      {
        content: [
          "Avec ce sort, vous tentez de lier un céleste, un élémentaire, une fée ou un démon à votre service. La créature doit être à portée pendant toute la durée du sort. (En général, la créature est d'abord invoquée au centre d'un cercle magique inversé afin de la maintenir piégée pendant que ce sort est lancé.) À la fin du lancement, la cible doit faire un jet de sauvegarde de Charisme. En cas d'échec, elle est liée à vous servir pendant toute la durée du sort. Si la créature a été invoquée ou créée par un autre sort, la durée de ce sort est prolongée pour correspondre à la durée de ce sort.",
          "Une créature liée doit suivre vos instructions au mieux de ses capacités. Vous pouvez ordonner à la créature de vous accompagner dans une aventure, de garder un lieu ou de délivrer un message. La créature obéit à la lettre de vos instructions, mais si elle vous est hostile, elle s'efforce de déformer vos paroles pour atteindre ses propres objectifs. Si la créature exécute complètement vos instructions avant la fin du sort, elle se rend chez vous pour vous signaler ce fait si vous êtes sur le même plan que lui. existence. Si vous êtes sur un autre plan d'existence, il retourne à l'endroit où vous l'avez lié et y reste jusqu'à la fin du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort d'un niveau supérieur, la durée augmente à 10 jours avec un emplacement de niveau 6, à 30 jours avec un emplacement de niveau 7, à 180 jours avec un emplacement de niveau 8 et à un an et un jour avec un emplacement de sort de niveau 9.",
        ],
      },
    ],
  },
  [SpellName.RAISE_DEAD]: {
    paragraphs: [
      {
        content: [
          "Vous redonnez la vie à une créature morte que vous touchez, à condition qu'elle ne soit pas morte depuis plus de 10 jours. Si l'âme de la créature est à la fois désireuse et libre de rejoindre le corps, la créature revient à la vie avec 1 point de vie.",
          "Ce sort neutralise également tous les poisons et guérit les maladies non magiques qui affectaient la créature au moment de sa mort. Ce sort ne supprime cependant pas les maladies magiques, les malédictions ou les effets similaires ; si ceux-ci ne sont pas d'abord supprimés avant de lancer le sort, ils prennent effet lorsque la créature revient à la vie. Le sort ne peut pas ramener à la vie une créature morte-vivante.",
          "Ce sort ferme toutes les blessures mortelles, mais il ne restaure pas les parties du corps manquantes. Si la créature manque de parties du corps ou d'organes essentiels à sa survie (sa tête, par exemple), le sort échoue automatiquement.",
          "Revenir d'entre les morts est une épreuve. La cible subit une pénalité de -4 à tous les jets d'attaque, de sauvegarde et d'aptitudee. Chaque fois que la cible termine un long repos, la pénalité est réduit de 1 jusqu'à ce qu'il disparaisse.",
        ],
      },
    ],
  },
  [SpellName.RARYS_TELEPATHIC_BOND]: {
    paragraphs: [
      {
        content: [
          "Vous créez un lien télépathique entre huit créatures consentantes de votre choix à portée, reliant psychiquement chaque créature à toutes les autres pendant la durée du sort. Les créatures avec des scores d'intelligence de 2 ou moins ne sont pas affectées par ce sort.",
          "Jusqu'à la fin du sort, les cibles peuvent communiquer par télépathie grâce au lien, qu'elles aient ou non une langue commune. La communication est possible sur n'importe quelle distance, bien qu'elle ne puisse pas s'étendre à d'autres plans d'existence.",
        ],
      },
    ],
  },
  [SpellName.REINCARNATE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez un humanoïde mort ou un morceau d'humanoïde mort. À condition que la créature ne soit pas morte depuis plus de 10 jours, le sort lui forme un nouveau corps adulte et appelle ensuite l'âme à entrer dans ce corps. Si l'âme de la cible n'est pas libre ou disposée à le faire, le sort échoue.",
          "La magie façonne un nouveau corps pour la créature, ce qui entraîne probablement un changement de race de la créature. Le DM lance un d100 et consulte la table suivante pour déterminer la forme que prend la créature lorsqu'elle revient à la vie, ou le DM choisit une forme.",
          createDescriptionTable(
            ["d100", "Espèce"],
            [
              [
                "01-04",
                "05-13",
                "14-21",
                "22-25",
                "26-34",
                "35-42",
                "43-46",
                "47-52",
                "53-56",
                "57-60",
                "61-68",
                "69-76",
                "77-96",
                "97-100",
              ],

              [
                "Sang-dragon",
                "Nain, colline",
                "Nain, montagne",
                "Elfe, sombre",
                "Elfe, haut",
                "Elfe, bois",
                "Gnome, forêt",
                "Gnome, rocher",
                "Demi-elfe",
                "Demi-orque",
                "Halfling, pied-léger",
                "Halfling, robuste",
                "Humain",
                "Tieffling",
              ],
            ],
          ),
          "La créature réincarnée se souvient de sa vie antérieure et ses expériences. Il conserve les capacités qu'il avait dans sa forme originale, sauf qu'il échange sa race d'origine contre la nouvelle et change ses traits raciaux en conséquence.",
        ],
      },
    ],
  },
  [SpellName.SCRYING]: {
    paragraphs: [
      {
        content: [
          "Vous pouvez voir et entendre une créature particulière que vous choisissez et qui se trouve sur le même plan d'existence que vous. La cible doit effectuer un jet de sauvegarde de Sagesse, qui est modifié par votre connaissance de la cible et le type de connexion physique que vous avez avec elle. Si une cible sait que vous lancez ce sort, elle peut échouer volontairement au jet de sauvegarde si elle veut être observée.",
          createDescriptionTable(
            ["Connaissance", "Modificateur de sauvegarde"],
            [
              ["De seconde main (vous avez entendu parler de la cible)", "+5"],
              ["De première main (vous avez rencontré la cible)", "0"],
              ["Familier (vous connaissez bien la cible)", "-5"],
            ],
          ),
          createDescriptionTable(
            ["Connection", "Modificateur de sauvegarde"],
            [
              ["Ressemblance ou image", "-2"],
              ["Possession ou vêtement", "-4"],
              [
                "Partie du corps, mèche de cheveux, morceau d'ongle ou similaire",
                "-10",
              ],
            ],
          ),
          "En cas de sauvegarde réussie, la cible n'est pas affectée et vous ne pouvez plus utiliser ce sort contre elle pendant 24 heures.",
          "En cas d'échec, le sort crée un capteur invisible à l'intérieur 10 pieds de la cible. Vous pouvez voir et entendre à travers le capteur comme si vous y étiez. Le capteur se déplace avec la cible, restant à 10 pieds de celle-ci pendant toute la durée du sort. Une créature qui peut voir des objets invisibles voit le capteur comme un orbe lumineux de la taille de votre poing.",
          "Au lieu de cibler une créature, vous pouvez choisir un endroit que vous avez déjà vu comme cible de ce sort. Lorsque vous le faites, le capteur apparaît à cet endroit et ne bouge pas.",
        ],
      },
    ],
  },
  [SpellName.SEEMING]: {
    paragraphs: [
      {
        content: [
          "Ce sort vous permet de changer l'apparence de n'importe quel nombre de créatures que vous pouvez voir à portée. Vous donnez à chaque cible que vous choisissez une nouvelle apparence illusoire. Une cible non consentante peut faire un jet de sauvegarde de Charisme, et si elle réussit, elle n'est pas affectée par ce sort.",
          "Le sort dissimule l'apparence physique ainsi que les vêtements, l'armure, les armes et l'équipement. Vous pouvez faire en sorte que chaque créature paraisse plus petite ou plus grande de 1 pied et qu'elle paraisse mince, grosse ou entre les deux. Vous ne pouvez pas changer le type de corps d'une cible, vous devez donc choisir une forme qui a la même disposition de base des membres. Sinon, l'étendue de l'illusion dépend de vous. Le sort dure toute la durée, à moins que vous n'utilisiez votre action pour le dissiper plus tôt.",
          "Les changements apportés par ce sort ne résistent pas à une inspection physique. Par exemple, si vous utilisez ce sort pour ajouter un chapeau à la tenue d'une créature, les objets passent à travers le chapeau et quiconque le touche ne ressentira rien ou sentira la tête et les cheveux de la créature. Si vous utilisez ce sort pour Si vous paraissez plus mince que vous ne l'êtes, la main de quelqu'un qui vous toucherait vous heurterait alors qu'elle semble encore en l'air.",
          "Une créature peut utiliser son action pour inspecter une cible et faire un jet d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si elle réussit, elle se rend compte que la cible est déguisée.",
        ],
      },
    ],
  },
  [SpellName.SWIFT_QUIVER]: {
    paragraphs: [
      {
        content: [
          "Vous transmutez votre carquois pour qu'il produise une réserve infinie de munitions non magiques, qui semblent sauter dans votre main lorsque vous les attrapez.",
          "À chacun de vos tours jusqu'à la fin du sort, vous pouvez utiliser une action bonus pour effectuer deux attaques avec une arme qui utilise des munitions du carquois. Chaque fois que vous effectuez une telle attaque à distance, votre carquois remplace magiquement la munition que vous avez utilisée par une munition non magique similaire. Toutes les munitions créées par ce sort se désintègrent lorsque le sort se termine. Si le carquois quitte votre possession, le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.TELEKINESIS]: {
    paragraphs: [
      {
        content: [
          "Vous obtenez la capacité de déplacer ou de manipuler des créatures ou des objets par la pensée. Lorsque vous lancez le sort, et comme action à chaque round pendant sa durée, vous pouvez exercer votre volonté sur une créature ou un objet que vous pouvez voir à portée, provoquant l'effet approprié ci-dessous. Vous pouvez affecter la même cible tour après tour, ou en choisir une nouvelle à tout moment. Si vous changez de cible, la cible précédente n'est plus affectée par le sort.",
          "<strong>Créature.</strong> Vous pouvez essayer de déplacer une créature de taille Géante ou plus petite. Effectuez un test d'attribut avec votre capacité de lancement de sorts contesté par le test de Force de la créature. Si vous remportez le concours, vous déplacez la créature jusqu'à 30 pieds dans n'importe quelle direction, y compris vers le haut mais pas au-delà de la portée de ce sort. Jusqu'à la fin de votre prochain tour, la créature est retenue par votre emprise télékinétique. Une créature soulevée vers le haut est suspendue dans les airs.",
          "Lors des tours suivants, vous pouvez utiliser votre action pour tenter de maintenir votre emprise télékinétique sur la créature en répétant le concours.",
          "<strong>Objet.</strong> Vous pouvez essayer de déplacer un objet qui pèse jusqu'à 1 000 livres. Si l'objet n'est pas porté ou transporté, vous le déplacez automatiquement jusqu'à 30 pieds dans n'importe quelle direction, mais pas au-delà de la portée de ce sort.",
          "Si l'objet est porté ou transporté par une créature, vous devez faire un test d'attribut avec votre capacité d'incantation contestée par le test de Force de cette créature. Si vous réussissez, vous éloignez l'objet de cette créature et pouvez le déplacer jusqu'à 30 pieds dans n'importe quelle direction, mais pas au-delà de la portée de ce sort.",
          "Vous pouvez exercer un contrôle précis sur les objets avec votre prise télékinétique, comme manipuler un outil simple, ouvrir une porte ou un conteneur, ranger ou récupérer un objet d'un conteneur ouvert, ou verser le contenu d'une fiole.",
        ],
      },
    ],
  },
  [SpellName.TELEPORTATION_CIRCLE]: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez le sort, vous dessinez un cercle de 10 pieds de diamètre sur le sol, inscrit avec des sceaux qui relient votre emplacement à un cercle de téléportation permanent de votre choix dont vous connaissez la séquence de sceaux et qui se trouve sur le même plan d'existence que vous. Un portail scintillant s'ouvre dans le cercle que vous avez dessiné et reste ouvert jusqu'à la fin de votre prochain tour. Toute créature qui entre dans le portail apparaît instantanément à moins de 5 pieds du cercle de destination ou dans l'espace inoccupé le plus proche si cet espace est occupé.",
          "De nombreux temples, guildes et autres lieux importants ont des cercles de téléportation permanents inscrits quelque part dans leurs limites. Chacun de ces cercles comprend une séquence de sceaux unique - une chaîne de runes magiques disposées selon un motif particulier. Lorsque vous obtenez pour la première fois la capacité de lancer ce sort, vous apprenez les séquences de sceaux pour deux destinations sur le plan matériel, déterminées par le DM. Vous pouvez apprendre des séquences de sceaux supplémentaires au cours de vos aventures. Vous pouvez mémoriser une nouvelle séquence de sceaux après l'avoir étudiée pendant 1 minute.",
          "Vous pouvez créer un cercle de téléportation permanent en lançant ce sort au même endroit tous les jours pendant un an. Vous n'avez pas besoin d'utiliser le cercle pour vous téléporter lorsque vous lancez le sort de cette manière.",
        ],
      },
    ],
  },
  [SpellName.TREE_STRIDE]: {
    paragraphs: [
      {
        content: [
          "Vous obtenez la capacité d'entrer dans un arbre et de vous déplacer de l'intérieur vers un autre arbre du même type dans un rayon de 500 pieds. Les deux arbres doivent être vivants et au moins de la même taille que vous. Vous devez utiliser 5 pieds de mouvement pour entrer dans un arbre. Vous connaissez instantanément l'emplacement de tous les autres arbres du même type dans un rayon de 500 pieds et, dans le cadre du mouvement utilisé pour entrer dans l'arbre, vous pouvez soit passer dans l'un de ces arbres, soit sortir de l'arbre dans lequel vous vous trouvez. Vous apparaissez à l'endroit de votre choix dans un rayon de 5 pieds de l'arbre de destination, en utilisant 5 pieds de mouvement supplémentaire. Si vous n'avez plus de mouvement, vous apparaissez dans un rayon de 5 pieds de l'arbre dans lequel vous êtes entré.",
          "Vous pouvez utiliser cette capacité de transport une fois par tour pendant toute la durée. Vous devez terminer chaque tour à l'extérieur d'un arbre.",
        ],
      },
    ],
  },
  [SpellName.WALL_OF_FORCE]: {
    paragraphs: [
      {
        content: [
          "Un mur de force invisible apparaît à un point que vous choisissez dans la portée. Le mur apparaît dans n'importe quelle orientation que vous choisissez, comme une barrière horizontale ou verticale ou à un angle. Il peut flotter librement ou reposer sur une surface solide. Vous pouvez le former en un dôme hémisphérique ou une sphère avec un rayon allant jusqu'à 10 pieds, ou vous pouvez façonner une surface plane composée de dix panneaux de 10 pieds sur 10 pieds. Chaque panneau doit être contigu à un autre panneau. Quelle que soit sa forme, le mur a une épaisseur de 1/4 de pouce. Il dure toute la durée. Si le mur traverse l'espace d'une créature lorsqu'il apparaît, la créature est poussée d'un côté du mur (votre choix de quel côté).",
          "Rien ne peut physiquement traverser le mur. Il est immunisé contre tous les dégâts et ne peut pas être dissipé par la magie de dissipation. Un sort de désintégration détruit cependant le mur instantanément. Le mur s'étend également dans le plan éthéré, bloquant le voyage éthéré à travers le mur.",
        ],
      },
    ],
  },
  [SpellName.WALL_OF_STONE]: {
    paragraphs: [
      {
        content: [
          "Un mur non magique de pierre solide apparaît à un point que vous choisissez dans la portée. Le mur a une épaisseur de 6 pouces et est composé de dix panneaux de 10 pieds sur 10 pieds. Chaque panneau doit être contigu à au moins un autre panneau. Alternativement, vous pouvez créer des panneaux de 10 pieds sur 20 pieds qui ne font que 3 pouces d'épaisseur.",
          "Si le mur traverse l'espace d'une créature lorsqu'il apparaît, la créature est poussée d'un côté du mur (votre choix). Si une créature est entourée de tous côtés par le mur (ou le mur et une autre surface solide), cette créature peut faire un jet de sauvegarde de Dextérité. En cas de réussite, elle peut utiliser sa réaction pour se déplacer jusqu'à sa vitesse afin de ne plus être enfermée par le mur.",
          "Le mur peut avoir la forme que vous désirez, bien qu'il ne puisse pas occuper le même espace qu'une créature ou un objet. Le mur n'a pas besoin d'être vertical ou de reposer sur une fondation solide. Il doit cependant fusionner avec la pierre existante et être solidement soutenu par elle. Ainsi, vous peut utiliser ce sort pour combler un gouffre ou créer une rampe.",
          "Si vous créez une portée supérieure à 20 pieds de longueur, vous devez réduire de moitié la taille de chaque panneau pour créer des supports. Vous pouvez façonner grossièrement le mur pour créer des créneaux, des remparts, etc.",
          "Le mur est un objet en pierre qui peut être endommagé et donc percé. Chaque panneau a une AC de 15 et 30 points de vie par pouce d'épaisseur. Réduire un panneau à 0 point de vie le détruit et peut provoquer l'effondrement des panneaux connectés à la discrétion du DM.",
          "Si vous maintenez votre concentration sur ce sort pendant toute sa durée, le mur devient permanent et ne peut pas être dissipé. Sinon, le mur disparaît lorsque le sort se termine.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
