import CombatActionText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CombatActionText";
import { CombatActionsKey } from "@/pages/dashboard/Characters/utils/enum/combat-actions-keys";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const CombatActionTextFr: CombatActionText = {
  [CombatActionsKey.ATTACK]: {
    title: "Attaque",
    header: "Attaque avec une arme ou un coup à mains nues.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Attaque, vous pouvez effectuer un jet d'attaque avec une arme ou un coup à mains nues.",
            "<strong>Équipement et déséquipement d'armes.</strong> Vous pouvez soit équiper, soit déséquiper une arme lorsque vous effectuez une attaque dans le cadre de cette action. Vous le faites soit avant, soit après l'attaque. Si vous équipez une arme avant une attaque, vous n'avez pas besoin de l'utiliser pour cette attaque. Équiper une arme consiste à la sortir d'une gaine ou à la ramasser. Déséquiper une arme consiste à la remettre dans sa gaine, à la ranger ou à la lâcher.",
            "<strong>Déplacement entre les attaques.</strong> Si vous vous déplacez lors de votre tour et que vous avez un pouvoir, comme Attaque supplémentaire, qui vous donne plus d'une attaque dans le cadre de l'action Attaque, vous pouvez utiliser une partie ou toute la distance de déplacement pour vous déplacer entre ces attaques.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DASH]: {
    title: "Foncer",
    header:
      "Pour le reste du tour, vous octroyez à vous-même un mouvement supplémentaire égal à votre vitesse.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Foncer, vous gagnez un mouvement supplémentaire pour le reste du tour. L'augmentation est égale à votre vitesse après application de tous les modificateurs. Avec une vitesse de 30 pieds, par exemple, vous pouvez vous déplacer jusqu'à 60 pieds sur votre tour si vous Foncer. Si votre vitesse de 30 pieds est réduite à 15 pieds, vous pouvez vous déplacer jusqu'à 30 pieds ce tour-là si vous Foncer.",
            "Si vous avez une vitesse spéciale, comme une vitesse de vol ou une vitesse de natation, vous pouvez utiliser cette vitesse à la place de votre vitesse lorsque vous prenez cette action. Vous choisissez quelle vitesse utiliser chaque fois que vous la prenez.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DISENGAGE]: {
    title: "Se désengager",
    header:
      "Votre mouvement ne provoque pas d'Attaques d'Opportunité pour le reste du tour.",
    description: {
      paragraphs: [
        {
          content: [
            "Si vous prenez l'action Se désengager, votre mouvement ne provoque pas d'attaques d'opportunité pour le reste du tour.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DODGE]: {
    title: "Esquiver",
    header:
      "Jusqu'au début de votre prochain tour, les jets d'attaque contre vous ont un désavantage, et vous effectuez les jets de sauvegarde de Dextérité avec un avantage.",
    description: {
      paragraphs: [
        {
          content: [
            "Si vous prenez l'action Esquiver, vous gagnez les avantages suivants : jusqu'au début de votre prochain tour, tous les jets d'attaque effectués contre vous ont un désavantage si vous pouvez voir l'attaquant, et vous effectuez les jets de sauvegarde de Dextérité avec un avantage.",
            "Vous perdez ces avantages si vous avez la condition Neutralisé ou si votre vitesse est de 0.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.GRAPPLE]: {
    title: "Aggriper",
    description: {
      paragraphs: [
        {
          content: [
            "Une créature peut aggriper une autre créature. Les personnages s'agrippent généralement en utilisant un coup à mains nues. De nombreux monstres ont des attaques spéciales qui leur permettent d'aggriper rapidement leurs proies. Quelle que soit la manière dont un aggripement est initié, il suit ces règles.",

            "<strong>Aggriper.</strong> La cible doit réussir un jet de sauvegarde de Force ou de Dextérité (elle choisit laquelle), sinon elle a la condition Aggriper. Le DD du jet de sauvegarde et toute tentative d'évasion est égal à 8 plus votre modificateur de Force et votre bonus de compétence. Cet aggripement est possible uniquement si la cible est de taille inférieure ou égale à la vôtre et si vous avez une main libre pour la saisir.",
            "<strong>Condition Aggripé.</strong> Aggriper avec succès une créature lui donne la condition Aggripé.",
            "<strong>Un aggripement par Main.</strong> Une créature doit avoir une main libre pour aggriper une autre créature. Certains blocs de stat et certains effets du jeu permettent à une créature d'aggriper en utilisant un tentacule, un museau, ou une autre partie du corps. Quelle que soit la partie utilisée par l'aggripant, elle ne peut aggriper qu'une seule créature à la fois avec cette partie, et l'aggripant ne peut pas utiliser cette partie pour viser une autre créature à moins qu'il ne termine l'aggripement.",
            "<strong>Échapper à un aggripement.</strong> Une créature Aggripé peut utiliser son action pour faire un jet de sauvegarde de Force (Athlétisme) ou de Dextérité (Acrobaties) contre le DD d'évasion de l'aggripement, mettant fin à la condition sur elle-même en cas de réussite. La condition se termine également si l'aggripant a la condition Incapacité ou si la distance entre la cible Aggriper et l'aggripant dépasse la portée de l'aggripement.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HELP]: {
    title: "Aider",
    header:
      "Aider une autre créature dans un test d'abilité ou un jet d'attaque, ou administrer des soins.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Aider, vous faites l'une des choses suivantes.",
            "<strong>Assister un test d'abilité.</strong> Choisissez l'une de vos compétences ou outils maîtrisés et un allié qui est suffisamment proche pour que vous puissiez l'assister verbalement ou physiquement lorsqu'il effectue un test d'abilité. Cet allié a un avantage sur le prochain test d'abilité qu'il effectue avec la compétence ou l'outil choisi. Ce bénéfice expire si l'allié ne l'utilise pas avant le début de votre prochain tour. Le MJ a la dernière word sur la possibilité de votre assistance.",
            "<strong>Assister un jet d'attaque.</strong> Vous détournez momentanément un ennemi dans un rayon de 5 pieds autour de vous, donnant un avantage au prochain jet d'attaque d'un de vos alliés contre cet ennemi. Ce bénéfice expire au début de votre prochain tour.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HIDE]: {
    title: "Se cacher",
    header: "Faites un jet de Dextérité (Discrétion).",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Se cacher, vous tentez de vous cacher. Pour ce faire, vous devez réussir un jet de Dextérité (Discrétion) de difficulté 15 alors que vous êtes fortement masqué ou derrière un couvert à trois-quarts ou un couvert total, et vous devez être hors de la ligne de mire de tout ennemi ; si vous pouvez voir une créature, vous pouvez discerner si elle peut vous voir.",
            "En cas de réussite, vous avez la condition Invisibilité. Notez le total de votre jet, qui est la difficulté pour une créature de vous trouver avec un jet de Sagesse (Perception).",
            "La condition prend fin sur vous immédiatement après l'un des événements suivants : vous faites un bruit plus fort qu'un murmure, un ennemi vous trouve, vous faites un jet d'attaque, ou vous lancez un sort avec un composant verbal.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.IMPROVISE]: {
    title: "Improviser",
    description: {
      paragraphs: [
        {
          content: [
            "Les personnages joueurs et les monstres peuvent également faire des choses non couvertes par ces actions. De nombreuses caractéristiques de classe et d'autres capacités fournissent des options d'action supplémentaires, et vous pouvez improviser d'autres actions. Lorsque vous décrivez une action non détaillée ailleurs dans les règles, le Maître du Jeu vous indique si cette action est possible et quel type de test D20 vous devez effectuer, le cas échéant.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.INFLUENCE]: {
    title: "Influencer",
    header:
      "Faites un jet de Charisme (Tromperie, Intimidation, Performance ou Persuasion) ou de Sagesse (Dressage) pour modifier l'attitude d'une créature.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous utilisez l'action Influencer, vous incitez un monstre à faire quelque chose. Décrivez ou jouez le rôle de la manière dont vous communiquez avec le monstre. Essayez-vous de tromper, d'intimider, de divertir ou de persuader doucement ? Le MJ détermine ensuite si le monstre se sent enclin, réticent ou hésitant en raison de votre interaction ; cette détermination établit si un test d'aptitude est nécessaire, comme expliqué ci-dessous.",
            "<strong>Enclin.</strong> Si votre incitation correspond aux désirs du monstre, aucun test d'aptitude n'est nécessaire ; le monstre répond à votre demande de la manière qu'il préfère.",
            "<strong>Réticent.</strong> Si votre incitation est répugnante pour le monstre ou contraire à son alignement, aucun test d'aptitude n'est nécessaire ; il ne se conforme pas.",
            "<strong>Hésitant.</strong> Si vous incitez le monstre à faire quelque chose qu'il hésite à faire, vous devez effectuer un test d'aptitude, ce qui est affecté par l'attitude du monstre : Indifférent, Amical ou Hostile. Le tableau des Tests d'Influence suggère quel test d'aptitude effectuer selon la manière dont vous interagissez avec le monstre. Le MJ choisit le test, qui a une DC par défaut égale à 15 ou au score d'Intelligence du monstre, selon celui qui est plus élevé. En cas de réussite du test, le monstre fait ce qu'on lui demande. En cas d'échec du test, vous devez attendre 24 heures (ou une durée fixée par le MJ) avant de l'inciter de la même manière à nouveau.",
          ],
        },
        {
          title: "Tests d'Influence",
          content: [
            createDescriptionTable(
              ["Test d'aptitude", "Interaction"],
              [
                [
                  "Charisme (Tromperie)",
                  "Tromper un monstre qui vous comprend",
                ],
                ["Charisma (Intimidation)", "Intimider un monstre"],
                ["Charisma (Performance)", "Amuser un monstre"],
                [
                  "Charisme (Persuasion)",
                  "Persuader un monstre qui vous comprend",
                ],
                [
                  "Sagesse (Dressage)",
                  "Amadouer doucement une Bête ou une Monstruosité",
                ],
              ],
            ),
          ],
        },
      ],
    },
  },
  [CombatActionsKey.MAGIC]: {
    title: "Magie",
    header:
      "Lancer un sort, utiliser un objet magique ou utiliser une fonctionnalité magique.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Magie, vous lancez un sort qui a un temps d'incantation d'une action ou utilisez une fonctionnalité ou un objet magique qui nécessite une action Magie pour être activé.",
            "Si vous lancez un sort qui a un temps d'incantation d'une minute ou plus, vous devez prendre l'action Magie à chaque tour de cette incantation, et vous devez maintenir la Concentration pendant que vous le faites. Si votre Concentration est rompue, le sort échoue, mais vous ne dépensez pas de slot de sort.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.READY]: {
    title: "Se préparer",
    header:
      "Se préparer à prendre une action en réponse à un déclencheur que vous définissez.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Se préparer, vous attendez qu'une circonstance particulière se produise avant de prendre une action. Pour ce faire, vous prenez cette action lors de votre tour, ce qui vous permet d'agir en prenant une Réaction avant le début de votre prochain tour.",
            "Tout d'abord, vous décidez quelle circonstance perceptible déclenchera votre Réaction. Ensuite, vous choisissez l'action que vous prendrez en réponse à ce déclenchement, ou vous choisissez de vous déplacer jusqu'à votre Vitesse en réponse à celui-ci. Des exemples incluent « Si le cultiste marche sur la trappe, je tirerai la poignée qui l'ouvre », et « Si le zombie vient à côté de moi, je m'éloigne. »",
            "Lorsque le déclenchement se produit, vous pouvez soit prendre votre Réaction immédiatement après la fin du déclenchement, soit ignorer le déclenchement.",
            "Lorsque vous préparez un sort, vous le lancez normalement (en dépensant les ressources utilisées pour le lancer) mais conservez son énergie, que vous libérez avec votre Réaction lorsque le déclenchement se produit. Pour être préparé, un sort doit avoir un temps d'incantation d'une action, et conserver l'énergie magique du sort nécessite une Concentration, que vous pouvez maintenir jusqu'au début de votre prochain tour. Si votre Concentration est rompue, le sort se dissipe sans avoir d'effet.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SEARCH]: {
    title: "Chercher",
    header:
      "Faire un test de Sagesse (Intuition, Médecine, Perception ou Survie).",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Chercher, vous faites un test de Sagesse pour discerner quelque chose qui n'est pas évident. Le tableau Chercher suggère quelles compétences sont applicables lorsque vous prenez cette action, selon ce que vous essayez de détecter.",
          ],
        },
        {
          title: "Chercher",
          content: [
            createDescriptionTable(
              ["Habilité", "Choses à détecter"],
              [
                ["Intuition", "L'état émotionnel d'une créature"],
                ["Médecine", "Le trouble ou la cause du décès d'une créature"],
                ["Perception", "Une créature ou un objet caché"],
                ["Survie", "Des pistes ou de la nourriture"],
              ],
            ),
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SHOVE]: {
    title: "Bousculer",
    description: {
      paragraphs: [
        {
          content: [
            "Le target doit réussir un jet de sauvegarde de Force ou de Dextérité (il choisit lequel), sinon vous le poussez de 5 pieds ou vous lui faites prendre la condition Prone. Le DD du jet de sauvegarde est égal à 8 plus votre modificateur de Force et votre bonus de maîtrise. Ce bousculage n'est possible que si la cible est au plus une taille plus grande que vous.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.STUDY]: {
    title: "Étudier",
    header:
      "Faire un test d'Intelligence (Arcana, Histoire, Investigation, Nature ou Religion).",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Étudier, vous faites un test d'Intelligence pour étudier votre mémoire, un livre, un indice ou une autre source de connaissances et vous rappelez une information importante à ce sujet.",
            "Le tableau des Zones de Connaissance suggère quelles compétences sont applicables lorsque vous prenez cette action, selon la zone de connaissance sur laquelle porte le test d'Intelligence.",
          ],
        },
        {
          title: "Zones de Connaissance",
          content: [
            createDescriptionTable(
              ["Habilité", "Zones"],
              [
                [
                  "Arcane",
                  "Sorts, objets magiques, symboles eldritch, traditions magiques, plans d'existence et certaines créatures (Aberrations, Constructions, Élémentaires, Fées et Monstruosités)",
                ],
                [
                  "Histoire",
                  "Événements historiques et personnes, civilisations anciennes, guerres, et certaines créatures (Géants et Humanoïdes)",
                ],
                ["Investigation", "Pièges, codes, énigmes et gadgets"],
                [
                  "Nature",
                  "Terrain, flore, météo et certaines créatures (Bêtes, Dragons, Gelées et Plantes)",
                ],
                [
                  "Religion",
                  "Divinités, hiérarchies religieuses et rituels, symboles sacrés, cultes, et certaines créatures (Célestes, Démons et Morts-vivants)",
                ],
              ],
            ),
          ],
        },
      ],
    },
  },
  [CombatActionsKey.UTILIZE]: {
    title: "Utiliser",
    header: "Utiliser un objet non magique.",
    description: {
      paragraphs: [
        {
          content: [
            "Vous pouvez interagir normalement avec un objet pendant que vous faites autre chose, comme lorsque vous tirez une épée dans le cadre de l'action Attaque. Lorsqu'un objet nécessite une action pour être utilisé, vous prenez l'action Utiliser.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.TWO_WEAPON_FIGHTING]: {
    title: "Combat à deux armes",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Attaque et que vous attaquez avec une arme légère, vous pouvez effectuer une attaque supplémentaire en tant qu'action bonus plus tard dans le même tour. Cette attaque supplémentaire doit être effectuée avec une arme légère différente, et vous n'ajoutez pas votre modificateur de capacité aux dégâts de l'attaque supplémentaire à moins que ce modificateur ne soit négatif. Par exemple, vous pouvez attaquer avec une épée courte dans une main et un poignard dans l'autre en utilisant l'action Attaque et une action bonus, mais vous n'ajoutez pas votre modificateur de Force ou de Dextérité au jet de dégâts de l'action bonus à moins que ce modificateur ne soit négatif.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.OPPORTUNITY_ATTACK]: {
    title: "Attaque d'opportunité",
    description: {
      paragraphs: [
        {
          content: [
            "Vous pouvez effectuer une attaque d'opportunité lorsqu'une créature que vous pouvez voir quitte votre portée en utilisant son action, son action bonus, sa réaction ou l'une de ses vitesses. Pour effectuer l'Attaque d'Opportunité, prenez une Réaction pour effectuer une attaque de mêlée avec une arme ou un coup à mains nues contre la créature provoquant l'attaque. L'attaque se produit juste avant que la créature ne quitte votre portée.",
            "<strong>Éviter l'attaque d'opportunité.</strong> Vous pouvez éviter de provoquer une Attaque d'Opportunité en prenant l'action Désengagement. Vous ne provoquez pas non plus une Attaque d'Opportunité lorsque vous vous téléportez ou lorsque vous êtes déplacé sans utiliser votre mouvement, votre action, votre action bonus ou votre réaction. Par exemple, vous ne provoquez pas d'Attaque d'Opportunité si une explosion vous projette hors de la portée d'un ennemi ou si vous tombez à côté d'un ennemi.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.INTERACT_WITH_OBJECT]: {
    title: "Interagir avec un objet",
    description: {
      paragraphs: [
        {
          content: [
            "Vous pouvez interagir avec un objet ou une caractéristique de l'environnement gratuitement, pendant votre mouvement ou votre action. Par exemple, vous pouvez ouvrir une porte pendant votre mouvement en vous dirigeant vers un ennemi.",
            "Si vous voulez interagir avec un second objet, vous devez prendre l'action Utiliser. Certains objets magiques et autres objets spéciaux nécessitent toujours une action pour être utilisés, comme indiqué dans leurs descriptions.",
            "Le DM peut exiger que vous utilisiez une action pour l'une de ces activités lorsque cela nécessite un soin particulier ou lorsque cela présente un obstacle inhabituel. Par exemple, le MJ peut exiger que vous preniez l'action Utiliser pour ouvrir une porte coincée ou tourner une manivelle pour abaisser un pont-levis.",
          ],
        },
      ],
    },
  },
};
