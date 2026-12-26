import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const SIXTH_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ARCANE_GATE]: {
    paragraphs: [
      {
        content: [
          "Vous créez des portails de téléportation liés qui restent ouverts pendant toute la durée du sort. Choisissez deux points sur le sol que vous pouvez voir, un point à moins de 10 pieds de vous et un point à moins de 500 pieds de vous. Un portail circulaire de 10 pieds de diamètre s'ouvre sur chaque point. Si le portail s'ouvre dans l'espace occupé par une créature, le sort échoue et l'incantation est perdue.",
          "Les portails sont des anneaux lumineux bidimensionnels remplis de brume, flottant à quelques centimètres du sol et perpendiculaires à celui-ci aux points que vous choisissez. Un anneau n'est visible que d'un côté (votre choix), qui est le côté qui fonctionne comme un portail.",
          "Toute créature ou objet entrant dans le portail sort par l'autre portail comme si les deux étaient adjacents l'un à l'autre ; traverser un portail du côté non portail n'a aucun effet. La brume qui remplit chaque portail est opaque et bloque la vision à travers lui. À votre tour, vous pouvez faire pivoter les anneaux en tant qu'action bonus pour que le côté actif soit orienté dans une direction différente.",
        ],
      },
    ],
  },
  [SpellName.BLADE_BARRIER]: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur vertical de lames tourbillonnantes et acérées comme des rasoirs, fait d'énergie magique. Le mur apparaît à portée et dure toute la durée de l'effet. Vous pouvez créer un mur droit mesurant jusqu'à 100 pieds de long, 20 pieds de haut et 5 pieds d'épaisseur, ou un mur en anneau mesurant jusqu'à 60 pieds de diamètre, 20 pieds de haut et 5 pieds d'épaisseur. Le mur fournit une couverture aux trois quarts aux créatures qui se trouvent derrière lui, et son espace est un terrain difficile.",
          "Lorsqu'une créature entre dans la zone du mur pour la première fois au cours d'un tour ou commence son tour à cet endroit, elle doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 6d10 dégâts tranchants. En cas de réussite, la créature subit la moitié de ces dégâts.",
        ],
      },
    ],
  },
  [SpellName.CHAIN_LIGHTNING]: {
    paragraphs: [
      {
        content: [
          "Vous créez un éclair qui se dirige vers une cible de votre choix que vous pouvez voir à portée. Trois éclairs bondissent ensuite de cette cible vers trois autres cibles, chacune devant être à moins de 30 pieds de la première cible. Une cible peut être une créature ou un objet et ne peut être ciblée que par un seul des éclairs.",
          "Une cible doit réussir un jet de sauvegarde de Dextérité. La cible subit 10d8 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, un éclair supplémentaire bondit de la première cible vers une autre cible pour chaque niveau d'emplacement au-dessus du 6ème.",
        ],
      },
    ],
  },
  [SpellName.CIRCLE_OF_DEATH]: {
    paragraphs: [
      {
        content: [
          "Une sphère d'énergie négative se propage dans un rayon de 60 pieds à partir d'un point à portée. Chaque créature dans cette zone doit effectuer un jet de sauvegarde de Constitution. Une cible subit 8d6 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts augmentent de 2d6 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
  [SpellName.CONJURE_FEY]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une créature féerique de niveau de défi de 6 ou moins, ou un esprit féerique qui prend la forme d'une bête de niveau de défi de 6 ou moins. Elle apparaît dans un espace inoccupé que vous pouvez voir à portée. La créature féerique disparaît lorsqu'elle tombe à 0 point de vie ou lorsque le sort se termine.",
          "La créature féerique est amicale envers vous et vos compagnons pendant la durée du sort. Lancez l'initiative pour la créature, qui a ses propres tours. Elle obéit à tous les ordres verbaux que vous lui donnez (aucune action requise de votre part), tant qu'ils ne violent pas son alignement. Si vous ne donnez aucun ordre à la créature féerique, elle se défend contre les créatures hostiles mais n'entreprend aucune action par ailleurs.",
          "Si votre concentration est brisée, la créature féerique ne disparaît pas. Au lieu de cela, vous perdez le contrôle de la créature féerique, elle devient hostile envers vous et vos compagnons, et elle peut attaquer. Une créature féerique incontrôlée ne peut pas être renvoyée par vous, et elle disparaît 1 heure après que vous l'ayez invoquée.",
          "Le DM a la créature féerique Statistiques de la créature. Quelques exemples de créatures sont listés ci-dessous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, le niveau de défi augmente de 1 pour chaque niveau d'emplacement au-dessus du niveau 6.",
          createDescriptionTable(
            ["CR", "Nom de la créature"],
            [
              [
                "0",
                "Grenouille, Hippocampe, Babouin, Blaireau, Chauve-souris, Chat, Crabe, Cerf, Aigle, Scarabée de feu géant, Chèvre, Faucon, Hyène, Chacal, Lézard, Poulpe, Hibou, Quipper, Rat, Corbeau, Scorpion, Araignée, Vautour, Belette",
              ],
              [
                "1/8",
                "Faucon sanguinaire, Chameau, Serpent volant, Crabe géant, Rat géant, Belette géante, Mastiff, Mule, Serpent venimeux, Poney, Stirge",
              ],
              [
                "1/4",
                "Bec de hache, Chien cligneur, Sanglier, Serpent constricteur, Cheval de trait, Élan, Blaireau géant, Chauve-souris géante, Mille-pattes géant, Grenouille géante, Lézard géant, Hibou géant, Serpent venimeux géant, Araignée-loup géante, Panthère, Cheval de selle, Lutin, Loup",
              ],
              [
                "1/2",
                "Singe, Ours noir, Crocodile, Chèvre géante, Hippocampe géant, Guêpe géante, Requin de récif, Satyre, Cheval de guerre",
              ],
              [
                "1",
                "Ours brun, Loup terrible, Dryade, Aigle géant, Hyène géante, Pieuvre géante, Araignée géante, Crapaud géant, Vautour géant, Lion, Tigre",
              ],
              [
                "2",
                "Sanglier géant, Serpent constricteur géant, Élan géant, Requin chasseur, Plésiosaure, Ours polaire, Rhinocéros, Tigre à dents de sabre, Sorcière des mers",
              ],

              ["3", "Scorpion géant, sorcière verte, orque"],
              ["4", "Éléphant"],
              ["5", "Crocodile géant, requin géant"],
              ["6", "Mammouth"],
              ["7", "Singe géant"],
              ["8", "Tyrannosaure Rex"],
            ],
          ),
        ],
      },
    ],
  },
  [SpellName.CONTINGENCY]: {
    paragraphs: [
      {
        content: [
          "Choisissez un sort de niveau 5 ou inférieur que vous pouvez lancer, qui a un temps d'incantation d'1 action et qui peut vous cibler. Vous lancez ce sort, appelé sort contingent, dans le cadre de l'incantation de contingence, en dépensant des emplacements de sort pour les deux, mais le sort contingent n'entre pas en vigueur. Au lieu de cela, il prend effet lorsqu'une certaine circonstance se produit. Vous décrivez cette circonstance lorsque vous lancez les deux sorts. Par exemple, un sort contingent lancé avec respiration aquatique peut stipuler que la respiration aquatique entre en vigueur lorsque vous êtes englouti dans l'eau ou un liquide similaire.",
          "Le sort contingent prend effet immédiatement après que la circonstance se soit produite pour la première fois, que vous le vouliez ou non, puis la contingence prend fin.",
          "Le sort contingent ne prend effet que sur vous, même s'il peut normalement cibler d'autres personnes. Vous ne pouvez utiliser qu'un seul sort de contingence à la fois.",
          "Si vous lancez à nouveau ce sort, l'effet d'un autre sort de contingence sur vous prend fin. De plus, la contingence prend fin sur vous si sa composante matérielle n'est jamais sur vous.",
        ],
      },
    ],
  },
  [SpellName.CREATE_UNDEAD]: {
    paragraphs: [
      {
        content: [
          "Vous ne pouvez lancer ce sort que la nuit. Choisissez jusqu'à trois cadavres d'humanoïdes de taille moyenne ou petite à portée. Chaque cadavre devient une goule sous votre contrôle. (Le DM a les statistiques de jeu pour ces créatures.)",
          "En tant qu'action bonus à chacun de vos tours, vous pouvez commander mentalement n'importe quelle créature que vous avez animée avec ce sort si la créature est à moins de 320 pieds de vous (si vous contrôlez plusieurs créatures, vous pouvez commander n'importe laquelle ou toutes en même temps, en donnant le même ordre à chacune d'elles). Vous décidez quelle action la créature va entreprendre et où elle se déplacera pendant son prochain tour, ou vous pouvez donner un ordre général, comme garder une chambre ou un couloir particulier. Si vous ne donnez aucun ordre, la créature ne se défend que contre les créatures hostiles. Une fois l'ordre donné, la créature continue de le suivre jusqu'à ce que sa tâche soit accomplie.",
          "La créature est sous votre contrôle pendant 24 heures, après quoi elle cesse d'obéir à tout ordre que vous lui avez donné. Pour garder le contrôle de la créature pendant 24 heures supplémentaires, vous devez lancer ce sort sur la créature avant la fin de la période actuelle. La période de 24 heures prend fin. Cette utilisation du sort rétablit votre contrôle sur jusqu'à trois créatures que vous avez animées avec ce sort, plutôt que d'en animer de nouvelles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7, vous pouvez animer ou rétablir le contrôle sur quatre goules. Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 8, vous pouvez animer ou rétablir le contrôle sur cinq goules ou deux spectres ou spectres. Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 9, vous pouvez animer ou rétablir le contrôle sur six goules, trois spectres ou spectres, ou deux momies.",
        ],
      },
    ],
  },
  [SpellName.DISINTEGRATE]: {
    paragraphs: [
      {
        content: [
          "Un fin rayon vert jaillit de votre index vers une cible que vous pouvez voir à portée. La cible peut être une créature, un objet ou une création de force magique, comme le mur créé par mur de force.",
          "Une créature ciblée par ce sort doit réussir un jet de sauvegarde de Dextérité. En cas d'échec, la cible subit 10d6 + 40 dégâts de force. La cible est désintégrée si ces dégâts la laissent avec 0 point de vie.",
          "Une créature désintégrée et tout ce qu'elle porte et transporte, à l'exception des objets magiques, sont réduits à un tas de fine poussière grise. La créature ne peut être ramenée à la vie qu'au moyen d'une véritable résurrection ou d'un sort de souhait.",
          "Ce sort désintègre automatiquement un objet non magique de taille Grande ou plus petit ou une création de force magique. Si la cible est un objet de taille Grande ou plus grand ou une création de force, ce sort désintègre une portion de 10 pieds cube de celui-ci. Un objet magique n'est pas affecté par ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts augmentent de 3d6 pour chaque niveau d'emplacement supérieur au 6. ",
        ],
      },
    ],
  },
  [SpellName.DRAWMJIS_INSTANT_SUMMONS]: {
    paragraphs: [
      {
        content: [
          "Vous touchez un objet pesant 10 livres ou moins dont la plus grande dimension est de 6 pieds ou moins. Le sort laisse une marque invisible sur sa surface et inscrit de manière invisible le nom de l'objet sur le saphir que vous utilisez comme composant matériel. Chaque fois que vous lancez ce sort, vous devez utiliser un saphir différent.",
          "A tout moment par la suite, vous pouvez utiliser votre action pour prononcer le nom de l'objet et écraser le saphir. L'objet apparaît instantanément dans votre main, quelles que soient les distances physiques ou planaires, et le sort prend fin. Si une autre créature tient ou porte l'objet, écraser le saphir ne transporte pas l'objet jusqu'à vous, mais vous apprenez à la place qui est la créature qui possède l'objet et où se trouve approximativement cette créature à ce moment-là.",
          "Dissipation de la magie ou un effet similaire appliqué avec succès au saphir met fin à l'effet de ce sort.",
        ],
      },
    ],
  },
  [SpellName.EYEBITE]: {
    paragraphs: [
      {
        content: [
          "Pendant la durée du sort, vos yeux deviennent un vide d'encre imprégné de puissance de terreur. Une créature de votre choix à 60 pieds ou moins de vous que vous pouvez voir doit réussir un jet de sauvegarde de Sagesse ou être affectée par l'un des effets suivants de votre choix pendant la durée du sort. À chacun de vos tours jusqu'à la fin du sort, vous pouvez utiliser votre action pour cibler une autre créature, mais vous ne pouvez pas cibler à nouveau une créature si elle a réussi un jet de sauvegarde contre cette incantation de morsure oculaire.",
          "<strong>Endormi.</strong> La cible tombe inconsciente. Elle se réveille si elle subit des dégâts ou si une autre créature utilise son action pour réveiller le dormeur.",
          "<strong>Paniqué.</strong> La cible a peur de vous. À chacun de ses tours, la créature effrayée doit effectuer l'action de se précipiter et s'éloigner de vous par le chemin le plus sûr et le plus court disponible, à moins qu'il n'y ait nulle part où aller. Si la cible se déplace vers un endroit à au moins 60 pieds de vous où elle ne peut plus vous voir, cet effet prend fin.",
          "<strong>Malade.</strong> La cible a un désavantage aux jets d'attaque et aux tests d'attribut. À la fin de chacun de ses tours, elle peut effectuer un autre jet de sauvegarde de Sagesse. Si elle réussit, l'effet prend fin.",
        ],
      },
    ],
  },
  [SpellName.FIND_THE_PATH]: {
    paragraphs: [
      {
        content: [
          `Ce sort vous permet de trouver le chemin physique le plus court et le plus direct vers un lieu fixe spécifique que vous connaissez sur le même plan d'existence. Si vous nommez une destination sur un autre plan d'existence, une destination qui se déplace (comme une forteresse mobile) ou une destination qui n'est pas spécifique (comme "l'antre d'un dragon vert"), le sort échoue.`,
          "Pendant la durée du sort, tant que vous êtes sur le même plan d'existence que la destination, vous savez à quelle distance elle se trouve et dans quelle direction elle se trouve. Pendant que vous vous y rendez, chaque fois que vous avez le choix entre plusieurs chemins, vous déterminez automatiquement quel chemin est le plus court et le plus direct (mais pas nécessairement le plus sûr) vers la destination.",
          "<strong>Écœuré.</strong> La cible a un désavantage sur les jets d'attaque et les tests d'attribut. À la fin de chacun de ses tours, elle peut effectuer un autre jet de sauvegarde de Sagesse. Si elle réussit, l'effet prend fin.",
        ],
      },
    ],
  },
  [SpellName.FLESH_TO_STONE]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de transformer en pierre une créature que vous pouvez voir à portée. Si le corps de la cible est fait de chair, la créature doit faire un jet de sauvegarde de Constitution. En cas d'échec, elle est entravée pendant que sa chair commence à durcir. En cas de réussite, la créature n'est pas affectée.",
          "Une créature entravée par ce sort doit effectuer un autre jet de sauvegarde de Constitution à la fin de chacun de ses tours. Si elle réussit trois fois son jet de sauvegarde contre ce sort, le sort prend fin. Si elle échoue trois fois à ses jets de sauvegarde, elle est transformée en pierre et soumise à l'état pétrifié pendant la durée du sort. Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez une trace des deux jusqu'à ce que la cible récupère trois exemplaires.",
          "Si la créature est physiquement brisée alors qu'elle est pétrifiée, elle souffre de déformations similaires si elle revient à son état d'origine.",
          "Si vous maintenez votre concentration sur ce sort pendant toute la durée possible, la créature est transformée en pierre jusqu'à ce que l'effet soit supprimé.",
        ],
      },
    ],
  },
  [SpellName.FORBIDDANCE]: {
    paragraphs: [
      {
        content: [
          "Vous créez une protection contre les voyages magiques qui protège jusqu'à 40 000 pieds carrés d'espace au sol jusqu'à une hauteur de 30 pieds au-dessus du sol. Pendant la durée du sort, les créatures ne peuvent pas se téléporter dans la zone ou utiliser des portails, tels que ceux créés par le sort de portail, pour entrer dans la zone. Le sort protège la zone contre les voyages planaires et empêche donc les créatures d'accéder à la zone par le biais du plan astral, du plan éthéré, de Feywild, de Shadowfell ou du sort de changement de plan.",
          "De plus, le sort blesse les types de créatures que vous choisissez lorsque vous le lancez. Choisissez un ou plusieurs des éléments suivants : célestes, élémentaires, fées, fiélons et morts-vivants. Lorsqu'une créature choisie entre dans la zone du sort pour la première fois lors d'un tour ou commence son tour là-bas, la créature subit 5d10 dégâts radiants ou nécrotiques (votre choix lorsque vous lancez ce sort).",
          "Lorsque vous lancez ce sort, vous pouvez désigner un mot de passe. Une créature qui prononce le mot de passe en entrant dans la zone ne subit aucun dégât du sort.",
          "La zone du sort ne peut pas chevaucher la zone d'un autre sort d'interdiction. Si vous lancez interdiction tous les jours pendant 30 jours au même endroit, le sort dure jusqu'à ce qu'il soit dissipé et les composants matériels sont consommés lors du dernier lancement.",
        ],
      },
    ],
  },
  [SpellName.GLOBE_OF_INVULNERABILITY]: {
    paragraphs: [
      {
        content: [
          "Une barrière immobile et faiblement scintillante apparaît dans un rayon de 10 pieds autour de vous et reste en place pendant toute la durée du sort.",
          "Tout sort de niveau 5 ou inférieur lancé depuis l'extérieur de la barrière ne peut pas affecter les créatures ou les objets à l'intérieur, même si le sort est lancé en utilisant un emplacement de sort de niveau supérieur. Un tel sort peut cibler les créatures et les objets à l'intérieur de la barrière, mais le sort n'a aucun effet sur eux. De même, la zone à l'intérieur de la barrière est exclue des zones affectées par de tels sorts.",
          "<strong>Aux niveaux supérieurs.<strong>Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, la barrière bloque les sorts d'un niveau supérieur pour chaque niveau d'emplacement au-dessus du 6.",
        ],
      },
    ],
  },
  [SpellName.GUARDS_AND_WARDS]: {
    paragraphs: [
      {
        content: [
          "Vous créez une protection qui protège jusqu'à 2500 pieds carrés d'espace au sol (une zone de 50 pieds carrés, ou cent carrés de 5 pieds ou vingt-cinq carrés de 10 pieds). La zone protégée peut mesurer jusqu'à 20 pieds de haut et avoir la forme que vous désirez. Vous pouvez protéger plusieurs étages d'une forteresse en divisant la zone entre eux, tant que vous pouvez marcher dans chaque zone contiguë pendant que vous lancez le sort.",
          "Lorsque vous lancez ce sort, vous pouvez spécifier des individus qui ne sont pas affectés par tout ou partie des effets que vous choisissez. Vous pouvez également spécifier un mot de passe qui, lorsqu'il est prononcé à voix haute, rend le locuteur immunisé contre ces effets.",
          "Les gardes et les protections créent les effets suivants dans la zone protégée.",
          "<strong>Couloirs.<strong> Le brouillard remplit tous les couloirs protégés, les rendant fortement obscurcis. De plus, à chaque intersection ou passage bifurqué offrant un choix de direction, il y a 50 pour cent de chances qu'une créature autre que vous croie elle va dans la direction opposée à celle qu'elle choisit.",
          "<strong>Portes.<strong> Toutes les portes de la zone protégée sont verrouillées magiquement, comme si elles étaient scellées par un sort de verrouillage arcanique. De plus, vous pouvez couvrir jusqu'à dix portes avec une illusion (équivalente à la fonction d'objet illusoire du sort d'illusion mineure) pour les faire apparaître comme de simples sections de mur.",
          "<strong>Escaliers.<strong> Des toiles remplissent tous les escaliers de la zone protégée de haut en bas, comme le sort de toile. Ces brins repoussent en 10 minutes s'ils sont brûlés ou arrachés pendant la durée des gardes et des protections.",
          "<strong>Autre effet de sort.<strong> Vous pouvez placer l'un des effets magiques suivants de votre choix dans la zone protégée de la forteresse.",
          createUnorderedListDescription([
            "Placez Lumières dansantes dans quatre couloirs. Vous pouvez désigner un programme simple qui répète les lumières tant que les gardes et les protections durent.",
            "Placez Bouche magique à deux endroits.",
            "Placez Nuage puant à deux endroits. Les vapeurs apparaissent aux endroits que vous désignez ; elles reviennent dans les 10 minutes si elles sont dispersées par le vent tant que les gardes et les protections durent.",
            "Placez une Bourrasque constante dans un couloir ou une pièce.",
            "Placez une Suggestion à un endroit. Vous sélectionnez une zone allant jusqu'à 1,5 mètre carré, et toute créature qui entre ou traverse la zone reçoit mentalement la suggestion.",
          ]),
          "Toute la zone protégée rayonne de magie. Une magie de dissipation lancée sur un effet spécifique, si elle réussit, supprime uniquement cet effet.",
          "Vous pouvez créer une structure protégée et protégée de manière permanente en y lançant ce sort tous les jours pendant un an.",
        ],
      },
    ],
  },
  [SpellName.HARM]: {
    paragraphs: [
      {
        content: [
          "Vous déchaînez une maladie virulente sur une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Constitution. En cas d'échec, elle subit 14d6 dégâts nécrotiques, ou la moitié de ces dégâts en cas de réussite. Les dégâts ne peuvent pas réduire les points de vie de la cible en dessous de 1. Si la cible rate le jet de sauvegarde, son maximum de points de vie est réduit pendant 1 heure d'un montant égal aux dégâts nécrotiques qu'elle a subis. Tout effet qui supprime une maladie permet au maximum de points de vie d'une créature de revenir à la normale avant que ce délai ne soit écoulé.",
        ],
      },
    ],
  },
  [SpellName.HEAL]: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature que vous pouvez voir à portée. Une vague d'énergie positive traverse la créature, lui faisant regagner 70 points de vie. Ce sort met également fin à la cécité, à la surdité et à toutes les maladies affectant la cible. Ce sort n'a aucun effet sur les créatures artificielles ou les morts-vivants.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, le montant des soins augmente de 10 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
  [SpellName.HEROES_FEAST]: {
    paragraphs: [
      {
        content: [
          "Vous préparez un grand festin, comprenant de la nourriture et des boissons magnifiques. Le festin prend 1 heure à consommer et disparaît à la fin de ce temps, et les effets bénéfiques ne se manifestent pas avant la fin de cette heure. Jusqu'à douze créatures peuvent participer au festin.",
          "Une créature qui participe au festin obtient plusieurs avantages. La créature est guérie de toutes les maladies et du poison, devient immunisée contre le poison et la peur, et réussit tous les jets de sauvegarde de Sagesse avec avantage. Son maximum de points de vie augmente également de 2d10, et elle gagne le même nombre de points de vie. Ces avantages durent 24 heures.",
        ],
      },
    ],
  },
  [SpellName.MAGIC_JAR]: {
    paragraphs: [
      {
        content: [
          "Votre corps tombe dans un état catatonique lorsque votre âme le quitte et entre dans le contenant que vous avez utilisé pour la composante matérielle du sort. Tant que votre âme habite le contenant, vous êtes conscient de votre environnement comme si vous étiez dans l'espace du contenant. Vous ne pouvez pas bouger ni utiliser de réactions. La seule action que vous pouvez entreprendre est de projeter votre âme jusqu'à 100 pieds hors du contenant, soit en retournant dans votre corps vivant (et en mettant fin au sort), soit en essayant de posséder le corps d'un humanoïde.",
          "Vous pouvez tenter de posséder tout humanoïde à moins de 100 pieds de vous que vous pouvez voir (les créatures protégées par un sort de protection contre le mal et le bien ou un cercle magique ne peuvent pas être possédées). La cible doit faire un jet de sauvegarde de Charisme. En cas d'échec, votre âme se déplace dans le corps de la cible, et l'âme de la cible est piégée dans le contenant. En cas de réussite, la cible résiste à vos efforts pour la posséder, et vous ne pouvez pas tenter de la posséder à nouveau pendant 24 heures.",
          "Une fois que vous possédez le corps d'une créature, vous contrôlez-le. Vos statistiques de jeu sont remplacées par celles de la créature, mais vous conservez votre alignement et vos scores d'Intelligence, de Sagesse et de Charisme. Vous conservez l'avantage de vos propres capacités de classe. Si la cible a des niveaux de classe, vous ne pouvez utiliser aucune de ses capacités de classe.",
          "Pendant ce temps, l'âme de la créature possédée peut percevoir depuis le contenant en utilisant ses propres sens, mais elle ne peut ni bouger ni agir du tout.",
          "Lorsque vous possédez un corps, vous pouvez utiliser votre action pour retourner du corps de l'hôte au contenant s'il se trouve à 100 pieds ou moins de vous, renvoyant l'âme de la créature hôte dans son corps. Si le corps de l'hôte meurt pendant que vous êtes dedans, la créature meurt et vous devez effectuer un jet de sauvegarde de Charisme contre votre propre DC d'incantation de sorts. En cas de réussite, vous retournez dans le contenant s'il se trouve à 100 pieds ou moins de vous. Sinon, vous mourrez.",
          "Si le contenant est détruit ou si le sort se termine, votre âme retourne immédiatement dans votre corps. Si votre corps est à plus de 100 pieds de vous ou si votre corps est mort lorsque vous essayez d'y retourner, vous mourrez. Si l'âme d'une autre créature se trouve dans le contenant lorsqu'il est détruit, l'âme de la créature retourne dans son corps si le corps est vivant et à moins de 100 pieds. Sinon, cette créature meurt.",
          "Lorsque le sort se termine, le contenant est détruit.",
        ],
      },
    ],
  },
  [SpellName.MASS_SUGGESTION]: {
    paragraphs: [
      {
        content: [
          "Vous proposez une série d'actions (limitée à une ou deux phrases) et vous influencez par magie jusqu'à douze créatures de votre choix que vous pouvez voir à portée et qui peuvent vous entendre et vous comprendre. Les créatures qui ne peuvent pas être charmées sont immunisées contre cet effet. La suggestion doit être formulée de manière à ce que la série d'actions paraisse raisonnable. Demander à la créature de se poignarder, de se jeter sur une lance, de s'immoler ou de faire tout autre acte manifestement nuisible annule automatiquement l'effet du sort.",
          "Chaque cible doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, elle poursuit la série d'actions que vous avez décrite au mieux de ses capacités. La série d'actions suggérée peut se poursuivre pendant toute la durée du sort. Si l'activité suggérée peut être accomplie en moins de temps, le sort se termine lorsque le sujet termine ce qu'on lui a demandé de faire.",
          "Vous pouvez également spécifier des conditions qui déclencheront une activité spéciale pendant la durée du sort. Par exemple, vous pouvez suggérer qu'un groupe de soldats donne tout son argent au premier mendiant qu'il rencontre. Si la condition n'est pas remplie avant la fin du sort, l'activité n'est pas effectuée.",
          "Si vous ou l'un de vos compagnons blessez une créature affectée par ce sort, le sort se termine pour cette créature.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7, la durée est de 10 jours. Lorsque vous utilisez un emplacement de sort de niveau 8, la durée est de 30 jours. Lorsque vous utilisez un emplacement de sort de niveau 9, la durée est d'un an et un jour.",
        ],
      },
    ],
  },
  [SpellName.MOVE_EARTH]: {
    paragraphs: [
      {
        content: [
          "À la fin de chaque période de 10 minutes que vous passez à vous concentrer sur le sort, vous pouvez choisir une nouvelle zone de terrain à affecter.",
          "Parce que la transformation du terrain se produit lentement, les créatures présentes dans la zone ne peuvent généralement pas être piégées ou blessées par le mouvement du sol.",
          "Ce sort ne peut pas manipuler la pierre naturelle ou la construction en pierre. Les rochers et les structures se déplacent pour s'adapter au nouveau terrain. Si la façon dont vous façonnez le terrain rend une structure instable, elle risque de s'effondrer.",
          "De même, ce sort n'affecte pas directement la croissance des plantes. La terre déplacée emporte toutes les plantes avec elle.",
        ],
      },
    ],
  },
  [SpellName.OTILUKES_FREEZING_SPHERE]: {
    paragraphs: [
      {
        content: [
          "Un globe glacial d'énergie froide jaillit du bout de vos doigts jusqu'à un point de votre choix à portée, où il explose dans une sphère de 60 pieds de rayon. Chaque créature dans la zone doit faire un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 10d6 dégâts de froid. En cas de réussite, elle subit la moitié de ces dégâts.",
          "Si le globe frappe une étendue d'eau ou un liquide principalement constitué d'eau (sans compter les créatures aquatiques), il gèle le liquide jusqu'à une profondeur de 6 pouces sur une zone de 30 pieds carrés. Cette glace dure 1 minute. Les créatures qui nageaient à la surface de l'eau gelée sont piégées dans la glace. Une créature piégée peut utiliser une action pour faire un test de Force contre le DC de sauvegarde de votre sort pour se libérer.",
          "Vous pouvez vous abstenir de tirer le globe après avoir terminé le sort, si vous le souhaitez. Un petit globe de la taille d'une pierre de fronde, froid au toucher, apparaît dans votre main. À tout moment, vous ou une créature à qui vous donnez le globe pouvez lancer le globe (à une portée de 40 pieds) ou lancez-le avec une fronde (à la portée normale de la fronde). Il se brise à l'impact, avec le même effet que l'incantation normale du sort. Vous pouvez également poser le globe sans le briser. Après 1 minute, si le globe ne s'est pas déjà brisé, il explose.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
  [SpellName.OTTOS_IRRESTIBLE_DANCE]: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature que vous pouvez voir à portée. La cible commence une danse comique sur place : elle traîne les pieds, tape du pied et gambade pendant toute la durée du sort. Les créatures qui ne peuvent pas être charmées sont immunisées contre ce sort.",
          "Une créature dansante doit utiliser tous ses mouvements pour danser sans quitter son espace et a un désavantage sur les jets de sauvegarde de Dextérité et les jets d'attaque. Tant que la cible est affectée par ce sort, les autres créatures ont un avantage sur les jets d'attaque contre elle. En tant qu'action, une créature dansante fait un jet de sauvegarde de Sagesse pour reprendre le contrôle d'elle-même. En cas de réussite, le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.PLANAR_ALLY]: {
    paragraphs: [
      {
        content: [
          "Vous implorez l'aide d'une entité d'un autre monde. L'être doit vous être connu : un dieu, un primordial, un prince démon ou un autre être doté d'un pouvoir cosmique. Cette entité envoie un céleste, un élémentaire ou un démon qui lui est fidèle pour vous aider, faisant apparaître la créature dans un espace inoccupé à portée. Si vous connaissez le nom d'une créature spécifique, vous pouvez prononcer ce nom lorsque vous lancez ce sort pour demander cette créature, bien que vous puissiez obtenir une créature différente de toute façon (au choix du DM).",
          "Lorsque la créature apparaît, elle n'est pas obligée de se comporter d'une manière particulière. Vous pouvez demander à la créature d'effectuer un service en échange d'un paiement, mais elle n'est pas obligée de le faire. La tâche demandée peut aller de simple (nous faire voler à travers le gouffre ou nous aider à combattre) à complexe (espionner nos ennemis ou nous protéger pendant notre incursion dans le donjon). Vous devez être capable de communiquer avec la créature pour négocier ses services.",
          "Le paiement peut prendre diverses formes. Un céleste peut exiger un don conséquent d'or ou d'objets magiques à un temple allié, tandis qu'un démon peut exiger un sacrifice vivant ou un don de trésor. Certaines créatures peuvent échanger leurs services contre une quête entreprise par vous.",
          "En règle générale, une tâche qui peut être mesurée en minutes nécessite un paiement d'une valeur de 100 PO par minute. Une tâche mesurée en heures nécessite 1 000 PO par heure. Et une tâche mesurée en jours (jusqu'à 10 jours) nécessite 10 000GP par jour. Le DJ peut ajuster ces paiements en fonction des circonstances dans lesquelles vous lancez le sort. Si la tâche est en accord avec l'éthique de la créature, le paiement peut être réduit de moitié ou même supprimé. Les tâches non dangereuses ne nécessitent généralement que la moitié du paiement suggéré, tandis que les tâches particulièrement dangereuses peuvent nécessiter un don plus important. Les créatures acceptent rarement des tâches qui semblent suicidaires.",
          "Une fois que la créature a terminé la tâche, ou lorsque la durée de service convenue expire, la créature retourne sur son plan d'origine après vous avoir fait un rapport, si cela est approprié à la tâche et si possible. Si vous ne parvenez pas à vous mettre d'accord sur un prix pour le service de la créature, la créature retourne immédiatement sur son plan d'origine.",
          "Une créature enrôlée pour rejoindre votre groupe compte comme un membre de celui-ci, recevant une part complète des points d'expérience attribués.",
        ],
      },
    ],
  },
  [SpellName.PROGRAMMED_ILLUSION]: {
    paragraphs: [
      {
        content: [
          "Vous créez une illusion d'un objet, d'une créature ou d'un autre phénomène visible à portée qui s'active lorsqu'une condition spécifique se produit. L'illusion est imperceptible jusqu'à ce moment-là. Elle ne doit pas être plus grande qu'un cube de 30 pieds, et vous décidez lorsque vous lancez le sort comment l'illusion se comporte et quels sons elle fait. Cette performance scénarisée peut durer jusqu'à 5 minutes.",
          "Lorsque la condition que vous spécifiez se produit, l'illusion apparaît et se produit de la manière que vous avez décrite. Une fois que l'illusion a fini de se produire, elle disparaît et reste dormante pendant 10 minutes. Après ce temps, l'illusion peut être réactivée.",
          "La condition de déclenchement peut être aussi générale ou aussi détaillée que vous le souhaitez, bien qu'elle doive être basée sur des conditions visuelles ou audibles qui se produisent à moins de 30 pieds de la zone. Par exemple, vous pouvez créer une illusion de vous-même pour apparaître et avertir les autres qui tentent d'ouvrir une porte piégée, ou vous pouvez régler l'illusion pour qu'elle se déclenche uniquement lorsqu'une créature dit le mot ou la phrase correcte.",
          "Une interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des objets peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, elle peut voir à travers l'image, et tout bruit qu'elle émet lui semble creux.",
        ],
      },
    ],
  },
  [SpellName.SUNBEAM]: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière éclatante jaillit de votre main sur une ligne de 5 pieds de large et 60 pieds de long. Chaque créature de la ligne doit réussir un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 6d8 dégâts radiants et est aveuglée jusqu'à votre prochain tour. En cas de réussite, elle subit la moitié des dégâts et n'est pas aveuglée par ce sort. Les morts-vivants et les vases ont un désavantage sur ce jet de sauvegarde.",
          "Vous pouvez créer une nouvelle ligne de rayonnement par votre action à n'importe quel tour jusqu'à la fin du sort.",
          "Pendant toute la durée du sort, un grain de rayonnement brillant brille dans votre main. Il projette une lumière vive dans un rayon de 30 pieds et une lumière tamisée sur 30 pieds supplémentaires. Cette lumière est la lumière du soleil.",
        ],
      },
    ],
  },
  [SpellName.TRANSPORT_VIA_PLANTS]: {
    paragraphs: [
      {
        content: [
          "Ce sort crée un lien magique entre une plante inanimée de grande taille ou plus à portée et une autre plante, à n'importe quelle distance, sur le même plan d'existence. Vous devez avoir vu ou touché la plante de destination au moins une fois auparavant. Pendant la durée du sort, n'importe quelle créature peut pénétrer dans la plante ciblée et en sortir en utilisant 5 pieds de mouvement.",
        ],
      },
    ],
  },
  [SpellName.TRUE_SEEING]: {
    paragraphs: [
      {
        content: [
          "Ce sort donne à la créature consentante que vous touchez la capacité de voir les choses telles qu'elles sont réellement. Pendant la durée du sort, la créature a la vision pure, remarque les portes secrètes cachées par la magie et peut voir dans le plan éthéré, le tout dans un rayon de 120 pieds.",
        ],
      },
    ],
  },
  [SpellName.WALL_OF_ICE]: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur de glace sur une surface solide à portée. Vous pouvez lui donner la forme d'un dôme hémisphérique ou d'une sphère d'un rayon allant jusqu'à 10 pieds, ou vous pouvez façonner une surface plane composée de dix panneaux de 10 pieds carrés. Chaque panneau doit être contigu à un autre panneau. Quelle que soit sa forme, le mur a une épaisseur de 1 pied et dure toute la durée de l'effet.",
          "Si le mur traverse l'espace d'une créature lorsqu'il apparaît, la créature dans sa zone est poussée d'un côté du mur et doit faire un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 10d6 dégâts de froid, ou la moitié de ces dégâts en cas de réussite.",
          "Le mur est un objet qui peut être endommagé et donc percé. Il a une AC de 12 et 30 points de vie par section de 10 pieds, et il est vulnérable aux dégâts de feu. Réduire une section de 10 pieds de mur à 0 point de vie le détruit et laisse derrière lui une nappe d'air glacial dans l'espace occupé par le mur. Une créature qui se déplace à travers la nappe d'air glaciale doit effectuer un jet de sauvegarde de Constitution pour la première fois au cours d'un tour. Cette créature subit 5d6 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les dégâts infligés par le mur lorsqu'il apparaît augmentent de 2d6, et les dégâts infligés en traversant la nappe d'air glacial augmentent de 1d6, pour chaque niveau d'emplacement au-dessus du 6.",
        ],
      },
    ],
  },
  [SpellName.WALL_OF_THORNS]: {
    paragraphs: [
      {
        content: [
          "Vous créez un mur de broussailles emmêlées, solides et souples, hérissées d'épines acérées comme des aiguilles. Le mur apparaît à portée sur une surface solide et dure toute la durée du sort. Vous choisissez de faire un mur d'une longueur maximale de 60 pieds, d'une hauteur maximale de 10 pieds et d'une épaisseur de 5 pieds, ou un cercle d'un diamètre maximal de 20 pieds et d'une hauteur maximale de 20 pieds et d'une épaisseur de 5 pieds. Le mur bloque la ligne de vue.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 7d8 dégâts perforants, ou la moitié de ces dégâts en cas de réussite.",
          "Une créature peut traverser le mur, bien que lentement et douloureusement. Pour chaque pied parcouru par une créature à travers le mur, elle doit dépenser 1 pieds de mouvement. De plus, la première fois qu'une créature entre dans le mur au cours d'un tour ou y termine son tour, elle doit faire un jet de sauvegarde de Dextérité. Elle subit 7d8 dégâts tranchants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 7 ou supérieur, les deux types de dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 6.",
        ],
      },
    ],
  },
  [SpellName.WIND_WALK]: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à dix créatures consentantes que vous pouvez voir à portée prenez une forme gazeuse pendant la durée du sort, apparaissant comme des volutes de nuages. Sous cette forme de nuage, une créature a une vitesse de vol de 300 pieds et a une résistance aux dégâts des armes non magiques. Les seules actions qu'une créature peut effectuer sous cette forme sont l'action de ruée ou de revenir à sa forme normale. Le retour prend 1 minute, pendant laquelle une créature est immobilisée et ne peut pas bouger. Jusqu'à la fin du sort, une créature peut revenir à sa forme de nuage, ce qui nécessite également la transformation d'une minute.",
          "Si une créature est sous forme de nuage et vole lorsque l'effet prend fin, la créature descend de 60 pieds par round pendant 1 minute jusqu'à ce qu'elle atterrisse, ce qu'elle fait en toute sécurité. Si elle ne peut pas atterrir après 1 minute, la créature tombe de la distance restante.",
        ],
      },
    ],
  },
  [SpellName.WORD_OF_RECALL]: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à cinq créatures consentantes à moins de 5 pieds de vous vous téléportez instantanément vers un sanctuaire préalablement désigné. Vous et toutes les créatures qui se téléportent avec vous apparaissent dans l'espace inoccupé le plus proche de l'endroit que vous avez désigné lorsque vous avez préparé votre sanctuaire (voir ci-dessous). Si vous lancez ce sort sans avoir d'abord préparé un sanctuaire, le sort n'a aucun effet.",
          "Vous devez désigner un sanctuaire en lançant ce sort dans un lieu, comme un temple, dédié ou fortement lié à votre divinité. Si vous tentez de lancer le sort de cette manière dans une zone qui n'est pas dédiée à votre divinité, le sort n'a aucun effet.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
