import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const NINTH_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ASTRAL_PROJECTION]: {
    paragraphs: [
      {
        content: [
          "Vous et jusqu'à huit créatures consentantes à portée projetez vos corps astraux dans le plan astral (le sort échoue et l'incantation est gaspillée si vous êtes déjà sur ce plan). Le corps matériel que vous laissez derrière vous est inconscient et dans un état d'animation suspendue ; il n'a pas besoin de nourriture ou d'air et ne vieillit pas.",
          "Votre corps astral ressemble à votre forme mortelle à presque tous les égards, reproduisant vos statistiques de jeu et vos possessions. La principale différence est l'ajout d'un cordon argenté qui s'étend entre vos omoplates et traîne derrière vous, disparaissant jusqu'à devenir invisible après 1 pied. Ce cordon est votre lien avec votre corps matériel. Tant que le lien reste intact, vous pouvez retrouver votre chemin vers la maison. Si le cordon est coupé - ce qui ne peut se produire que lorsqu'un effet le précise spécifiquement - votre âme et votre corps sont séparés, vous tuant instantanément.",
          "Votre forme astrale peut voyager librement à travers le plan astral et peut passer par des portails menant à n'importe quel autre plan. Si vous entrez dans un nouveau plan ou revenez sur le plan sur lequel vous étiez lors du lancement de ce sort, votre corps et vos biens sont transportés le long du cordon d'argent, vous permettant de réintégrer votre corps lorsque vous entrez dans le nouveau plan. Votre forme astrale est une incarnation distincte. Tous les dégâts ou autres effets qui s'y appliquent n'ont aucun effet sur votre corps physique, et ne persistent pas lorsque vous y revenez.",
          "Le sort prend fin pour vous et vos compagnons lorsque vous utilisez votre action pour le dissiper. Lorsque le sort prend fin, la créature affectée retourne à son corps physique et se réveille.",
          "Le sort peut également prendre fin plus tôt pour vous ou l'un de vos compagnons. Un sort de dissipation de la magie réussi utilisé contre un corps astral ou physique met fin au sort pour cette créature. Si le corps d'origine d'une créature ou sa forme astrale tombe à 0 point de vie, le sort prend fin pour cette créature. Si le sort se termine et que le cordon d'argent est intact, le cordon ramène la forme astrale de la créature vers son corps, mettant fin à son état d'animation suspendue.",
          "Si vous revenez prématurément dans votre corps, vos compagnons restent dans leur forme astrale et doivent trouver leur propre chemin vers leur corps, généralement en tombant à 0 point de vie.",
        ],
      },
    ],
  },
  [SpellName.FORESIGHT]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante et lui accordez une capacité limitée de voir dans le futur immédiat. Pendant la durée, la cible ne peut pas être surprise et a un avantage aux jets d'attaque, aux tests d'attribut et aux jets de sauvegarde. De plus, les autres créatures ont un désavantage aux jets d'attaque contre la cible pendant la durée.",
          "Ce sort se termine immédiatement si vous le lancez à nouveau avant la fin de sa durée.",
        ],
      },
    ],
  },
  [SpellName.GATE]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez un portail reliant un espace inoccupé que vous pouvez voir à portée à un emplacement précis sur un autre plan d'existence. Le portail est une ouverture circulaire, que vous pouvez faire de 5 à 20 pieds de diamètre. Vous pouvez orienter le portail dans la direction de votre choix. Le portail dure pendant toute la durée.",
          "Le portail a un recto et un verso sur chaque plan où il apparaît. Le voyage à travers le portail n'est possible qu'en se déplaçant par son recto. Tout ce qui le fait est instantanément transporté vers l'autre plan, apparaissant dans l'espace inoccupé le plus proche du portail.",
          "Les divinités et autres dirigeants planaires peuvent empêcher les portails créés par ce sort de s'ouvrir en leur présence ou n'importe où dans leurs domaines.",
          "Lorsque vous lancez ce sort, vous pouvez prononcer le nom d'une créature spécifique (un pseudonyme, un titre ou un surnom ne fonctionnent pas). Si cette créature se trouve sur un plan autre que celui sur lequel vous vous trouvez, le portail s'ouvre à proximité immédiate de la créature nommée et attire la créature à travers lui jusqu'à l'espace inoccupé le plus proche de votre côté du portail. Vous n'obtenez aucun pouvoir spécial sur la créature, et elle est libre d'agir comme le DM le juge approprié. Elle peut partir, vous attaquer ou vous aider.",
        ],
      },
    ],
  },
  [SpellName.IMPRISONMENT]: {
    paragraphs: [
      {
        content: [
          "Vous créez une entrave magique pour retenir une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou être liée par le sort ; si elle réussit, elle est immunisée contre ce sort si vous le lancez à nouveau. Tant qu'elle est affectée par ce sort, la créature n'a pas besoin de respirer, de manger ou de boire, et elle ne vieillit pas. Les sorts de divination ne peuvent ni localiser ni percevoir la cible.",
          "Lorsque vous lancez le sort, vous choisissez l'une des formes d'emprisonnement suivantes.",
          "<strong>Enterrement.</strong> La cible est ensevelie loin sous terre dans une sphère de force magique juste assez grande pour contenir la cible. Rien ne peut traverser la sphère, et aucune créature ne peut se téléporter ou utiliser le voyage planaire pour y entrer ou en sortir.",
          "Le composant spécial de cette version du sort est un petit orbe de mithral.",
          "<strong>Enchaînement.</strong> De lourdes chaînes, fermement ancrées dans le sol, maintiennent la cible en place. La cible est entravée jusqu'à la fin du sort, et il ne peut ni bouger ni être déplacé par aucun moyen jusqu'à ce moment-là.",
          "Le composant spécial de cette version du sort est une fine chaîne de métal précieux.",
          "<strong>Prison entourée de haies.</strong> Le sort transporte la cible dans un minuscule demi-plan protégé contre la téléportation et les voyages planaires. Le demi-plan peut être un labyrinthe, une cage, une tour ou toute autre structure ou zone confinée similaire de votre choix.",
          "Le composant spécial de cette version du sort est une représentation miniature de la prison en jade.",
          "<strong>Confinement minimal.</strong> La cible rétrécit à une hauteur de 1 pouce et est emprisonnée à l'intérieur d'une pierre précieuse ou d'un objet similaire. La lumière peut traverser la pierre précieuse normalement (permettant à la cible de voir à l'extérieur et aux autres créatures de voir à l'intérieur), mais rien d'autre ne peut passer à travers, même par téléportation ou voyage planaire. La pierre précieuse ne peut pas être coupée ou brisée tant que le sort reste en vigueur.",
          "Le composant spécial de cette version du sort est une grande pierre précieuse transparente, comme un corindon, un diamant ou un rubis.",
          "<strong>Sommeil.</strong> La cible s'endort et ne peut pas être réveillée. Le composant spécial de cette version du sort consiste en des herbes soporifiques rares.",
          "<strong>Fin du sort.</strong> Pendant l'incantation du sort, dans n'importe laquelle de ses versions, vous pouvez spécifier une condition qui provoquera la fin du sort et la libération de la cible. La condition peut être aussi spécifique ou aussi élaborée que vous le souhaitez, mais le DM doit convenir que la condition est raisonnable et qu'elle a une probabilité de se produire. Les conditions peuvent être basées sur le nom, l'identité ou la divinité d'une créature, mais doivent par ailleurs être basées sur des actions ou des qualités observables et non sur des éléments intangibles tels que le niveau, la classe ou les points de vie.",
          "Un sort de dissipation de la magie ne peut mettre fin au sort que s'il est lancé comme un sort de niveau 9, ciblant soit la prison, soit le composant spécial utilisé pour le créer.",
          "Vous ne pouvez utiliser un composant spécial particulier que pour créer une seule prison à la fois. Si vous lancez à nouveau le sort en utilisant le même composant, la cible du premier lancement est immédiatement libérée de son lien.",
        ],
      },
    ],
  },
  [SpellName.MASS_HEAL]: {
    paragraphs: [
      {
        content: [
          "Un flot d'énergie curative jaillit de vous et se déverse sur les créatures blessées qui vous entourent. Vous récupérez jusqu'à 700 points de vie, répartis comme vous le souhaitez entre n'importe quel nombre de créatures que vous pouvez voir à portée. Les créatures soignées par ce sort sont également guéries de toutes les maladies et de tout effet les rendant aveugles ou assourdies. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
        ],
      },
    ],
  },
  [SpellName.METEOR_SWARM]: {
    paragraphs: [
      {
        content: [
          "Des orbes de feu ardents s'écrasent au sol à quatre points différents visibles à portée. Chaque créature dans une sphère de 40 pieds de rayon centrée sur chaque point choisi doit effectuer un jet de sauvegarde de Dextérité. La sphère s'étend dans les coins. Une créature subit 20d6 dégâts de feu et 20d6 dégâts contondants en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature dans la zone de plus d'une explosion de feu n'est affectée qu'une seule fois.",
          "Le sort endommage les objets dans la zone et enflamme les objets inflammables qui ne sont pas portés ou transportés.",
        ],
      },
    ],
  },
  [SpellName.POWER_WORD_HEAL]: {
    paragraphs: [
      {
        content: [
          "Une vague d'énergie curative envahit la créature que vous touchez. La cible récupère tous ses points de vie. Si la créature est charmée, effrayée, paralysée ou étourdie, l'état prend fin. Si la créature est à terre, elle peut utiliser sa réaction pour se relever. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
        ],
      },
    ],
  },
  [SpellName.POWER_WORD_KILL]: {
    paragraphs: [
      {
        content: [
          "Vous prononcez un mot de pouvoir qui peut contraindre une créature que vous pouvez voir à portée à mourir instantanément. Si la créature que vous choisissez a 100 points de vie ou moins, elle meurt. Sinon, le sort n'a aucun effet.",
        ],
      },
    ],
  },
  [SpellName.PRISMATIC_WALL]: {
    paragraphs: [
      {
        content: [
          "Un plan lumineux multicolore et chatoyant forme un mur opaque vertical - jusqu'à 90 pieds de long, 30 pieds de haut et 2,5 cm d'épaisseur - centré sur un point que vous pouvez voir à portée. Alternativement, vous pouvez façonner le mur en une sphère jusqu'à 30 pieds de diamètre centrée sur un point que vous choisissez à portée. Le mur reste en place pendant toute la durée. Si vous positionnez le mur de manière à ce qu'il traverse un espace occupé par une créature, le sort échoue et votre action et l'emplacement de sort sont gaspillés.",
          "Le mur projette une lumière vive sur une portée de 100 pieds et une lumière tamisée sur 100 pieds supplémentaires. Vous et les créatures que vous désignez au moment où vous lancez le sort pouvez traverser et rester près du mur sans être blessés. Si une autre créature qui peut voir le mur se déplace à moins de 20 pieds de celui-ci ou commence son tour à cet endroit, la créature doit réussir un jet de sauvegarde de Constitution ou devenir aveuglée pendant 1 minute.",
          "Le mur se compose de sept couches, chacune avec une couleur différente. Lorsqu'une créature tente d'atteindre ",
          "Le mur peut être détruit, également une couche à la fois, dans l'ordre du rouge au violet, par des moyens spécifiques à chaque couche. Une fois qu'une couche est détruite, elle le reste pendant toute la durée du sort. Le champ antimagie n'a aucun effet sur le mur, et la dissipation de la magie ne peut affecter que la couche violette.",
          "<ol className='list-disc my-2.5 ml-5'><li><strong>Rouge.</strong> La créature subit 10d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Tant que cette couche est en place, les attaques à distance non magiques ne peuvent pas traverser le mur. La couche peut être détruite en lui infligeant au moins 25 dégâts de froid.</li><li><strong>Orange.</strong> La créature subit 10d6 dégâts d'acide en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Tant que cette couche est en place, les attaques magiques à distance ne peuvent pas traverser le mur. La couche est détruite par un vent fort.</li><li><strong>Jaune.</strong> La créature subit 10d6 dégâts de foudre en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Cette couche peut être détruite en lui infligeant au moins 60 dégâts de force.</li><li><strong>Vert.</strong> La créature subit 10d6 dégâts de poison en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Un sort de type Passe-mur, ou un autre sort de niveau égal ou supérieur qui peut ouvrir un portail sur une surface solide, détruit cette couche.</li><li><strong>Bleu.</strong> La créature subit 10d6 dégâts de froid en cas d'échec du jet de sauvegarde, ou la moitié de ces dégâts en cas de réussite. Cette couche peut être détruite en lui infligeant au moins 25 dégâts de feu.</li><li><strong>Indigo.</strong> En cas d'échec, la créature est entravée. Elle doit alors effectuer un jet de sauvegarde de Constitution à la fin de chacun de ses tours. Si elle réussit trois fois son jet de sauvegarde, le sort prend fin. Si elle échoue trois fois son jet de sauvegarde, elle se transforme définitivement en pierre et est soumise à l'état pétrifié. Les succès et les échecs n'ont pas besoin d'être consécutifs ; gardez la trace des deux jusqu'à ce que la créature en récupère trois identiques. Tant que cette couche est en place, les sorts ne peuvent pas être lancés à travers le mur. La couche est détruite par la lumière vive émise par un sort de lumière du jour ou un sort similaire de niveau égal ou supérieur.</li><li><strong>Violet.</strong> En cas d'échec, la créature est aveuglée. Elle doit alors effectuer un jet de sauvegarde de Sagesse au début de votre prochain tour. Un jet de sauvegarde réussi met fin à la cécité. Si elle échoue à ce jet de sauvegarde, la créature est transportée sur un autre plan choisi par le DM et n'est plus aveuglée. (En général, une créature qui se trouve sur un plan autre que son plan d'origine est bannie chez elle, tandis que les autres créatures sont généralement envoyées dans les plans astral ou éthéré.) Cette couche est détruite par un sort de dissipation de la magie ou un sort similaire de niveau égal ou supérieur qui peut mettre fin aux sorts et aux effets magiques.</li></ol>",
        ],
      },
    ],
  },
  [SpellName.SHAPECHANGE]: {
    paragraphs: [
      {
        content: [
          "Vous prenez la forme d'une créature différente pendant la durée du sort. La nouvelle forme peut être celle de n'importe quelle créature avec un indice de difficulté égal ou inférieur à votre niveau. La créature ne peut pas être une créature artificielle ou un mort-vivant, et vous devez avoir vu ce type de créature au moins une fois. Vous vous transformez en un exemple moyen de cette créature, sans aucun niveau de classe ni trait de Lancer de sorts.",
          "Vos statistiques de jeu sont remplacées par les statistiques de la créature choisie, bien que vous conserviez votre alignement et vos scores d'Intelligence, de Sagesse et de Charisme. Vous conservez également toutes vos habiletés et vos jets de sauvegarde, en plus de gagner ceux de la créature. Si la créature a la même maîtrise que vous et que le bonus indiqué dans ses statistiques est supérieur au vôtre, utilisez le bonus de la créature à la place du vôtre. Vous ne pouvez pas utiliser d'actions légendaires ou d'actions de repaire de la nouvelle forme.",
          "Vous assumez les points de vie et les dés de vie de la nouvelle forme. Lorsque vous revenez à votre forme normale, vous revenez au nombre de points de vie que vous aviez avant votre transformation. Si vous revenez à votre forme normale après être tombé à 0 point de vie, les dégâts en excès sont reportés sur votre forme normale. Tant que les dégâts en excès ne réduisent pas votre forme normale à 0 point de vie, vous ne perdez pas connaissance.",
          "Vous conservez les avantages de toutes les caractéristiques de votre classe, de votre race ou d'une autre source et pouvez les utiliser, à condition que votre nouvelle forme soit physiquement capable de le faire. Vous ne pouvez pas utiliser vos sens spéciaux (par exemple, la vision dans le noir) à moins que votre nouvelle forme ne possède également ce sens. Vous ne pouvez parler que si la créature peut normalement parler.",
          "Lorsque vous vous transformez, vous choisissez si votre équipement tombe au sol, fusionne avec la nouvelle forme ou est porté par elle. L'équipement porté fonctionne normalement. Le DM détermine s'il est pratique pour la nouvelle forme de porter un équipement, en fonction de la forme et de la taille de la créature. Votre équipement ne change pas de forme ou de taille pour correspondre à la nouvelle forme, et tout équipement que la nouvelle forme ne peut pas porter doit soit tomber au sol, soit fusionner avec votre nouvelle forme. L'équipement qui fusionne n'a aucun effet dans cet état.",
          "Pendant la durée de ce sort, vous pouvez utiliser votre action pour prendre une forme différente en suivant les mêmes restrictions et règles que la forme originale, à une exception près : si votre nouvelle forme a plus de points de vie que votre forme actuelle, vos points de vie restent à leur valeur actuelle.",
        ],
      },
    ],
  },
  [SpellName.STORM_OF_VENGENCE]: {
    paragraphs: [
      {
        content: [
          "Un nuage d'orage tourbillonnant se forme, centré sur un point que vous pouvez voir et s'étendant sur un rayon de 360 pieds. Des éclairs jaillissent dans la zone, le tonnerre gronde et des vents violents rugissent. Chaque créature sous le nuage (pas plus de 5 000 pieds sous le nuage) lorsqu'il apparaît doit faire un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 2d6 dégâts de foudre et devient assourdie pendant 5 minutes.",
          "Chaque round où vous maintenez votre concentration sur ce sort, la tempête produit des effets différents à votre tour.",
          "<strong>Round 2.</strong> Une pluie acide tombe du nuage. Chaque créature et objet sous le nuage subit 1d6 dégâts d'acide.",
          "<strong>Round 3.</strong> Vous appelez six éclairs du nuage pour frapper six créatures ou objets de votre choix sous le nuage. Une créature ou un objet donné ne peut pas être touché par plus d'un éclair. Une créature touchée doit faire un jet de sauvegarde de Dextérité. La créature subit 10d6 dégâts de foudre en cas d'échec, ou la moitié autant de dégâts en cas de réussite.",
          "<strong>Tour 4.</strong> Des grêlons pleuvent du nuage. Chaque créature sous le nuage subit 2d6 dégâts contondants.",
          "<strong>Tour 5-10.</strong> Des rafales et de la pluie verglaçante assaillent la zone sous le nuage. La zone devient un terrain difficile et est fortement obscurcie. Chaque créature présente subit 1d6 dégâts de froid. Les attaques d'armes à distance dans la zone sont impossibles. Le vent et la pluie comptent comme une distraction sévère pour maintenir la concentration sur les sorts. Enfin, des rafales de vent fortes (allant de 20 à 50 miles par heure) dispersent automatiquement le brouillard, les brumes et les phénomènes similaires dans la zone, qu'ils soient banals ou magiques.",
        ],
      },
    ],
  },
  [SpellName.TIME_STOP]: {
    paragraphs: [
      {
        content: [
          "Vous arrêtez brièvement le cours du temps pour tout le monde sauf vous-même. Aucun temps ne s'écoule pour les autres créatures, tandis que vous effectuez 1d4 + 1 tours d'affilée, pendant lesquels vous pouvez utiliser des actions et vous déplacer normalement.",
          "Ce sort prend fin si l'une des actions que vous utilisez pendant cette période, ou tout effet que vous créez pendant cette période, affecte une créature autre que vous ou un objet porté ou transporté par quelqu'un d'autre que vous. De plus, le sort prend fin si vous vous déplacez à plus de 1 000 pieds de l'endroit où vous l'avez lancé.",
        ],
      },
    ],
  },
  [SpellName.TRUE_POLYMORPH]: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature ou un objet non magique que vous pouvez voir à portée. Vous transformez la créature en une autre créature, la créature en un objet non magique ou l'objet en une créature (l'objet ne doit être ni porté ni porté par une autre créature). Le sort dure pendant toute la durée du sort, ou jusqu'à ce que la cible tombe à 0 point de vie ou meure. Si vous vous concentrez sur ce sort pendant toute la durée, le sort dure jusqu'à ce qu'il soit dissipé.",
          "Ce sort n'a aucun effet sur un métamorphe ou une créature avec 0 point de vie. Une créature non consentante peut faire un jet de sauvegarde de Sagesse, et si elle réussit, elle n'est pas affectée par ce sort.",
          "<strong>Créature en créature.</strong> Si vous transformez une créature en un autre type de créature, la nouvelle forme peut être n'importe quelle sorte de créature de votre choix dont le niveau de défi est égal ou inférieur à celui de la cible (ou à son niveau, si la cible n'a pas de niveau de défi). Les statistiques de jeu de la cible, y compris les scores de capacité mentale, sont remplacées par les statistiques de la nouvelle forme. Elle conserve son alignement et sa personnalité.",
          "La cible reprend les points de vie de sa nouvelle forme, et lorsqu'elle revient à sa forme normale, la créature retrouve le nombre de points de vie qu'elle avait avant sa transformation. Si elle revient à sa forme normale après être tombée à 0 point de vie, tout excès de dégâts est reporté sur sa forme normale. Tant que l'excès de dégâts ne réduit pas la forme normale de la créature à 0 point de vie, elle n'est pas assommée.",
          "La créature est limitée dans les actions qu'elle peut effectuer par la nature de sa nouvelle forme, et elle ne peut pas parler, lancer de sorts ou entreprendre toute autre action nécessitant des mains ou la parole, à moins que sa nouvelle forme ne soit capable de telles actions.",
          "L'équipement de la cible se fond dans la nouvelle forme. La créature ne peut pas activer, utiliser, manier ou bénéficier de son équipement.",
          "<strong>Objet en créature.</strong> Vous pouvez transformer un objet en n'importe quel type de créature, tant que la taille de la créature n'est pas supérieure à la taille de l'objet et que son indice de défi est inférieur ou égal à 9. La créature est amicale envers vous et vos compagnons. Elle agit à chacun de vos tours. Vous décidez de l'action qu'elle entreprend et de la façon dont elle se déplace. Le DM a les statistiques de la créature et résout toutes ses actions et mouvements.",
          "Si le sort devient permanent, vous ne contrôlez plus la créature. Elle peut rester amicale envers vous, selon la façon dont vous l'avez traitée.",
          "<strong>Créature en objet.</strong> Si vous transformez une créature en objet, elle se transforme avec ce qu'elle porte et transporte dans cette forme, tant que la taille de l'objet n'est pas supérieure à la taille de la créature. Les statistiques de la créature deviennent celles de l'objet, et la créature n'a aucun souvenir du temps passé sous cette forme, une fois le sort terminé et elle revient à sa forme normale.",
        ],
      },
    ],
  },
  [SpellName.TRUE_RESURECTION]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature morte depuis moins de 200 ans et qui est morte pour une raison quelconque sauf la vieillesse. Si l'âme de la créature est libre et volontaire, la créature revient à la vie avec tous ses points de vie.",
          "Ce sort ferme toutes les blessures, neutralise tout poison, guérit toutes les maladies et lève toutes les malédictions affectant la créature lorsqu'elle est morte. Le sort remplace les organes et les membres endommagés ou manquants. Si la créature était morte-vivante, elle retrouve sa forme non-morte-vivante.",
          "Le sort peut même fournir un nouveau corps si l'original n'existe plus, auquel cas vous devez prononcer le nom de la créature. La créature apparaît alors dans un espace inoccupé que vous choisissez à moins de 10 pieds de vous.",
        ],
      },
    ],
  },
  [SpellName.WEIRD]: {
    paragraphs: [
      {
        content: [
          "En puisant dans les peurs les plus profondes d'un groupe de créatures, vous créez des créatures illusoires dans leur esprit, visibles uniquement par elles. Chaque créature dans une sphère de 30 pieds de rayon centrée sur un point de votre choix à portée doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, une créature devient effrayée pendant la durée du sort. L'illusion fait appel aux peurs les plus profondes de la créature, manifestant ses pires cauchemars sous la forme d'une menace implacable. À la fin de chacun des tours de la créature effrayée, elle doit réussir un jet de sauvegarde de Sagesse ou subir 4d10 dégâts psychiques. En cas de réussite, le sort prend fin pour cette créature.",
        ],
      },
    ],
  },
  [SpellName.WISH]: {
    paragraphs: [
      {
        content: [
          "<strong>Souhait</strong> est le sort le plus puissant qu'une créature mortelle puisse lancer. En parlant simplement à voix haute, vous pouvez modifier les fondements mêmes de la réalité en accord avec vos désirs.",
          "L'utilisation de base de ce sort est de dupliquer tout autre sort de niveau 8 ou inférieur. Vous n'avez pas besoin de remplir les conditions de ce sort, y compris les composants coûteux. Le sort prend simplement effet.",
          "Alternativement, vous pouvez créer l'un des effets suivants de votre choix:",
          createUnorderedListDescription([
            "Vous créez un objet d'une valeur maximale de 25 000 GP qui n'est pas un objet magique. L'objet ne peut pas mesurer plus de 300 pieds dans n'importe quelle dimension, et il apparaît dans un espace inoccupé que vous pouvez voir sur le sol.",
            "Vous permettez à un maximum de vingt créatures que vous pouvez voir de regagner tous leurs points de vie, et vous mettez fin à tous les effets sur elles décrits dans le sort de restauration supérieure.",
            "Vous accordez à un maximum de dix créatures que vous pouvez voir la résistance à un type de dégâts que vous choisissez.",
            "Vous accordez à un maximum de dix créatures que vous pouvez voir l'immunité à un seul sort ou autre effet magique pendant 8 heures. Par exemple, vous pouvez vous rendre vous-même et tous vos compagnons immunisés contre l'attaque de drain de vie d'une liche.",
            "Vous annulez un événement récent en forçant une relance de n'importe quel jet effectué au cours du dernier tour (y compris votre dernier tour). La réalité se remodèle pour s'adapter au nouveau résultat. Par exemple, un sort de souhait peut annuler la sauvegarde réussie d'un adversaire, le coup critique d'un ennemi ou l'échec d'un jet de sauvegarde d'un ami. Vous pouvez forcer la relance à être effectuée avec avantage ou désavantage, et vous pouvez choisir d'utiliser la relance ou le jet d'origine.",
          ]),
          "Vous pourriez être en mesure d'accomplir quelque chose qui dépasse le cadre des exemples ci-dessus. Exprimez votre souhait au DM aussi précisément que possible. Le DM a une grande latitude pour décider de ce qui se passe dans un tel cas ; plus le souhait est grand, plus la probabilité que quelque chose se passe mal est grande. Ce sort peut tout simplement échouer, l'effet que vous désirez peut n'être que partiellement obtenu, ou vous pouvez subir une conséquence imprévue en raison de la façon dont vous avez formulé le souhait. Par exemple, souhaiter la mort d'un méchant peut vous propulser dans le temps jusqu'à une période où ce méchant n'est plus en vie, vous retirant ainsi du jeu. De même, souhaiter un objet magique ou un artefact légendaire peut vous transporter instantanément en présence du propriétaire actuel de l'objet.",
          "Le stress de lancer ce sort pour produire un effet autre que la duplication d'un autre sort vous affaiblit. Après avoir enduré ce stress, chaque fois que vous lancez un sort jusqu'à la fin d'un long repos, vous subissez 1d10 dégâts nécrotiques par niveau de ce sort. Ces dégâts ne peuvent être réduits ou évités d'aucune façon. De plus, votre Force tombe à 3, si elle n'est pas déjà de 3 ou moins, pendant 2d4 jours. Pour chacun de ces jours où vous vous reposez et ne faites rien d'autre qu'une activité légère, votre temps de récupération restant diminue de 2 jours. Enfin, il y a 33 % de chances que vous ne puissiez plus jamais émettre de vœu si vous subissez ce stress.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
