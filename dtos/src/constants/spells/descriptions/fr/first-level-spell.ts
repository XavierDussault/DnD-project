import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SpellDescriptions } from "../spell-descriptions.type";

export const FIRST_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ALARM]: {
    paragraphs: [
      {
        content: [
          "Vous définissez une alarme contre toute intrusion indésirable. Choisissez une porte, une fenêtre ou une zone à portée qui ne dépasse pas un cube de 20 pieds. Jusqu'à la fin du sort, une alarme vous avertit chaque fois qu'une créature de taille minuscule ou plus grande touche ou entre dans la zone protégée. Lorsque vous lancez le sort, vous pouvez désigner des créatures qui ne déclencheront pas l'alarme. Vous choisissez également si l'alarme est mentale ou sonore.",
          "Une alarme mentale vous avertit par un ping dans votre esprit si vous êtes à moins de 1 mile de la zone protégée. Ce ping vous réveille si vous dormez.",
          "Une alarme sonore produit le son d'une clochette pendant 10 secondes dans un rayon de 60 pieds.",
        ],
      },
    ],
  },
  [SpellName.ANIMAL_FRIENDSHIP]: {
    paragraphs: [
      {
        content: [
          "Ce sort vous permet de convaincre une bête que vous ne lui voulez aucun mal. Choisissez une bête que vous pouvez voir à portée. Elle doit vous voir et vous entendre. Si l'intelligence de la bête est de 4 ou plus, le sort échoue. Sinon, la bête doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Si vous ou l'un de vos compagnons blessez la cible, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou plus, vous pouvez affecter une bête supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.ARMOR_OF_AGATHYS]: {
    paragraphs: [
      {
        content: [
          "Une force magique protectrice vous entoure, se manifestant par un givre spectral qui vous recouvre, vous et votre équipement. Vous gagnez 5 points de vie temporaires pendant la durée de l'effet. Si une créature vous touche avec une attaque au corps à corps alors que vous avez ces points de vie, la créature subit 5 dégâts de froid.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les points de vie temporaires et les dégâts de froid augmentent de 5 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.ARMS_OF_HADAR]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez le pouvoir de Hadar, la Faim Obscure. Des vrilles d'énergie noire jaillissent de vous et frappent toutes les créatures à moins de 10 pieds de vous. Chaque créature dans cette zone doit effectuer un jet de sauvegarde de Force. En cas d'échec, une cible subit 2d6 dégâts nécrotiques et ne peut pas prendre de réactions jusqu'à son prochain tour. En cas de réussite, la créature subit la moitié des dégâts, mais ne subit aucun autre effet",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er",
        ],
      },
    ],
  },
  [SpellName.BANE]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à trois créatures de votre choix que vous pouvez voir à portée doivent effectuer des jets de sauvegarde de Charisme. Chaque fois qu'une cible qui échoue à ce jet de sauvegarde effectue un jet d'attaque ou un jet de sauvegarde avant la fin du sort, la cible doit lancer un d4 et soustraire le nombre obtenu au jet d'attaque ou au jet de sauvegarde.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.BLESS]: {
    paragraphs: [
      {
        content: [
          "Vous bénissez jusqu'à trois créatures de votre choix à portée. Chaque fois qu'une cible effectue un jet d'attaque ou un jet de sauvegarde avant la fin du sort, la cible peut lancer un d4 et ajouter le nombre obtenu au jet d'attaque ou au jet de sauvegarde.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.BURNING_HANDS]: {
    paragraphs: [
      {
        content: [
          "Alors que vous tenez vos mains, les pouces se touchant et les doigts écartés, une fine nappe de flammes jaillit du bout de vos doigts tendus. Chaque créature dans un cône de 15 pieds doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 3d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le feu enflamme tous les objets inflammables dans la zone qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.CHARM_PERSON]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de charmer un humanoïde que vous pouvez voir à portée. Il doit réussir un jet de sauvegarde de Sagesse, et le fait avec avantage si vous ou vos compagnons le combattez. S'il rate le jet de sauvegarde, vous le charmez jusqu'à ce que le sort se termine ou jusqu'à ce que vous ou vos compagnons lui fassiez quelque chose de mal. La créature charmée vous considère comme une connaissance amicale. Lorsque le sort se termine, la créature sait qu'elle a été charmée par vous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er. Les créatures doivent être à moins de 30 pieds l'une de l'autre lorsque vous les ciblez.",
        ],
      },
    ],
  },
  [SpellName.CHROMATIC_ORB]: {
    paragraphs: [
      {
        content: [
          "Vous lancez une sphère d'énergie de 4 pouces de diamètre sur une créature que vous pouvez voir à portée. Vous choisissez l'acide, le froid, le feu, la foudre, le poison ou le tonnerre comme type d'orbe que vous créez, puis effectuez une attaque de sort à distance contre la cible. Si l'attaque touche, la créature subit 3d8 du type que vous avez choisi.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.COLOR_SPRAY]: {
    paragraphs: [
      {
        content: [
          "Un éventail éblouissant de lumières colorées et scintillantes jaillit de votre main. Lancez 6d10; le total correspond au nombre de points de vie des créatures que ce sort peut affecter. Les créatures dans un cône de 15 pieds provenant de vous sont affectées dans l'ordre croissant de leurs points de vie actuels (en ignorant les créatures inconscientes et les créatures qui ne peuvent pas voir).",
          "En commençant par la créature qui a le moins de points de vie actuels, chaque créature affectée par ce sort est aveuglée jusqu'à la fin de votre prochain tour. Soustrayez les points de vie de chaque créature du total avant de passer à la créature avec le plus bas point de vie suivant. Les points de vie d'une créature doivent être égaux ou inférieurs au total restant pour que cette créature soit affectée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, lancez 2d10 supplémentaires pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.COMMAND]: {
    paragraphs: [
      {
        content: [
          "Vous donnez un ordre d'un seul mot à une créature que vous pouvez voir à portée. La cible doit réussir un jet de sauvegarde de Sagesse ou suivre l'ordre à son prochain tour. Le sort n'a aucun effet si la cible est morte-vivante, si elle ne comprend pas votre langue ou si votre ordre lui est directement nuisible.",
          "Voici quelques ordres typiques et leurs effets. Vous pouvez donner un ordre autre que celui décrit ici. Si vous le faites, le DM détermine comment la cible se comporte. Si la cible ne peut pas suivre votre ordre, le sort prend fin.",
          "<strong>Approche.</strong> La cible se déplace vers vous par le chemin le plus court et le plus direct, mettant fin à son tour si elle se déplace à moins de 5 pieds de vous.",
          "<strong>Laisser tomber.</strong> La cible se déplace vers vous par le chemin le plus court et le plus direct, mettant fin à son tour si elle se déplace à moins de 5 pieds de vous.",
          "<strong>Fuyez.</strong> La cible passe son tour à s'éloigner de vous par le moyen le plus rapide disponible.",
          "<strong>Rampez.</strong> La cible tombe à terre puis termine son tour.",
          "<strong>Arrêt.</strong> La cible ne bouge pas et n'entreprend aucune action. Une créature volante reste en l'air, à condition qu'elle soit capable de le faire. Si elle doit se déplacer pour rester en l'air, elle vole sur la distance minimale nécessaire pour rester dans les airs.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez affecter une créature supplémentaire pour chaque niveau d'emplacement supérieur au 1er. Les créatures doivent être à 30 pieds ou moins l'une de l'autre lorsque vous les ciblez.",
        ],
      },
    ],
  },
  [SpellName.COMPELLED_DUEL]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de contraindre une créature à un duel. Une créature que vous pouvez voir à portée doit faire un jet de sauvegarde de Sagesse. En cas d'échec, la créature est attirée vers vous, forcée par votre demande divine. Pendant la durée du sort, elle a un désavantage sur les jets d'attaque contre les créatures autres que vous, et doit faire un jet de sauvegarde de Sagesse chaque fois qu'elle tente de se déplacer dans un espace situé à plus de 30 pieds de vous ; si elle réussit ce jet de sauvegarde, le sort ne restreint pas le mouvement de la cible pour ce tour.",
          "Le sort prend fin si vous attaquez une autre créature, si vous lancez un sort qui cible une créature hostile autre que la cible, si une créature amie envers vous blesse la cible ou lui lance un sort nuisible, ou si vous terminez votre tour à plus de 30 pieds de la cible.",
        ],
      },
    ],
  },
  [SpellName.COMPREHEND_LANGUAGES]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée du sort, vous comprenez le sens littéral de toute langue parlée que vous entendez. Vous comprenez également toute langue écrite que vous voyez, mais vous devez toucher la surface sur laquelle les mots sont écrits. Il faut environ 1 minute pour lire une page de texte.",
          "Ce sort ne décode pas les messages secrets dans un texte ou un glyphe, comme un sceau arcanique, qui ne fait pas partie d'une langue écrite.",
        ],
      },
    ],
  },
  [SpellName.CREATE_OR_DESTROY_WATER]: {
    paragraphs: [
      {
        content: [
          "Vous créez ou détruisez de l'eau.",
          "Voici quelques commandes typiques et leurs effets. Vous pouvez émettre une commande autre que celle décrite ici. Si vous le faites, le DM détermine le comportement de la cible. Si la cible ne peut pas suivre votre commande, le sort prend fin.",
          "<strong>Créer de l'eau.</strong> Vous créez jusqu'à 10 gallons d'eau propre à portée dans un récipient ouvert. Alternativement, l'eau tombe sous forme de pluie dans un cube de 30 pieds à portée, éteignant les flammes exposées dans la zone.",
          "<strong>Détruire de l'eau.</strong> Vous détruisez jusqu'à 10 gallons d'eau dans un récipient ouvert à portée. Alternativement, vous détruisez le brouillard dans un cube de 30 pieds à portée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous créez ou détruisez 10 gallons d'eau supplémentaires, ou la taille du cube augmente de 5 pieds, pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.CURE_WOUNDS]: {
    paragraphs: [
      {
        content: [
          "Une créature que vous touchez récupère un nombre de points de vie égal à 1d8 + votre modificateur de lancement de sorts. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les soins augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.DETECT_EVIL_AND_GOOD]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée du sort, vous savez s'il y a une aberration, un être céleste, un élémental, une fée, un démon ou un mort-vivant à moins de 30 pieds de vous, ainsi que l'endroit où se trouve la créature. De même, vous savez s'il y a un lieu ou un objet à moins de 30 pieds de vous qui a été consacré ou profané par magie.",
          "Le sort peut pénétrer la plupart des barrières, mais il est bloqué par 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois ou de terre.",
        ],
      },
    ],
  },
  [SpellName.DETECT_MAGIC]: {
    paragraphs: [
      {
        content: [
          "Pendant la durée, vous ressentez la présence de magie dans un rayon de 30 pieds autour de vous. Si vous ressentez de la magie de cette manière, vous pouvez utiliser votre action pour voir une faible aura autour de toute créature ou objet visible dans la zone qui porte de la magie, et vous apprenez son école de magie, le cas échéant.",
          "Le sort peut pénétrer la plupart des barrières, mais il est bloqué par 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois ou de terre.",
        ],
      },
    ],
  },
  [SpellName.DETECT_POISON_AND_DISEASE]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée de l'expérience, vous pouvez détecter la présence et l'emplacement des poisons, des créatures venimeuses et des maladies dans un rayon de 30 pieds de vous. Vous pouvez également identifier le type de poison, de créature venimeuse ou de maladie dans chaque cas.",
          "Le sort peut pénétrer la plupart des barrières, mais il est bloqué par 1 pied de pierre, 1 pouce de métal commun, une fine feuille de plomb ou 3 pieds de bois ou de terre.",
        ],
      },
    ],
  },
  [SpellName.DISGUISE_SELF]: {
    paragraphs: [
      {
        content: [
          "Vous vous faites paraître différent, y compris vos vêtements, votre armure, vos armes et vos autres effets personnels, jusqu'à ce que le sort se termine ou jusqu'à ce que vous utilisiez votre action pour le faire disparaître. Vous pouvez sembler plus petit ou plus grand de 1 pied et paraître mince, gros ou entre les deux. Vous ne pouvez pas changer votre type de corps, vous devez donc adopter une forme qui a la même disposition de base des membres. Sinon, l'étendue de l'illusion dépend de vous.",
          "Les changements apportés par ce sort ne résistent pas à une inspection physique. Par exemple, si vous utilisez ce sort pour ajouter un chapeau à votre tenue, les objets passent à travers le chapeau et quiconque le touche ne sentira rien ou sentira votre tête et vos cheveux. Si vous utilisez ce sort pour paraître plus mince que vous ne l'êtes, la main de quelqu'un qui vous touche vous heurtera alors qu'elle semble toujours en l'air.",
          "Pour discerner que vous êtes déguisé, une créature peut utiliser son action pour inspecter votre apparence et doit réussir un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort.",
        ],
      },
    ],
  },
  [SpellName.DISSONANT_WHISPERS]: {
    paragraphs: [
      {
        content: [
          "Vous murmurez une mélodie discordante que seule une créature de votre choix à portée peut entendre, la secouant d'une douleur terrible. La cible doit réussir un jet de sauvegarde de Sagesse. En cas d'échec, elle subit 3d6 dégâts psychiques et doit immédiatement utiliser sa réaction, si elle en a la possibilité, pour s'éloigner de vous aussi loin que sa vitesse le lui permet. La créature ne se déplace pas sur un terrain manifestement dangereux, comme un feu ou une fosse. En cas de réussite, la cible subit la moitié des dégâts et n'a pas à s'éloigner. Une créature assourdie réussit automatiquement son jet de sauvegarde.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.DIVINE_FAVOR]: {
    paragraphs: [
      {
        content: [
          "Votre prière vous confère un rayonnement divin. Jusqu'à la fin du sort, vos attaques d'arme infligent 1d4 dégâts radiants supplémentaires à chaque coup.",
        ],
      },
    ],
  },
  [SpellName.ENSNARING_STRIKE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme avant la fin de ce sort, une masse ondulante de vignes épineuses apparaît au point d'impact, et la cible doit réussir un jet de sauvegarde de Force ou être entravée par les vignes magiques jusqu'à la fin du sort. Une créature de taille Grande ou plus a l'avantage sur ce jet de sauvegarde. Si la cible réussit son jet de sauvegarde, les vignes se dessèchent.",
          "Tant qu'elle est entravée par ce sort, la cible subit 1d6 dégâts perforants au début de chacun de ses tours. Une créature entravée par les vignes ou qui peut toucher une créature peut utiliser son action pour effectuer un test de Force contre le DC de sauvegarde de votre sort. En cas de réussite, la cible est libérée.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.ENTANGLE]: {
    paragraphs: [
      {
        content: [
          "Des mauvaises herbes et des vignes envahissantes poussent du sol dans un carré de 20 pieds à partir d'un point à portée. Pendant la durée du sort, ces plantes transforment le sol de la zone en terrain difficile.",
          "Une créature dans la zone lorsque vous lancez le sort doit réussir un jet de sauvegarde de Force ou être retenue par les plantes enchevêtrées jusqu'à la fin du sort. Une créature retenue par les plantes peut utiliser son action pour effectuer un jet de Force contre le DC de sauvegarde de votre sort. En cas de réussite, elle se libère.",
          "Lorsque le sort se termine, les plantes invoquées se fanent.",
        ],
      },
    ],
  },
  [SpellName.EXPEDITIOUS_RETREAT]: {
    paragraphs: [
      {
        content: [
          "Ce sort vous permet de vous déplacer à une vitesse incroyable. Lorsque vous lancez ce sort, puis en tant qu'action bonus à chacun de vos tours jusqu'à la fin du sort, vous pouvez effectuer l'action Dash.",
        ],
      },
    ],
  },
  [SpellName.FAERIE_FIRE]: {
    paragraphs: [
      {
        content: [
          "Chaque objet dans un cube de 20 pieds à portée est entouré d'une lumière bleue, verte ou violette (au choix). Toute créature dans la zone lorsque le sort est lancé est également entourée de lumière si elle échoue à un jet de sauvegarde de Dextérité. Pendant la durée du sort, les objets et les créatures affectées émettent une faible lumière dans un rayon de 10 pieds.",
          "Tout jet d'attaque contre une créature ou un objet affecté a un avantage si l'attaquant peut le voir, et la créature ou l'objet affecté ne peut pas bénéficier de son invisibilité.",
        ],
      },
    ],
  },
  [SpellName.FALSE_LIFE]: {
    paragraphs: [
      {
        content: [
          "En vous renforçant avec un fac-similé nécromantique de vie, vous gagnez 1d4 + 4 points de vie temporaires pendant la durée.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous gagnez 5 points de vie temporaires supplémentaires pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.FEATHER_FALL]: {
    paragraphs: [
      {
        content: [
          "Choisissez jusqu'à cinq créatures en chute libre à portée. La vitesse de chute d'une créature en chute libre ralentit à 60 pieds par round jusqu'à la fin du sort. Si la créature atterrit avant la fin du sort, elle ne subit aucun dégât de chute et peut atterrir sur ses pieds, et le sort se termine pour cette créature.",
        ],
      },
    ],
  },
  [SpellName.FIND_FAMILIAR]: {
    paragraphs: [
      {
        content: [
          "Vous obtenez le service d'un familier, un esprit qui prend une forme animale de votre choix : chauve-souris, chat, crabe, grenouille (crapaud), faucon, lézard, pieuvre, hibou, serpent venimeux, poisson (quipper), rat, corbeau, hippocampe, araignée ou belette. Apparaissant dans un espace inoccupé à portée, le familier a les statistiques de la forme choisie, bien qu'il soit un céleste, une fée ou un démon (votre choix) au lieu d'une bête.",
          "Votre familier agit indépendamment de vous, mais il obéit toujours à vos ordres. En combat, il lance sa propre initiative et agit à son tour. Un familier ne peut pas attaquer, mais il peut effectuer d'autres actions normalement",
          "Lorsque le familier tombe à 0 point de vie, il disparaît, ne laissant derrière lui aucune forme physique. Il réapparaît après que vous ayez lancé à nouveau ce sort. En tant qu'action, vous pouvez renvoyer temporairement le familier dans une dimension de poche. Alternativement, vous pouvez le renvoyer pour toujours. En tant qu'action pendant qu'il est temporairement renvoyé, vous pouvez le faire réapparaître dans n'importe quelle dimension ",
          "Tant que votre familier est à moins de 100 pieds de vous, vous pouvez communiquer avec lui par télépathie. De plus, en tant qu'action, vous pouvez voir à travers les yeux de votre familier et entendre ce qu'il entend jusqu'au début de votre prochain tour, gagnant les avantages de tous les sens spéciaux que le familier possède. Pendant ce temps, vous êtes sourd et aveugle en ce qui concerne vos propres sens.",
          "Vous ne pouvez pas avoir plus d'un familier à la fois. Si vous lancez ce sort alors que vous avez déjà un familier, vous lui faites adopter une nouvelle forme. Choisissez l'une des formes de la liste ci-dessus. Votre familier se transforme en la créature choisie.",
          "Enfin, lorsque vous lancez un sort avec une portée de contact, votre familier peut lancer le sort comme s'il l'avait lancé. Votre familier doit être à moins de 100 pieds de vous et il doit utiliser sa réaction pour lancer le sort lorsque vous le lancez. Si le sort nécessite un jet d'attaque, vous utilisez votre modificateur d'attaque pour le jet. ",
        ],
      },
    ],
  },
  [SpellName.FOG_CLOUD]: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de brouillard de 20 pieds de rayon centrée sur un point à portée. La sphère s'étend dans les coins et sa zone est fortement obscurcie. Elle dure pendant toute la durée du sort ou jusqu'à ce qu'un vent de vitesse modérée ou supérieure (au moins 10 miles/h) la disperse.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, le rayon du brouillard augmente de 20 pieds pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.GOODBERRY]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à dix baies apparaissent dans votre main et sont imprégnées de magie pendant la durée du sort. Une créature peut utiliser son action pour manger une baie. Manger une baie restaure 1 point de vie et la baie fournit suffisamment de nourriture pour nourrir une créature pendant une journée.",
          "Les baies perdent leur puissance si elles n'ont pas été consommées dans les 24 heures suivant le lancement de ce sort.",
        ],
      },
    ],
  },
  [SpellName.GREASE]: {
    paragraphs: [
      {
        content: [
          "De la graisse glissante recouvre le sol dans un carré de 10 pieds centré sur un point à portée et le transforme en terrain difficile pendant la durée du sort.",
          "Lorsque la graisse apparaît, chaque créature se tenant dans sa zone doit réussir un jet de sauvegarde de Dextérité ou tomber à terre. Une créature qui entre dans la zone ou y termine son tour doit également réussir un jet de sauvegarde de Dextérité ou tomber à terre.",
        ],
      },
    ],
  },
  [SpellName.GUIDING_BOLT]: {
    paragraphs: [
      {
        content: [
          "Un éclair de lumière jaillit vers une créature de votre choix à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit 4d6 dégâts radiants, et le prochain jet d'attaque effectué contre cette cible avant la fin de votre prochain tour bénéficie d'un avantage, grâce à la faible lumière mystique scintillant sur la cible jusqu'à ce moment-là.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.HAIL_OF_THORNS]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous touchez une créature avec une attaque d'arme à distance avant la fin de ce sort, ce sort crée une pluie d'épines qui jaillit de votre arme à distance ou de vos munitions. En plus des effets normaux de l'attaque, la cible de l'attaque et chaque créature à 5 pieds d'elle doivent effectuer un jet de sauvegarde de Dextérité. Une créature subit 1d10 dégâts perforants en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du 1er (jusqu'à un maximum de 6d10).",
        ],
      },
    ],
  },
  [SpellName.HEALING_WORD]: {
    paragraphs: [
      {
        content: [
          "Une créature de votre choix que vous pouvez voir à portée récupère des points de vie égaux à 1d4 + votre modificateur de lancement de sorts. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les soins augmentent de 1d4 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.HELLISH_REBUKE]: {
    paragraphs: [
      {
        content: [
          "Vous pointez votre doigt, et la créature qui vous a blessé est momentanément entourée de flammes infernales. La créature doit réussir un jet de sauvegarde de Dextérité. Elle subit 2d10 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.HEROISM]: {
    paragraphs: [
      {
        content: [
          "Une créature consentante que vous touchez est imprégnée de bravoure. Jusqu'à la fin du sort, la créature est immunisée contre la peur et gagne des points de vie temporaires égaux à votre modificateur de capacité de lancement de sorts au début de chacun de ses tours. Lorsque le sort se termine, la cible perd tous les points de vie temporaires restants de ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.HEX]: {
    paragraphs: [
      {
        content: [
          "Vous jetez une malédiction sur une créature que vous pouvez voir à portée. Jusqu'à la fin du sort, vous infligez 1d6 dégâts nécrotiques supplémentaires à la cible chaque fois que vous la touchez avec une attaque. Choisissez également une capacité lorsque vous lancez le sort. La cible a un désavantage sur les tests de capacité effectués avec la capacité choisie.",
          "Si la cible tombe à 0 point de vie avant la fin de ce sort, vous pouvez utiliser une action bonus lors d'un tour ultérieur pour maudire une nouvelle créature.",
          `Un sort de suppression de malédiction lancé sur la cible met fin à ce sort plus tôt que prévu.`,
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou 4, vous pouvez maintenir votre concentration sur le sort pendant 8 heures maximum. Lorsque vous utilisez un emplacement de sort de niveau 5 ou supérieur, vous pouvez maintenir votre concentration sur le sort pendant 24 heures maximum.",
        ],
      },
    ],
  },
  [SpellName.HUNTERS_MARK]: {
    paragraphs: [
      {
        content: [
          "Vous choisissez une créature que vous pouvez voir à portée et la marquez mystiquement comme votre proie. Jusqu'à la fin du sort, vous infligez 1d6 points de dégâts supplémentaires à la cible chaque fois que vous la touchez avec une attaque d'arme, et vous avez l'avantage sur tout test de Sagesse (Perception) ou de Sagesse (Survie) que vous effectuez pour la trouver. Si la cible tombe à 0 point de vie avant la fin de ce sort, vous pouvez utiliser une action bonus lors d'un tour ultérieur pour marquer une nouvelle créature.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 3 ou 4, vous pouvez maintenir votre concentration sur le sort pendant 8 heures maximum. Lorsque vous utilisez un emplacement de sort de niveau 5 ou supérieur, vous pouvez maintenir votre concentration sur le sort pendant 24 heures maximum.",
        ],
      },
    ],
  },
  [SpellName.IDENTIFY]: {
    paragraphs: [
      {
        content: [
          "Vous choisissez un objet que vous devez toucher tout au long de l'incantation du sort. S'il s'agit d'un objet magique ou d'un autre objet imprégné de magie, vous apprenez ses propriétés et comment les utiliser, s'il nécessite une harmonisation pour l'utiliser et combien de charges il possède, le cas échéant. Vous apprenez si des sorts affectent l'objet et lesquels. Si l'objet a été créé par un sort, vous apprenez quel sort l'a créé.",
          "Si vous touchez plutôt une créature tout au long de l'incantation, vous apprenez quels sorts, le cas échéant, l'affectent actuellement.",
        ],
      },
    ],
  },
  [SpellName.ILLUSORY_SCRIPT]: {
    paragraphs: [
      {
        content: [
          "Vous écrivez sur du parchemin, du papier ou tout autre support d'écriture approprié et vous l'imprégnez d'une puissante illusion qui dure toute la durée du sort.",
          "Pour vous et toutes les créatures que vous désignez lorsque vous lancez le sort, l'écriture apparaît normale, écrite de votre main, et transmet le sens que vous aviez prévu lorsque vous avez écrit le texte. Pour tous les autres, l'écriture apparaît comme si elle était écrite dans une écriture inconnue ou magique qui est inintelligible. Alternativement, vous pouvez faire en sorte que l'écriture apparaisse comme un message entièrement différent, écrit dans une main et une langue différentes, bien que la langue doive être une langue que vous connaissez.",
          "Si le sort est dissipé, l'écriture originale et l'illusion disparaissent toutes deux.",
          "Une créature dotée de la vision pure peut lire le message caché.",
        ],
      },
    ],
  },
  [SpellName.INFLICT_WOUNDS]: {
    paragraphs: [
      {
        content: [
          "Lancez une attaque de sort au corps à corps contre une créature que vous pouvez atteindre. En cas de succès, la cible subit 3d10 dégâts nécrotiques.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.JUMP]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature. La distance de saut de la créature est triplée jusqu'à la fin du sort.",
        ],
      },
    ],
  },
  [SpellName.LONGSTRIDER]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature. La vitesse de la cible augmente de 10 pieds jusqu'à la fin du sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.MAGE_ARMOR]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante qui ne porte pas d'armure, et une force magique protectrice l'entoure jusqu'à la fin du sort. Le AC de base de la cible devient 13 + son modificateur de Dextérité. Le sort se termine si la cible enfile une armure ou si vous annulez le sort comme action.",
        ],
      },
    ],
  },
  [SpellName.MAGIC_MISSILE]: {
    paragraphs: [
      {
        content: [
          "Vous créez trois fléchettes lumineuses de force magique. Chaque fléchette touche une créature de votre choix que vous pouvez voir à portée. Une fléchette inflige 1d4 + 1 point de dégâts de force à sa cible. Les fléchettes frappent toutes simultanément, et vous pouvez les diriger pour toucher une ou plusieurs créatures.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, le sort crée une fléchette supplémentaire pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.PROTECTION_FROM_EVIL_AND_GOOD]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, une créature consentante que vous touchez est protégée contre certains types de créatures : aberrations, célestes, élémentaires, fées, démons et morts-vivants.",
          "La protection confère plusieurs avantages. Les créatures de ces types ont un désavantage sur les jets d'attaque contre la cible. La cible ne peut pas non plus être charmée, effrayée ou possédée par elles. Si la cible est déjà charmée, effrayée ou possédée par une telle créature, la cible a l'avantage sur tout nouveau jet de sauvegarde contre l'effet concerné.",
        ],
      },
    ],
  },
  [SpellName.PURIFY_FOOD_AND_DRINK]: {
    paragraphs: [
      {
        content: [
          "Tous les aliments et boissons non magiques dans une sphère de 5 pieds de rayon centrée sur un point de votre choix à portée sont purifiés et rendus exempts de poison et de maladie.",
        ],
      },
    ],
  },
  [SpellName.RAY_OF_SICKNESS]: {
    paragraphs: [
      {
        content: [
          "Un rayon d'énergie verdâtre écœurante se dirige vers une créature à portée. Lancez une attaque de sort à distance contre la cible. En cas de succès, la cible subit 2d8 dégâts de poison et doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, elle est également empoisonnée jusqu'à la fin de votre prochain tour.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.SANCTUARY]: {
    paragraphs: [
      {
        content: [
          "Vous protégez une créature à portée contre les attaques. Jusqu'à la fin du sort, toute créature qui cible la créature protégée avec une attaque ou un sort nuisible doit d'abord effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la créature doit choisir une nouvelle cible ou perdre l'attaque ou le sort. Ce sort ne protège pas la créature protégée des effets de zone, comme l'explosion d'une boule de feu.",
          "Si la créature protégée effectue une attaque, lance un sort qui affecte un ennemi ou inflige des blessures à une autre créature, ce sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.SEARING_SMITE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme de mêlée pendant la durée du sort, votre arme s'embrase d'une intensité blanche et l'attaque inflige 1d6 dégâts de feu supplémentaires à la cible et la fait s'enflammer. Au début de chacun de ses tours jusqu'à la fin du sort, la cible doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, elle subit 1d6 dégâts de feu. En cas de réussite, le sort prend fin. Si la cible ou une créature à 5 pieds d'elle utilise une action pour éteindre les flammes, ou si un autre effet éteint les flammes (comme la cible submergée dans l'eau), le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts supplémentaires initiaux infligés par l'attaque augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.SHIELD]: {
    paragraphs: [
      {
        content: [
          "Une barrière invisible de force magique apparaît et vous protège. Jusqu'au début de votre prochain tour, vous avez un bonus de +5 à la CA, y compris contre l'attaque déclenchante, et vous ne subissez aucun dégât des projectiles magiques.",
        ],
      },
    ],
  },
  [SpellName.SHIELD_OF_FAITH]: {
    paragraphs: [
      {
        content: [
          "Un champ scintillant apparaît et entoure une créature de votre choix à portée, lui accordant un bonus de +2 à la CA pendant la durée.",
        ],
      },
    ],
  },
  [SpellName.SILENT_IMAGE]: {
    paragraphs: [
      {
        content: [
          "Vous créez l'image d'un objet, d'une créature ou d'un autre phénomène visible qui ne dépasse pas un cube de 15 pieds. L'image apparaît à un endroit à portée et dure toute la durée de l'action. L'image est purement visuelle ; elle n'est accompagnée d'aucun son, odeur ou autre effet sensoriel.",
          "Vous pouvez utiliser votre action pour déplacer l'image vers n'importe quel endroit à portée. Lorsque l'image change d'emplacement, vous pouvez modifier son apparence afin que ses mouvements paraissent naturels pour l'image. Par exemple, si vous créez une image d'une créature et la déplacez, vous pouvez modifier l'image afin qu'elle semble marcher.",
          "L'interaction physique avec l'image révèle qu'il s'agit d'une illusion, car des objets peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, la créature peut voir à travers l'image.",
        ],
      },
    ],
  },
  [SpellName.SLEEP]: {
    paragraphs: [
      {
        content: [
          "Ce sort plonge les créatures dans un sommeil magique. Lancez 5d8 ; le total correspond au nombre de points de vie des créatures que ce sort peut affecter. Les créatures situées à moins de 20 pieds d'un point que vous choisissez à portée sont affectées dans l'ordre croissant de leurs points de vie actuels (en ignorant les créatures inconscientes).",
          "En commençant par la créature qui a le moins de points de vie actuels, chaque créature affectée par ce sort tombe inconsciente jusqu'à ce que le sort se termine, que le dormeur subisse des dégâts ou que quelqu'un utilise une action pour secouer ou gifler le dormeur pour le réveiller. Soustrayez les points de vie de chaque créature du total avant de passer à la créature ayant le nombre de points de vie le plus bas suivant. Les points de vie d'une créature doivent être égaux ou inférieurs au total restant pour que cette créature soit affectée.",
          "Les morts-vivants et les créatures immunisées contre les charmes ne sont pas affectés par ce sort.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, lancez 2d8 supplémentaires pour chaque niveau d'emplacement supérieur au 1er.",
        ],
      },
    ],
  },
  [SpellName.SPEAK_WITH_ANIMALS]: {
    paragraphs: [
      {
        content: [
          "Vous obtenez la capacité de comprendre et de communiquer verbalement avec les bêtes pendant la durée du jeu. Les connaissances et la conscience de nombreuses bêtes sont limitées par leur intelligence, mais au minimum, les bêtes peuvent vous donner des informations sur les lieux et les monstres à proximité, y compris tout ce qu'elles peuvent percevoir ou ont perçu au cours de la journée précédente. Vous pourrez peut-être persuader une bête de vous rendre un petit service, à la discrétion du DM.",
        ],
      },
    ],
  },
  [SpellName.TASHAS_HIDEOUS_LAUGHTER]: {
    paragraphs: [
      {
        content: [
          "Une créature de votre choix que vous pouvez voir à portée perçoit tout comme hilarant et tombe dans des crises de rire si ce sort l'affecte. La cible doit réussir un jet de sauvegarde de Sagesse de chute à terre, devenant incapable de se relever pendant la durée du sort. Une créature avec une valeur d'Intelligence de 4 ou moins n'est pas affectée.",
          "A la fin de chacun de ses tours, et chaque fois qu'elle subit des dégâts, la cible peut effectuer un autre jet de sauvegarde de Sagesse. La cible a l'avantage sur le jet de sauvegarde s'il est déclenché par des dégâts. En cas de réussite, le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.TENSERS_FLOATING_DISK]: {
    paragraphs: [
      {
        content: [
          "Ce sort crée un plan de force circulaire et horizontal, de 3 pieds de diamètre et 1 pouce d'épaisseur, qui flotte à 3 pieds au-dessus du sol dans un espace inoccupé de votre choix que vous pouvez voir à portée. Le disque reste pendant toute la durée et peut supporter jusqu'à 500 livres. Si plus de poids est placé dessus, le sort se termine et tout ce qui se trouve sur le disque tombe au sol.",
          "Le disque est immobile tant que vous êtes à moins de 20 pieds de lui. Si vous vous éloignez de plus de 20 pieds de lui, le disque vous suit de sorte qu'il reste à moins de 20 pieds de vous. Il peut traverser un terrain accidenté, monter ou descendre des escaliers, des pentes et autres, mais il ne peut pas franchir un changement d'élévation de 10 pieds ou plus. Par exemple, le disque ne peut pas traverser une fosse de 10 pieds de profondeur, ni quitter une telle fosse s'il a été créé au fond.",
          "Si vous vous éloignez de plus de 100 pieds du disque (généralement parce qu'il ne peut pas contourner un obstacle pour vous suivre), le sort se termine.",
        ],
      },
    ],
  },
  [SpellName.THUNDEROUS_SMITE]: {
    paragraphs: [
      {
        content: [
          "La première fois que vous touchez avec une attaque d'arme de mêlée pendant la durée de ce sort, votre arme résonne d'un tonnerre audible à 300 pieds de vous et l'attaque inflige 2d6 dégâts de tonnerre supplémentaires à la cible. De plus, si la cible est une créature, elle doit réussir un jet de sauvegarde de Force ou être poussée à 10 pieds de vous et mise à terre.",
        ],
      },
    ],
  },
  [SpellName.THUNDERWAVE]: {
    paragraphs: [
      {
        content: [
          "Une vague de force tonitruante vous balaye. Chaque créature dans un cube de 15 pieds provenant de vous doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 2d8 dégâts de foudre et est poussée à 10 pieds de vous. En cas de réussite, la créature subit la moitié de ces dégâts et n'est pas poussée.",
          "De plus, les objets non sécurisés qui se trouvent entièrement dans la zone d'effet sont automatiquement repoussés à 10 pieds de vous par l'effet du sort, et le sort émet un fracas tonitruant audible jusqu'à 300 pieds.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.UNSEEN_SERVANT]: {
    paragraphs: [
      {
        content: [
          "Ce sort crée une force invisible, sans esprit, sans forme, de taille moyenne, qui effectue des tâches simples à votre demande jusqu'à la fin du sort. Le serviteur apparaît dans un espace inoccupé au sol à portée. Il a une AC de 10, 1 point de vie et une force de 2, et il ne peut pas attaquer. S'il tombe à 0 point de vie, le sort prend fin.",
          "Une fois à chacun de vos tours, en tant qu'action bonus, vous pouvez commander mentalement au serviteur de se déplacer jusqu'à 15 pieds et d'interagir avec un objet. Le serviteur peut effectuer des tâches simples qu'un serviteur humain pourrait faire, comme aller chercher des choses, nettoyer, réparer, plier des vêtements, allumer des feux, servir de la nourriture et verser du vin. Une fois que vous avez donné l'ordre, le serviteur exécute la tâche au mieux de ses capacités jusqu'à ce qu'il ait terminé la tâche, puis attend votre prochain ordre.",
          "Si vous ordonnez au serviteur d'effectuer une tâche qui l'éloignerait de plus de 60 pieds de vous, le sort prend fin.",
        ],
      },
    ],
  },
  [SpellName.WITCH_BOLT]: {
    paragraphs: [
      {
        content: [
          "Un rayon d'énergie bleue crépitante se dirige vers une créature à portée, formant un arc de foudre soutenu entre vous et la cible. Lancez une attaque de sort à distance contre cette créature. En cas de succès, la cible subit 1d12 dégâts de foudre, et à chacun de vos tours pendant la durée du sort, vous pouvez utiliser votre action pour infliger automatiquement 1d12 dégâts de foudre à la cible. Le sort prend fin si vous utilisez votre action pour faire autre chose. Le sort prend également fin si la cible se trouve hors de portée du sort ou si elle est totalement à l'abri de vous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 2 ou supérieur, les dégâts augmentent de 1d12 pour chaque niveau d'emplacement au-dessus du 1er.",
        ],
      },
    ],
  },
  [SpellName.WRATHFUL_SMITE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous touchez avec une attaque d'arme de mêlée pendant la durée de ce sort, votre attaque inflige 1d6 dégâts psychiques supplémentaires. De plus, si la cible est une créature, elle doit réussir un jet de sauvegarde de Sagesse ou avoir peur de vous jusqu'à la fin du sort. En tant qu'action, la créature peut faire un jet de Sagesse contre le DC de sauvegarde de votre sort pour renforcer sa détermination et mettre fin à ce sort.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
