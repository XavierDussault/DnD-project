import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import {
  createUnorderedListDescription,
  createDescriptionTable,
} from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const SEVENTH_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.CONJURE_CELESTIAL]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un céleste de niveau de défiance 4 ou moins, qui apparaît dans un espace inoccupé que vous pouvez voir à portée. Le céleste disparaît lorsqu'il tombe à 0 point de vie ou lorsque le sort se termine.",
          "Le céleste est amical envers vous et vos compagnons pendant toute la durée du sort. Lancez l'initiative pour le céleste, qui a ses propres tours. Il obéit à tous les ordres verbaux que vous lui donnez (aucune action requise de votre part), tant qu'ils ne violent pas son alignement. Si vous ne donnez aucun ordre au céleste, il se défend contre les créatures hostiles mais n'entreprend aucune autre action.",
          "Le DM a les statistiques du céleste. (Exemple : Pégase)",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 9, vous invoquez un céleste de niveau de défiance 5 ou moins.",
        ],
      },
    ],
  },
  [SpellName.DELAYED_BLAST_FIREBALL]: {
    paragraphs: [
      {
        content: [
          "Un rayon de lumière jaune jaillit de votre index, puis se condense pour rester à un point choisi à portée sous forme de perle lumineuse pendant toute la durée du sort. Lorsque le sort se termine, soit parce que votre concentration est rompue, soit parce que vous décidez d'y mettre fin, la perle s'épanouit avec un grondement sourd en une explosion de flammes qui se propage dans les coins. Chaque créature dans une sphère de 20 pieds de rayon centrée sur ce point doit effectuer un jet de sauvegarde de Dextérité. Une créature subit des dégâts de feu égaux au total des dégâts accumulés en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Les dégâts de base du sort sont de 12d6. Si à la fin de votre tour, la perle n'a pas encore explosé, les dégâts augmentent de 1d6.",
          "Si la perle lumineuse est touchée avant l'expiration de l'intervalle, la créature qui la touche doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, le sort se termine immédiatement, provoquant l'explosion de la perle en flammes. En cas de réussite, la créature peut lancer la perle jusqu'à 40 pieds. Lorsqu'il touche une créature ou un objet solide, le sort prend fin et la perle explose.",
          "Le feu endommage les objets dans la zone et enflamme les objets inflammables qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 8 ou supérieur, les dégâts de base augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 7.",
        ],
      },
    ],
  },
  [SpellName.DIVINE_WORD]: {
    paragraphs: [
      {
        content: [
          "Vous prononcez une parole divine, imprégnée du pouvoir qui a façonné le monde à l'aube de la création. Choisissez n'importe quel nombre de créatures que vous pouvez voir à portée. Chaque créature qui peut vous entendre doit faire un jet de sauvegarde de Charisme. En cas d'échec, une créature subit un effet basé sur ses points de vie actuels :",
          createUnorderedListDescription([
            "50 points de vie ou moins: rendu sourd pendant 1 minute",
            "40 points de vie ou moins: rendu sourd et aveuglé pendant 10 minutes",
            "30 points de vie ou moins: aveuglé, rendu sourd et étourdi pendant 1 heure",
            "20 points de vie ou moins: tué instantanément",
          ]),
          "Quels que soient ses points de vie actuels, un céleste, un élémentaire, une fée ou un démon qui échoue à son jet de sauvegarde est renvoyé dans son plan d'origine (s'il n'y est pas déjà) et ne peut pas retourner dans votre plan actuel pendant 24 heures par tous les moyens, à l'exception d'un sort de souhait.",
        ],
      },
    ],
  },
  [SpellName.ETHEREALNESS]: {
    paragraphs: [
      {
        content: [
          "Vous entrez dans les régions frontalières du Plan Éthéré, dans la zone où il chevauche votre plan actuel. Vous restez dans la Frontière Éthérée pendant toute la durée du sort ou jusqu'à ce que vous utilisiez votre action pour annuler. Pendant ce temps, vous pouvez vous déplacer dans n'importe quelle direction. Si vous vous déplacez vers le haut ou vers le bas, chaque pied de déplacement coûte un pied supplémentaire. Vous pouvez voir et entendre le plan d'où vous êtes originaire, mais tout semble gris et vous ne pouvez rien voir à plus de 60 pieds de distance.",
          "Lorsque vous êtes sur le Plan Éthéré, vous ne pouvez affecter et être affecté que par les autres créatures de ce plan. Les créatures qui ne sont pas sur le Plan Éthéré ne peuvent pas vous percevoir et ne peuvent pas interagir avec vous, à moins qu'une capacité spéciale ou une magie ne leur ait donné la capacité de le faire.",
          "Vous ignorez tous les objets et effets qui ne sont pas sur le Plan Éthéré, ce qui vous permet de vous déplacer à travers les objets que vous percevez sur le plan d'où vous êtes originaire.",
          "Lorsque le sort se termine, vous revenez immédiatement au plan d'où vous êtes originaire à l'endroit que vous occupez actuellement. Si vous occupez le même emplacement qu'un objet solide ou une créature lorsque cela se produit, vous êtes immédiatement dirigé vers l'espace inoccupé le plus proche que vous pouvez occuper et subissez des dégâts de force égaux à deux fois le nombre de pieds que vous avez déplacés.",
          "Ce sort n'a aucun effet si vous le lancez alors que vous êtes sur le plan éthéré ou sur un plan qui ne le borde pas, comme l'un des plans extérieurs.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 8 ou supérieur, vous pouvez cibler jusqu'à trois créatures consentantes (y compris vous) pour chaque niveau d'emplacement supérieur au niveau 7. Les créatures doivent être à 10 pieds ou moins de vous lorsque vous lancez le sort.",
        ],
      },
    ],
  },
  [SpellName.FINGER_OF_DEATH]: {
    paragraphs: [
      {
        content: [
          "Vous envoyez de l'énergie négative à travers une créature que vous pouvez voir à portée, lui causant une douleur brûlante. La cible doit réussir un jet de sauvegarde de Constitution. Elle subit 7d8 + 30 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Un humanoïde tué par ce sort se lève au début de votre prochain tour sous la forme d'un zombie qui est en permanence sous votre commandement, suivant vos ordres verbaux du mieux qu'il peut.",
        ],
      },
    ],
  },
  [SpellName.FIRE_STORM]: {
    paragraphs: [
      {
        content: [
          "Une tempête composée de nappes de flammes rugissantes apparaît à un endroit que vous choisissez à portée. La zone de la tempête se compose de dix cubes de 10 pieds maximum, que vous pouvez disposer comme vous le souhaitez. Chaque cube doit avoir au moins une face adjacente à la face d'un autre cube. Chaque créature dans la zone doit effectuer un jet de sauvegarde de Dextérité. Elle subit 7d10 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le feu endommage les objets dans la zone et enflamme les objets inflammables qui ne sont pas portés ou transportés. Si vous le souhaitez, la vie végétale dans la zone n'est pas affectée par ce sort.",
        ],
      },
    ],
  },
  [SpellName.FORCECAGE]: {
    paragraphs: [
      {
        content: [
          "Une prison immobile, invisible et en forme de cube, composée de force magique, apparaît autour d'une zone que vous choisissez à portée. La prison peut être une cage ou une boîte solide, au choix.",
          "Une prison en forme de cage peut mesurer jusqu'à 20 pieds de côté et est faite de barres de 1/2 pouce de diamètre espacées de 1/2 pouce.",
          "Une prison en forme de boîte peut mesurer jusqu'à 10 pieds de côté, créant une barrière solide qui empêche toute matière de la traverser et bloque tous les sorts lancés dans ou hors de la zone.",
          "Lorsque vous lancez le sort, toute créature qui se trouve entièrement à l'intérieur de la zone de la cage est piégée. Les créatures qui ne se trouvent que partiellement dans la zone, ou celles qui sont trop grandes pour tenir à l'intérieur de la zone, sont repoussées du centre de la zone jusqu'à ce qu'elles soient complètement hors de la zone.",
          "Une créature à l'intérieur de la cage ne peut pas la quitter par des moyens non magiques. Si la créature essaie d'utiliser la téléportation ou le voyage interplanaire pour quitter la cage, elle doit d'abord faire un jet de sauvegarde de Charisme. En cas de réussite, la créature peut utiliser cette magie pour sortir de la cage. En cas d'échec, la créature ne peut pas sortir de la cage et perd l'utilisation du sort ou de l'effet. La cage s'étend également dans le plan éthéré, bloquant les déplacements éthérés.",
          "Ce sort ne peut pas être dissipé par la dissipation de la magie.",
        ],
      },
    ],
  },
  [SpellName.MIRAGE_ARCANE]: {
    paragraphs: [
      {
        content: [
          "Vous pouvez faire en sorte que le terrain d'une zone allant jusqu'à 1 mile carré ressemble, sonne, sente et même se sente comme un autre type de terrain. La forme générale du terrain reste cependant la même. Des champs ouverts ou une route peuvent être faits pour ressembler à un marais, une colline, une crevasse ou un autre terrain difficile ou impraticable. Un étang peut ressembler à une prairie herbeuse, un précipice à une pente douce ou un ravin jonché de rochers à une route large et lisse.",
          "De la même manière, vous pouvez modifier l'apparence des structures ou en ajouter là où il n'y en a pas. Le sort ne déguise pas, ne cache pas et n'ajoute pas de créatures.",
          "L'illusion comprend des éléments audibles, visuels, tactiles et olfactifs, de sorte qu'elle peut transformer un terrain dégagé en terrain difficile (ou vice versa) ou entraver les déplacements dans la zone. Tout élément du terrain illusoire (comme un rocher ou un bâton) qui est retiré de la zone du sort disparaît immédiatement.",
          "Les créatures dotées de la vision pure peuvent voir à travers le illusion de la véritable forme du terrain ; cependant, tous les autres éléments de l'illusion demeurent, donc même si la créature est consciente de la présence de l'illusion, elle peut toujours interagir physiquement avec l'illusion.",
        ],
      },
    ],
  },
  [SpellName.MORDENKAINENS_MAGNIFICIENT_MANSION]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez une demeure extradimensionnelle à portée qui dure toute la durée du sort. Vous choisissez où se trouve son entrée unique. L'entrée scintille faiblement et mesure 5 pieds de large et 10 pieds de haut. Vous et toute créature que vous désignez lorsque vous lancez le sort pouvez entrer dans la demeure extradimensionnelle tant que le portail reste ouvert. Vous pouvez ouvrir ou fermer le portail si vous êtes à moins de 30 pieds de celui-ci. Lorsqu'il est fermé, le portail est invisible.",
          "Au-delà du portail se trouve un magnifique hall d'entrée avec de nombreuses chambres au-delà. L'atmosphère est propre, fraîche et chaleureuse.",
          "Vous pouvez créer le plan d'étage que vous souhaitez, mais l'espace ne peut pas dépasser 50 cubes, chaque cube mesurant 10 pieds de côté. L'endroit est meublé et décoré selon vos choix. Il contient suffisamment de nourriture pour servir un banquet de neuf plats pour un maximum de 100 personnes. Un personnel de 100 serviteurs presque transparents s'occupe de tous ceux qui entrent. Vous décidez de l'apparence visuelle de ces serviteurs et de leur tenue. Ils sont totalement obéissants à vos ordres. Chaque serviteur peut effectuer n'importe quelle tâche qu'un humain normal Les serviteurs peuvent effectuer des tâches, mais ils ne peuvent pas attaquer ou entreprendre une action qui pourrait directement nuire à une autre créature. Ainsi, les serviteurs peuvent aller chercher des choses, nettoyer, réparer, plier des vêtements, allumer des feux, servir de la nourriture, verser du vin, etc. Les serviteurs peuvent aller n'importe où dans le manoir mais ne peuvent pas le quitter. Les meubles et autres objets créés par ce sort se dissipent en fumée s'ils sont retirés du manoir. Lorsque le sort se termine, toutes les créatures ou objets laissés à l'intérieur de l'espace extradimensionnel sont expulsés dans les espaces ouverts les plus proches de l'entrée. ",
        ],
      },
    ],
  },
  [SpellName.MORDENKAINENS_SWORD]: {
    paragraphs: [
      {
        content: [
          "Vous créez un plan de force en forme d'épée qui plane à portée. Il dure toute la durée.",
          "Lorsque l'épée apparaît, vous effectuez une attaque de sort au corps à corps contre une cible de votre choix à moins de 5 pieds de l'épée. En cas de coup, la cible subit 3d10 dégâts de force. Jusqu'à la fin du sort, vous pouvez utiliser une action bonus à chacun de vos tours pour déplacer l'épée jusqu'à 20 pieds jusqu'à un endroit que vous pouvez voir et répéter cette attaque contre la même cible ou une autre.",
        ],
      },
    ],
  },
  [SpellName.PLANE_SHIFT]: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à huit créatures consentantes qui se donnent la main pour former un cercle êtes transportés vers un autre plan d'existence. Vous pouvez spécifier une destination cible en termes généraux, comme la Cité d'Airain sur le Plan Élémentaire du Feu ou le palais de Dispater au deuxième niveau des Neuf Enfers, et vous apparaissez dans ou à proximité de cette destination. Si vous essayez d'atteindre la Cité d'Airain, par exemple, vous pouvez arriver dans sa Rue d'Acier, avant sa Porte des Cendres, ou regarder la ville de l'autre côté de la Mer de Feu, à la discrétion du DM.",
          "Alternativement, si vous connaissez la séquence de sceaux d'un cercle de téléportation sur un autre plan d'existence, ce sort peut vous emmener vers ce cercle. Si le cercle de téléportation est trop petit pour contenir toutes les créatures que vous avez transportées, elles apparaissent dans les espaces inoccupés les plus proches à côté du cercle.",
          "Vous pouvez utiliser ce sort pour bannir une créature réticente vers un autre plan. Choisissez une créature à votre portée et lancez une attaque de sort de mêlée contre elle. En cas de succès, la créature doit effectuer un jet de sauvegarde de Charisme. Si la créature échoue à ce jet, elle est transportée vers un endroit aléatoire sur le plan d'existence que vous spécifiez. Une créature ainsi transportée doit trouver son propre chemin pour retourner vers votre plan d'existence actuel.",
        ],
      },
    ],
  },
  [SpellName.PRISMATIC_SPRAY]: {
    paragraphs: [
      {
        content: [
          "Huit rayons de lumière multicolores jaillissent de votre main. Chaque rayon est d'une couleur différente et possède un pouvoir et un but différents. Chaque créature dans un cône de 60 pieds doit effectuer un jet de sauvegarde de Dextérité. Pour chaque cible, lancez un d8 pour déterminer quel rayon de couleur l'affecte.",
          "<ol className='list-disc my-2.5 ml-5'><li><strong>Rouge.</strong> La cible subit 10d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Orange.</strong> La cible subit 10d6 dégâts d'acide en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Jaune.</strong> La cible subit 10d6 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Vert.</strong> La cible subit 10d6 dégâts de poison en cas d'échec, ou la moitié de ces dégâts en cas de réussite. un.</li><li><strong>Bleu.</strong> La cible subit 10d6 dégâts de froid en cas d'échec, ou la moitié de ces dégâts en cas de réussite.</li><li><strong>Indigo.</strong> En cas d'échec, la cible est entravée. Elle doit alors effectuer un jet de sauvegarde de Constitution à la fin de chacun de ses tours. Si elle réussit trois fois son jet de sauvegarde, le sort prend fin. Si elle échoue trois fois son jet de sauvegarde, elle se transforme définitivement en pierre et est soumise à l'état pétrifié. Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez la trace des deux jusqu'à ce que la cible obtienne trois exemplaires identiques.</li><li><strong>Violet.</strong> En cas d'échec, la cible est aveuglée. Elle doit alors effectuer un jet de sauvegarde de Sagesse au début de votre prochain tour. Un jet de sauvegarde réussi met fin à la cécité. Si elle échoue à ce jet de sauvegarde, la créature est transportée sur un autre plan d'existence choisi par le DM et n'est plus aveuglée. (En général, une créature qui se trouve sur un plan autre que son plan d'origine est bannie dans son plan d'origine, tandis que les autres créatures sont généralement envoyées dans les plans astral ou éthéré.) </li><li><strong>Spécial.</strong> La cible est frappée par deux rayons. Lancez deux fois de plus, en relançant n'importe quel 8.</li></ol>",
        ],
      },
    ],
  },
  [SpellName.PROJECT_IMAGE]: {
    paragraphs: [
      {
        content: [
          "Vous créez une copie illusoire de vous-même qui dure toute la durée du sort. La copie peut apparaître à n'importe quel endroit à portée que vous avez déjà vu, quels que soient les obstacles. L'illusion ressemble à vous et émet des sons similaires, mais elle est intangible. Si l'illusion subit des dégâts, elle disparaît et le sort prend fin.",
          "Vous pouvez utiliser votre action pour déplacer cette illusion jusqu'à deux fois votre vitesse, et la faire gesticuler, parler et se comporter comme vous le souhaitez. Elle imite parfaitement vos manières.",
          "Vous pouvez voir à travers ses yeux et entendre à travers ses oreilles comme si vous étiez dans son espace. À votre tour, en tant qu'action bonus, vous pouvez passer de l'utilisation de ses sens aux vôtres, ou inversement. Pendant que vous utilisez ses sens, vous êtes aveuglé et assourdi par rapport à votre propre environnement.",
          "L'interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des choses peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre votre DC du jet de sauvegarde contre les sorts. Si une créature discerne l'illusion pour ce qu'elle est, elle peut voir à travers l'image, et tout bruit qu'elle émet lui semble creux. ",
        ],
      },
    ],
  },
  [SpellName.REGENERATE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature et stimulez sa capacité naturelle de guérison. La cible récupère 4d8 + 15 points de vie. Pendant la durée du sort, la cible récupère 1 point de vie au début de chacun de ses tours (10 points de vie par minute).",
          "Les membres du corps sectionnés de la cible (doigts, jambes, queue, etc.), s'il y en a, sont restaurés après 2 minutes. Si vous avez la partie sectionnée et que vous la maintenez contre le moignon, le sort fait instantanément se souder le membre au moignon.",
        ],
      },
    ],
  },
  [SpellName.RESURRECTION]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature morte depuis moins d'un siècle, qui n'est pas morte de vieillesse et qui n'est pas morte-vivante. Si son âme est libre et consentante, la cible revient à la vie avec tous ses points de vie.",
          "Ce sort neutralise tous les poisons et guérit les maladies normales qui affligent la créature lorsqu'elle est morte. Il ne supprime cependant pas les maladies magiques, les malédictions et autres ; si de tels effets ne sont pas supprimés avant de lancer le sort, ils affligent la cible à son retour à la vie.",
          "Ce sort ferme toutes les blessures mortelles et restaure toutes les parties du corps manquantes.",
          "Revenir d'entre les morts est une épreuve. La cible subit une pénalité de -4 à tous les jets d'attaque, de sauvegarde et d'attribut. Chaque fois que la cible termine un long repos, la pénalité est réduite de 1 jusqu'à ce qu'elle disparaisse.",
          "Lancer ce sort pour redonner vie à une créature morte depuis un an ou plus vous impose de lourdes charges. Tant que vous n'avez pas terminé un long repos, vous ne pouvez plus lancer de sorts, et vous avez un désavantage sur tous les jets d'attaque, tests d'attribut et jets de sauvegarde.",
        ],
      },
    ],
  },
  [SpellName.REVERSE_GRAVITY]: {
    paragraphs: [
      {
        content: [
          "Ce sort inverse la gravité dans un cylindre de 50 pieds de rayon et de 100 pieds de haut centré sur un point à portée. Toutes les créatures et tous les objets qui ne sont pas ancrés au sol dans la zone tombent vers le haut et atteignent le sommet de la zone lorsque vous lancez ce sort. Une créature peut faire un jet de sauvegarde de Dextérité pour s'agripper à un objet fixe qu'elle peut atteindre, évitant ainsi la chute.",
          "Si un objet solide (comme un plafond) est rencontré lors de cette chute, les objets et créatures qui tombent le heurtent comme ils le feraient lors d'une chute normale vers le bas. Si un objet ou une créature atteint le sommet de la zone sans rien heurter, il y reste, oscillant légèrement, pendant la durée.",
          "À la fin de la durée, les objets et créatures affectés retombent.",
        ],
      },
    ],
  },
  [SpellName.SEQUESTER]: {
    paragraphs: [
      {
        content: [
          "Grâce à ce sort, une créature consentante ou un objet peut être caché, à l'abri de toute détection pendant la durée du sort. Lorsque vous lancez le sort et touchez la cible, elle devient invisible et ne peut pas être ciblée par des sorts de divination ou perçue par des capteurs de divination créés par des sorts de divination.",
          "Si la cible est une créature, elle tombe dans un état d'animation suspendue. Le temps cesse de s'écouler pour elle et elle ne vieillit pas.",
          `Vous pouvez définir une condition pour que le sort se termine plus tôt que prévu. La condition peut être n'importe laquelle de votre choix, mais elle doit se produire ou être visible à moins de 1 mile de la cible. Les exemples incluent "après 1 000 ans" ou "quand la tarasque se réveille". Ce sort se termine également si la cible subit des dégâts.`,
        ],
      },
    ],
  },
  [SpellName.SIMULACRUM]: {
    paragraphs: [
      {
        content: [
          "Vous façonnez un double illusoire d'une bête ou d'un humanoïde qui se trouve à portée pendant toute la durée d'incantation du sort. Le double est une créature, partiellement réelle et formée de glace ou de neige, et elle peut effectuer des actions et être affectée comme une créature normale. Elle semble être identique à l'originale, mais elle a la moitié du maximum de points de vie de la créature et est formée sans aucun équipement. Sinon, l'illusion utilise toutes les statistiques de la créature qu'elle duplique, sauf qu'il s'agit d'une construction.",
          "Le simulacre est amical envers vous et les créatures que vous désignez. Il obéit à vos ordres parlés, se déplaçant et agissant selon vos souhaits et agissant à votre tour en combat. Le simulacre n'a pas la capacité d'apprendre ou de devenir plus puissant, il n'augmente donc jamais son niveau ou ses autres capacités, et ne peut pas non plus regagner les emplacements de sorts dépensés.",
          "Si le simulacre est endommagé, vous pouvez le réparer dans un laboratoire alchimique, en utilisant des herbes et des minéraux rares valant 100GP par point de vie qu'il récupère. Le simulacre dure jusqu'à ce qu'il tombe à 0 point de vie, moment auquel il se transforme en neige et fond instantanément.",
          "Si vous lancez à nouveau ce sort, tout doublon que vous avez créé avec ce sort est instantanément détruit.",
        ],
      },
    ],
  },
  [SpellName.SYMBOL]: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez ce sort, vous inscrivez un glyphe nocif soit sur une surface (comme une section de sol, un mur ou une table) soit dans un objet qui peut être fermé pour cacher le glyphe (comme un livre, un parchemin ou un coffre au trésor). Si vous choisissez une surface, le glyphe peut couvrir une zone de la surface ne dépassant pas 10 pieds de diamètre. Si vous choisissez un objet, cet objet doit rester à sa place ; si l'objet est déplacé de plus de 10 pieds de l'endroit où vous avez lancé ce sort, le glyphe est brisé et le sort se termine sans être déclenché.",
          "Le glyphe est presque invisible, nécessitant un test d'Intelligence (Investigation) contre votre DC de sauvegarde de sort pour le trouver.",
          "Vous décidez ce qui déclenche le glyphe lorsque vous lancez le sort. Pour les glyphes inscrits sur une surface, les déclencheurs les plus courants incluent le fait de toucher ou de marcher sur le glyphe, de retirer un autre objet qui le recouvre, de s'approcher à une certaine distance de celui-ci ou de manipuler l'objet qui le contient. Pour les glyphes inscrits dans un objet, les déclencheurs les plus courants Les déclencheurs sont l'ouverture de l'objet, l'approche à une certaine distance de celui-ci, ou la vue ou la lecture du glyphe.",
          "Vous pouvez affiner davantage le déclencheur afin que le sort ne soit activé que dans certaines circonstances ou en fonction des caractéristiques physiques d'une créature (comme la taille ou le poids), ou de son type physique (par exemple, la protection peut être configurée pour affecter les sorcières ou les métamorphes). Vous pouvez également spécifier des créatures qui ne déclenchent pas le glyphe, comme celles qui prononcent un certain mot de passe.",
          "Lorsque vous inscrivez le glyphe, choisissez l'une des options ci-dessous pour son effet. Une fois déclenché, le glyphe brille, remplissant une sphère de 60 pieds de rayon d'une faible lumière pendant 10 minutes, après quoi le sort se termine. Chaque créature présente dans la sphère lorsque le glyphe s'active est ciblée par son effet, de même qu'une créature qui entre dans la sphère pour la première fois au cours d'un tour ou qui y termine son tour.",
          "<strong>Mort.</strong> Chaque cible doit effectuer un jet de sauvegarde de Constitution, subissant 10d10 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Discorde.</strong> Chaque cible doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, la cible se dispute avec d'autres créatures pendant 1 minute. Pendant ce temps, elle est incapable de communiquer de manière significative et subit un désavantage aux jets d'attaque et aux tests d'attribut.",
          "<strong>Peur.</strong> Chaque cible doit effectuer un jet de sauvegarde de Sagesse et devient effrayée pendant 1 minute en cas d'échec. Tant qu'elle est effrayée, la cible laisse tomber ce qu'elle tient et doit s'éloigner d'au moins 30 pieds du glyphe à chacun de ses tours, si elle le peut.",
          "<strong>Désespoir.</strong> Chaque cible doit effectuer un jet de sauvegarde de Charisme. En cas d'échec, la cible est submergée par le désespoir pendant 1 minute. Pendant ce temps, elle ne peut pas attaquer ni cibler une créature dotée de capacités, de sorts ou d'autres effets magiques nuisibles.",
          "<strong>Folie.</strong> Chaque cible doit effectuer un jet de sauvegarde d'Intelligence. En cas d'échec, la cible devient folle pendant 1 minute. Une créature folle ne peut pas entreprendre d'actions, ne peut pas comprendre ce que disent les autres créatures, ne peut pas lire et ne parle qu'en charabia. Le DM contrôle ses mouvements, qui sont erratiques.",
          "<strong>Douleur.</strong> Chaque cible doit effectuer un jet de sauvegarde de Constitution et devient paralysée par une douleur atroce pendant 1 minute en cas d'échec.",
          "<strong>Sommeil.</strong> Chaque cible doit effectuer un jet de sauvegarde de Sagesse et tombe inconsciente pendant 10 minutes en cas d'échec. Une créature se réveille si elle subit des dégâts ou si quelqu'un utilise une action pour la secouer ou la gifler pour la réveiller.",
          "<strong>Étourdissement.</strong> Chaque cible doit effectuer un jet de sauvegarde de Sagesse et devient étourdie pendant 1 minute en cas d'échec.",
        ],
      },
    ],
  },
  [SpellName.TELEPORT]: {
    paragraphs: [
      {
        content: [
          "Ce sort vous transporte instantanément, ainsi que jusqu'à huit créatures consentantes de votre choix que vous pouvez voir à portée, ou un seul objet que vous pouvez voir à portée, vers une destination que vous sélectionnez. Si vous ciblez un objet, il doit pouvoir tenir entièrement dans un cube de 10 pieds, et il ne peut pas être tenu ou porté par une créature réticente.",
          "La destination que vous choisissez doit vous être connue et elle doit se trouver sur le même plan d'existence que vous. Votre familiarité avec la destination détermine si vous y parvenez avec succès. Le DM lance un d100 et consulte la table.",
          "Vous décidez ce qui déclenche le glyphe lorsque vous lancez le sort. Pour les glyphes inscrits sur une surface, les déclencheurs les plus courants incluent le fait de toucher ou de marcher sur le glyphe, de retirer un autre objet qui le recouvre, de s'approcher à une certaine distance de celui-ci ou de manipuler l'objet qui le contient. Pour les glyphes inscrits dans un objet, les déclencheurs les plus courants Les déclencheurs sont l'ouverture de l'objet, l'approche à une certaine distance de celui-ci, ou la vue ou la lecture du glyphe.",
          createDescriptionTable(
            ["Familiarité", "Malheur", "Zone similaire", "Hors cible", "Ciblé"],
            [
              ["Permanent", "-", "-", "-", "01-100"],
              ["Objet associé", "-", "-", "-", "01-100"],
              ["Très familier", "01-05", "06-13", "14-24", "25-100"],
              ["Vu avec désinvolture", "01-33", "34-43", "44-53", "54-100"],
              ["Description", "01-43", "44-53", "54-73", "74-100"],
              ["Fausse destination", "01-50", "51-100", "-", "-"],
            ],
          ),
          `<strong>Familiarité.</strong> "Cercle permanent" signifie un cercle de téléportation permanent dont vous connaissez la séquence de sceaux. "Objet associé" signifie que vous possédez un objet pris à la destination souhaitée au cours des six derniers mois, comme un livre de la bibliothèque d'un sorcier, du linge de lit d'une suite royale ou un morceau de marbre de la tombe secrète d'une liche.`,
          `"Très familier" est un endroit où vous êtes allé très souvent, un endroit que vous avez soigneusement étudié ou un endroit que vous pouvez voir lorsque vous lancez le sort. "Vu par hasard" est un endroit que vous avez vu plus d'une fois mais qui ne vous est pas très familier. "Vu une fois" est un endroit que vous avez vu une fois, éventuellement en utilisant la magie. "Description" est un endroit dont vous connaissez l'emplacement et l'apparence grâce à la description de quelqu'un d'autre, peut-être à partir d'une carte.`,
          `"Fausse destination" est un endroit qui n'existe pas. Peut-être avez-vous essayé de scruter le sanctuaire d'un ennemi mais avez-vous vu une illusion, ou tentez-vous de vous téléporter vers un endroit familier qui n'existe plus. `,
          "<strong>Ciblé.</strong> Vous et votre groupe (ou l'objet ciblé) apparaissez où vous le souhaitez.",
          "<strong>Hors cible.</strong> Vous et votre groupe (ou l'objet ciblé) apparaissez à une distance aléatoire de la destination dans une direction aléatoire. La distance hors cible est de 1d10 × 1d10 pour cent de la distance à parcourir. Par exemple, si vous essayez de parcourir 120 miles, atterrissez hors cible et obtenez un 5 et un 3 sur les deux d10, alors vous serez hors cible de 15 pour cent, soit 18 miles. Le DM détermine la direction hors cible de manière aléatoire en lançant un d8 et en désignant 1 comme le nord, 2 comme le nord-est, 3 comme l'est, et ainsi de suite autour des points cardinaux. Si vous vous téléportiez vers une ville côtière et que vous vous retrouviez à 18 miles au large, vous pourriez avoir des ennuis.",
          "<strong>Zone similaire.</strong> Vous et votre groupe (ou l'objet ciblé) vous retrouvez dans une zone différente qui est visuellement ou thématiquement similaire à la zone ciblée. Si vous vous dirigez vers votre laboratoire d'origine, par exemple, vous pourriez vous retrouver dans le laboratoire d'un autre sorcier ou dans un magasin de fournitures alchimiques qui possède de nombreux outils et instruments identiques à ceux de votre laboratoire. En général, vous apparaissez à l'endroit similaire le plus proche, mais comme le sort n'a pas de limite de portée, vous pourriez éventuellement vous retrouver n'importe où sur le plan.",
          "<strong>Malheur.</strong> Vous et votre groupe (ou l'objet ciblé) apparaissez où vous le souhaitez.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
