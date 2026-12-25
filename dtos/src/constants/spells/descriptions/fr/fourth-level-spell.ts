import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const FOURTH_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ARCANE_EYE]: {
    paragraphs: [
      {
        content: [
          "Un mur de vent fort s'élève du sol à un point que vous choisissez dans la portée. Vous pouvez construire un mur jusqu'à 50 pieds de long, 15 pieds de haut et 1 pied d'épaisseur. Vous pouvez façonner le mur comme vous le souhaitez tant qu'il forme un chemin continu le long du sol. Le mur dure pendant toute la durée.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Force. Une créature subit 3d8 dégâts contondants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le vent fort maintient le brouillard, la fumée et les autres gaz à distance. Les créatures ou objets volants de petite taille ou plus petits ne peuvent pas traverser le mur. Les matériaux légers et en vrac apportés dans le mur volent vers le haut. Les flèches, les carreaux et autres projectiles ordinaires lancés sur des cibles derrière le mur sont déviés vers le haut et ratent automatiquement leur cible. (Les rochers lancés par des géants ou des engins de siège, et les projectiles similaires, ne sont pas affectés.) Les créatures sous forme gazeuse ne peuvent pas le traverser.",
        ],
      },
    ],
  },
  [SpellName.AURA_OF_LIFE]: {
    paragraphs: [
      {
        content: [
          "Une énergie vitale émane de vous dans une aura d'un rayon de 30 pieds. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Chaque créature non hostile dans l'aura (y compris vous) a une résistance aux dégâts nécrotiques, et son maximum de points de vie ne peut pas être réduit. De plus, une créature vivante non hostile récupère 1 point de vie lorsqu'elle commence son tour dans l'aura avec 0 point de vie.",
        ],
      },
    ],
  },
  [SpellName.AURA_OF_PURITY]: {
    paragraphs: [
      {
        content: [
          "Une énergie purificatrice émane de vous dans une aura d'un rayon de 30 pieds. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Chaque créature non hostile dans l'aura (y compris vous) ne peut pas être malade, a une résistance aux dégâts de poison et a un avantage aux jets de sauvegarde contre les effets qui provoquent l'une des conditions suivantes : aveuglement, charme, assourdissement, effroi, paralysie, empoisonnement et étourdissement.",
        ],
      },
    ],
  },
  [SpellName.BANISHMENT]: {
    paragraphs: [
      {
        content: [
          "Vous tentez d'envoyer une créature que vous pouvez voir à portée vers un autre plan d'existence. La cible doit réussir un jet de sauvegarde de Charisme ou être bannie.",
          "Si la cible est native du plan d'existence sur lequel vous vous trouvez, vous la bannissez vers un demi-plan inoffensif. Pendant qu'elle y est, la cible est neutralisée. La cible y reste jusqu'à la fin du sort, après quoi elle réapparaît dans l'espace qu'elle a quitté ou dans l'espace inoccupé le plus proche si cet espace est occupé.",
          "Si la cible est native d'un plan d'existence différent de celui sur lequel vous vous trouvez, la cible est bannie avec un léger bruit sec, retournant sur son plan d'origine. Si le sort se termine avant qu'une minute ne se soit écoulée, la cible réapparaît dans l'espace qu'elle a quitté ou dans l'espace inoccupé le plus proche si cet espace est occupé. Sinon, la cible ne revient pas.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement supérieur 4ème.",
        ],
      },
    ],
  },
  [SpellName.BLIGHT]: {
    paragraphs: [
      {
        content: [
          "L'énergie nécromantique se répand sur une créature de votre choix que vous pouvez voir à portée, lui drainant humidité et vitalité. La cible doit réussir un jet de sauvegarde de Constitution. La cible subit 8d8 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "Si vous ciblez une créature végétale ou une plante magique, elle effectue le jet de sauvegarde avec désavantage, et le sort lui inflige le maximum de dégâts.",
          "Si vous ciblez une plante non magique qui n'est pas une créature, comme un arbre ou un arbuste, elle ne fait pas de jet de sauvegarde ; elle se fane et meurt simplement.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
  [SpellName.COMPULSION]: {
    paragraphs: [
      {
        content: [
          "Les créatures de votre choix que vous pouvez voir à portée et qui peuvent vous entendre doivent effectuer un jet de sauvegarde de Sagesse. Une cible réussit automatiquement ce jet de sauvegarde si elle ne peut pas être charmée. En cas d'échec, une cible est affectée par ce sort. Jusqu'à la fin du sort, vous pouvez utiliser une action bonus à chacun de vos tours pour désigner une direction horizontale par rapport à vous.",
          "Chaque cible affectée doit utiliser autant de son mouvement que possible pour se déplacer dans cette direction lors de son prochain tour. Elle peut effectuer son action avant de se déplacer. Après s'être déplacée de cette manière, elle peut effectuer un autre jet de sauvegarde de Sagesse pour tenter de mettre fin à l'effet.",
          "Une cible n'est pas obligée de se déplacer dans un danger manifestement mortel, comme un feu ou une fosse, mais elle provoquera des attaques d'opportunité pour se déplacer dans la direction désignée.",
        ],
      },
    ],
  },
  [SpellName.CONFUSION]: {
    paragraphs: [
      {
        content: [
          "Ce sort agresse et déforme l'esprit des créatures, engendrant des illusions et provoquant des actions incontrôlées. Chaque créature dans une sphère de 10 pieds de rayon centrée sur un point que vous choisissez à portée doit réussir un jet de sauvegarde de Sagesse lorsque vous lancez ce sort ou être affectée par celui-ci.",
          "Une cible affectée ne peut pas prendre de réactions et doit lancer un d10 au début de chacun de ses tours pour déterminer son comportement pour ce tour.",
          createDescriptionTable(
            ["d10", "Comportement"],
            [
              [
                "1",
                "La créature utilise tous ses mouvements pour se déplacer dans une direction aléatoire. Pour déterminer la direction, lancez un d8 et attribuez une direction à chaque face du dé. La créature n'effectue aucune action ce tour-ci.",
              ],
              [
                "2-6",
                "La créature ne bouge pas et n'effectue aucune action ce tour-ci.",
              ],
              [
                "7-8",
                "La créature utilise son action pour effectuer une attaque au corps à corps contre une créature déterminée aléatoirement à sa portée. Si aucune créature n'est à sa portée, la créature ne fait rien ce tour-ci.",
              ],
              ["9-10", "La créature peut agir et se déplacer normalement."],
            ],
          ),
          "À la fin de chacun de ses tours, une cible affectée peut effectuer un jet de sauvegarde de Sagesse. Si elle réussit, cet effet prend fin pour cette cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, le rayon de la sphère augmente de 5 pieds pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
  [SpellName.CONJURE_MINOR_ELEMENTALS]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des élémentaires qui apparaissent dans des espaces inoccupés que vous pouvez voir à portée. Vous choisissez l'une des options suivantes pour ce qui apparaît :",
          createUnorderedListDescription([
            "Un élémentaire de niveau de défi 2 ou moins",
            "Deux élémentaires de niveau de défi 1 ou moins",
            "Quatre élémentaires de niveau de défi 1/2 ou moins",
            "Huit élémentaires de niveau de défi 1/4 ou moins",
          ]),
          "Un élémentaire invoqué par ce sort disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais sinon, elles n'entreprennent aucune action. Le DM a le statistiques des créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant certains emplacements de sorts de niveau supérieur, vous choisissez l'une des options d'invocation ci-dessus, et davantage de créatures apparaissent : deux fois plus avec un emplacement de niveau 6 et trois fois plus avec un emplacement de niveau 8.",
          "<strong>Échantillons d'élémentaires</strong>",
          createDescriptionTable(
            ["CR", "Monstre"],
            [
              ["1/4", "Méphite de vapeur"],
              [
                "1/2",
                "Méphite de poussière, Méphite de glace, Méphite de magma, Magmin",
              ],
              ["2", "Azer, Gargouille"],
            ],
          ),
        ],
      },
    ],
  },
  [SpellName.CONJURE_WOODLAND_BEINGS]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des créatures féeriques qui apparaissent dans des espaces inoccupés que vous pouvez voir à portée. Choisissez l'une des options suivantes pour ce qui apparaît :",
          createUnorderedListDescription([
            "Une créature féerique de niveau de défi 2 ou moins",
            "Deux créatures féeriques de niveau de défi 1 ou moins",
            "Quatre créatures féeriques de niveau de défi 1/2 ou moins",
            "Huit créatures féeriques de niveau de défi 1/4 ou moins",
          ]),
          "Un élémentaire invoqué par ce sort disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais ne font autrement aucune action. Le DM a les statistiques des créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant certains emplacements de sorts de niveau supérieur, vous choisissez l'une des options d'invocation ci-dessus, et davantage de créatures apparaissent : deux fois plus avec un emplacement de niveau 6 et trois fois plus avec un emplacement de niveau 8.",
          "<strong>Échantillons de créatures</strong>",
          createDescriptionTable(
            ["CR", "Créature"],
            [
              ["1/4", "Chien clignotant, Sprite"],
              ["1/2", "Satyre"],
              ["1", "Dryade"],
              ["2", "Sorcière des mers"],
            ],
          ),
        ],
      },
    ],
  },
  [SpellName.CONTROL_WATER]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, vous contrôlez toute eau stagnante dans une zone que vous choisissez qui est un cube de 100 pieds de côté maximum. Vous pouvez choisir l'un des effets suivants lorsque vous lancez ce sort. En tant qu'action à votre tour, vous pouvez répéter le même effet ou en choisir un différent.",
          "<strong>Inondation.</strong> Vous faites monter le niveau d'eau de toutes les eaux stagnantes de la zone jusqu'à 20 pieds. Si la zone comprend un rivage, l'eau de l'inondation se déverse sur la terre ferme.",
          "Si vous choisissez une zone dans une grande étendue d'eau, vous créez à la place une vague de 20 pieds de haut qui se déplace d'un côté de la zone à l'autre puis s'écrase. Tous les véhicules de taille énorme ou plus petits sur le chemin de la vague sont emportés avec elle de l'autre côté. Tous les véhicules de taille énorme ou plus petits touchés par la vague ont 25 pour cent de chances de chavirer.",
          "Le niveau de l'eau reste élevé jusqu'à la fin du sort ou jusqu'à ce que vous choisissiez un effet différent. Si cet effet a produit une vague, la vague se répète au début de votre prochain sort. tourner tant que dure l'effet d'inondation.",
          "<strong>Eau séparée.</strong> Vous faites en sorte que l'eau de la zone se sépare et crée une tranchée. La tranchée s'étend sur toute la zone du sort, et l'eau séparée forme un mur de chaque côté. La tranchée reste en place jusqu'à la fin du sort ou jusqu'à ce que vous choisissiez un effet différent. L'eau remplit ensuite lentement la tranchée au cours du tour suivant jusqu'à ce que le niveau d'eau normal soit rétabli.",
          "<strong>Redirect Flow.</strong> Vous faites en sorte que l'eau qui coule dans la zone se déplace dans la direction que vous choisissez, même si l'eau doit s'écouler par-dessus des obstacles, sur des murs ou dans d'autres directions improbables. L'eau de la zone se déplace selon vos instructions, mais une fois qu'elle dépasse la zone du sort, elle reprend son écoulement en fonction des conditions du terrain. L'eau continue de se déplacer dans la direction que vous avez choisie jusqu'à la fin du sort ou jusqu'à ce que vous choisissiez un effet différent.",
          "<strong>Whirlpool.</strong> Cet effet nécessite une étendue d'eau d'au moins 50 pieds carrés et 25 pieds de profondeur. Vous faites en sorte qu'un tourbillon se forme au centre de la zone. Le tourbillon forme un vortex de 1,50 m de large à la base, jusqu'à 15 m de large au sommet et 7,50 m de haut. Toute créature ou objet dans l'eau et à moins de 7,50 m du vortex est attiré de 3 m vers lui. Une créature peut s'éloigner du vortex en faisant un jet de Force (Athlétisme) contre le DC de sauvegarde de votre sort.",
          "Lorsqu'une créature entre dans le vortex pour la première fois au cours d'un tour ou commence son tour là-bas, elle doit faire un jet de sauvegarde de Force. En cas d'échec, la créature subit 2d8 dégâts contondants et est prise dans le vortex jusqu'à la fin du sort. En cas de réussite, la créature subit la moitié des dégâts et n'est pas prise dans le vortex. Une créature prise dans le vortex peut utiliser son action pour essayer de s'éloigner du vortex comme décrit ci-dessus, mais elle a un désavantage sur le test de Force (Athlétisme) pour le faire.",
          "La première fois à chaque tour où un objet entre dans le vortex, l'objet subit 2d8 dégâts contondants ; ces dégâts se produisent à chaque tour où il reste dans le vortex.",
        ],
      },
    ],
  },
  [SpellName.DEATH_WARD]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature et lui accordez une certaine protection contre la mort.",
          "La première fois que la cible tomberait à 0 point de vie à la suite de dégâts subis, la cible tombe à 1 point de vie et le sort prend fin.",
          "Si le sort est toujours en vigueur lorsque la cible est soumise à un effet qui la tuerait instantanément sans lui infliger de dégâts, cet effet est annulé contre la cible et le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.DIMENSION_DOOR]: {
    paragraphs: [
      {
        content: [
          "Vous vous téléportez de votre position actuelle vers n'importe quel autre endroit à portée. Vous arrivez exactement à l'endroit souhaité. Il peut s'agir d'un endroit que vous pouvez voir, que vous pouvez visualiser ou que vous pouvez décrire en indiquant la distance et la direction, comme « 200 pieds tout droit vers le bas » ou « vers le haut vers le nord-ouest à un angle de 45 degrés, 300 pieds ».",
          "Vous pouvez emporter des objets tant que leur poids ne dépasse pas ce que vous pouvez porter. Vous pouvez également amener une créature consentante de votre taille ou plus petite qui porte du matériel jusqu'à sa capacité de charge. La créature doit être à 5 pieds de vous lorsque vous lancez ce sort.",
          "Si vous arrivez dans un endroit déjà occupé par un objet ou une créature, vous et toute créature voyageant avec vous subissez chacun 4d6 dégâts de force, et le sort échoue à vous téléporter.",
        ],
      },
    ],
  },
  [SpellName.DIVINATION]: {
    paragraphs: [
      {
        content: [
          "Votre magie et une offrande vous mettent en contact avec un dieu ou ses serviteurs. Vous posez une question unique concernant un objectif, un événement ou une activité spécifique qui doit se produire dans les 7 jours. Le DM vous offre une réponse honnête. La réponse peut être une courte phrase, une rime cryptique ou un présage.",
          "Le sort ne prend pas en compte les circonstances possibles qui pourraient changer le résultat, comme le lancement de sorts supplémentaires ou la perte ou le gain d'un compagnon.",
          "Si vous lancez le sort deux fois ou plus avant de terminer votre prochain long repos, il y a 25% de chances cumulatives pour chaque lancement après le premier que vous obteniez une lecture aléatoire. Le DM fait ce jet en secret.",
        ],
      },
    ],
  },
  [SpellName.DOMINATE_BEAST]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de séduire une bête que vous pouvez voir à portée. Elle doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Si vous ou des créatures qui vous sont amies la combattez, elle a l'avantage au jet de sauvegarde.",
          `Le sort ne prend pas en compte les circonstances possibles qui pourraient changer le résultat, comme le lancement de sorts supplémentaires ou la perte ou le gain d'un compagnon.`,
          "Vous pouvez utiliser votre action pour prendre le contrôle total et précis de la cible. Jusqu'à la fin de votre prochain tour, la créature n'entreprend que les actions que vous choisissez et ne fait rien que vous ne lui permettez pas de faire. Pendant ce temps, vous pouvez également faire en sorte que la créature utilise une réaction, mais cela nécessite également que vous utilisiez votre propre réaction.",
          "Chaque fois que la cible subit des dégâts, elle effectue un nouveau jet de sauvegarde de Sagesse contre le sort. Si le jet de sauvegarde réussit, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort avec un emplacement de sort de niveau 5, la durée est concentration, jusqu'à 10 minutes. Lorsque vous utilisez un emplacement de sort de niveau 6, la durée est concentration, jusqu'à 1 heure. Lorsque vous utilisez un emplacement de sort de niveau 7 ou supérieur, la durée est concentration, jusqu'à 8 heures.",
        ],
      },
    ],
  },
  [SpellName.EVARDS_BLACK_TENTACLES]: {
    paragraphs: [
      {
        content: [
          "Des tentacules d'ébène se tortillant remplissent une zone de 20 pieds sur le sol que vous pouvez voir à portée. Pendant la durée du sort, ces tentacules transforment le sol de la zone en terrain difficile.",
          "Lorsqu'une créature entre dans la zone affectée pour la première fois au cours d'un tour ou commence son tour là-bas, la créature doit réussir un jet de sauvegarde de Dextérité ou subir 3d6 dégâts contondants et être entravée par les tentacules jusqu'à la fin du sort. Une créature qui commence son tour dans la zone et est déjà entravée par les tentacules subit 3d6 dégâts contondants.",
          "Une créature entravée par les tentacules peut utiliser son action pour faire un test de Force ou de Dextérité (au choix) contre le DC de sauvegarde de votre sort. En cas de réussite, elle se libère.",
        ],
      },
    ],
  },
  [SpellName.FABRICATE]: {
    paragraphs: [
      {
        content: [
          "Vous transformez des matières premières en produits du même matériau. Par exemple, vous pouvez fabriquer un pont en bois à partir d'un bouquet d'arbres, une corde à partir d'un morceau de chanvre et des vêtements à partir de lin ou de laine.",
          "Choisissez des matières premières que vous pouvez voir à portée. Vous pouvez fabriquer un objet de grande taille ou plus petit (contenu dans un cube de 10 pieds ou huit cubes de 5 pieds connectés), à condition d'avoir une quantité suffisante de matière première. Si vous travaillez avec du métal, de la pierre ou une autre substance minérale, cependant, l'objet fabriqué ne peut pas être plus grand que moyen (contenu dans un seul cube de 5 pieds). La qualité des objets fabriqués par le sort est proportionnelle à la qualité des matières premières.",
          "Les créatures ou les objets magiques ne peuvent pas être créés ou transmutés par ce sort. Vous ne pouvez pas non plus l'utiliser pour créer des objets qui nécessitent normalement un haut degré d'artisanat, tels que des bijoux, des armes, du verre ou des armures, à moins que vous ne maîtrisiez le type d'outils d'artisan utilisés pour fabriquer de tels objets.",
        ],
      },
    ],
  },
  [SpellName.FIRE_SHIELD]: {
    paragraphs: [
      {
        content: [
          "Des flammes fines et vaporeuses encerclent votre corps pendant toute la durée du sort, répandant une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires. Vous pouvez mettre fin au sort plus tôt que prévu en utilisant une action pour le dissiper.",
          "Les flammes vous fournissent un bouclier chaud ou un bouclier glacial, selon votre choix. Le bouclier chaud vous confère une résistance aux dégâts de froid, et le bouclier glacial vous confère une résistance aux dégâts de feu.",
          "De plus, chaque fois qu'une créature à moins de 5 piedse de vous vous frappe avec une attaque au corps à corps, le bouclier explose de flammes. L'attaquant subit 2d8 dégâts de feu d'un bouclier chaud, ou 2d8 dégâts de froid d'un bouclier glacial.",
        ],
      },
    ],
  },
  [SpellName.FREEDOM_OF_MOVEMENT]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Pendant la durée de l'effet, le mouvement de la cible n'est pas affecté par les obstacles, et les sorts et autres effets magiques ne peuvent ni réduire la vitesse de la cible ni provoquer sa paralysie ou son entrave.",
          "La cible peut également dépenser 5 pieds de mouvement pour s'échapper automatiquement des entraves non magiques, telles que des menottes ou une créature qui l'agrippe. Enfin, être sous l'eau n'impose aucune pénalité au mouvement ou aux attaques de la cible.",
        ],
      },
    ],
  },
  [SpellName.GIANT_INSECT]: {
    paragraphs: [
      {
        content: [
          "Vous transformez jusqu'à dix mille-pattes, trois araignées, cinq guêpes ou un scorpion à portée en versions géantes de leurs formes naturelles pendant la durée. Un mille-pattes devient un mille-pattes géant, une araignée devient une araignée géante, une guêpe devient une guêpe géante et un scorpion devient un scorpion géant.",
          "Chaque créature obéit à vos ordres verbaux et, en combat, elles agissent à votre tour à chaque tour. Le DM a les statistiques de ces créatures et résout leurs actions et leurs mouvements.",
          "Une créature reste dans sa taille géante pendant la durée, jusqu'à ce qu'elle tombe à 0 point de vie, ou jusqu'à ce que vous utilisiez une action pour annuler l'effet sur elle.",
          "Le DM peut vous permettre de choisir des cibles différentes. Par exemple, si vous transformez une abeille, sa version géante peut avoir les mêmes statistiques qu'une guêpe géante.",
        ],
      },
    ],
  },
  [SpellName.GRASPING_VINE]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une vigne qui pousse du sol dans un espace inoccupé de votre choix que vous pouvez voir à portée. Lorsque vous lancez ce sort, vous pouvez ordonner à la vigne de s'en prendre à une créature à moins de 30 pieds d'elle que vous pouvez voir. Cette créature doit réussir un jet de sauvegarde de Dextérité ou être tirée à 20 pieds directement vers la vigne.",
          "Jusqu'à la fin du sort, vous pouvez ordonner à la vigne de s'en prendre à la même créature ou à une autre en tant qu'action bonus à chacun de vos tours.",
        ],
      },
    ],
  },
  [SpellName.GREATER_INVISIBILITY]: {
    paragraphs: [
      {
        content: [
          "Vous ou une créature que vous touchez devenez invisible jusqu'à la fin du sort. Tout ce que la cible porte ou transporte est invisible tant qu'il est sur la personne de la cible.",
        ],
      },
    ],
  },
  [SpellName.GUARDIAN_OF_FAITH]: {
    paragraphs: [
      {
        content: [
          "Un grand gardien spectral apparaît et flotte pendant la durée de l'effet dans un espace inoccupé de votre choix que vous pouvez voir à portée. Le gardien occupe cet espace et est indistinct à l'exception d'une épée et d'un bouclier étincelants arborant le symbole de votre divinité.",
          "Toute créature hostile à vous qui se déplace dans un espace à 10 pieds ou moins du gardien pour la première fois au cours d'un tour doit réussir un jet de sauvegarde de Dextérité. La créature subit 20 dégâts radiants en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Le gardien disparaît lorsqu'il a infligé un total de 60 dégâts.",
        ],
      },
    ],
  },
  [SpellName.HALLUCINATORY_TERRAIN]: {
    paragraphs: [
      {
        content: [
          "Vous faites en sorte que le terrain naturel dans un cube de 150 pieds de portée ressemble, émette et sente comme un autre type de terrain naturel. Ainsi, des champs ouverts ou une route peuvent être transformés en marais, colline, crevasse ou tout autre terrain difficile ou impraticable. Un étang peut être transformé en prairie herbeuse, un précipice en pente douce ou un ravin jonché de rochers en route large et lisse. Les structures, équipements et créatures fabriqués dans la zone ne changent pas d'apparence.",
          "Les caractéristiques tactiles du terrain sont inchangées, donc les créatures entrant dans la zone sont susceptibles de voir à travers l'illusion. Si la différence n'est pas évidente au toucher, une créature examinant attentivement l'illusion peut tenter un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort pour ne pas y croire. Une créature qui discerne l'illusion pour ce qu'elle est, la voit comme une image vague superposée sur le terrain.",
        ],
      },
    ],
  },
  [SpellName.ICE_STORM]: {
    paragraphs: [
      {
        content: [
          "Une grêle de glace dure comme la pierre s'abat sur le sol dans un cylindre de 20 pieds de rayon et 40 pieds de haut centré sur un point à portée. Chaque créature dans le cylindre doit réussir un jet de sauvegarde de Dextérité. Une créature subit 2d8 dégâts contondants et 4d6 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Les grêlons transforment la zone d'effet de la tempête en terrain difficile jusqu'à la fin de votre prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts contondants augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
  [SpellName.LEOMUNDS_SECRET_CHEST]: {
    paragraphs: [
      {
        content: [
          "Vous cachez un coffre et tout son contenu sur le plan éthéré. Vous devez toucher le coffre et la réplique miniature qui sert de composant matériel pour le sort. Le coffre peut contenir jusqu'à 12 pieds cubes de matière non vivante (3 pieds sur 2 pieds sur 2 pieds).",
          "Tant que le coffre reste sur le plan éthéré, vous pouvez utiliser une action et toucher la réplique pour rappeler le coffre. Il apparaît dans un espace inoccupé au sol à moins de 5 pieds de vous. Vous pouvez renvoyer le coffre sur le plan éthéré en utilisant une action et en touchant à la fois le coffre et la réplique.",
          "Après 60 jours, il y a 5 pour cent de chances cumulatives par jour que l'effet du sort prenne fin. Cet effet prend fin si vous lancez à nouveau ce sort, si la réplique plus petite du coffre est détruite ou si vous choisissez de mettre fin au sort comme action. Si le sort prend fin et que le plus grand coffre se trouve sur le plan éthéré, il est irrémédiablement perdu.",
        ],
      },
    ],
  },
  [SpellName.LOCATE_CREATURE]: {
    paragraphs: [
      {
        content: [
          "Décrivez ou nommez une créature qui vous est familière. Vous sentez la direction de l'emplacement de la créature, tant que cette créature est à moins de 1 000 pieds de vous. Si la créature se déplace, vous connaissez la direction de son mouvement.",
          "Le sort peut localiser une créature spécifique que vous connaissez, ou la créature la plus proche d'une espèce spécifique (comme un humain ou une licorne), tant que vous avez vu une telle créature de près - à moins de 30 pieds - au moins une fois. Si la créature que vous avez décrite ou nommée est sous une forme différente, par exemple sous les effets d'un sort de polymorphisme, ce sort ne localise pas la créature.",
          "Ce sort ne peut pas localiser une créature si de l'eau courante d'au moins 10 pieds de large bloque un chemin direct entre vous et la créature.",
        ],
      },
    ],
  },
  [SpellName.MORDENKAINENS_FAITHFUL_HOUND]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un chien de garde fantôme dans un espace inoccupé que vous pouvez voir à portée, où il reste pendant toute la durée, jusqu'à ce que vous le renvoyiez comme action, ou jusqu'à ce que vous vous éloigniez de plus de 100 pieds de lui.",
          "Le chien est invisible pour toutes les créatures sauf vous et ne peut pas être blessé. Lorsqu'une créature de petite taille ou plus s'approche à moins de 30 pieds de lui sans avoir d'abord prononcé le mot de passe que vous avez spécifié lorsque vous avez lancé ce sort, le chien commence à aboyer bruyamment. Le chien voit les créatures invisibles et peut voir dans le plan éthéré. Il ignore les illusions.",
          "Au début de chacun de vos tours, le chien tente de mordre une créature à 5 pieds de lui ou moins qui vous est hostile. Le bonus d'attaque du chien est égal à votre modificateur de capacité d'incantation + votre bonus de maîtrise. Sur un coup, il inflige 4d8 dégâts perforants.",
        ],
      },
    ],
  },
  [SpellName.MORDENKAINENS_PRIVATE_SANCTUM]: {
    paragraphs: [
      {
        content: [
          "Vous créez une zone à portée de protection magique. La zone est un cube qui peut mesurer entre 5 pieds et 100 pieds de côté. Le sort dure pendant toute la durée du sort ou jusqu'à ce que vous utilisiez une action pour le désactiver.",
          "Lorsque vous lancez le sort, vous décidez du type de sécurité qu'il offre, en choisissant l'une ou l'ensemble des propriétés suivantes :",
          createUnorderedListDescription([
            "Le son ne peut pas traverser la barrière au bord de la zone protégée.",
            "La barrière de la zone protégée semble sombre et brumeuse, empêchant la vision (y compris la vision dans le noir) à travers elle.",
            "Les capteurs créés par les sorts de divination ne peuvent pas apparaître à l'intérieur de la zone protégée ni traverser la barrière à son périmètre.",
            "Les créatures dans la zone ne peuvent pas être ciblées par des sorts de divination.",
            "Rien ne peut se téléporter dans ou hors de la zone protégée.",
            "Les déplacements planaires sont bloqués dans la zone protégée.",
          ]),
          "Lancer ce sort au même endroit tous les jours pendant un an rend cet effet permanent.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, vous pouvez augmenter la taille du cube de 100 pieds pour chaque niveau d'emplacement au-delà du 4. Ainsi, vous pouvez protéger un cube pouvant mesurer jusqu'à 200 pieds d'un côté en utilisant un emplacement de sort de niveau 5.",
        ],
      },
    ],
  },
  [SpellName.OTILUKES_RESILIENT_SPHERE]: {
    paragraphs: [
      {
        content: [
          "Une sphère de force chatoyante enferme une créature ou un objet de grande taille ou plus petit à portée. Une créature non consentante doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature est enfermée pour la durée de l'enfermement.",
          "Rien - ni les objets physiques, ni l'énergie, ni les autres effets de sorts - ne peut traverser la barrière, ni à l'intérieur ni à l'extérieur, bien qu'une créature dans la sphère puisse y respirer. La sphère est immunisée contre tous les dégâts, et une créature ou un objet à l'intérieur ne peut pas être endommagé par des attaques ou des effets provenant de l'extérieur, et une créature à l'intérieur de la sphère ne peut pas non plus endommager quoi que ce soit à l'extérieur.",
          "La sphère est sans poids et juste assez grande pour contenir la créature ou l'objet à l'intérieur. Une créature enfermée peut utiliser son action pour pousser contre les parois de la sphère et ainsi faire rouler la sphère à une vitesse allant jusqu'à la moitié de la vitesse de la créature. De même, le globe peut être ramassé et déplacé par d'autres créatures.",
          "Un sort de désintégration ciblant le globe le détruit sans rien blesser à l'intérieur.",
        ],
      },
    ],
  },
  [SpellName.PHANTASMAL_KILLER]: {
    paragraphs: [
      {
        content: [
          "Vous puisez dans les cauchemars d'une créature que vous pouvez voir à portée et créez une manifestation illusoire de ses peurs les plus profondes, visible uniquement pour cette créature. La cible doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, la cible est effrayée pendant la durée du sort. À la fin de chacun des tours de la cible avant la fin du sort, la cible doit réussir un jet de sauvegarde de Sagesse ou subir 4d10 dégâts psychiques. En cas de réussite, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du niveau 4.",
        ],
      },
    ],
  },
  [SpellName.POLYMORPH]: {
    paragraphs: [
      {
        content: [
          "Ce sort transforme une créature visible à portée en une nouvelle forme. Une créature non consentante doit réussir un jet de sauvegarde de Sagesse pour éviter l'effet. Le sort n'a aucun effet sur un métamorphe ou une créature avec 0 point de vie.",
          "La transformation dure pendant toute la durée du sort, ou jusqu'à ce que la cible tombe à 0 point de vie ou meure. La nouvelle forme peut être n'importe quelle bête dont le niveau de défi est égal ou inférieur à celui de la cible (ou au niveau de la cible, si elle n'a pas de niveau de défi). Les statistiques de jeu de la cible, y compris les scores de capacité mentale, sont remplacées par les statistiques de la bête choisie. Elle conserve son alignement et sa personnalité.",
          "La cible reprend les points de vie de sa nouvelle forme. Lorsqu'elle revient à sa forme normale, la créature retrouve le nombre de points de vie qu'elle avait avant sa transformation. Si elle revient à sa forme normale à cause d'une chute à 0 point de vie, tout excès de dégâts est reporté sur sa forme normale. Tant que l'excès de dégâts ne réduit pas la forme normale de la créature à 0 point de vie, elle n'est pas renversée inconscient.",
          "La créature est limitée dans les actions qu'elle peut effectuer par la nature de sa nouvelle forme, et elle ne peut pas parler, lancer de sorts ou effectuer toute autre action nécessitant des mains ou la parole.",
          "L'équipement de la cible se fond dans la nouvelle forme. La créature ne peut pas activer, utiliser, manier ou bénéficier de quelque manière que ce soit de son équipement.",
        ],
      },
    ],
  },
  [SpellName.STAGGERING_SMITE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme de mêlée pendant la durée de ce sort, votre arme transperce à la fois le corps et l'esprit, et l'attaque inflige 4d6 dégâts psychiques supplémentaires à la cible. La cible doit faire un jet de sauvegarde de Sagesse. En cas d'échec, elle subit un désavantage aux jets d'attaque et d'attribut, et ne peut pas prendre de réactions, jusqu'à la fin de son prochain tour.",
        ],
      },
    ],
  },
  [SpellName.STONE_SHAPE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez un objet en pierre de taille moyenne ou plus petit ou une section de pierre ne dépassant pas 5 pieds dans n'importe quelle dimension et lui donnez la forme qui convient à votre objectif. Ainsi, par exemple, vous pouvez façonner un gros rocher en une arme, une idole ou un coffre, ou faire un petit passage à travers un mur, à condition que le mur ait moins de 5 pieds d'épaisseur. Vous pouvez également façonner une porte en pierre ou son cadre pour sceller la porte. L'objet que vous créez peut avoir jusqu'à deux charnières et un loquet, mais des détails mécaniques plus fins ne sont pas possibles.",
        ],
      },
    ],
  },
  [SpellName.STONESKIN]: {
    paragraphs: [
      {
        content: [
          "Ce sort rend la chair d'une créature consentante que vous touchez aussi dure que la pierre. Jusqu'à la fin du sort, la cible a une résistance aux dégâts contondants, perforants et tranchants non magiques.",
        ],
      },
    ],
  },
  [SpellName.WALL_OF_FIRE]: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur de feu sur une surface solide à portée. Vous pouvez faire un mur jusqu'à 60 pieds de long, 20 pieds de haut et 1 pied d'épaisseur, ou un mur en anneau jusqu'à 20 pieds de diamètre, de haut et 1 pied d'épaisseur. Le mur est opaque et dure toute la durée.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Dextérité. En cas d'échec, une créature subit 5d8 dégâts de feu, ou la moitié de ces dégâts en cas de réussite.",
          "Un côté du mur, sélectionné par vous lorsque vous lancez ce sort, inflige 5d8 dégâts de feu à chaque créature qui termine son tour à 5 pieds ou moins de ce côté ou à l'intérieur du mur. Une créature subit les mêmes dégâts lorsqu'elle entre dans le mur pour la première fois au cours d'un tour ou y termine son tour. L'autre côté du mur n'inflige aucun dégât.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement supérieur au 4. ",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
