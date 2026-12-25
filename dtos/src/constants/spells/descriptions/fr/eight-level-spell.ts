import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const EIGHTH_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ANIMAL_SHAPES]: {
    paragraphs: [
      {
        content: [
          "Votre magie transforme les autres en bêtes. Choisissez n'importe quel nombre de créatures consentantes que vous pouvez voir à portée. Vous transformez chaque cible en une bête de taille Grande ou plus petite avec un indice de défi de 4 ou moins. Lors des tours suivants, vous pouvez utiliser votre action pour transformer les créatures affectées en de nouvelles formes.",
          "La transformation dure pendant la durée de chaque cible, ou jusqu'à ce que la cible tombe à 0 point de vie ou meure. Vous pouvez choisir une forme différente pour chaque cible. Les statistiques de jeu d'une cible sont remplacées par les statistiques de la bête choisie, bien que la cible conserve son alignement et ses scores d'Intelligence, de Sagesse et de Charisme. La cible reprend les points de vie de sa nouvelle forme, et lorsqu'elle revient à sa forme normale, elle retrouve le nombre de points de vie qu'elle avait avant sa transformation. Si elle revient à sa forme normale à cause d'une chute à 0 point de vie, tout excès de dégâts est reporté sur sa forme normale. Tant que l'excès de dégâts ne réduit pas la forme normale de la créature à 0 point de vie, elle n'est pas assommée. La créature est limitée dans les actions qu'elle peut effectuer par la nature de sa nouvelle forme, et elle ne peut ni parler ni lancer de sorts.",
          "L'équipement de la cible se fond dans la nouvelle forme. La cible ne peut pas activer, manier ou bénéficier d'une quelconque manière de son équipement.",
        ],
      },
    ],
  },
  [SpellName.ANTIMAGIC_FIELD]: {
    paragraphs: [
      {
        content: [
          "Une sphère invisible d'antimagie de 10 pieds de rayon vous entoure. Cette zone est séparée de l'énergie magique qui imprègne le multivers. Dans la sphère, les sorts ne peuvent pas être lancés, les créatures invoquées disparaissent et même les objets magiques deviennent banals. Jusqu'à la fin du sort, la sphère se déplace avec vous, centrée sur vous.",
          "Les sorts et autres effets magiques, à l'exception de ceux créés par un artefact ou une divinité, sont supprimés dans la sphère et ne peuvent pas en faire saillie. Un emplacement dépensé pour lancer un sort supprimé est consommé. Tant qu'un effet est supprimé, il ne fonctionne pas, mais le temps qu'il passe supprimé compte dans sa durée.",
          "<strong>Effets ciblés.</strong> Les sorts et autres effets magiques, tels que le missile magique et le charme de personne, qui ciblent une créature ou un objet dans la sphère n'ont aucun effet sur cette cible.",
          "<strong>Zones de magie.</strong> La zone d'un autre sort ou effet magique, tel que boule de feu, ne peut pas s'étendre dans la sphère. Si la sphère chevauche une zone magique, la partie de la zone qui est couverte par la sphère est supprimée. Par exemple, les flammes créées par un mur de feu sont supprimées dans la sphère, créant un espace dans le mur si le chevauchement est suffisamment grand.",
          "<strong>Sorts.</strong> Tout sort actif ou autre effet magique sur une créature ou un objet dans la sphère est supprimé tant que la créature ou l'objet s'y trouve.",
          "<strong>Objets magiques.</strong> Les propriétés et pouvoirs des objets magiques sont supprimés dans la sphère. Par exemple, une épée longue, +1 dans la sphère fonctionne comme une épée longue non magique.",
          "Les propriétés et pouvoirs d'une arme magique sont supprimés si elle est utilisée contre une cible dans la sphère ou maniée par un attaquant dans la sphère. Si une arme magique ou une munition magique quitte complètement la sphère (par exemple, si vous tirez une flèche magique ou lancez une lance magique sur une cible en dehors de la sphère), la magie de l'objet cesse d'être supprimée dès qu'il sort.",
          "<strong>Voyage magique.</strong> La téléportation et le voyage planaire ne fonctionnent pas dans la sphère, que la sphère soit la destination ou le point de départ d'un tel voyage magique. Un portail vers un autre lieu, monde ou plan d'existence, ainsi qu'une ouverture vers un espace extradimensionnel tel que celui créé par le sort de tour de corde, se ferme temporairement lorsqu'ils se trouvent dans la sphère.",
          "<strong>Créatures et objets.</strong> Une créature ou un objet invoqué ou créé par magie disparaît temporairement de la sphère. Une telle créature réapparaît instantanément une fois que l'espace qu'elle occupait n'est plus dans la sphère.",
          "<strong>Dissiper la magie.</strong> Les sorts et les effets magiques tels que la Dissipation de la magie n'ont aucun effet sur la sphère. De même, les sphères créées par différents sorts de champ antimagique ne s'annulent pas mutuellement.",
        ],
      },
    ],
  },
  [SpellName.ANTIPATHY_SYMPATHY]: {
    paragraphs: [
      {
        content: [
          "Ce sort attire ou repousse les créatures de votre choix. Vous ciblez quelque chose à portée, soit un objet ou une créature de taille énorme ou plus petite, soit une zone qui ne dépasse pas un cube de 200 pieds. Ensuite, spécifiez un type de créature intelligente, comme des dragons rouges, des gobelins ou des vampires. Vous investissez la cible d'une aura qui attire ou repousse les créatures spécifiées pendant la durée. Choisissez l'antipathie ou la sympathie comme effet de l'aura.",
          "<strong>Antipathie.</strong> L'enchantement provoque chez les créatures du type que vous avez désigné une envie intense de quitter la zone et d'éviter la cible. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou être effrayée. La créature reste effrayée tant qu'elle peut voir la cible ou qu'elle se trouve à moins de 60 pieds d'elle. Tant qu'elle est effrayée par la cible, la créature doit utiliser son mouvement pour se déplacer vers l'endroit sûr le plus proche d'où elle ne peut pas voir la cible. Si la créature s'éloigne de plus de 60 pieds de la cible et ne peut pas la voir, la créature n'est plus effrayée, mais la créature redevient effrayée si elle retrouve la vue de la cible ou s'approche à moins de 60 pieds d'elle.",
          "<strong>Sympathie.</strong> L'enchantement fait ressentir aux créatures spécifiées un besoin intense d'approcher la cible alors qu'elles sont à moins de 60 pieds d'elle ou en mesure de la voir. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou utiliser son mouvement à chacun de ses tours pour entrer dans la zone ou se déplacer à portée de la cible. Lorsque la créature l'a fait, elle ne peut pas s'éloigner volontairement de la cible.",
          "Si la cible blesse ou nuit d'une autre manière à une créature affectée, la créature affectée peut effectuer un jet de sauvegarde de Sagesse pour mettre fin à l'effet, comme décrit ci-dessous.",
          "<strong>Fin de l'effet.</strong> Si une créature affectée termine son tour alors qu'elle n'est pas à moins de 60 pieds de la cible ou en mesure de la voir, la créature effectue un jet de sauvegarde de Sagesse. En cas de réussite, la créature n'est plus affectée par la cible et reconnaît le sentiment de répugnance ou d'attirance comme magique. De plus, une créature affectée par le sort a droit à un autre jet de sauvegarde de Sagesse toutes les 24 heures tant que le sort persiste.",
          "Une créature qui réussit son jet de sauvegarde contre cet effet y est immunisée pendant 1 minute, après quoi elle peut être à nouveau affectée.",
        ],
      },
    ],
  },
  [SpellName.CLONE]: {
    paragraphs: [
      {
        content: [
          "Ce sort attire ou repousse les créatures de votre choix. Vous ciblez quelque chose à portée, soit un objet ou une créature de taille énorme ou plus petite, soit une zone qui ne dépasse pas un cube de 200 pieds. Ensuite, spécifiez un type de créature intelligente, comme des dragons rouges, des gobelins ou des vampires. Vous investissez la cible d'une aura qui attire ou repousse les créatures spécifiées pendant la durée. Choisissez l'antipathie ou la sympathie comme effet de l'aura.",
          "<strong>Antipathie.</strong> L'enchantement provoque chez les créatures du type que vous avez désigné une envie intense de quitter la zone et d'éviter la cible. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou être effrayée. La créature reste effrayée tant qu'elle peut voir la cible ou qu'elle se trouve à moins de 60 pieds d'elle. Tant qu'elle est effrayée par la cible, la créature doit utiliser son mouvement pour se déplacer vers l'endroit sûr le plus proche d'où elle ne peut pas voir la cible. Si la créature s'éloigne de plus de 60 pieds de la cible et ne peut pas la voir, la créature n'est plus effrayée, mais la créature redevient effrayée si elle retrouve la vue de la cible ou s'approche à moins de 60 pieds d'elle.",
          "<strong>Sympathie.</strong> L'enchantement fait ressentir aux créatures spécifiées un besoin intense d'approcher la cible alors qu'elles sont à moins de 60 pieds d'elle ou en mesure de la voir. Lorsqu'une telle créature peut voir la cible ou s'approche à moins de 60 pieds d'elle, la créature doit réussir un jet de sauvegarde de Sagesse ou utiliser son mouvement à chacun de ses tours pour entrer dans la zone ou se déplacer à portée de la cible. Lorsque la créature l'a fait, elle ne peut pas s'éloigner volontairement de la cible.",
          "Si la cible blesse ou nuit d'une autre manière à une créature affectée, la créature affectée peut effectuer un jet de sauvegarde de Sagesse pour mettre fin à l'effet, comme décrit ci-dessous.",
          "<strong>Fin de l'effet.</strong> Si une créature affectée termine son tour alors qu'elle n'est pas à moins de 60 pieds de la cible ou en mesure de la voir, la créature effectue un jet de sauvegarde de Sagesse. En cas de réussite, la créature n'est plus affectée par la cible et reconnaît le sentiment de répugnance ou d'attirance comme magique. De plus, une créature affectée par le sort a droit à un autre jet de sauvegarde de Sagesse toutes les 24 heures tant que le sort persiste.",
          "Une créature qui réussit son jet de sauvegarde contre cet effet y est immunisée pendant 1 minute, après quoi elle peut être à nouveau affectée.",
        ],
      },
    ],
  },
  [SpellName.CONTROL_WEATHER]: {
    paragraphs: [
      {
        content: [
          "Vous prenez le contrôle de la météo dans un rayon de 5 miles autour de vous pendant toute la durée du sort. Vous devez être à l'extérieur pour lancer ce sort. Se déplacer vers un endroit où vous n'avez pas de chemin dégagé vers le ciel met fin au sort plus tôt que prévu.",
          "Lorsque vous lancez le sort, vous modifiez les conditions météorologiques actuelles, qui sont déterminées par le DM en fonction du climat et de la saison. Vous pouvez modifier les précipitations, la température et le vent. Il faut 1d4 × 10 minutes pour que les nouvelles conditions prennent effet. Une fois qu'elles le font, vous pouvez à nouveau modifier les conditions. Lorsque le sort se termine, la météo revient progressivement à la normale.",
          "Lorsque vous modifiez les conditions météorologiques, recherchez une condition actuelle dans les tables suivantes et modifiez son stade d'un niveau, vers le haut ou vers le bas. Lorsque vous changez le vent, vous pouvez changer sa direction.",
        ],
      },
      {
        title: "Précipitation",
        content: [
          createDescriptionTable(
            ["Étape", "Condition"],
            [
              [1, "Dégagé"],
              [2, "Nuages légers"],
              [3, "Ciel couvert ou brouillard au sol"],
              [4, "Pluie, grêle ou neige"],
              [5, "Pluie torrentielle, grêle ou blizzard"],
            ],
          ),
        ],
      },
      {
        title: "Température",
        content: [
          createDescriptionTable(
            ["Étape", "Condition"],
            [
              [1, "Chaleur insupportable"],
              [2, "Chaud"],
              [3, "Tiède"],
              [4, "Frais"],
              [5, "Froid"],
              [6, "Froid arctique"],
            ],
          ),
        ],
      },
      {
        title: "Vent",
        content: [
          createDescriptionTable(
            ["Étape", "Condition"],
            [
              [1, "Calme"],
              [2, "Vent modéré"],
              [3, "Vent fort"],
              [4, "Coup de vent"],
              [5, "Tempête"],
            ],
          ),
        ],
      },
    ],
  },
  [SpellName.DEMIPLANE]: {
    paragraphs: [
      {
        content: [
          "Vous créez une porte d'ombre sur une surface solide et plane que vous pouvez voir à portée. La porte est suffisamment grande pour permettre aux créatures de taille moyenne de passer sans encombre. Lorsqu'elle est ouverte, la porte mène à un demi-plan qui semble être une pièce vide de 30 pieds de côté, faite de bois ou de pierre. Lorsque le sort se termine, la porte disparaît et toutes les créatures ou objets à l'intérieur du demi-plan y restent piégés, car la porte disparaît également de l'autre côté.",
          "Chaque fois que vous lancez ce sort, vous pouvez créer un nouveau demi-plan, ou faire en sorte que la porte d'ombre se connecte à un demi-plan que vous avez créé avec un précédent lancement de ce sort. De plus, si vous connaissez la nature et le contenu d'un demi-plan créé par un lancement de ce sort par une autre créature, vous pouvez faire en sorte que la porte d'ombre se connecte à son demi-plan à la place.",
        ],
      },
    ],
  },
  [SpellName.DOMINATE_MONSTER]: {
    paragraphs: [
      {
        content: [
          "Vous tentez de séduire une créature que vous pouvez voir à portée. Elle doit réussir un jet de sauvegarde de Sagesse ou être charmée par vous pendant la durée du sort. Si vous ou des créatures qui vous sont amies la combattez, elle a l'avantage sur le jet de sauvegarde. ",
          "Tant que la créature est charmée, vous avez un lien télépathique avec elle tant que vous êtes tous les deux sur le même plan d'existence. Vous pouvez utiliser ce lien télépathique pour donner des ordres à la créature pendant que vous êtes conscient (aucune action requise), auxquels elle fait de son mieux pour obéir. Vous pouvez spécifier une ligne de conduite simple et générale, telle que « Attaquer cette créature », « Courir là-bas » ou « Récupérer cet objet ». Si la créature exécute l'ordre et ne reçoit pas d'autres instructions de votre part, elle se défend et se préserve du mieux qu'elle peut.",
          "Vous pouvez utiliser votre action pour prendre le contrôle total et précis de la cible. Jusqu'à la fin de votre prochain tour, la créature n'entreprend que les actions que vous choisissez et ne fait rien que vous ne lui permettez pas de faire. Pendant ce temps, vous pouvez également faire en sorte que la créature utilise une réaction, mais cela nécessite que vous utilisiez également votre propre réaction.",
          "Chaque fois que la cible subit des dégâts, elle effectue un nouveau jet de sauvegarde de Sagesse contre le sort. Si le jet de sauvegarde réussit, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort avec un emplacement de sort de niveau 9, la durée est la concentration, jusqu'à 8 heures.",
        ],
      },
    ],
  },
  [SpellName.EARTHQUAKE]: {
    paragraphs: [
      {
        content: [
          "Vous créez une perturbation sismique à un point du sol que vous pouvez voir à portée. Pendant la durée du sort, une secousse intense déchire le sol dans un cercle de 100 pieds de rayon centré sur ce point et secoue les créatures et les structures en contact avec le sol dans cette zone.",
          "Le sol de la zone devient un terrain difficile. Chaque créature au sol qui se concentre doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, la concentration de la créature est rompue.",
          "Lorsque vous lancez ce sort et à la fin de chaque tour que vous passez à vous concentrer sur lui, chaque créature au sol dans la zone doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature est mise à terre.",
          "Ce sort peut avoir des effets supplémentaires en fonction du terrain de la zone, comme déterminé par le DM.",
          "<strong>Fissures.</strong> Des fissures s'ouvrent dans toute la zone du sort au début de votre prochain tour après avoir lancé le sort. Un total de 1d6 fissures de ce type s'ouvrent à des endroits choisis par le DM. Chacune mesure 1d10 × 10 pieds de profondeur, 10 pieds de largeur et s'étend d'un bord de la zone d'effet du sort au côté opposé. Une créature se tenant à l'endroit où une fissure s'ouvre doit réussir un jet de sauvegarde de Dextérité ou tomber dedans. Une créature qui réussit son jet de sauvegarde se déplace avec le bord de la fissure lorsqu'elle s'ouvre.",
          "Une fissure qui s'ouvre sous une structure provoque son effondrement automatique (voir ci-dessous).",
          "<strong>Structures.</strong> Le tremblement inflige 50 dégâts contondants à toute structure en contact avec le sol dans la zone lorsque vous lancez le sort et au début de chacun de vos tours jusqu'à la fin du sort. Si une structure tombe à 0 point de vie, elle s'effondre et peut blesser les créatures proches. Une créature à moins de la moitié de la hauteur d'une structure doit effectuer un jet de sauvegarde de Dextérité. En cas d'échec, la créature subit 5d6 dégâts contondants, est mise à terre et enterrée sous les décombres, ce qui nécessite un test de Force (Athlétisme) DC 20 en tant qu'action pour s'échapper. Le DM peut ajuster le DC à la hausse ou à la baisse, selon la nature des décombres. En cas de réussite, la créature subit la moitié des dégâts et ne tombe pas à terre ou n'est pas enterrée.",
        ],
      },
    ],
  },
  [SpellName.FEEBLEMIND]: {
    paragraphs: [
      {
        content: [
          "Vous faites exploser l'esprit d'une créature que vous pouvez voir à portée, en essayant de briser son intellect et sa personnalité. La cible subit 4d6 dégâts psychiques et doit faire un jet de sauvegarde d'Intelligence.",
          "En cas d'échec, les scores d'Intelligence et de Charisme de la créature deviennent 1. La créature ne peut pas lancer de sorts, activer d'objets magiques, comprendre le langage ou communiquer de manière intelligible. La créature peut cependant identifier ses amis, les suivre et même les protéger.",
          "A la fin de chaque 30 jours, la créature peut répéter son jet de sauvegarde contre ce sort. Si elle réussit son jet de sauvegarde, le sort prend fin.",
          "Le sort peut également être terminé par un sort de Restauration supérieure, Soin ou Souhait.",
        ],
      },
    ],
  },
  [SpellName.GLIBNESS]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, lorsque vous faites un test de Charisme, vous pouvez remplacer le nombre obtenu par un 15. De plus, peu importe ce que vous dites, la magie qui déterminerait si vous dites la vérité indique que vous êtes honnête.",
        ],
      },
    ],
  },
  [SpellName.HOLY_AURA]: {
    paragraphs: [
      {
        content: [
          "Une lumière divine se dégage de vous et se fond dans un doux rayonnement dans un rayon de 30 pieds autour de vous. Les créatures de votre choix dans ce rayon lorsque vous lancez ce sort projettent une faible lumière dans un rayon de 5 pieds et ont un avantage à tous les jets de sauvegarde, et les autres créatures ont un désavantage aux jets d'attaque contre elles jusqu'à la fin du sort. De plus, lorsqu'un démon ou un mort-vivant frappe une créature affectée avec une attaque au corps à corps, l'aura scintille d'une lumière brillante. L'attaquant doit réussir un jet de sauvegarde de Constitution ou être aveuglé jusqu'à la fin du sort.",
        ],
      },
    ],
  },
  [SpellName.INCENDIARY_CLOUD]: {
    paragraphs: [
      {
        content: [
          "Un nuage de fumée tourbillonnant traversé de braises blanches apparaît dans une sphère de 20 pieds de rayon centrée sur un point à portée. Le nuage se propage dans les coins et est fortement obscurci. Il dure pendant toute la durée du sort ou jusqu'à ce qu'un vent de vitesse modérée ou supérieure (au moins 10 miles/h) le disperse.",
          "Lorsque le nuage apparaît, chaque créature à l'intérieur doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 10d8 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Une créature doit également effectuer ce jet de sauvegarde lorsqu'elle entre dans la zone du sort pour la première fois au cours d'un tour ou y termine son tour.",
          "Le nuage s'éloigne de 10 pieds directement de vous dans une direction que vous choisissez au début de chacun de vos tours.",
        ],
      },
    ],
  },
  [SpellName.MAZE]: {
    paragraphs: [
      {
        content: [
          "Vous bannissez une créature que vous pouvez voir à portée dans un demi-plan labyrinthique. La cible y reste pendant toute la durée du sort ou jusqu'à ce qu'elle s'échappe du labyrinthe.",
          "La cible peut utiliser son action pour tenter de s'échapper. Lorsqu'elle le fait, elle fait un test d'Intelligence DC 20. Si elle réussit, elle s'échappe et le sort prend fin (un minotaure ou un démon goristro réussit automatiquement).",
          "Lorsque le sort prend fin, la cible réapparaît dans l'espace qu'elle a quitté ou, si cet espace est occupé, dans l'espace inoccupé le plus proche.",
        ],
      },
    ],
  },
  [SpellName.MIND_BLANK]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, une créature consentante que vous touchez est immunisée contre les dégâts psychiques, tout effet qui pourrait ressentir ses émotions ou lire ses pensées, les sorts de divination et l'état charmé. Le sort déjoue même les sorts de souhait et les sorts ou effets de puissance similaire utilisés pour affecter l'esprit de la cible ou pour obtenir des informations sur elle.",
        ],
      },
    ],
  },
  [SpellName.POWER_WORD_STUN]: {
    paragraphs: [
      {
        content: [
          "Vous prononcez un mot puissant qui peut submerger l'esprit d'une créature que vous pouvez voir à portée, la laissant abasourdie. Si la cible a 150 points de vie ou moins, elle est étourdie. Sinon, le sort n'a aucun effet.",
          "La cible étourdie doit effectuer un jet de sauvegarde de Constitution à la fin de chacun de ses tours. En cas de sauvegarde réussie, cet effet d'étourdissement prend fin.",
        ],
      },
    ],
  },
  [SpellName.SUNBURST]: {
    paragraphs: [
      {
        content: [
          "Un rayon de soleil brillant jaillit dans un rayon de 60 pieds centré sur un point que vous choisissez à portée. Chaque créature dans cette lumière doit effectuer un jet de sauvegarde de Constitution. En cas d'échec, une créature subit 12d6 dégâts radiants et est aveuglée pendant 1 minute. En cas de réussite, elle subit la moitié de ces dégâts et n'est pas aveuglée par ce sort. Les morts-vivants et les limons ont un désavantage sur ce jet de sauvegarde.",
          "Une créature aveuglée par ce sort effectue un autre jet de sauvegarde de Constitution à la fin de chacun de ses tours. En cas de réussite, elle n'est plus aveuglée.",
          "Ce sort dissipe toute obscurité dans sa zone qui a été créée par un sort.",
        ],
      },
    ],
  },
  [SpellName.TELEPATHY]: {
    paragraphs: [
      {
        content: [
          "Vous créez un lien télépathique entre vous et une créature consentante que vous connaissez bien. La créature peut se trouver n'importe où sur le même plan d'existence que vous. Le sort prend fin si vous ou la cible n'êtes plus sur le même plan.",
          "Jusqu'à la fin du sort, vous et la cible pouvez instantanément partager des mots, des images, des sons et d'autres messages sensoriels grâce au lien, et la cible vous reconnaît comme la créature avec laquelle elle communique. Le sort permet à une créature avec un score d'Intelligence d'au moins 1 de comprendre le sens de vos mots et de saisir la portée de tous les messages sensoriels que vous lui envoyez.",
        ],
      },
    ],
  },
  [SpellName.TSUNAMI]: {
    paragraphs: [
      {
        content: [
          "Un mur d'eau surgit à un endroit que vous choisissez dans la portée. Vous pouvez construire un mur jusqu'à 300 pieds de long, 300 pieds de haut et 50 pieds d'épaisseur. Le mur dure pendant toute la durée.",
          "Lorsque le mur apparaît, chaque créature dans sa zone doit faire un jet de sauvegarde de Force. En cas d'échec, une créature subit 6d10 dégâts contondants, ou la moitié de ces dégâts en cas de réussite.",
          "Au début de chacun de vos tours après l'apparition du mur, le mur, ainsi que toutes les créatures à l'intérieur, s'éloignent de vous de 50 pieds. Toute créature de taille énorme ou plus petite à l'intérieur du mur ou dans l'espace duquel le mur entre lorsqu'il se déplace doit réussir un jet de sauvegarde de Force ou subir 5d10 dégâts contondants. Une créature ne peut subir ces dégâts qu'une fois par round. À la fin du tour, la hauteur du mur est réduite de 50 pieds, et les dégâts que les créatures subissent du sort lors des rounds suivants sont réduits de 1d10. Lorsque le mur atteint 0 pied de hauteur, le sort s'arrête",
          "Une créature prise dans le mur peut se déplacer en nageant. Cependant, en raison de la force de la vague, la créature doit réussir un test de Force (Athlétisme) contre le DC de sauvegarde de votre sort pour pouvoir se déplacer. Si elle échoue au test, elle ne peut pas bouger. Une créature qui sort de la zone tombe au sol.",
        ],
      },
    ],
  },
} satisfies Partial<SpellDescriptions>;
