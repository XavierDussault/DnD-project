import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import {
  createUnorderedListDescription,
  createDescriptionTable,
} from "~dtos/utils/descriptionsUtils";
import { SpellDescriptions } from "../spell-descriptions.type";

export const THIRD_LEVEL_DESCRIPTIONS_FR = {
  [SpellName.ANIMATE_DEAD]: {
    paragraphs: [
      {
        content: [
          "Ce sort crée un serviteur mort-vivant. Choisissez un tas d'os ou le cadavre d'un humanoïde de taille moyenne ou petite à portée. Votre sort imprègne la cible d'une imitation immonde de la vie, l'élevant au rang de créature morte-vivante. La cible devient un squelette si vous avez choisi des os ou un zombie si vous avez choisi un cadavre (le DM a les statistiques de jeu de la créature).",
          "À chacun de vos tours, vous pouvez utiliser une action bonus pour commander mentalement n'importe quelle créature que vous avez créée avec ce sort si la créature est à moins de 60 pieds de vous (si vous contrôlez plusieurs créatures, vous pouvez commander une ou toutes en même temps, en donnant le même ordre à chacune d'elles). Vous décidez quelle action la créature va entreprendre et où elle se déplacera pendant son prochain tour, ou vous pouvez donner un ordre général, comme garder une chambre ou un couloir particulier. Si vous ne donnez aucun ordre, la créature se défend uniquement contre les créatures hostiles. Une fois l'ordre donné, la créature continue de le suivre jusqu'à ce que sa tâche soit accomplie.",
          "La créature est sous votre contrôle pendant 24 heures, après quoi elle s'arrête obéissant à tout ordre que vous lui avez donné. Pour garder le contrôle de la créature pendant 24 heures supplémentaires, vous devez lancer à nouveau ce sort sur la créature avant la fin de la période de 24 heures en cours. Cette utilisation du sort réaffirme votre contrôle sur jusqu'à quatre créatures que vous avez animées avec ce sort, plutôt que d'en animer une nouvelle.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, vous animez ou réaffirmez le contrôle sur deux créatures mortes-vivantes supplémentaires pour chaque niveau d'emplacement au-dessus du niveau 3. Chacune des créatures doit provenir d'un cadavre ou d'un tas d'os différent.",
        ],
      },
    ],
  },
  [SpellName.AURA_OF_VITALITY]: {
    paragraphs: [
      {
        content: [
          "L'énergie de guérison rayonne de vous dans une aura d'un rayon de 30 pieds. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Vous pouvez utiliser une action bonus pour faire qu'une créature dans l'aura (y compris vous) récupère 2d6 points de vie.",
        ],
      },
    ],
  },
  [SpellName.BEACON_OF_HOPE]: {
    paragraphs: [
      {
        content: [
          "Ce sort confère espoir et vitalité. Choisissez n'importe quel nombre de créatures à portée. Pendant la durée du sort, chaque cible bénéficie d'un avantage aux jets de sauvegarde de Sagesse et de Mort, et récupère le maximum de points de vie possible grâce à ses soins.",
        ],
      },
    ],
  },
  [SpellName.BESTOW_CURSE]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature, et cette créature doit réussir un jet de sauvegarde de Sagesse ou devenir maudite pendant la durée du sort. Lorsque vous lancez ce sort, choisissez la nature de la malédiction parmi les options suivantes :",
          createUnorderedListDescription([
            "Choisissez une valeur d'attribut. Tant qu'elle est maudite, la cible a un désavantage sur les tests d'attribut et les jets de sauvegarde effectués avec cette valeur d'attribut.",
            "Tant qu'elle est maudite, la cible Tant qu'elle est maudite, la cible a un désavantage sur les jets d'attaque contre vous.",
            "Tant qu'elle est maudite, la cible doit faire un jet de sauvegarde de Sagesse au début de chacun de ses tours. Si elle échoue, elle perd son action ce tour-là sans rien faire.",
            "Tant que la cible est maudite, vos attaques et sorts infligent 1d8 dégâts nécrotiques supplémentaires à la cible.",
          ]),
          "Un sort de suppression de malédiction met fin à cet effet. Au choix du MD, vous pouvez choisir un effet de malédiction alternatif, mais il ne doit pas être plus puissant que ceux-ci décrit ci-dessus. Le DM a le dernier mot sur l'effet d'une telle malédiction.",
          "<strong>Aux niveaux supérieurs.</strong> Si vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, la durée est la concentration, jusqu'à 10 minutes. Si vous utilisez un emplacement de sort de niveau 5 ou supérieur, la durée est de 8 heures. Si vous utilisez un emplacement de sort de niveau 7 ou supérieur, la durée est de 24 heures. Si vous utilisez un emplacement de sort de niveau 9, le sort dure jusqu'à ce qu'il soit dissipé. L'utilisation d'un emplacement de sort de niveau 5 ou supérieur confère une durée qui ne nécessite pas de concentration.",
        ],
      },
    ],
  },
  [SpellName.BLINDING_SMITE]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous frappez une créature avec une attaque d'arme de mêlée pendant la durée de ce sort, votre arme s'illumine d'une lumière vive et l'attaque inflige 3d8 dégâts radiants supplémentaires à la cible. De plus, la cible doit réussir un jet de sauvegarde de Constitution ou être aveuglée jusqu'à la fin du sort.",
          "Une créature aveuglée par ce sort effectue un autre jet de sauvegarde de Constitution à la fin de chacun de ses tours. En cas de réussite, elle n'est plus aveuglée.",
        ],
      },
    ],
  },
  [SpellName.BLINK]: {
    paragraphs: [
      {
        content: [
          "Lancez un d20 à la fin de chacun de vos tours pendant toute la durée du sort. Sur un résultat de 11 ou plus, vous disparaissez de votre plan d'existence actuel et apparaissez dans le Plan Éthéré (le sort échoue et l'incantation est perdue si vous étiez déjà sur ce plan). Au début de votre prochain tour, et lorsque le sort se termine si vous êtes sur le Plan Éthéré, vous revenez dans un espace inoccupé de votre choix que vous pouvez voir à 10 pieds ou moins de l'espace d'où vous avez disparu. Si aucun espace inoccupé n'est disponible dans cette portée, vous apparaissez dans l'espace inoccupé le plus proche (choisi au hasard si plusieurs espaces sont également proches). Vous pouvez annuler ce sort comme action.",
          "Lorsque vous êtes sur le Plan Éthéré, vous pouvez voir et entendre le plan d'où vous êtes originaire, qui est lancé en nuances de gris, et vous ne pouvez rien y voir à plus de 60 pieds. Vous ne pouvez affecter et être affecté que par d'autres créatures sur le Plan Éthéré. Les créatures qui ne sont pas sur le Plan Éthéré ils ne peuvent pas vous percevoir ni interagir avec vous, à moins qu'ils n'aient la capacité de le faire.",
        ],
      },
    ],
  },
  [SpellName.CALL_LIGHTNING]: {
    paragraphs: [
      {
        content: [
          "Un nuage d'orage apparaît sous la forme d'un cylindre de 10 pieds de haut et de 60 pieds de rayon, centré sur un point que vous pouvez voir à portée directement au-dessus de vous. Le sort échoue si vous ne pouvez pas voir un point dans l'air où le nuage d'orage pourrait apparaître (par exemple, si vous êtes dans une pièce qui ne peut pas accueillir le nuage).",
          "Lorsque vous lancez le sort, choisissez un point que vous pouvez voir sous le nuage. Un éclair descend du nuage jusqu'à ce point. Chaque créature à 5 pieds de ce point doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 3d10 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite. À chacun de vos tours jusqu'à la fin du sort, vous pouvez utiliser votre action pour invoquer à nouveau la foudre de cette manière, en ciblant le même point ou un autre.",
          "Si vous êtes à l'extérieur dans des conditions orageuses lorsque vous lancez ce sort, le sort vous donne le contrôle de la tempête existante au lieu d'en créer une nouvelle. Dans de telles conditions, les dégâts du sort augmentent de 1d10.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d10 pour chaque niveau d'emplacement au-dessus du niveau 3. ",
        ],
      },
    ],
  },
  [SpellName.CLAIRVOYANCE]: {
    paragraphs: [
      {
        content: [
          "Vous créez un capteur invisible à portée dans un endroit qui vous est familier (un endroit que vous avez visité ou vu auparavant) ou dans un endroit évident qui vous est inconnu (comme derrière une porte, dans un coin ou dans un bosquet d'arbres). Le capteur reste en place pendant toute la durée du sort, et il ne peut pas être attaqué ou interagir avec lui.",
          "Lorsque vous lancez le sort, vous choisissez de voir ou d'entendre. Vous pouvez utiliser le sens choisi à travers le capteur comme si vous étiez dans son espace. En tant qu'action, vous pouvez basculer entre la vue et l'ouïe.",
          "Une créature qui peut voir le capteur (comme une créature bénéficiant de la vision invisible ou de la vision pure) voit un orbe lumineux et intangible de la taille de votre poing.",
        ],
      },
    ],
  },
  [SpellName.CONJURE_ANIMALS]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des esprits féeriques qui prennent la forme de bêtes et apparaissent dans des espaces inoccupés que vous pouvez voir à portée. Choisissez l'une des options suivantes pour ce qui apparaît :",
          createUnorderedListDescription([
            "Une bête de niveau de défi 2 ou moins",
            "Deux bêtes de niveau de défi 1 ou moins",
            "Quatre bêtes de niveau de défi 1/2 ou moins",
            "Huit bêtes de niveau de défi 1/4 ou moins",
          ]),
          "Chaque bête est également considérée comme féerique, et elle disparaît lorsqu'elle tombe à 0 point de vie ou lorsque le sort se termine.",
          "Les créatures invoquées sont amicales envers vous et vos compagnons. Lancez l'initiative pour les créatures invoquées en tant que groupe, qui a ses propres tours. Elles obéissent à tous les ordres verbaux que vous leur donnez (aucune action requise de votre part). Si vous ne leur donnez aucun ordre, elles se défendent contre les créatures hostiles, mais sinon, elles n'entreprennent aucune action.",
          "Le DM a les statistiques des créatures. Des exemples de créatures peuvent être trouvés ci-dessous.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant certains emplacements de sorts de niveau supérieur, vous choisissez l'une des options d'invocation ci-dessus, et davantage de créatures apparaissent : deux fois plus avec un emplacement de niveau 5, trois fois plus avec un emplacement de niveau 7 et quatre fois plus avec un emplacement de niveau 9.",
          "<strong>Exemples de créatures</strong>",
          createDescriptionTable(
            ["CR", "Nom de la créature"],
            [
              [
                "0",
                "Grenouille, Hippocampe, Babouin, Blaireau, Chauve-souris, Chat, Crabe, Cerf, Aigle, Scarabée de feu géant, Chèvre, Faucon, Hyène, Chacal, Lézard, Poulpe, Hibou, Quipper, Rat, Corbeau, Scorpion, Araignée, Vautour, Belette",
              ],
              [
                "1/8",
                "Faucon de sang, Chameau, Serpent volant, Crabe géant, Rat géant, Belette géante, Mastiff, Mule, Serpent venimeux, Poney, Stirge",
              ],
              [
                "1/4",
                "Bec de hache, Sanglier, Serpent constricteur, Cheval de trait, Élan, Blaireau géant, Chauve-souris géante, Géant Mille-pattes, Grenouille géante, Lézard géant, Hibou géant, Serpent venimeux géant, Araignée-loup géante, Panthère, Cheval de selle, Loup",
              ],
              [
                "1/2",
                "Singe, Ours noir, Crocodile, Chèvre géante, Hippocampe géant, Guêpe géante, Requin de récif, Cheval de guerre",
              ],
              [
                "1",
                "Ours brun, Loup redoutable, Aigle géant, Hyène géante, Pieuvre géante, Araignée géante, Crapaud géant, Vautour géant, Lion, Tigre",
              ],
              [
                "2",
                "Sanglier géant, Serpent constricteur géant, Élan géant, Requin chasseur, Plésiosaure, Ours polaire, Rhinocéros, Tigre à dents de sabre",
              ],
            ],
          ),
        ],
      },
    ],
  },
  [SpellName.CONJURE_BARRAGE]: {
    paragraphs: [
      {
        content: [
          "Vous lancez une arme non magique ou tirez une munition non magique dans les airs pour créer un cône d'armes identiques qui tirent vers l'avant puis disparaissent. Chaque créature dans un cône de 60 pieds doit réussir un jet de sauvegarde de Dextérité. Une créature subit 3d8 dégâts en cas d'échec, ou la moitié de ces dégâts en cas de réussite. Le type de dégâts est le même que celui de l'arme ou de la munition utilisée comme composant.",
        ],
      },
    ],
  },
  [SpellName.COUNTERSPELL]: {
    paragraphs: [
      {
        content: [
          "Vous tentez d'interrompre une créature en train de lancer un sort. Si la créature lance un sort de niveau 3 ou inférieur, son sort échoue et n'a aucun effet. Si elle lance un sort de niveau 4 ou supérieur, faites un test d'attribut en utilisant votre capacité de lancement de sorts. Le DC est égal à 10 + le niveau du sort. En cas de réussite, le sort de la créature échoue et n'a aucun effet.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, le sort interrompu n'a aucun effet si son niveau est inférieur ou égal au niveau de l'emplacement de sort que vous avez utilisé.",
        ],
      },
    ],
  },
  [SpellName.CREATE_FOOD_AND_WATER]: {
    paragraphs: [
      {
        content: [
          "Vous créez 45 livres de nourriture et 30 gallons d'eau sur le sol ou dans des récipients à portée, assez pour nourrir jusqu'à quinze humanoïdes ou cinq destriers pendant 24 heures. La nourriture est fade mais nourrissante, et se gâte si elle n'est pas consommée après 24 heures. L'eau est propre et ne se gâte pas.",
        ],
      },
    ],
  },
  [SpellName.CRUSADERS_MANTLE]: {
    paragraphs: [
      {
        content: [
          "Votre pouvoir sacré rayonne dans une aura d'un rayon de 30 pieds, éveillant l'audace chez les créatures amies. Jusqu'à la fin du sort, l'aura se déplace avec vous, centrée sur vous. Tant que vous êtes dans l'aura, chaque créature non hostile (y compris vous) inflige 1d4 points de dégâts radiants supplémentaires lorsqu'elle touche un personnage avec une arme.",
        ],
      },
    ],
  },
  [SpellName.DAYLIGHT]: {
    paragraphs: [
      {
        content: [
          "Une sphère de lumière de 60 pieds de rayon se propage à partir d'un point que vous choisissez à portée. La sphère est une lumière vive et diffuse une lumière tamisée sur 60 pieds supplémentaires.",
          "Si vous avez choisi un point sur un objet que vous tenez ou qui n'est pas porté ou transporté, la lumière brille depuis l'objet et se déplace avec lui. Recouvrir complètement l'objet affecté avec un objet opaque, comme un bol ou un casque, bloque la lumière.",
          "Si une partie de la zone de ce sort chevauche une zone d'obscurité créée par un sort de niveau 3 ou inférieur, le sort qui a créé l'obscurité est dissipé.",
        ],
      },
    ],
  },
  [SpellName.DISPEL_MAGIC]: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature, un objet ou un effet magique à portée. Tout sort de niveau 3 ou inférieur sur la cible prend fin. Pour chaque sort de niveau 4 ou supérieur sur la cible, effectuez un test d'attribut en utilisant votre capacité de lancement de sorts. Le DC est égal à 10 + le niveau du sort. En cas de test réussi, le sort prend fin.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, vous mettez automatiquement fin aux effets d'un sort sur la cible si le niveau du sort est égal ou inférieur au niveau de l'emplacement de sort que vous avez utilisé.",
        ],
      },
    ],
  },
  [SpellName.ELEMENTAL_WEAPON]: {
    paragraphs: [
      {
        content: [
          "Une arme non magique que vous touchez devient une arme magique. Choisissez l'un des types de dégâts suivants : acide, froid, feu, foudre ou tonnerre. Pendant la durée de l'effet, l'arme a un bonus de +1 aux jets d'attaque et inflige 1d4 dégâts supplémentaires du type choisi lorsqu'elle touche.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 5 ou 6, le bonus aux jets d'attaque augmente à +2 et les dégâts supplémentaires augmentent à 2d4. Lorsque vous utilisez un emplacement de sort de niveau 7 ou supérieur, le bonus augmente à +3 et les dégâts supplémentaires augmentent à 3d4.",
        ],
      },
    ],
  },
  [SpellName.FEAR]: {
    paragraphs: [
      {
        content: [
          "Vous projetez une image fantasmatique des pires peurs d'une créature. Chaque créature dans un cône de 30 pieds doit réussir un jet de sauvegarde de Sagesse ou laisser tomber ce qu'elle tient et devenir effrayée pendant la durée.",
          "Tant qu'elle est effrayée par ce sort, une créature doit effectuer l'action de se précipiter et s'éloigner de vous par le chemin le plus sûr disponible à chacun de ses tours, à moins qu'il n'y ait nulle part où se déplacer. Si la créature termine son tour dans un endroit où elle n'a pas de ligne de vue vers vous, elle peut faire un jet de sauvegarde de Sagesse. En cas de réussite, le sort prend fin pour cette créature.",
        ],
      },
    ],
  },
  [SpellName.FEIGN_DEATH]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante et la mettez dans un état cataleptique qui est impossible à distinguer de la mort.",
          "Pendant la durée du sort, ou jusqu'à ce que vous utilisiez une action pour toucher la cible et annuler le sort, la cible semble morte à toute inspection extérieure et aux sorts utilisés pour déterminer l'état de la cible. La cible est aveuglée et neutralisée, et sa vitesse tombe à 0. La cible a une résistance à tous les dégâts sauf les dégâts psychiques. Si la cible est malade ou empoisonnée lorsque vous lancez le sort, ou devient malade ou empoisonnée alors qu'elle est sous l'effet du sort, la maladie et le poison n'ont aucun effet jusqu'à la fin du sort.",
        ],
      },
    ],
  },
  [SpellName.FIREBALL]: {
    paragraphs: [
      {
        content: [
          "Une traînée lumineuse jaillit de votre index jusqu'à un point que vous choisissez à portée, puis s'épanouit avec un grondement sourd en une explosion de flammes. Chaque créature dans une sphère de 20 pieds de rayon centrée sur ce point doit effectuer un jet de sauvegarde de Dextérité. Une cible subit 8d6 dégâts de feu en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "Le feu se propage dans les coins. Il enflamme les objets inflammables dans la zone qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.FLY]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature consentante. La cible gagne une vitesse de vol de 60 pieds pendant la durée du sort. Lorsque le sort se termine, la cible tombe si elle est toujours en l'air, à moins qu'elle ne puisse arrêter sa chute.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, vous pouvez cibler une créature supplémentaire pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.GASEOUS_FORM]: {
    paragraphs: [
      {
        content: [
          "Vous transformez une créature consentante que vous touchez, ainsi que tout ce qu'elle porte et transporte, en un nuage brumeux pendant la durée du sort. Le sort prend fin si la créature tombe à 0 point de vie. Une créature incorporelle n'est pas affectée.",
          "Sous cette forme, la seule méthode de déplacement de la cible est une vitesse de vol de 10 pieds. La cible peut entrer et occuper l'espace d'une autre créature. La cible a une résistance aux dégâts non magiques et a un avantage aux jets de sauvegarde de Force, de Dextérité et de Constitution. La cible peut passer à travers de petits trous, des ouvertures étroites et même de simples fissures, bien qu'elle traite les liquides comme s'il s'agissait de surfaces solides. La cible ne peut pas tomber et reste en suspension dans les airs même lorsqu'elle est étourdie ou autrement neutralisée.",
          "Sous la forme d'un nuage brumeux, la cible ne peut pas parler ou manipuler d'objets, et les objets qu'elle portait ou tenait ne peuvent pas être lâchés, utilisés ou avec lesquels on peut interagir. La cible ne peut pas attaquer ni lancer de sorts.",
        ],
      },
    ],
  },
  [SpellName.GLYPH_OF_WARDING]: {
    paragraphs: [
      {
        content: [
          "Lorsque vous lancez ce sort, vous inscrivez un glyphe qui déclenche plus tard un effet magique. Vous l'inscrivez soit sur une surface (comme une table ou une section de sol ou de mur) soit dans un objet qui peut être fermé (comme un livre, un parchemin ou un coffre au trésor) pour cacher le glyphe. Le glyphe peut couvrir une zone ne dépassant pas 10 pides de diamètre. Si la surface ou l'objet est déplacé à plus de 10 pieds de l'endroit où vous lancez ce sort, le glyphe est brisé et le sort se termine sans être déclenché.",
          "Le glyphe est presque invisible et nécessite un test d'Intelligence (Investigation) réussi contre le DC de sauvegarde de votre sort pour être trouvé.",
          "Vous décidez ce qui déclenche le glyphe lorsque vous lancez le sort. Pour les glyphes inscrits sur une surface, les déclencheurs les plus courants incluent le fait de toucher ou de se tenir debout sur le glyphe, de retirer un autre objet recouvrant le glyphe, de s'approcher à une certaine distance du glyphe ou de manipuler l'objet sur lequel le glyphe est inscrit. Pour les glyphes inscrits dans un objet, les déclencheurs les plus courants Les déclencheurs incluent l'ouverture de cet objet, l'approche à une certaine distance de l'objet, ou la vue ou la lecture du glyphe. Une fois qu'un glyphe est déclenché, ce sort prend fin.",
          "Vous pouvez affiner davantage le déclencheur afin que le sort ne s'active que dans certaines circonstances ou en fonction de caractéristiques physiques (comme la taille ou le poids), du type de créature (par exemple, la protection peut être configurée pour affecter les aberrations ou les drows) ou de l'alignement. Vous pouvez également définir des conditions pour les créatures qui ne déclenchent pas le glyphe, comme celles qui prononcent un certain mot de passe.",
          "Lorsque vous inscrivez le glyphe, choisissez des runes explosives ou un glyphe de sort.",
          "<strong>Runes explosives</strong>. Lorsqu'il est déclenché, le glyphe explose avec de l'énergie magique dans une sphère de 20 pieds de rayon centrée sur le glyphe. La sphère s'étend dans les coins. Chaque créature dans la zone doit effectuer un jet de sauvegarde de Dextérité. Une créature subit 5d8 dégâts d'acide, de froid, de feu, de foudre ou de tonnerre en cas d'échec d'un jet de sauvegarde (votre choix lorsque vous créez le glyphe), ou la moitié de ces dégâts en cas de réussite.",
          "<strong>Glyphe de sort.</strong> Vous pouvez stocker un sort préparé de niveau 3 ou inférieur dans le glyphe en le lançant dans le cadre de la création du glyphe. Le sort doit cibler une seule créature ou une zone. Le sort stocké n'a aucun effet immédiat lorsqu'il est lancé de cette manière. Lorsque le glyphe est déclenché, le sort stocké est lancé. Si le sort a une cible, il cible la créature qui a déclenché le glyphe. Si le sort affecte une zone, la zone est centrée sur cette créature. Si le sort invoque des créatures hostiles ou crée des objets ou des pièges nuisibles, ils apparaissent aussi près que possible de l'intrus et l'attaquent. Si le sort nécessite de la concentration, il dure jusqu'à la fin de sa durée totale.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts d'un glyphe de runes explosives augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 3. Si vous créez un glyphe de sort, vous pouvez stocker n'importe quel sort jusqu'au même niveau que l'emplacement que vous utilisez pour le glyphe de protection.",
        ],
      },
    ],
  },
  [SpellName.HASTE]: {
    paragraphs: [
      {
        content: [
          "Choisissez une créature consentante que vous pouvez voir à portée. Jusqu'à la fin du sort, la vitesse de la cible est doublée, elle gagne un bonus de +2 à la CA, elle a un avantage aux jets de sauvegarde de Dextérité et elle gagne une action supplémentaire à chacun de ses tours. Cette action ne peut être utilisée que pour effectuer l'Attaque (une seule attaque d'arme), la Course, le Désengagement, la Dissimulation ou l'action.",
          "Lorsque le sort se termine, la cible ne peut ni se déplacer ni entreprendre d'actions avant son prochain tour, car une vague de léthargie s'abat sur elle.",
        ],
      },
    ],
  },
  [SpellName.HUNGER_OF_HADAR]: {
    paragraphs: [
      {
        content: [
          "Vous ouvrez un portail vers l'obscurité entre les étoiles, une région infestée d'horreurs inconnues. Une sphère de 20 pieds de rayon de noirceur et de froid glacial apparaît, centrée sur un point à portée et qui dure toute la durée de l'effet. Ce vide est rempli d'une cacophonie de doux murmures et de bruits de succion qui peuvent être entendus jusqu'à 30 pieds de distance. Aucune lumière, magique ou autre, ne peut éclairer la zone, et les créatures entièrement présentes dans la zone sont aveuglées.",
          "Le vide crée une déformation dans la structure de l'espace, et la zone est un terrain difficile. Toute créature qui commence son tour dans la zone subit 2d6 dégâts de froid. Toute créature qui termine son tour dans la zone doit réussir un jet de sauvegarde de Dextérité ou subir 2d6 dégâts d'acide lorsque des tentacules laiteux d'un autre monde se frottent contre elle.",
        ],
      },
    ],
  },
  [SpellName.HYPNOTIC_PATTERN]: {
    paragraphs: [
      {
        content: [
          "Vous créez un motif de couleurs qui se tord dans l'air à l'intérieur d'un cube de 30 pieds à portée. Le motif apparaît pendant un moment et disparaît. Chaque créature dans la zone qui voit le motif doit faire un jet de sauvegarde de Sagesse. En cas d'échec, la créature devient charmée pendant la durée du sort. Tant qu'elle est charmée par ce sort, la créature est incapable d'agir et a une vitesse de 0.",
          "Le sort se termine pour une créature affectée si elle subit des dégâts ou si quelqu'un d'autre utilise une action pour la sortir de sa stupeur.",
        ],
      },
    ],
  },
  [SpellName.LEOMUNDS_TINY_HUT]: {
    paragraphs: [
      {
        content: [
          "Une émanation de 10 pieds de diamètre apparaît autour de vous et reste immobile pendant toute la durée du sort. Le sort échoue lorsque vous le lancez si l'émanation n'est pas assez grande pour encapsuler complètement toutes les créatures dans sa zone.",
          "Les créatures et objets à l'intérieur de l'émanation lorsque vous lancez le sort peuvent la traverser librement. Toutes les autres créatures et objets ne peuvent pas la traverser. Les sorts de niveau 3 ou inférieur ne peuvent pas être lancés à travers elle, et les effets de tels sorts ne peuvent pas s'y étendre.",
          "L'atmosphère à l'intérieur de l'émanation est confortable et sèche, quel que soit le temps qu'il fait à l'extérieur. Jusqu'à la fin du sort, vous pouvez ordonner à l'intérieur d'avoir une lumière tamisée ou des ténèbres (aucune action requise). L'émanation est opaque de l'extérieur et de la couleur de votre choix, mais elle est transparente de l'intérieur.",
          "Le sort se termine plus tôt si vous quittez l'émanation ou si vous la relancez.",
        ],
      },
    ],
  },
  [SpellName.LIGHTNING_ARROW]: {
    paragraphs: [
      {
        content: [
          "La prochaine fois que vous effectuez une attaque d'arme à distance pendant la durée du sort, les munitions de l'arme, ou l'arme elle-même s'il s'agit d'une arme de jet, se transforment en éclair. Effectuez le jet d'attaque normalement. La cible subit 4d8 dégâts de foudre en cas de réussite, ou la moitié de ces dégâts en cas d'échec, au lieu des dégâts normaux de l'arme.",
          "Que vous réussissiez ou non, chaque créature à 10 pieds ou moins de la cible doit effectuer un jet de sauvegarde de Dextérité. Chacune de ces créatures subit 2d8 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "La munition ou l'arme reprend alors sa forme normale.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts des deux effets du sort augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.LIGHTNING_BOLT]: {
    paragraphs: [
      {
        content: [
          "Un éclair formant une ligne de 100 pieds de long et 5 pieds de large jaillit de vous dans une direction que vous choisissez. Chaque créature sur la ligne doit réussir un jet de sauvegarde de Dextérité. Une créature subit 8d6 dégâts de foudre en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
          "L'éclair enflamme les objets inflammables dans la zone qui ne sont pas portés ou transportés.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.MAGIC_CIRCLE]: {
    paragraphs: [
      {
        content: [
          "Vous créez un cylindre d'énergie magique de 10 pieds de rayon et 20 pieds de haut centré sur un point du sol que vous pouvez voir à portée. Des runes brillantes apparaissent partout où le cylindre croise le sol ou une autre surface.",
          "Choisissez un ou plusieurs des types de créatures suivants : célestes, élémentaires, fées, fiélons ou morts-vivants. Le cercle affecte une créature du type choisi des manières suivantes :",
          "La créature ne peut pas entrer volontairement dans le cylindre par des moyens non magiques. Si la créature essaie d'utiliser la téléportation ou le voyage interplanaire pour le faire, elle doit d'abord réussir un jet de sauvegarde de Charisme.",
          createUnorderedListDescription([
            "La créature a un désavantage sur les jets d'attaque contre les cibles dans le cylindre.",
            "Les cibles dans le cylindre ne peuvent pas être charmées, effrayées ou possédées par la créature.",
            "Lorsque vous lancez ce sort, vous pouvez choisir de faire fonctionner sa magie dans la direction inverse, empêchant une créature du type spécifié de quitter le cylindre et protégeant les cibles à l'extérieur de celui-ci.",
          ]),
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, la durée augmente d'une heure pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.MAJOR_IMAGE]: {
    paragraphs: [
      {
        content: [
          "Vous créez l'image d'un objet, d'une créature ou d'un autre phénomène visible qui n'est pas plus grand qu'un cube de 20 pieds. L'image apparaît à un endroit que vous pouvez voir à portée et dure toute la durée. Elle semble complètement réelle, y compris les sons, les odeurs et la température appropriés à la chose représentée. Vous ne pouvez pas créer suffisamment de chaleur ou de froid pour causer des dégâts, un son suffisamment fort pour infliger des dégâts de tonnerre ou assourdir une créature, ou une odeur qui pourrait rendre une créature malade (comme la puanteur d'un troglodyte).",
          "Tant que vous êtes à portée de l'illusion, vous pouvez utiliser votre action pour déplacer l'image vers n'importe quel autre endroit à portée. Lorsque l'image change d'emplacement, vous pouvez modifier son apparence afin que ses mouvements semblent naturels pour l'image. Par exemple, si vous créez une image d'une créature et la déplacez, vous pouvez modifier l'image pour qu'elle semble marcher. De même, vous pouvez faire en sorte que l'illusion émette des sons différents à différents moments, voire la faire tenir une conversation, par exemple.",
          "L'interaction physique avec l'image la révèle être une illusion, car des choses peuvent la traverser. Une créature qui utilise son action pour examiner l'image peut déterminer qu'il s'agit d'une illusion en réussissant un test d'Intelligence (Investigation) contre le DC de sauvegarde de votre sort. Si une créature discerne l'illusion pour ce qu'elle est, elle peut voir à travers l'image, et ses autres qualités sensorielles deviennent faibles pour elle.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 6 ou supérieur, le sort dure jusqu'à ce qu'il soit dissipé, sans nécessiter votre concentration.",
        ],
      },
    ],
  },
  [SpellName.MASS_HEALING_WORD]: {
    paragraphs: [
      {
        content: [
          "Lorsque vous prononcez des paroles de restauration, jusqu'à six créatures de votre choix que vous pouvez voir à portée récupèrent des points de vie égaux à 1d4 + votre modificateur de capacité d'incantation. Ce sort n'a aucun effet sur les morts-vivants ou les créatures artificielles.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les soins augmentent de 1d4 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.MELD_INTO_STONE]: {
    paragraphs: [
      {
        content: [
          "Vous entrez dans un objet ou une surface en pierre suffisamment grand pour contenir entièrement votre corps, vous fusionnant avec la pierre pendant la durée de l'action, vous et tout l'équipement que vous portez. En utilisant votre mouvement, vous entrez dans la pierre à un point que vous pouvez toucher. Rien de votre présence ne reste visible ou autrement détectable par des sens non magiques.",
          "Lorsque vous fusionnez avec la pierre, vous ne pouvez pas voir ce qui se passe à l'extérieur, et tous les tests de Sagesse (Perception) que vous faites pour entendre des sons à l'extérieur sont effectués avec désavantage. Vous restez conscient du passage du temps et pouvez lancer des sorts sur vous-même pendant que vous fusionnez avec la pierre. Vous pouvez utiliser votre mouvement pour quitter la pierre là où vous y êtes entré, ce qui met fin au sort. Vous ne pouvez pas bouger autrement.",
          "Des dégâts physiques mineurs à la pierre ne vous blessent pas, mais sa destruction partielle ou un changement de sa forme (au point que vous ne puissiez plus y entrer) vous expulse et vous inflige 6d6 dégâts contondants. La destruction complète de la pierre (ou sa transmutation en une substance différente) vous expulse et vous inflige 50 dégâts contondants vous causer des dommages. Si vous êtes expulsé, vous tombez à plat ventre dans un espace inoccupé le plus proche de l'endroit où vous êtes entré en premier.",
        ],
      },
    ],
  },
  [SpellName.NONDETECTION]: {
    paragraphs: [
      {
        content: [
          "Pendant la durée du sort, vous cachez une cible que vous touchez à la magie de divination. La cible peut être une créature consentante ou un lieu ou un objet ne dépassant pas 10 pieds dans n'importe quelle dimension. La cible ne peut être ciblée par aucune magie de divination ou perçue par des capteurs de divination magique.",
        ],
      },
    ],
  },
  [SpellName.PHANTOM_STEED]: {
    paragraphs: [
      {
        content: [
          "Une grande créature quasi-réelle, semblable à un cheval, apparaît sur le sol dans un espace inoccupé de votre choix à portée. Vous décidez de l'apparence de la créature, mais elle est équipée d'une selle, d'un mors et d'une bride. Tout l'équipement créé par le sort disparaît dans une bouffée de fumée s'il est transporté à plus de 10 pieds du destrier.",
          "Pendant la durée du sort, vous ou une créature de votre choix pouvez monter le destrier. La créature utilise les statistiques d'un cheval de selle, sauf qu'elle a une vitesse de 100 pieds et peut parcourir 10 miles en une heure, ou 13 miles à un rythme rapide. Lorsque le sort se termine, le destrier disparaît progressivement, donnant au cavalier 1 minute pour descendre de sa monture. Le sort se termine si vous utilisez une action pour le renvoyer ou si le destrier subit des dégâts.",
        ],
      },
    ],
  },
  [SpellName.PLANT_GROWTH]: {
    paragraphs: [
      {
        content: [
          "Ce sort canalise la vitalité dans les plantes d'une zone spécifique. Il existe deux utilisations possibles du sort, accordant des bénéfices immédiats ou à long terme.",
          "Si vous lancez ce sort en utilisant 1 action, choisissez un point à portée. Toutes les plantes normales dans un rayon de 100 pieds centré sur ce point deviennent épaisses et envahissantes. Une créature se déplaçant dans la zone doit effectuer 4 pieds de mouvement pour chaque pied qu'elle déplace.",
          "Vous pouvez exclure une ou plusieurs zones de n'importe quelle taille dans la zone du sort de l'effet.",
          "Si vous lancez ce sort pendant 8 heures, vous enrichissez la terre. Toutes les plantes dans un rayon d'un demi-mile centré sur un point à portée deviennent enrichies pendant 1 an. Les plantes produisent deux fois la quantité normale de nourriture lorsqu'elles sont récoltées.",
        ],
      },
    ],
  },
  [SpellName.PROTECTION_FROM_ENERGY]: {
    paragraphs: [
      {
        content: [
          "Pendant toute la durée, la créature consentante que vous touchez a une résistance à un type de dégâts de votre choix : acide, froid, feu, foudre ou tonnerre.",
        ],
      },
    ],
  },
  [SpellName.REMOVE_CURSE]: {
    paragraphs: [
      {
        content: [
          "À votre contact, toutes les malédictions affectant une créature ou un objet prennent fin. Si l'objet est un objet magique maudit, sa malédiction demeure, mais le sort brise l'harmonisation de son propriétaire avec l'objet afin qu'il puisse être retiré ou défaussé.",
        ],
      },
    ],
  },
  [SpellName.REVIVIFY]: {
    paragraphs: [
      {
        content: [
          "Vous touchez une créature qui est morte dans la dernière minute. Cette créature revient à la vie avec 1 point de vie. Ce sort ne peut pas ramener à la vie une créature morte de vieillesse, ni restaurer les parties du corps manquantes.",
        ],
      },
    ],
  },
  [SpellName.SENDING]: {
    paragraphs: [
      {
        content: [
          "Vous envoyez un court message de vingt-cinq mots ou moins à une créature que vous connaissez. La créature entend le message dans son esprit, vous reconnaît comme l'expéditeur si elle vous connaît et peut répondre de la même manière immédiatement. Le sort permet aux créatures avec des scores d'Intelligence d'au moins 1 de comprendre la signification de votre message.",
          "Vous pouvez envoyer le message à n'importe quelle distance et même vers d'autres plans d'existence, mais si la cible est sur un plan différent du vôtre, il y a 5 pour cent de chances que le message n'arrive pas.",
        ],
      },
    ],
  },
  [SpellName.SLEET_STORM]: {
    paragraphs: [
      {
        content: [
          "Jusqu'à la fin du sort, de la pluie verglaçante et de la neige fondante tombent dans un cylindre de 20 pieds de haut et de 40 pieds de rayon centré sur un point que vous choisissez à portée. La zone est fortement obscurcie et les flammes exposées dans la zone sont étouffées.",
          "Le sol de la zone est recouvert de glace glissante, ce qui en fait un terrain difficile. Lorsqu'une créature entre dans la zone du sort pour la première fois au cours d'un tour ou commence son tour là-bas, elle doit faire un jet de sauvegarde de Dextérité. En cas d'échec, elle tombe à terre.",
          "Si une créature commence son tour dans la zone du sort et se concentre sur un sort, elle doit réussir un jet de sauvegarde de Constitution contre le DC de sauvegarde de votre sort ou perdre sa concentration.",
        ],
      },
    ],
  },
  [SpellName.SLOW]: {
    paragraphs: [
      {
        content: [
          "Vous modifiez le temps autour de six créatures de votre choix dans un cube de 40 pieds à portée. Chaque cible doit réussir un jet de sauvegarde de Sagesse ou être affectée par ce sort pendant la durée.",
          "La vitesse d'une cible affectée est divisée par deux, elle subit une pénalité de -2 aux jets de sauvegarde de AC et de Dextérité, et elle ne peut pas utiliser de réactions. À son tour, elle peut utiliser soit une action, soit une action bonus, mais pas les deux. Quelles que soient les capacités ou les objets magiques de la créature, elle ne peut pas effectuer plus d'une attaque au corps à corps ou à distance pendant son tour.",
          "Si la créature tente de lancer un sort avec un temps d'incantation de 1 action, lancez un d20. Sur un résultat de 11 ou plus, le sort ne prend effet qu'au prochain tour de la créature, et la créature doit utiliser son action à ce tour pour terminer le sort. Si elle ne le peut pas, le sort est gaspillé.",
          "Une créature affectée par ce sort effectue un autre jet de sauvegarde de Sagesse à la fin de chacun de ses tours. En cas de réussite, l'effet prend fin pour cela.",
        ],
      },
    ],
  },
  [SpellName.SPEAK_WITH_DEAD]: {
    paragraphs: [
      {
        content: [
          "Vous accordez un semblant de vie et d'intelligence à un cadavre de votre choix à portée, lui permettant de répondre aux questions que vous lui posez. Le cadavre doit toujours avoir une bouche et ne peut pas être mort-vivant. Le sort échoue si le cadavre a été la cible de ce sort au cours des 10 derniers jours.",
          "Jusqu'à la fin du sort, vous pouvez poser au cadavre jusqu'à cinq questions. Le cadavre ne sait que ce qu'il savait de son vivant, y compris les langues qu'il connaissait. Les réponses sont généralement brèves, cryptiques ou répétitives, et le cadavre n'est pas obligé de donner une réponse honnête si vous lui êtes hostile ou s'il vous reconnaît comme un ennemi. Ce sort ne renvoie pas l'âme de la créature dans son corps, seulement son esprit animant. Ainsi, le cadavre ne peut pas apprendre de nouvelles informations, ne comprend rien de ce qui s'est passé depuis sa mort et ne peut pas spéculer sur les événements futurs.",
        ],
      },
    ],
  },
  [SpellName.SPEAK_WITH_PLANTS]: {
    paragraphs: [
      {
        content: [
          "Vous imprégnez les plantes situées à moins de 30 pieds de vous d'une sensibilité et d'une animation limitées, leur donnant la capacité de communiquer avec vous et de suivre vos ordres simples. Vous pouvez interroger les plantes sur les événements survenus dans la zone du sort au cours de la journée écoulée, obtenant ainsi des informations sur les créatures qui sont passées, la météo et d'autres circonstances.",
          "Vous pouvez également transformer un terrain difficile causé par la croissance des plantes (comme les bosquets et les sous-bois) en terrain ordinaire qui dure toute la durée du sort. Ou vous pouvez transformer un terrain ordinaire où des plantes sont présentes en terrain difficile qui dure toute la durée du sort, ce qui fait que les vignes et les branches gênent les poursuivants, par exemple.",
          "Les plantes peuvent être en mesure d'effectuer d'autres tâches à votre place, à la discrétion du DM. Le sort ne permet pas aux plantes de se déraciner et de se déplacer, mais elles peuvent déplacer librement des branches, des vrilles et des tiges.",
          "Si une créature végétale se trouve dans la zone, vous pouvez communiquer avec elle comme si vous partagiez une langue commune, mais vous n'obtenez aucune capacité magique pour l'influencer.",
          "Ce sort peut provoquer les plantes créées par l'enchevêtrement sort pour libérer une créature retenue.",
        ],
      },
    ],
  },
  [SpellName.SPIRIT_GUARDIANS]: {
    paragraphs: [
      {
        content: [
          "Vous invoquez des esprits pour vous protéger. Ils voltigent autour de vous à une distance de 15 pieds pendant la durée du sort. Si vous êtes bon ou neutre, leur forme spectrale apparaît angélique ou féerique (au choix). Si vous êtes mauvais, ils apparaissent diaboliques.",
          "Lorsque vous lancez ce sort, vous pouvez désigner n'importe quel nombre de créatures que vous pouvez voir comme non affectées par celui-ci. La vitesse d'une créature affectée est divisée par deux dans la zone, et lorsque la créature entre dans la zone pour la première fois au cours d'un tour ou commence son tour là-bas, elle doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la créature subit 3d8 dégâts radiants (si vous êtes bon ou neutre) ou 3d8 dégâts nécrotiques (si vous êtes mauvais). En cas de réussite, la créature subit la moitié de ces dégâts.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d8 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.STINKING_CLOUD]: {
    paragraphs: [
      {
        content: [
          "Vous créez une sphère de 20 pieds de rayon de gaz jaune nauséabond centrée sur un point à portée. Le nuage se répand dans les coins et sa zone est fortement obscurcie. Le nuage persiste dans l'air pendant toute la durée.",
          "Chaque créature qui est complètement dans le nuage au début de son tour doit faire un jet de sauvegarde de Constitution contre le poison. En cas d'échec, la créature passe son action de ce tour à vomir et à chanceler. Les créatures qui n'ont pas besoin de respirer ou qui sont immunisées contre le poison réussissent automatiquement ce jet de sauvegarde.",
          "Un vent modéré (au moins 10 miles/h) disperse le nuage après 4 rounds. Un vent fort (au moins 20 miles/h) le disperse après 1 round.",
        ],
      },
    ],
  },
  [SpellName.TONGUES]: {
    paragraphs: [
      {
        content: [
          "Ce sort confère à la créature que vous touchez la capacité de comprendre toute langue parlée qu'elle entend. De plus, lorsque la cible parle, toute créature qui connaît au moins une langue et peut entendre la cible comprend ce qu'elle dit.",
        ],
      },
    ],
  },
  [SpellName.VAMPIRIC_TOUCH]: {
    paragraphs: [
      {
        content: [
          "Le contact de votre main enveloppée d'ombre peut siphonner la force vitale des autres pour soigner vos blessures. Lancez une attaque de sort au corps à corps contre une créature à votre portée. En cas de succès, la cible subit 3d6 dégâts nécrotiques et vous récupérez des points de vie égaux à la moitié des dégâts nécrotiques infligés. Jusqu'à la fin du sort, vous pouvez effectuer à nouveau l'attaque à chacun de vos tours en tant qu'action.",
          "<strong>Aux niveaux supérieurs.</strong> Lorsque vous lancez ce sort en utilisant un emplacement de sort de niveau 4 ou supérieur, les dégâts augmentent de 1d6 pour chaque niveau d'emplacement au-dessus du niveau 3.",
        ],
      },
    ],
  },
  [SpellName.WATER_BREATING]: {
    paragraphs: [
      {
        content: [
          "Ce sort confère à un maximum de dix créatures consentantes que vous pouvez voir à portée la capacité de respirer sous l'eau jusqu'à la fin du sort. Les créatures affectées conservent également leur mode de respiration normal.",
        ],
      },
    ],
  },
  [SpellName.WATER_WALK]: {
    paragraphs: [
      {
        content: [
          "Ce sort confère la capacité de se déplacer sur n'importe quelle surface liquide, comme l'eau, l'acide, la boue, la neige, les sables mouvants ou la lave, comme s'il s'agissait d'un sol solide et inoffensif (les créatures traversant la lave en fusion peuvent toujours subir des dégâts dus à la chaleur). Jusqu'à dix créatures consentantes que vous pouvez voir à portée bénéficient de cette capacité pendant la durée du sort.",
          "Si vous ciblez une créature immergée dans un liquide, le sort porte la cible à la surface du liquide à une vitesse de 60 pieds par round.",
        ],
      },
    ],
  },
  [SpellName.WIND_WALL]: {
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
} satisfies Partial<SpellDescriptions>;
