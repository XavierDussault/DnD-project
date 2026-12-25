import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const SECOND_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.AID]: {
    paragraphs: [
      {
        content: [
          "Votre sort renforce vos alliés en leur conférant endurance et détermination. Choisissez jusqu'à trois créatures à portée. Le maximum de points de vie et les points de vie actuels de chaque cible augmentent de 5 pendant la durée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les points de vie d'une cible augmentent de 5 supplémentaires pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.ALTER_SELF]: {
    paragraphs: [
      {
        content: [
          "Vous prenez une forme différente. Lorsque vous lancez le sort, choisissez l'une des options suivantes, dont les effets durent toute la durée du sort. Pendant la durée du sort, vous pouvez mettre fin à une option comme action pour bénéficier des avantages d'une autre.",
          "<strong>Adaptation aquatique.</strong> Vous adaptez votre corps à un environnement aquatique, en faisant pousser des branchies et des palmures entre vos doigts. Vous pouvez respirer sous l'eau et gagner une vitesse de nage égale à votre vitesse de marche.",
          "<strong>Changement d'apparence.</strong> Vous transformez votre apparence. Vous décidez de votre apparence, notamment de votre taille, de votre poids, de vos traits du visage, du son de votre voix, de la longueur de vos cheveux, de votre coloration et de vos caractéristiques distinctives, le cas échéant. Vous pouvez vous faire apparaître comme un membre d'une autre race, bien qu'aucune de vos statistiques ne change. Vous ne pouvez pas non plus apparaître comme une créature d'une taille différente de la vôtre, et votre forme de base reste la même ; si vous êtes bipède, vous ne pouvez pas utiliser ce sort pour devenir quadrupède, par exemple. À tout moment pendant la durée du sort, vous pouvez utiliser votre action pour changer à nouveau d'apparence de cette manière.",
          "<strong>Armes naturelles.</strong> Vous faites pousser des griffes, des crocs, des épines, des cornes ou une autre arme naturelle de votre choix. Vos coups à mains nues infligent 1d6 dégâts contondants, perforants ou tranchants, selon l'arme naturelle que vous avez choisie, et vous maîtrisez vos coups à mains nues. Enfin, l'arme naturelle est magique et vous avez un bonus de +1 aux jets d'attaque et de dégâts que vous faites en l'utilisant.",
        ],
      },
    ],
  },
  [SpellName.ANIMAL_MESSENGER]: {
    paragraphs: [
      {
        content: [
          `Avec ce sort, vous utilisez un animal pour délivrer un message. Choisissez une petite bête que vous pouvez voir à portée, comme un écureuil, un geai bleu ou une chauve-souris. Vous spécifiez un lieu, que vous devez avoir visité, et un destinataire qui correspond à une description générale, comme "un homme ou une femme vêtu de l'uniforme de la garde de la ville" ou "un nain aux cheveux roux portant un chapeau pointu". Vous prononcez également un message de vingt-cinq mots maximum. La bête ciblée se déplace pendant la durée du sort vers l'emplacement spécifié, parcourant environ 50 miles par 24 heures pour un messager volant, ou 25 miles pour les autres animaux.`,
          "Lorsque le messager arrive, il délivre votre message à la créature que vous avez décrite, en reproduisant le son de votre voix. Le messager ne parle qu'à une créature correspondant à la description que vous avez donnée. Si le messager n'atteint pas sa destination avant la fin du sort, le message est perdu et la bête retourne à l'endroit où vous avez lancé ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, la durée du sort augmente de 48 heures pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.ARCANE_LOCK]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une porte, une fenêtre, un portail, un coffre ou une autre entrée fermée, et elle se verrouille pendant la durée du sort. Vous et les créatures que vous désignez lorsque vous lancez ce sort pouvez ouvrir l'objet normalement. Vous pouvez également définir un mot de passe qui, lorsqu'il est prononcé à moins de 5 pieds de l'objet, supprime ce sort pendant 1 minute. Sinon, il est infranchissable jusqu'à ce qu'il soit brisé ou que le sort soit dissipé ou supprimé. Lancer un coup sur l'objet supprime le verrou arcanique pendant 10 minutes.",
          "Lorsque ce sort est affecté, l'objet est plus difficile à briser ou à forcer; le DC pour le briser ou crocheter une serrure augmente de 10.",
        ],
      },
    ],
  },
  [SpellName.AUGURY]: {
    paragraphs: [
      {
        content: [
          "En jetant des bâtons incrustés de pierres précieuses, en roulant des os de dragon, en disposant des cartes ornées ou en utilisant un autre outil de divination, vous recevez un présage d'une entité d'un autre monde concernant les résultats d'une ligne de conduite spécifique que vous prévoyez de prendre dans les 30 prochaines minutes. Le DM choisit parmi les présages possibles suivants :",
          createUnorderedListDescription([
            "<strong>Bien-être</strong> pour de bons résultats",
            "<strong>Malheur</strong> pour de mauvais résultats",
            "<strong>Bien-être et malheur</strong> pour de bons et de mauvais résultats",
            "<strong>Rien</strong> pour des résultats qui ne sont pas particulièrement bons ou mauvais",
          ]),
          "Le sort ne prend pas en compte les circonstances possibles qui pourraient changer le résultat, comme le lancement de sorts supplémentaires ou la perte ou le gain d'un compagnon.",
          "Si vous lancez le sort deux fois ou plus avant de terminer votre prochain long repos, il y a une chance cumulative de 25 pour cent pour chaque lancement après le premier que vous obteniez une lecture aléatoire. Le DM fait ce jet en secret.",
        ],
      },
    ],
  },
  [SpellName.BARKSKIN]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. Jusqu'à la fin du sort, la peau de la cible a une apparence rugueuse, semblable à de l'écorce, et sa AC ne peut pas être inférieure à 16, quel que soit le type d'armure qu'elle porte.",
        ],
      },
    ],
  },
  [SpellName.BEAST_SENSE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une bête consentante. Pendant la durée du sort, vous pouvez utiliser votre action pour voir à travers les yeux de la bête et entendre ce qu'elle entend, et continuer à le faire jusqu'à ce que vous utilisiez votre action pour retrouver vos sens normaux.",
        ],
      },
    ],
  },
  [SpellName.BLIDNESS_DEAFNESS]: {
    paragraphs: [
      {
        content: [
          "Vous pouvez aveugler ou rendre sourd un ennemi. Choisissez une créature que vous pouvez voir à portée pour effectuer un jet de sauvegarde de Constitution. Si elle échoue, la cible est soit aveuglée, soit rendue sourde (au choix) pendant la durée. À la fin de chacun de ses tours, la cible peut effectuer un jet de sauvegarde de Constitution. En cas de réussite, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.BLUR]: {
    paragraphs: [
      {
        content: [
          "Votre corps devient flou, changeant et vacillant pour tous ceux qui peuvent vous voir. Pendant la durée du sort, toute créature subit un désavantage sur les jets d'attaque contre vous. Un attaquant est immunisé contre cet effet s'il ne compte pas sur la vue, comme avec la vision aveugle, ou s'il peut voir à travers les illusions, comme avec la vision pure.",
        ],
      },
    ],
  },
  [SpellName.BRANDING_SMITE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme avant la fin de ce sort, l'arme brille d'un éclat astral lorsque vous frappez. L'attaque inflige 2d6 dégâts radiants supplémentaires à la cible, qui deviennent visibles si elle est invisible, et la cible projette une faible lumière dans un rayon de 5 pieds et ne peut pas devenir invisible avant la fin du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts supplémentaires augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.CALM_EMOTIONS]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de supprimer les émotions fortes d'un groupe de personnes. Chaque humanoïde dans une sphère de 20 pieds de rayon centrée sur un point que vous choisissez à portée doit effectuer un jet de sauvegarde de Charisme ; une créature peut choisir d'échouer ce jet de sauvegarde si elle le souhaite. Si une créature échoue à son jet de sauvegarde, choisissez l'un des deux effets suivants.",
          "Vous pouvez supprimer tout effet provoquant le charme ou l'effroi d'une cible. Lorsque ce sort se termine, tout effet supprimé reprend, à condition que sa durée n'ait pas expiré entre-temps.",
          "Vous pouvez également rendre une cible indifférente aux créatures de votre choix envers lesquelles elle est hostile. Cette indifférence prend fin si la cible est attaquée ou blessée par un sort ou si elle voit l'un de ses amis se faire blesser. Lorsque le sort se termine, la créature redevient hostile, à moins que le DM n'en décide autrement.",
        ],
      },
    ],
  },
  [SpellName.CLOUD_OF_DAGGERS]: {
    paragraphs: [
      {
        content: [
          "Vous emplissez l'air de dagues tournoyantes dans un cube de 5 pieds de côté, centré sur un point de votre choix à portée. Une créature subit 4d4 dégâts tranchants lorsqu'elle entre dans la zone d'effet du sort pour la première fois lors d'un tour ou y commence son tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort avec un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 2d4 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.CONTINUAL_FLAME]: {
    paragraphs: [
      {
        content: [
          "Une flamme, d'une luminosité équivalente à celle d'une torche, jaillit d'un objet que vous touchez. L'effet ressemble à une flamme ordinaire, mais elle ne crée pas de chaleur et n'utilise pas d'oxygène. Une flamme continue peut être recouverte ou cachée, mais pas étouffée ou éteinte.",
        ],
      },
    ],
  },
  [SpellName.CORDON_OF_ARROWS]: {
    paragraphs: [
      {
        content: [
          "Vous plantez quatre munitions non magiques – des flèches ou des carreaux d’arbalète – dans le sol à portée et vous les recouvrez de magie pour protéger une zone. Jusqu’à la fin du sort, chaque fois qu’une créature autre que vous s’approche à moins de 30 pieds des munitions pour la première fois au cours d’un tour ou termine son tour à cet endroit, une munition s’envole pour la frapper. La créature doit réussir un jet de sauvegarde de Dextérité ou subir 1d6 dégâts perforants. La munition est alors détruite. Le sort prend fin lorsqu’il ne reste plus de munitions.",
          "Lorsque vous lancez ce sort, vous pouvez désigner les créatures de votre choix et le sort les ignore.",
          "<strong>Aux niveaux supérieurs.</strong>Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, la quantité de munitions pouvant être affectée augmente de deux pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.CROWN_OF_MADNESS]: {
    paragraphs: [
      {
        content: [
          "Un humanoïde de votre choix que vous pouvez voir à portée doit réussir un jet de sauvegarde de Sagesse ou être charmé par vous pendant la durée du sort. Tant que la cible est charmée de cette manière, une couronne tordue de fer déchiqueté apparaît sur sa tête et une folie brille dans ses yeux.",
          "La cible charmée doit utiliser son action avant de se déplacer à chacun de ses tours pour effectuer une attaque au corps à corps contre une créature autre qu'elle-même que vous choisissez mentalement. La cible peut agir normalement à son tour si vous ne choisissez aucune créature ou si aucune n'est à sa portée.",
          "Lors de vos tours suivants, vous devez utiliser votre action pour garder le contrôle sur la cible, sinon le sort se termine. De plus, la cible peut effectuer un jet de sauvegarde de Sagesse à la fin de chacun de ses tours. En cas de réussite, le sort se termine.",
        ],
      },
    ],
  },
  [SpellName.DARKNESS]: {
    paragraphs: [
      {
        content: [
          "Les ténèbres magiques se propagent à partir d'un point que vous choisissez dans la portée pour remplir une sphère de 15 pieds de rayon pendant la durée du sort. Les ténèbres se propagent dans les coins. Une créature avec la vision dans le noir ne peut pas voir à travers ces ténèbres, et la lumière non magique ne peut pas les éclairer.",
          "Si le point que vous choisissez se trouve sur un objet que vous tenez ou qui n'est pas porté ou transporté, les ténèbres émanent de l'objet et se déplacent avec lui. Couvrir complètement la source des ténèbres avec un objet opaque, comme un bol ou un casque, bloque les ténèbres.",
          "Si une partie de la zone de ce sort chevauche une zone de lumière créée par un sort de niveau 2 ou inférieur, le sort qui a créé la lumière est dissipé.",
        ],
      },
    ],
  },
  [SpellName.DARKVISION]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante pour lui accorder la capacité de voir dans le noir. Pendant la durée du sort, cette créature a une vision dans le noir jusqu'à une portée de 60 pieds.",
        ],
      },
    ],
  },
  [SpellName.DETECT_THOUGHTS]: {
    paragraphs: [
      {
        content: [
          "Pendant la durée du sort, vous pouvez lire les pensées de certaines créatures. Lorsque vous lancez le sort et comme action à chaque tour jusqu'à la fin du sort, vous pouvez concentrer votre esprit sur n'importe quelle créature que vous pouvez voir à moins de 30 pieds de vous. Si la créature que vous choisissez a une Intelligence de 3 ou moins ou ne parle aucune langue, la créature n'est pas affectée.",
          "Vous apprenez d'abord les pensées superficielles de la créature, ce qui occupe le plus son esprit à ce moment-là. En tant qu'action, vous pouvez soit déplacer votre attention vers les pensées d'une autre créature, soit tenter de sonder plus profondément l'esprit de la même créature. Si vous sondez plus profondément, la cible doit effectuer un jet de sauvegarde de Sagesse. Si elle échoue, vous obtenez un aperçu de son raisonnement (le cas échéant), de son état émotionnel et de quelque chose qui pèse lourd dans son esprit (comme quelque chose qui l'inquiète, qu'elle aime ou déteste). Si elle réussit, le sort se termine. Dans tous les cas, la cible sait que vous sondez son esprit, et à moins que vous ne déplaciez votre attention vers les pensées d'une autre créature, la créature peut utiliser son action à son tour pour faire un test d'Intelligence contesté par votre test d'Intelligence ; s'il réussit, le sort prend fin.",
          "Les questions verbales adressées à la créature ciblée façonnent naturellement le cours de ses pensées, ce sort est donc particulièrement efficace dans le cadre d'un interrogatoire.",
          "Vous pouvez également utiliser ce sort pour détecter la présence de créatures pensantes que vous ne pouvez pas voir. Lorsque vous lancez le sort ou par votre action pendant la durée, vous pouvez rechercher des pensées dans un rayon de 30 pieds autour de vous. Le sort peut pénétrer les barrières, mais 2 pieds de roche, 2 pouces de tout métal autre que le plomb ou une fine feuille de plomb vous bloquent. Vous ne pouvez pas détecter une créature avec une Intelligence de 3 ou moins ou une créature qui ne parle aucune langue.",
          "Une fois que vous avez détecté la présence d'une créature de cette manière, vous pouvez lire ses pensées pendant le reste de la durée comme décrit ci-dessus, même si vous ne pouvez pas la voir, mais elle doit toujours être à portée.",
        ],
      },
    ],
  },
  [SpellName.ENHANCE_ABILITY]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature et lui accordez une amélioration magique. Choisissez l'un des effets suivants; la cible gagne cet effet jusqu'à la fin du sort.",
          "<strong>Endurance de l'ours.</strong> La cible a l'avantage aux tests de Constitution. Elle gagne également 2d6 points de vie temporaires, qui sont perdus lorsque le sort se termine.",
          "<strong>Force du taureau.</strong> La cible a l'avantage aux tests de Force, et sa capacité de charge double.",
          "<strong>Grâce du chat.</strong> La cible a l'avantage aux tests de Dextérité. Elle ne subit pas non plus de dégâts en tombant de 20 pieds ou moins si elle n'est pas neutralisée.",
          "<strong>Splendeur de l'aigle.</strong> La cible a l'avantage aux tests de Charisme.",
          "<strong>Ruse du renard.</strong> La cible a l'avantage aux tests d'Intelligence.",
          "<strong>Sagesse du hibou.</strong> La cible a l'avantage de Sagesse contrôles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement supérieur au niveau 2.",
        ],
      },
    ],
  },
  [SpellName.ENLARGE_REDUCE]: {
    paragraphs: [
      {
        content: [
          "Vous faites grandir ou rapetisser une créature ou un objet que vous pouvez voir à portée pendant la durée du sort. Choisissez une créature ou un objet qui n'est ni porté ni transporté. Si la cible ne le souhaite pas, elle peut effectuer un jet de sauvegarde de Constitution. En cas de réussite, le sort n'a aucun effet.",
          "Si la cible est une créature, tout ce qu'elle porte et transporte change de taille avec elle. Tout objet laissé tomber par une créature affectée revient immédiatement à sa taille normale.",
          "<strong>Agrandir.</strong> La taille de la cible double dans toutes les dimensions et son poids est multiplié par huit. Cette croissance augmente sa taille d'une catégorie - de Moyenne à Grande, par exemple. S'il n'y a pas assez de place pour que la cible double sa taille, la créature ou l'objet atteint la taille maximale possible dans l'espace disponible. Jusqu'à la fin du sort, la cible a également un avantage aux tests de Force et aux jets de sauvegarde de Force. Les armes de la cible grandissent également pour correspondre à sa nouvelle taille. Tant que ces armes sont agrandies, les attaques de la cible avec elles infligent 1d4 dégâts supplémentaires.",
          "<strong>Réduction.</strong> La taille de la cible est divisée par deux dans toutes les dimensions, et son poids est réduit à un huitième de la taille normale. Cette réduction diminue sa taille d'une catégorie, de moyenne à petite, par exemple. Jusqu'à la fin du sort, la cible a également un désavantage aux tests de Force et aux jets de sauvegarde de Force. Les armes de la cible rétrécissent également pour correspondre à sa nouvelle taille. Tant que ces armes sont réduites, les attaques de la cible avec elles infligent 1d4 dégâts de moins (cela ne peut pas réduire les dégâts en dessous de 1).",
        ],
      },
    ],
  },
  [SpellName.ENTHRALL]: {
    paragraphs: [
      {
        content: [
          "Vous tissez une chaîne de mots distrayants, obligeant les créatures de votre choix que vous pouvez voir à portée et qui peuvent vous entendre à effectuer un jet de sauvegarde de Sagesse. Toute créature qui ne peut pas être charmée réussit automatiquement ce jet de sauvegarde, et si vous ou vos compagnons combattez une créature, elle a l'avantage sur le jet de sauvegarde. En cas d'échec, la cible a un désavantage sur les jets de Sagesse (Perception) effectués pour percevoir toute créature autre que vous jusqu'à ce que le sort se termine ou jusqu'à ce que la cible ne puisse plus vous entendre. Le sort se termine si vous êtes incapable de parler ou si vous ne pouvez plus parler.",
        ],
      },
    ],
  },
  [SpellName.FIND_STEED]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un esprit qui prend la forme d'un destrier exceptionnellement intelligent, fort et loyal, créant avec lui un lien durable. Apparaissant dans un espace inoccupé à portée, le destrier prend une forme que vous choisissez : un cheval de guerre, un poney, un chameau, un élan ou un dogue. (Votre DM peut autoriser d'autres animaux à être invoqués comme destriers.) Le destrier a les statistiques de la forme choisie, bien qu'il soit céleste, féerique ou démoniaque (à votre choix) au lieu de son type normal. De plus, si votre destrier a une Intelligence de 5 ou moins, son Intelligence devient 6, et il acquiert la capacité de comprendre une langue de votre choix que vous parlez.",
          "Votre destrier vous sert de monture, en combat comme en extérieur, et vous avez un lien instinctif avec lui qui vous permet de combattre comme une unité homogène. Lorsque vous êtes monté sur votre destrier, vous pouvez faire en sorte que tout sort que vous lancez qui ne cible que vous cible également votre destrier.",
          "Lorsque le destrier tombe à 0 point de vie, il disparaît, ne laissant derrière lui aucune forme physique. Vous pouvez également renvoyer votre destrier à tout moment comme action, ce qui le fait disparaître. Dans les deux cas, lancer à nouveau ce sort invoque le même destrier, restauré à son maximum de points de vie.",
          "Tant que votre destrier est à 1 mile de vous, vous pouvez communiquer entre vous par télépathie.",
          "Vous ne pouvez pas avoir plus d'un destrier lié par ce sort à la fois. En tant qu'action, vous pouvez libérer le destrier de son lien à tout moment, ce qui le fait disparaître.",
        ],
      },
    ],
  },
  [SpellName.FIND_TRAPS]: {
    paragraphs: [
      {
        content: [
          "Vous sentez la présence de tout piège à portée qui se trouve dans votre champ de vision. Un piège, dans le cadre de ce sort, inclut tout ce qui pourrait infliger un effet soudain ou inattendu que vous considérez comme nuisible ou indésirable, ce qui a été spécifiquement prévu comme tel par son créateur. Ainsi, le sort détecterait une zone affectée par le sort d'alarme, un glyphe de protection ou un piège mécanique, mais il ne révélerait pas une faiblesse naturelle du sol, un plafond instable ou un gouffre caché.",
          "Ce sort révèle simplement qu'un piège est présent. Vous n'apprenez pas l'emplacement de chaque piège, mais vous apprenez la nature générale du danger posé par un piège que vous sentez.",
        ],
      },
    ],
  },
  [SpellName.FLAME_BLADE]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une lame ardente dans votre main libre. La lame est de taille et de forme similaires à un cimeterre, et elle dure toute la durée du sort. Si vous lâchez la lame, elle disparaît, mais vous pouvez l'invoquer à nouveau en tant qu'action bonus.",
          "Vous pouvez utiliser votre action pour effectuer une attaque de mêlée avec la lame ardente. En cas de succès, la cible subit 3d6 dégâts de feu.",
          "La lame ardente projette une lumière vive dans un rayon de 10 pieds et une lumière tamisée sur 10 pieds supplémentaires.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 tous les deux niveaux d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.FLAMING_SPHERE]: {
    paragraphs: [
      {
        content: [
          "Une sphère de feu de 5 pieds de diamètre apparaît dans un espace inoccupé de votre choix à portée et dure toute la durée du sort. Toute créature qui termine son tour à 5 pieds ou moins de la sphère doit effectuer un jet de sauvegarde de Dextérité. La créature subit 2d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "En tant qu'action bonus, vous pouvez déplacer la sphère jusqu'à 30 pieds. Si vous enfoncez la sphère dans une créature, cette créature doit effectuer le jet de sauvegarde contre les dégâts de la sphère, et la sphère s'arrête de bouger ce tour-ci.",
          "Lorsque vous déplacez la sphère, vous pouvez la diriger par-dessus des barrières jusqu'à 5 pieds de haut et la faire sauter par-dessus des fosses jusqu'à 10 pieds de large. La sphère enflamme les objets inflammables qui ne sont pas portés ou transportés, et elle diffuse une lumière vive dans un rayon de 20 pieds et une lumière tamisée sur 20 pieds supplémentaires.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou plus, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 2e.",
        ],
      },
    ],
  },
  [SpellName.GENTLE_REPOSE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez un cadavre ou d'autres restes. Pendant la durée, la cible est protégée de la décomposition et ne peut pas devenir morte-vivante.",
          "Le sort prolonge également efficacement le délai de résurrection de la cible, car les jours passés sous l'influence de ce sort ne comptent pas dans le délai de Résurrection des morts.",
        ],
      },
    ],
  },
  [SpellName.GUST_OF_WIND]: {
    paragraphs: [
      {
        content: [
          "Une ligne de vent fort de 60 pieds de long et 10 pieds de large souffle depuis vous dans une direction que vous choisissez pendant la durée du sort. Chaque créature qui commence son tour dans la ligne doit réussir un jet de sauvegarde de Force ou être poussée à 15 pieds de vous dans une direction suivant la ligne.",
          "Toute créature dans la ligne doit dépenser 2 pieds de mouvement pour chaque pied qu'elle se déplace lorsqu'elle se rapproche de vous.",
          "La rafale disperse du gaz ou de la vapeur, et éteint les bougies, les torches et autres flammes non protégées similaires dans la zone. Elle fait danser sauvagement les flammes protégées, comme celles des lanternes, et a 50% de chances de les éteindre.",
          "En tant qu'action bonus à chacun de vos tours avant la fin du sort, vous pouvez changer la direction dans laquelle la ligne souffle depuis vous.",
        ],
      },
    ],
  },
  [SpellName.HEAT_METAL]: {
    paragraphs: [
      {
        content: [
          "Choisissez un objet en métal manufacturé, comme une arme en métal ou une armure en métal lourd ou moyen, que vous pouvez voir à portée. Vous faites briller l'objet d'un rouge ardent. Toute créature en contact physique avec l'objet subit 2d8 dégâts de feu lorsque vous lancez le sort. Jusqu'à la fin du sort, vous pouvez utiliser une action bonus à chacun de vos tours suivants pour provoquer à nouveau ces dégâts.",
          "Si une créature tient ou porte l'objet et subit des dégâts de celui-ci, elle doit réussir un jet de sauvegarde de Constitution ou laisser tomber l'objet si elle le peut. Si elle ne laisse pas tomber l'objet, elle a un désavantage aux jets d'attaque et aux tests d'attribut jusqu'au début de votre prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.HOLD_PERSON]: {
    paragraphs: [
      {
        content: [
          "Choisissez un humanoïde que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou être paralysée pendant la durée. À la fin de chacun de ses tours, la cible peut effectuer un autre jet de sauvegarde de Sagesse. En cas de réussite, le sort se termine sur la cible.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler un humanoïde supplémentaire pour chaque niveau d'emplacement supérieur au niveau 2. Les humanoïdes doivent être à moins de 30 pieds l'un de l'autre lorsque vous les ciblez.",
        ],
      },
    ],
  },
  [SpellName.INVISIBILITY]: {
    paragraphs: [
      {
        content: [
          "Une créature que vous touchez devient invisible jusqu'à la fin du sort. Tout ce que la cible porte ou transporte est invisible tant qu'il est sur la personne de la cible. Le sort prend fin pour une cible qui attaque ou lance un sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement supérieur au 2.",
        ],
      },
    ],
  },
  [SpellName.KNOCK]: {
    paragraphs: [
      {
        content: [
          "Choisissez un objet que vous pouvez voir à portée. L'objet peut être une porte, une boîte, un coffre, un ensemble de menottes, un cadenas ou un autre objet contenant un moyen ordinaire ou magique qui empêche l'accès.",
          "Une cible maintenue fermée par un verrou ordinaire ou qui est coincée ou barrée devient déverrouillée, décoincée ou débarrée. Si l'objet a plusieurs verrous, un seul d'entre eux est déverrouillé.",
          "Si vous choisissez une cible maintenue fermée par Verrou arcanique, ce sort est supprimé pendant 10 minutes, pendant lesquelles la cible peut être ouverte et fermée normalement.",
          "Lorsque vous lancez le sort, un coup fort, audible jusqu'à 300 pieds de distance, émane de l'objet ciblé.",
        ],
      },
    ],
  },
  [SpellName.LESSER_RESTORATION]: {
    paragraphs: [
      {
        content: [
          "«Vous touchez une créature et vous pouvez mettre fin à une maladie ou à un état qui l'affecte. L'état peut être aveuglant, assourdissant, paralysé ou empoisonné. »,",
        ],
      },
    ],
  },
  [SpellName.LEVITATE]: {
    paragraphs: [
      {
        content: [
          "Une créature ou un objet libre de votre choix que vous pouvez voir à portée s'élève verticalement, jusqu'à 20 pieds, et reste suspendu là pendant toute la durée du sort. Le sort peut faire léviter une cible pesant jusqu'à 5000 livres. Une créature non consentante qui réussit un jet de sauvegarde de Constitution n'est pas affectée.",
          "La cible ne peut se déplacer qu'en poussant ou en tirant contre un objet fixe ou une surface à portée (comme un mur ou un plafond), ce qui lui permet de se déplacer comme si elle grimpait. Vous pouvez modifier l'altitude de la cible jusqu'à 20 pieds dans les deux sens pendant votre tour. Si vous êtes la cible, vous pouvez vous déplacer vers le haut ou vers le bas dans le cadre de votre déplacement. Sinon, vous pouvez utiliser votre action pour déplacer la cible, qui doit rester à portée du sort.",
          "Lorsque le sort se termine, la cible flotte doucement vers le sol si elle est toujours en l'air.",
        ],
      },
    ],
  },
  [SpellName.LOCATE_ANIMALS_OR_PLANTS]: {
    paragraphs: [
      {
        content: [
          "Décrivez ou nommez un type spécifique de bête ou de plante. En vous concentrant sur la voix de la nature dans votre environnement, vous apprenez la direction et la distance jusqu'à la créature ou la plante la plus proche de cette espèce dans un rayon de 5 miles, s'il y en a.",
        ],
      },
    ],
  },
  [SpellName.LOCATE_OBJECT]: {
    paragraphs: [
      {
        content: [
          "Décrivez ou nommez un objet qui vous est familier. Vous sentez la direction de l'emplacement de l'objet, tant que cet objet se trouve à moins de 1 000 pieds de vous. Si l'objet est en mouvement, vous connaissez la direction de son mouvement.",
          "Le sort peut localiser un objet spécifique que vous connaissez, à condition que vous l'ayez vu de près - à moins de 30 pieds - au moins une fois. Alternativement, le sort peut localiser l'objet le plus proche d'un type particulier, comme un certain type de vêtement, de bijoux, de meubles, d'outils ou d'armes.",
          "Ce sort ne peut pas localiser un objet si une épaisseur de plomb, même une fine feuille, bloque un chemin direct entre vous et l'objet.",
        ],
      },
    ],
  },
  [SpellName.MAGIC_MOUTH]: {
    paragraphs: [
      {
        content: [
          "Vous implantez un message dans un objet à portée, un message qui est prononcé lorsqu'une condition de déclenchement est remplie. Choisissez un objet que vous pouvez voir et qui n'est pas porté ou transporté par une autre créature. Ensuite, prononcez le message, qui doit contenir 25 mots ou moins, bien qu'il puisse être délivré sur une période allant jusqu'à 10 minutes. Enfin, déterminez la circonstance qui déclenchera le sort pour délivrer votre message.",
          "Lorsque cette circonstance se produit, une bouche magique apparaît sur l'objet et récite le message avec votre voix et au même volume que vous avez parlé. Si l'objet que vous avez choisi a une bouche ou quelque chose qui ressemble à une bouche (par exemple, la bouche d'une statue), la bouche magique apparaît à cet endroit pour que les mots semblent provenir de la bouche de l'objet. Lorsque vous lancez ce sort, vous pouvez faire en sorte que le sort se termine après avoir délivré son message, ou qu'il reste et répète son message chaque fois que le déclencheur se produit.",
          "La circonstance de déclenchement peut être aussi générale ou aussi détaillée que vous le souhaitez, bien qu'elle doive être basée sur des conditions visuelles ou audibles qui se produisent à moins de 30 pieds de l'objet. Par exemple, vous pouvez demander à la bouche de parler lorsqu'une créature se déplace à moins de 30 pieds de l'objet ou lorsqu'une cloche en argent sonne à moins de 30 pieds de celui-ci. ",
        ],
      },
    ],
  },
  [SpellName.MAGIC_WEAPON]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une arme non magique. Jusqu'à la fin du sort, cette arme devient une arme magique avec un bonus de +1 aux jets d'attaque et de dégâts.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, le bonus augmente à +2. Lorsque vous utilisez un emplacement de sort de niveau 6 ou supérieur, le bonus augmente à +3.",
        ],
      },
    ],
  },
  [SpellName.MELFS_ACID_ARROW]: {
    paragraphs: [
      {
        content: [
          "Une flèche verte scintillante fonce vers une cible à portée et explose dans un jet d'acide. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit immédiatement 4d4 dégâts d'acide et 2d4 dégâts d'acide à la fin de son prochain tour. En cas d'échec, la flèche éclabousse la cible d'acide pour la moitié des dégâts initiaux et aucun dégât à la fin de son prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts (initial et ultérieur) augmentent de 1d4 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.MIRROR_IMAGE]: {
    paragraphs: [
      {
        content: [
          "Trois copies illusoires de vous-même apparaissent dans votre espace. Jusqu'à la fin du sort, les copies se déplacent avec vous et imitent vos actions, changeant de position de sorte qu'il est impossible de savoir quelle image est réelle. Vous pouvez utiliser votre action pour faire disparaître les copies illusoires.",
          "Chaque fois qu'une créature vous cible avec une attaque pendant la durée du sort, lancez un d20 pour déterminer si l'attaque cible plutôt l'une de vos copies.",
          "Si vous avez trois copies, vous devez obtenir un 6 ou plus pour changer la cible de l'attaque en une copie. Avec deux copies, vous devez obtenir un 8 ou plus. Avec une copie, vous devez obtenir un 11 ou plus.",
          "La AC d'une copie est égale à 10 + votre modificateur de Dextérité. Si une attaque touche une copie, la copie est détruite. Une copie ne peut être détruite que par une attaque qui la touche. Elle ignore tous les autres dégâts et effets. Le sort se termine lorsque les trois copies sont détruites.",
          "Une créature n'est pas affectée par ce sort si elle ne peut pas voir, s'il s'appuie sur d'autres sens que la vue, comme la vision aveugle, ou s'il peut percevoir des illusions comme fausses, comme avec la vision vraie. ",
        ],
      },
    ],
  },
  [SpellName.MISTY_STEP]: {
    paragraphs: [
      {
        content: [
          "Brièvement entouré d'une brume argentée, vous vous téléportez jusqu'à 30 pieds dans un espace inoccupé que vous pouvez voir.",
        ],
      },
    ],
  },
  [SpellName.MOONBEAM]: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière pâle argentée brille dans un cylindre de 5 pieds de rayon et 40 pieds de haut centré sur un point à portée. Jusqu'à la fin du sort, une faible lumière remplit le cylindre.",
          "Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, elle est engloutie dans des flammes fantomatiques qui provoquent une douleur brûlante, et elle doit faire un jet de sauvegarde de Constitution. Elle subit 2d10 dégâts radiants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Un métamorphe fait son jet de sauvegarde avec désavantage. S'il échoue, il revient aussi instantanément à sa forme d'origine et ne peut pas prendre une forme différente jusqu'à ce qu'il quitte la lumière du sort.",
          "À chacun de vos tours après avoir lancé ce sort, vous pouvez utiliser une action pour déplacer le rayon jusqu'à 60 pieds dans n'importe quelle direction.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement supérieur au 2e.",
        ],
      },
    ],
  },
  [SpellName.NYSTULS_MAGIC_AURA]: {
    paragraphs: [
      {
        content: [
          "Vous placez une illusion sur une créature ou un objet que vous touchez afin que les sorts de divination révèlent de fausses informations à son sujet. La cible peut être une créature consentante ou un objet qui n'est pas porté par une autre créature.",
          "Lorsque vous lancez le sort, choisissez l'un ou les deux effets suivants. L'effet dure pendant toute la durée. Si vous lancez ce sort sur la même créature ou le même objet tous les jours pendant 30 jours, en lui appliquant le même effet à chaque fois, l'illusion dure jusqu'à ce qu'elle soit dissipée.",
          "<strong>Fausse aura.</strong> Vous modifiez la façon dont la cible apparaît aux sorts et aux effets magiques, tels que Détection de la magie, qui détectent les auras magiques. Vous pouvez faire en sorte qu'un objet non magique paraisse magique, qu'un objet magique paraisse non magique ou que l'aura magique de l'objet paraisse appartenir à une école de magie spécifique de votre choix. Lorsque vous utilisez cet effet sur un objet, vous pouvez rendre la fausse magie apparente à toute créature qui manipule l'objet.",
          "<strong>Masque.</strong> Vous modifiez la façon dont la cible apparaît aux sorts et effets magiques qui détectent les types de créatures, comme le Sens divin d'un paladin ou le déclenchement d'un sort symbole. Vous choisissez un type de créature et les autres sorts et effets magiques traitent la cible comme s'il s'agissait d'une créature de ce type ou de cet alignement.",
        ],
      },
    ],
  },
  [SpellName.PASS_WITHOUT_TRACE]: {
    paragraphs: [
      {
        content: [
          "Un voile d'ombres et de silence émane de vous, vous masquant, vous et vos compagnons, de toute détection. Pendant la durée du sort, chaque créature que vous choisissez dans un rayon de 30 pieds autour de vous (y compris vous-même) a un bonus de +10 aux tests de Dextérité (Discrétion) et ne peut être pistée que par des moyens magiques. Une créature qui reçoit ce bonus ne laisse derrière elle aucune trace de son passage.",
        ],
      },
    ],
  },
  [SpellName.PHANTASMAL_FORCE]: {
    paragraphs: [
      {
        content: [
          "Vous créez une illusion qui prend racine dans l'esprit d'une créature visible à portée. La cible doit effectuer un jet de sauvegarde d'Intelligence. En cas d'échec, vous créez un objet, une créature ou un autre phénomène visible fantasmatique de votre choix, ne dépassant pas un cube de 10 pieds et perceptible uniquement par la cible pendant la durée du sort. Ce sort n'a aucun effet sur les morts-vivants ni sur les créatures artificielles.",
          "Le fantasme inclut le son, la température et d'autres stimuli, également visibles uniquement par la créature.",
          "La cible peut utiliser son action pour examiner le fantasme avec un jet d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. En cas de réussite, la cible réalise que le fantasme est une illusion et le sort prend fin.",
          "Tant qu'une cible est affectée par le sort, elle traite le fantasme comme s'il était réel. Elle rationalise toute conséquence illogique d'une interaction avec le fantasme. Par exemple, une cible tentant de traverser un pont fantasmatique. Le fantôme qui enjambe un gouffre tombe dès qu'il pose le pied sur le pont. Si la cible survit à la chute, elle croit toujours à l'existence du pont et invente une autre explication: elle a été poussée, a glissé ou a été renversée par un vent violent.",
          "Une cible affectée est tellement convaincue de la réalité du fantôme qu'elle peut même subir des dégâts de l'illusion. Un fantôme créé pour apparaître comme une créature peut l'attaquer. De même, un fantôme créé pour apparaître comme du feu, une flaque d'acide ou de la lave peut brûler la cible. À chaque round de votre tour, le fantôme peut infliger 1d6 dégâts psychiques à la cible si elle se trouve dans sa zone d'effet ou à moins de 5 pieds de lui, à condition que l'illusion représente une créature ou un danger qui pourrait logiquement infliger des dégâts, par exemple en attaquant. La cible perçoit les dégâts comme étant d'un type approprié à l'illusion.",
        ],
      },
    ],
  },
  [SpellName.PRAYER_OF_HEALING]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à six créatures de votre choix que vous pouvez voir à portée récupèrent chacune des points de vie égaux à 2d8 + votre modificateur de capacité d'incantation. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les soins augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.PROTECTION_FROM_POISON]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature. Si elle est empoisonnée, vous neutralisez le poison. Si plusieurs poisons affectent la cible, vous neutralisez un poison dont vous savez qu'il est présent, ou vous en neutralisez un au hasard.",
          "Pendant la durée, la cible a un avantage aux jets de sauvegarde contre l'empoisonnement, et elle a une résistance aux dégâts de poison.",
        ],
      },
    ],
  },
  [SpellName.RAY_OF_ENFEEBLEMENT]: {
    paragraphs: [
      {
        content: [
          "Un rayon noir d'énergie énervante jaillit de votre doigt vers une créature à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible n'inflige que la moitié des dégâts avec les attaques d'armes qui utilisent la Force jusqu'à la fin du sort.",
          "À la fin de chacun des tours de la cible, elle peut effectuer un jet de sauvegarde de Constitution contre le sort. En cas de réussite, le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.ROPE_TRICK]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une longueur de corde qui mesure jusqu'à 60 pieds de long. Une extrémité de la corde s'élève alors dans les airs jusqu'à ce que toute la corde soit suspendue perpendiculairement au sol. À l'extrémité supérieure de la corde, une entrée invisible s'ouvre sur un espace extradimensionnel qui dure jusqu'à la fin du sort.",
          "L'espace extradimensionnel peut être atteint en grimpant au sommet de la corde. L'espace peut contenir jusqu'à huit créatures de taille moyenne ou plus petites. La corde peut être tirée dans l'espace, ce qui fait disparaître la corde de la vue à l'extérieur de l'espace.",
          "Les attaques et les sorts ne peuvent pas traverser l'entrée vers ou hors de l'espace extradimensionnel, mais ceux qui se trouvent à l'intérieur peuvent voir à travers comme à travers une fenêtre de 3 pieds sur 5 pieds centrée sur la corde.",
          "Tout ce qui se trouve à l'intérieur de l'espace extradimensionnel disparaît lorsque le sort se termine.",
        ],
      },
    ],
  },
  [SpellName.SCORCHING_RAY]: {
    paragraphs: [
      {
        content: [
          "Vous créez trois rayons de feu et les lancez sur des cibles à portée. Vous pouvez les lancer sur une ou plusieurs cibles.",
          "Faites une attaque de sort à distance pour chaque rayon. En cas de succès, la cible subit 2d6 dégâts de feu.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, vous créez un rayon supplémentaire pour chaque niveau d'emplacement supérieur au 2.",
        ],
      },
    ],
  },
  [SpellName.SEE_INVISIBILITY]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée, vous voyez des créatures et des objets invisibles comme s'ils étaient visibles, et vous pouvez voir dans le plan éthéré. Les créatures et les objets éthérés apparaissent fantomatiques et translucides.",
        ],
      },
    ],
  },
  [SpellName.SHATTER]: {
    paragraphs: [
      {
        content: [
          "Un bruit de sonnerie soudain, fort et douloureusement intense, éclate d'un point de votre choix à portée. Chaque créature dans une sphère de 10 pieds de rayon centrée sur ce point doit effectuer un jet de sauvegarde de Constitution. Une créature subit 3d8 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature faite de matériaux inorganiques tels que la pierre, le cristal ou le métal subit un désavantage sur ce jet de sauvegarde.",
          "Un objet non magique qui n'est pas porté ou transporté subit également les dégâts s'il se trouve dans la zone d'effet du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.SILENCE]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée de l'effet, aucun son ne peut être émis ou traverser une sphère de 20 pieds de rayon centrée sur un point que vous choisissez et qui se trouve à portée. Toute créature ou objet entièrement à l'intérieur de la sphère est immunisé contre les dégâts de foudre, et les créatures sont assourdies lorsqu'elles sont entièrement à l'intérieur. Il est impossible de lancer un sort comprenant une composante verbale à cet endroit.",
        ],
      },
    ],
  },
  [SpellName.SPIDER_CLIMB]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, une créature consentante que vous touchez acquiert la capacité de monter, de descendre et de traverser des surfaces verticales, ainsi que de se déplacer à l'envers le long des plafonds, tout en gardant les mains libres. La cible acquiert également une vitesse d'escalade égale à sa vitesse de marche.",
        ],
      },
    ],
  },
  [SpellName.SPIKE_GROWTH]: {
    paragraphs: [
      {
        content: [
          "Le sol dans un rayon de 20 pieds centré sur un point à portée se tord et fait pousser des pointes et des épines dures. La zone devient un terrain difficile pendant la durée du sort. Lorsqu'une créature se déplace dans ou à l'intérieur de la zone, elle subit 2d4 dégâts perforants pour chaque 5 pieds parcouru.",
          "La transformation du sol est camouflée pour paraître naturelle. Toute créature qui ne peut pas voir la zone au moment où le sort est lancé doit faire un test de Sagesse (Perception) contre le DC de sauvegarde de votre sort pour reconnaître le terrain comme dangereux avant d'y entrer.",
        ],
      },
    ],
  },
  [SpellName.SPIRITUAL_WEAPON]: {
    paragraphs: [
      {
        content: [
          "Vous créez une arme spectrale flottante à portée qui dure pendant la durée de ce sort ou jusqu'à ce que vous le lanciez à nouveau. Lorsque vous lancez le sort, vous pouvez effectuer une attaque de sort au corps à corps contre une créature à 5 pieds ou moins de l'arme. En cas de succès, la cible subit des dégâts de force égaux à 1d8 + votre modificateur de capacité d'incantation de sorts.",
          "En tant qu'action bonus lors de votre tour, vous pouvez déplacer l'arme jusqu'à 20 pieds et répéter l'attaque contre une créature à 5 pieds ou moins de celle-ci.",
          "L'arme peut prendre la forme de votre choix. Les prêtres des divinités associées à une arme particulière (comme Saint Cuthbert est connu pour sa masse et Thor pour son marteau) font en sorte que l'effet de ce sort ressemble à cette arme.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou supérieur, les dégâts augmentent de 1d8 tous les deux niveaux d'emplacement au-dessus du niveau 2.",
        ],
      },
    ],
  },
  [SpellName.SUGGESTION]: {
    paragraphs: [
      {
        content: [
          "Vous suggérez une ligne de conduite (limitée à une phrase ou deux) et influencez magiquement une créature que vous pouvez voir à portée de vous et qui peut vous entendre et vous comprendre. Les créatures qui ne peuvent pas être charmées sont immunisées contre cet effet. La suggestion doit être formulée de manière à ce que la ligne de conduite paraisse raisonnable. Demander à la créature de se poignarder, de se jeter sur une lance, de s'immoler ou de faire un autre acte manifestement nuisible met fin au sort.",
          "La cible doit faire un jet de sauvegarde de Sagesse. En cas d'échec, elle poursuit la ligne de conduite que vous avez décrite au mieux de ses capacités. La ligne de conduite suggérée peut se poursuivre pendant toute la durée. Si l'activité suggérée peut être accomplie en moins de temps, le sort se termine lorsque le sujet termine ce qu'on lui a demandé de faire.",
          "Vous pouvez également spécifier des conditions qui déclencheront une activité spéciale pendant la durée. Par exemple, vous pouvez suggérer qu'un chevalier donne son cheval de guerre au premier mendiant qu'il rencontre. Si la condition n'est pas remplie avant l'expiration du sort, l'activité n'est pas effectuée.",
          "Si vous ou l'un des vos compagnons endommagent la cible, le sort se termine.",
        ],
      },
    ],
  },
  [SpellName.WARDING_BOND]: {
    paragraphs: [
      {
        content: [
          "Ce sort protège une créature consentante que vous touchez et crée une connexion mystique entre vous et la cible jusqu'à la fin du sort. Tant que la cible est à 60 pieds ou moins de vous, elle gagne un bonus de +1 à la CA et aux jets de sauvegarde, et elle a une résistance à tous les dégâts. De plus, chaque fois qu'elle subit des dégâts, vous subissez la même quantité de dégâts.",
          "Le sort se termine si vous tombez à 0 point de vie ou si vous et la cible êtes séparés de plus de 60 pieds. Il se termine également si le sort est lancé à nouveau sur l'une des créatures connectées. Vous pouvez également annuler le sort comme action.",
        ],
      },
    ],
  },
  [SpellName.WEB]: {
    paragraphs: [
      {
        content: [
          "Ce sort protège une créature consentante que vous touchez et crée une connexion mystique entre vous et la cible jusqu'à la fin du sort. Tant que la cible est à 60 pieds ou moins de vous, elle gagne un bonus de +1 à la CA et aux jets de sauvegarde, et elle a une résistance à tous les dégâts. De plus, chaque fois qu'elle subit des dégâts, vous subissez la même quantité de dégâts.",
          "Si les toiles ne sont pas ancrées entre deux masses solides (comme des murs ou des arbres) ou superposées sur un sol, un mur ou un plafond, la toile invoquée s'effondre sur elle-même et le sort se termine au début de votre prochain tour. Les toiles superposées sur une surface plane ont une profondeur de 5 pieds.",
          "Chaque créature qui commence son tour dans les toiles ou qui y entre pendant son tour doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature est entravée tant qu'elle reste dans les toiles ou jusqu'à ce qu'elle se libère.",
          "Une créature entravée par les toiles peut utiliser son action pour faire un jet de Force contre le DC de sauvegarde de votre sort. Si elle réussit, elle n'est  plus retenues.",
          "Les toiles sont inflammables. Tout cube de 5 pieds de toiles exposé au feu brûle en 1 tour, infligeant 2d4 dégâts de feu à toute créature qui commence son tour dans le feu.",
        ],
      },
    ],
  },
  [SpellName.ZONE_OF_THRUTH]: {
    paragraphs: [
      {
        content: [
          "Vous créez une zone magique qui protège contre la tromperie dans une sphère de 15 pieds de rayon centrée sur un point de votre choix à portée. Jusqu'à la fin du sort, une créature qui entre dans la zone du sort pour la première fois au cours d'un tour ou qui y commence son tour doit effectuer un jet de sauvegarde de Charisme. En cas d'échec, une créature ne peut pas mentir délibérément tant qu'elle se trouve dans le rayon. Vous savez si chaque créature réussit ou échoue à son jet de sauvegarde.",
          "Une créature affectée est consciente du sort et peut ainsi éviter de répondre aux questions auxquelles elle répondrait normalement par un mensonge. Une telle créature peut être évasive dans ses réponses tant qu'elle reste dans les limites de la vérité.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
