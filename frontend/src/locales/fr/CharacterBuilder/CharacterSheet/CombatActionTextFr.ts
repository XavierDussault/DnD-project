import CombatActionText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CombatActionText";
import { CombatActionsKey } from "@/pages/dashboard/Characters/utils/enum/combat-actions-keys";

export const CombatActionTextFr: CombatActionText = {
  [CombatActionsKey.ATTACK]: {
    title: "Attaque",
    header: "Attaquer avec une arme ou à mains nues.",
    description: {
      paragraphs: [
        {
          content: [
            "Avec cette action, vous effectuez une attaque de mêlée ou à distance.",
            "Certaines aptitudes, comme Attaque supplémentaire du guerrier, vous permettent d'effectuer plus d'une attaque avec cette action.",
            "<strong>Déplacement entre les attaques.</strong> Si votre action comprend plus d'une attaque avec une arme, vous pouvez répartir votre mouvement entre ces attaques.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DASH]: {
    title: "Foncer",
    header:
      "Pour le reste du tour, vous gagnez un mouvement supplémentaire égal à votre vitesse.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Foncer, vous gagnez un mouvement supplémentaire pour le tour en cours. L'augmentation est égale à votre vitesse, après application des modificateurs. Avec une vitesse de 30 pieds, par exemple, vous pouvez vous déplacer de 60 pieds pendant votre tour si vous foncez.",
            "Toute augmentation ou diminution de votre vitesse modifie ce mouvement supplémentaire de la même valeur. Si votre vitesse de 30 pieds est réduite à 15 pieds, par exemple, vous pouvez vous déplacer de 30 pieds ce tour-ci si vous foncez.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.DISENGAGE]: {
    title: "Se désengager",
    header:
      "Votre mouvement ne provoque pas d'attaques d'opportunité pour le reste du tour.",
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
      "Jusqu'au début de votre prochain tour, les jets d'attaque contre vous ont un désavantage, et vous effectuez vos jets de sauvegarde de Dextérité avec un avantage.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Esquiver, vous vous concentrez entièrement sur l'évitement des attaques. Jusqu'au début de votre prochain tour, tout jet d'attaque effectué contre vous a un désavantage si vous pouvez voir l'attaquant, et vous effectuez vos jets de sauvegarde de Dextérité avec un avantage.",
            "Vous perdez ce bénéfice si vous êtes neutralisé ou si votre vitesse tombe à 0.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.GRAPPLE]: {
    title: "Agripper",
    header:
      "Remplacer une attaque par un test de Force (Athlétisme) pour saisir une créature.",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous voulez saisir une créature ou lutter avec elle, vous pouvez utiliser l'action Attaque pour effectuer une attaque de mêlée spéciale. Si l'action Attaque vous permet d'effectuer plusieurs attaques, celle-ci remplace l'une d'elles.",
            "La cible doit être à votre portée et ne pas dépasser votre taille de plus d'une catégorie. En utilisant au moins une main libre, vous tentez de la saisir en effectuant un test de Force (Athlétisme) opposé à son test de Force (Athlétisme) ou de Dextérité (Acrobaties), à son choix. Si vous réussissez, la cible subit la condition Agrippé. Vous pouvez relâcher la cible quand vous le souhaitez, sans utiliser d'action.",
            "<strong>Échapper à une prise.</strong> Une créature agrippée peut utiliser son action pour se libérer. Elle doit réussir un test de Force (Athlétisme) ou de Dextérité (Acrobaties) opposé à votre test de Force (Athlétisme).",
            "<strong>Déplacer une créature agrippée.</strong> Lorsque vous vous déplacez, vous pouvez traîner ou porter la créature agrippée, mais votre vitesse est réduite de moitié, sauf si la créature est plus petite que vous d'au moins deux catégories de taille.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HELP]: {
    title: "Aider",
    header: "Aider une autre créature à accomplir une tâche ou à attaquer.",
    description: {
      paragraphs: [
        {
          content: [
            "Vous pouvez aider une autre créature à accomplir une tâche. La créature aidée obtient un avantage à son prochain test de caractéristique pour accomplir cette tâche, à condition de l'effectuer avant le début de votre prochain tour.",
            "Vous pouvez aussi aider une créature amicale à attaquer une créature située à 5 pieds ou moins de vous. Vous feintez, distrayez la cible ou collaborez d'une autre façon pour rendre l'attaque de votre allié plus efficace. Si votre allié attaque la cible avant votre prochain tour, son premier jet d'attaque a un avantage.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.HIDE]: {
    title: "Se cacher",
    header: "Effectuer un test de Dextérité (Discrétion).",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Se cacher, vous effectuez un test de Dextérité (Discrétion) pour tenter de vous dissimuler. Jusqu'à ce que vous soyez découvert ou que vous cessiez de vous cacher, le total de ce test est opposé au test de Sagesse (Perception) de toute créature qui cherche activement des signes de votre présence, ou comparé à la valeur de Sagesse (Perception) passive des créatures qui ne cherchent pas.",
            "Vous ne pouvez pas vous cacher d'une créature qui vous voit clairement, et vous révélez votre position si vous faites du bruit. Si vous réussissez, vous avez un avantage aux jets d'attaque contre les créatures qui ne vous voient pas, et vous révélez votre position lorsque l'attaque touche ou rate.",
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
            "Votre personnage peut accomplir des choses qui ne sont pas couvertes par les actions décrites ici, comme enfoncer une porte, intimider des ennemis, déceler les faiblesses de défenses magiques ou proposer de négocier avec un adversaire. Les seules limites sont votre imagination et les caractéristiques de votre personnage.",
            "Lorsque vous décrivez une action qui n'est pas détaillée ailleurs dans les règles, le DM vous indique si elle est possible et quel type de jet vous devez effectuer, le cas échéant, pour déterminer si elle réussit.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.CAST_A_SPELL]: {
    title: "Lancer un sort",
    header: "Lancer un sort dont le temps d'incantation est de 1 action.",
    description: {
      paragraphs: [
        {
          content: [
            "Chaque sort a un temps d'incantation, qui précise s'il faut une action, une réaction, des minutes ou même des heures pour le lancer. Lancer un sort n'est donc pas nécessairement une action. La plupart des sorts ont toutefois un temps d'incantation de 1 action, et un lanceur de sorts utilise souvent son action en combat pour en lancer un.",
            "Si vous lancez un sort avec une action bonus, vous ne pouvez pas lancer un autre sort pendant le même tour, sauf un tour de magie dont le temps d'incantation est de 1 action.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.READY]: {
    title: "Se préparer",
    header:
      "Se préparer à agir en réponse à un déclencheur que vous définissez.",
    description: {
      paragraphs: [
        {
          content: [
            "Il arrive que vous vouliez attendre une circonstance particulière avant d'agir. Pour ce faire, vous pouvez prendre l'action Se préparer pendant votre tour, ce qui vous permet d'agir en utilisant votre réaction avant le début de votre prochain tour.",
            "Vous décidez d'abord quelle circonstance perceptible déclenchera votre réaction. Vous choisissez ensuite l'action que vous effectuerez en réponse à ce déclencheur, ou vous choisissez de vous déplacer jusqu'à concurrence de votre vitesse. Par exemple : « Si le cultiste marche sur la trappe, je tire le levier qui l'ouvre » ou « Si le gobelin s'approche de moi, je m'éloigne ».",
            "Lorsque le déclencheur survient, vous pouvez utiliser votre réaction juste après la fin du déclencheur ou l'ignorer. Vous ne pouvez utiliser qu'une seule réaction par round.",
            "Lorsque vous préparez un sort, vous le lancez normalement, mais vous retenez son énergie, que vous libérez avec votre réaction lorsque le déclencheur survient. Le sort doit avoir un temps d'incantation de 1 action, et retenir sa magie exige de la concentration. Si votre concentration est brisée, le sort se dissipe sans produire d'effet.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SEARCH]: {
    title: "Chercher",
    header:
      "Effectuer un test de Sagesse (Perception) ou d'Intelligence (Investigation).",
    description: {
      paragraphs: [
        {
          content: [
            "Lorsque vous prenez l'action Chercher, vous consacrez votre attention à trouver quelque chose. Selon la nature de votre recherche, le DM peut vous demander un test de Sagesse (Perception) ou un test d'Intelligence (Investigation).",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.SHOVE]: {
    title: "Bousculer",
    header:
      "Remplacer une attaque par un test de Force (Athlétisme) pour jeter une créature à terre ou la repousser de 5 pieds.",
    description: {
      paragraphs: [
        {
          content: [
            "Avec l'action Attaque, vous pouvez effectuer une attaque de mêlée spéciale pour bousculer une créature, afin de la jeter à terre ou de la repousser. Si l'action Attaque vous permet d'effectuer plusieurs attaques, celle-ci remplace l'une d'elles.",
            "La cible doit être à votre portée et ne pas dépasser votre taille de plus d'une catégorie. Au lieu d'un jet d'attaque, vous effectuez un test de Force (Athlétisme) opposé au test de Force (Athlétisme) ou de Dextérité (Acrobaties) de la cible, à son choix. Si vous l'emportez, vous jetez la cible à terre ou vous la repoussez de 5 pieds.",
          ],
        },
      ],
    },
  },
  [CombatActionsKey.USE_AN_OBJECT]: {
    title: "Utiliser un objet",
    header:
      "Utiliser un objet qui exige votre action, ou un deuxième objet pendant votre tour.",
    description: {
      paragraphs: [
        {
          content: [
            "Vous interagissez normalement avec un objet en faisant autre chose, comme lorsque vous dégainez une épée dans le cadre d'une attaque. Lorsqu'un objet exige votre action pour être utilisé, vous prenez l'action Utiliser un objet. Cette action est aussi utile lorsque vous voulez interagir avec plus d'un objet pendant votre tour.",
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
            "Lorsque vous prenez l'action Attaque et attaquez avec une arme de mêlée légère tenue dans une main, vous pouvez utiliser une action bonus pour attaquer avec une autre arme de mêlée légère tenue dans l'autre main. Vous n'ajoutez pas votre modificateur de caractéristique aux dégâts de l'attaque bonus, sauf si ce modificateur est négatif.",
            "Si l'une des armes a la propriété lancer, vous pouvez la lancer au lieu d'effectuer une attaque de mêlée.",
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
            "Vous pouvez effectuer une attaque d'opportunité lorsqu'une créature hostile que vous voyez quitte votre allonge. Pour ce faire, vous utilisez votre réaction pour effectuer une attaque de mêlée contre cette créature. L'attaque se produit juste avant que la créature quitte votre allonge.",
            "<strong>Éviter les attaques d'opportunité.</strong> Vous pouvez éviter de provoquer une attaque d'opportunité en prenant l'action Se désengager. Vous n'en provoquez pas non plus lorsque vous vous téléportez ou lorsque quelqu'un ou quelque chose vous déplace sans que vous utilisiez votre mouvement, votre action ou votre réaction. Par exemple, vous ne provoquez pas d'attaque d'opportunité si une explosion vous projette hors de l'allonge d'un ennemi ou si la gravité vous fait tomber à côté de lui.",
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
            "Vous pouvez interagir gratuitement avec un objet ou un élément de l'environnement, pendant votre déplacement ou votre action. Par exemple, vous pouvez ouvrir une porte en vous dirigeant vers un ennemi, ou dégainer votre arme dans le cadre de l'action que vous utilisez pour attaquer.",
            "Si vous voulez interagir avec un deuxième objet, vous devez utiliser votre action. Certains objets magiques et autres objets spéciaux exigent toujours une action, comme l'indique leur description.",
            "Le DM peut exiger une action pour l'une de ces activités lorsqu'elle demande un soin particulier ou présente un obstacle inhabituel. Par exemple, il peut vous demander d'utiliser une action pour ouvrir une porte coincée ou tourner une manivelle afin d'abaisser un pont-levis.",
          ],
        },
      ],
    },
  },
};
