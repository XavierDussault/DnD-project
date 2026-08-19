import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const WILD_MAGIC: SubClass = {
  name: SubClassName.WILD_MAGIC,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.WILD_MAGIC_SURGE,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting when you choose this origin at 1st level, your spellcasting can unleash surges of untamed magic. Once per turn, the DM can have you roll a d20 immediately after you cast a sorcerer spell of 1st level or higher. If you roll a 1, roll on the Wild Magic Surge table to create a magical effect. If that effect is a spell, it is too wild to be affected by your Metamagic, and if it normally requires concentration, it doesn't require concentration in this case; the spell lasts for its full duration.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès que vous choisissez cette origine au niveau 1, vos sorts peuvent déclencher des pics de magie sauvage. Une fois par tour, le DM peut vous demander de lancer un d20 immédiatement après avoir lancé un sort d'ensorceleur de niveau 1 ou supérieur. Si vous obtenez un 1, lancez un dé sur le tableau de Pic de magie sauvage pour créer un effet magique. Si cet effet est un sort, il est trop sauvage pour être affecté par votre Métamagie, et s'il requiert normalement de la concentration, il n'en nécessite pas dans ce cas ; le sort dure toute sa durée.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.TIDES_OF_CHAOS,
      levels: [1],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Tides of Chaos",
          nameFr: "Marées du chaos",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "Starting at 1st level, you can manipulate the forces of chance and chaos to gain advantage on one attack roll, ability check, or saving throw. Once you do so, you must finish a long rest before you can use this feature again.",
          shortDescriptionFr:
            "Dès le niveau 1, vous pouvez manipuler les forces du hasard et du chaos pour obtenir l'avantage sur un jet d'attaque, un test de caractéristique ou un jet de sauvegarde. Une fois cette opération effectuée, vous devez terminer un long repos avant de pouvoir réutiliser cette capacité.",
          isGranted: true,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 1st level, you can manipulate the forces of chance and chaos to gain advantage on one attack roll, ability check, or saving throw. Once you do so, you must finish a long rest before you can use this feature again.",
              "Any time before you regain the use of this feature, the DM can have you roll on the Wild Magic Surge table immediately after you cast a sorcerer spell of 1st level or higher. You then regain the use of this feature.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès le niveau 1, vous pouvez manipuler les forces du hasard et du chaos pour obtenir l'avantage sur un jet d'attaque, un test de caractéristique ou un jet de sauvegarde. Une fois cette opération effectuée, vous devez terminer un long repos avant de pouvoir réutiliser cette capacité.",
              "À tout moment avant de récupérer l'usage de cette capacité, le DM peut vous demander d'effectuer un jet sur la table de Pic de magie sauvage immédiatement après avoir lancé un sort d'ensorceleur de niveau 1 ou supérieur. Vous récupérez alors l'usage de cette capacité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BEND_LUCK,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Bend Luck",
          nameFr: "Plier le destin",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "When another creature you can see makes an attack roll, an ability check, or a saving throw, you can use your reaction and spend 2 sorcery points to roll 1d4 and apply the number rolled as a bonus or penalty.",
          shortDescriptionFr:
            "Lorsqu'une autre créature visible effectue un jet d'attaque, un jet de caractéristique ou un jet de sauvegarde, vous pouvez utiliser votre réaction et dépenser 2 points de sorcellerie pour lancer 1d4 et appliquer le résultat obtenu comme bonus ou malus.",
          isGranted: true,
          sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you have the ability to twist fate using your wild magic. When another creature you can see makes an attack roll, an ability check, or a saving throw, you can use your reaction and spend 2 sorcery points to roll 1d4 and apply the number rolled as a bonus or penalty (your choice) to the creature's roll. You can do so after the creature rolls but before any effects of the roll occur.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez confondre le destin avec votre magie sauvage. Lorsqu'une autre créature visible effectue un jet d'attaque, un jet de caractéristique ou un jet de sauvegarde, vous pouvez utiliser votre réaction et dépenser 2 points de sorcellerie pour lancer 1d4 et appliquer le résultat obtenu comme bonus ou malus (au choix) au jet de la créature. Vous pouvez le faire après le jet de la créature, mais avant que les effets du jet ne se produisent.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CONTROLLED_CHAOS,
      levels: [14],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 14th level, you gain a modicum of control over the surges of your wild magic. Whenever you roll on the Wild Magic Surge table, you can roll twice and use either number.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 14, vous obtenez un minimum de contrôle sur les afflux de votre magie sauvage. Chaque fois que vous lancez un dé sur le tableau de Pic de magie sauvage, vous pouvez utiliser l'un ou l'autre chiffre.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SPELL_BOMBARDMENT,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 18th level, the harmful energy of your spells intensifies. When you roll damage for a spell and roll the highest number possible on any of the dice, choose one of those dice, roll it again and add that roll to the damage. You can use the feature only once per turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, l'énergie néfaste de vos sorts s'intensifie. Lorsque vous obtenez le plus grand résultat possible sur un dé, choisissez-en un, relancez-le et ajoutez ce résultat aux dégâts. Vous ne pouvez utiliser cette capacité qu'une seule fois par tour.",
            ],
          },
        ],
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Your innate magic comes from the wild forces of chaos that underlie the order of creation. You might have endured exposure to some form of raw magic, perhaps through a planar portal leading to Limbo, the Elemental Planes, or the mysterious Far Realm. Perhaps you were blessed by a powerful fey creature or marked by a demon. Or your magic could be a fluke of your birth, with no apparent cause or reason. However it came to be, this chaotic magic churns within you, waiting for any outlet.",
        ],
      },
      {
        title: "Wild Magic Surge",
        content: [
          createDescriptionTable(
            ["d100", "Effect", "d100", "Effect"],
            [
              [
                "01-02",
                "Roll on this table at the start of each of your turns for the next minute, ignoring this result on subsequent rolls.",
                "51-52",
                "A spectral shield hovers near you for the next minute, granting you a +2 bonus to AC and immunity to Magic Missile.",
              ],
              [
                "03-04",
                "For the next minute, you can see any invisible creature if you have line of sight to it.",
                "53-54",
                "You are immune to being intoxicated by alcohol for the next 5d6 days.",
              ],
              [
                "05-06",
                "A modron chosen and controlled by the DM appears in an unoccupied space within 5 feet of you, then disappears 1 minute later.",
                "55-56",
                "Your hair falls out but grows back within 24 hours.",
              ],
              [
                "07-08",
                "You cast Fireball as a 3rd-level spell centered on yourself.",
                "57-58",
                "For the next minute, any flammable object you touch that isn't being worn or carried by another creature bursts into flame.",
              ],
              [
                "09-10",
                "You cast Magic Missile as a 5th-level spell.",
                "59-60",
                "You regain your lowest-level expended spell slot.",
              ],
              [
                "11-12",
                "Roll a d10. Your height changes by a number of inches equal to the roll. If the roll is odd, you shrink. If the roll is even, you grow.",
                "61-62",
                "For the next minute, you must shout when you speak.",
              ],
              [
                "13-14",
                "You cast Confusion centered on yourself.",
                "63-64",
                "You cast Fog Cloud centered on yourself.",
              ],
              [
                "15-16",
                "For the next minute, you regain 5 hit points at the start of each of your turns.",
                "65-66",
                "Up to three creatures you choose within 30 feet of you take 4d10 lightning damage.",
              ],
              [
                "17-18",
                "You grow a long beard made of feathers that remains until you sneeze, at which point the feathers explode out from your face.",
                "67-68",
                "You are frightened by the nearest creature until the end of your next turn.",
              ],
              [
                "19-20",
                "You cast Grease centered on yourself.",
                "69-70",
                "Each creature within 30 feet of you becomes invisible for the next minute. The invisibility ends on a creature when it attacks or casts a spell.",
              ],
              [
                "21-22",
                "Creatures have disadvantage on saving throws against the next spell you cast in the next minute that involves a saving throw.",
                "71-72",
                "You gain resistance to all damage for the next minute.",
              ],
              [
                "23-24",
                "Your skin turns a vibrant shade of blue. A Remove Curse spell can end this effect.",
                "73-74",
                "A random creature within 60 feet of you becomes poisoned for 1d4 hours.",
              ],
              [
                "25-26",
                "An eye appears on your forehead for the next minute. During that time, you have advantage on Wisdom (Perception) checks that rely on sight.",
                "75-76",
                "You glow with bright light in a 30-foot radius for the next minute. Any creature that ends its turn within 5 feet of you is blinded until the end of its next turn.",
              ],
              [
                "27-28",
                "For the next minute, all your spells with a casting time of 1 action have a casting time of 1 bonus action.",
                "77-78",
                "You cast Polymorph on yourself. If you fail the saving throw, you turn into a sheep for the spell's duration.",
              ],
              [
                "29-30",
                "You teleport up to 60 feet to an unoccupied space of your choice that you can see.",
                "79-80",
                "Illusory butterflies and flower petals flutter in the air within 10 feet of you for the next minute.",
              ],
              [
                "31-32",
                "You are transported to the Astral Plane until the end of your next turn, after which time you return to the space you previously occupied or the nearest unoccupied space if that space is occupied.",
                "81-82",
                "You can take one additional action immediately.",
              ],
              [
                "33-34",
                "Maximize the damage of the next damaging spell you cast within the next minute.",
                "83-84",
                "Each creature within 30 feet of you takes 1d10 necrotic damage. You regain hit points equal to the sum of the necrotic damage dealt.",
              ],
              [
                "35-36",
                "Roll a d10. Your age changes by a number of years equal to the roll. If the roll is odd, you get younger (minimum 1 year old). If the roll is even, you get older.",
                "85-86",
                "You cast Mirror Image.",
              ],
              [
                "37-38",
                "1d6 flumphs controlled by the DM appear in unoccupied spaces within 60 feet of you and are frightened of you. They vanish after 1 minute.",
                "87-88",
                "You cast Fly on a random creature within 60 feet of you.",
              ],
              [
                "39-40",
                "You regain 2d10 hit points.",
                "89-90",
                "You become invisible for the next minute. During that time, other creatures can't hear you. The invisibility ends if you attack or cast a spell.",
              ],
              [
                "41-42",
                "You turn into a potted plant until the start of your next turn. While a plant, you are incapacitated and have vulnerability to all damage. If you drop to 0 hit points, your pot breaks, and your form reverts.",
                "91-92",
                "If you die within the next minute, you immediately come back to life as if by the Reincarnate spell.",
              ],
              [
                "43-44",
                "For the next minute, you can teleport up to 20 feet as a bonus action on each of your turns.",
                "93-94",
                "Your size increases by one size category for the next minute.",
              ],
              [
                "45-46",
                "You cast Levitate on yourself.",
                "95-96",
                "You and all creatures within 30 feet of you gain vulnerability to piercing damage for the next minute.",
              ],
              [
                "47-48",
                "A unicorn controlled by the DM appears in a space within 5 feet of you, then disappears 1 minute later.",
                "97-98",
                "You are surrounded by faint, ethereal music for the next minute.",
              ],
              [
                "49-50",
                "You can't speak for the next minute. Whenever you try, pink bubbles float out of your mouth.",
                "99-00",
                "You regain all expended sorcery points.",
              ],
            ],
          ),
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Votre magie innée provient des forces sauvages du chaos qui sous-tendent l'ordre de la création. Vous avez peut-être été exposé à une forme de magie brute, peut-être par un portail planaire menant aux Limbes, aux Plans Élémentaires ou au mystérieux Royaume Lointain. Peut-être avez-vous été béni par une puissante créature féerique ou marqué par un démon. Ou encore, votre magie pourrait être un hasard de votre naissance, sans cause ni raison apparente. Quelle qu'en soit l'origine, cette magie chaotique bouillonne en vous, attendant le moindre exutoire.",
        ],
      },
      {
        title: "Pic de magie sauvage",
        content: [
          createDescriptionTable(
            ["d100", "Effet", "d100", "Effet"],
            [
              [
                "01-02",
                "Lancez le dé dans ce tableau au début de chacun de vos tours pendant la minute qui vient. Si vous obtenez de nouveau ce résultat pendant cette période, ignorez-le.",
                "51-52",
                "Un bouclier spectral flotte près de vous pendant la minute qui vient. Il vous accorde un bonus de +2 à la CA et l'immunité contre les Projectiles magiques.",
              ],
              [
                "03-04",
                "Pendant la minute qui vient, vous voyez les créatures invisibles tant qu'elles se trouvent dans votre champ de vision.",
                "53-54",
                "Vous êtes immunisé contre l'ébriété pendant les 5d6 jours à venir.",
              ],
              [
                "05-06",
                "Un modron choisi et contrôlé par le DM apparaît dans un emplacement inoccupé situé dans un rayon de 5 pieds autour de vous et disparaît au bout d'une minute.",
                "55-56",
                "Vos cheveux tombent mais repoussent dans les 24 heures qui suivent.",
              ],
              [
                "07-08",
                "Vous lancez une Boule de feu comme un sort de niveau 3 centré sur votre personne.",
                "57-58",
                "Pendant la minute qui vient, tout objet inflammable que vous touchez qui n'est ni porté ni transporté par une autre créature s'enflamme soudain.",
              ],
              [
                "09-10",
                "Vous lancez Projectile magique comme un sort de niveau 5.",
                "59-60",
                "Vous récupérez l'emplacement de sort le plus bas que vous avez déjà dépensé.",
              ],
              [
                "11-12",
                "Lancez ldlO. Votre taille varie d'un nombre de centimètres égal au résultat de ce jet multiplié par 2,5 : si le résultat du dé est pair, vous rétrécissez, s'il est impair, vous grandissez.",
                "61-62",
                "Pendant la minute qui vient, vous êtes obligé de crier au lieu de parler.",
              ],
              [
                "13-14",
                "Vous lancez un sort de Confusion centré sur vous-même.",
                "63-64",
                "Vous lancez le sort Nappe de brouillard centré sur votre personne.",
              ],
              [
                "15-16",
                "Pendant la minute qui vient, vous récupérez 5 points de vie au début de chacun de vos tours.",
                "65-66",
                "Jusqu'à trois créatures de votre choix situées dans un rayon de 30 pieds autour de vous subissent 4dl0 dégâts de foudre.",
              ],
              [
                "17-18",
                "Une longue barbe faite de plumes vous pousse soudain au menton et reste là jusqu'à ce que vous éternuiez. Les plumes s'envolent alors et libèrent votre visage.",
                "67-68",
                "Vous êtes terrorisé à la vue de la créature la plus proche de vous jusqu'à la fin de votre prochain tour.",
              ],
              [
                "19-20",
                "Vous lancez un sort de Graisse centré sur vous-même.",
                "69-70",
                "Toutes les créatures situées dans un rayon de 30 pieds autour de vous deviennent invisibles pendant la minute qui vient. Si l'une d'elle attaque ou lance un sort, elle redevient visible.",
              ],
              [
                "21-22",
                "Les créatures sont désavantagées lors de leur jet de sauvegarde contre le prochain sort que vous lancez dans la minute qui vient et qui nécessite un jet de sauvegarde.",
                "71-72",
                "Vous devenez résistant à tous les types de dégâts pendant la minute qui vient.",
              ],
              [
                "23-24",
                "Votre peau prend une vive couleur bleue. Il faut recourir au sort lever une malédiction pour dissiper cet effet.",
                "73-74",
                "Une créature aléatoire située dans un rayon de 60 pieds autour de vous est empoisonnée pendant ld4 heures",
              ],
              [
                "25-26",
                "Un œil apparaît au beau milieu de votre front et y demeure pendant la minute qui vient. Pendant ce temps, vous êtes avantagés",
                "75-76",
                "Pendant la minute qui suit, vous brillez d'une vive lumière dans un rayon de 60 pieds. Toute créature qui termine son tour à 5 pieds ou moins de vous est aveuglée jusqu'à la fin de son prochain tour.",
              ],
              [
                "27-28",
                "Pendant la minute qui vient, tous vos sorts dotés d'une durée d'incantation d'une action voient cette durée réduite à une action bonus.",
                "77-78",
                "Vous lancez Métamorphose sur vous-même. Si vous ratez votre jet de sauvegarde, vous vous changez en mouton pendant toute la durée du sort.",
              ],
              [
                "29-30",
                "Vous vous téléportez d'au maximum 60 pieds, jusqu'à un emplacement inoccupé de votre choix situé dans votre champ de vision.",
                "79-80",
                "Pendant la minute qui vient, des papillons et des pétales de fleur illusoires flottent dans les airs dans un rayon de 10 pieds autour de vous.",
              ],
              [
                "31-32",
                "Vous êtes emporté sur le plan astral jusqu'à la fin de votre prochain tour, après quoi, vous retournez à l'emplacement que vous occupiez précédemment ou dans l'emplacement libre le plus proche si le précédent est occupé.",
                "81-82",
                "Vous pouvez effectuer une action supplémentaire de suite.",
              ],
              [
                "33-34",
                "Le premier sort offensif que vous lancez dans la minute qui vient inflige des dégâts maximaux.",
                "83-84",
                "Chaque créature située dans un rayon de 60 pieds autour, de vous subit ldlO dégâts nécrotiques. Vous récupérez un montant de points de vie égal à la somme des dégâts nécrotiques infligés.",
              ],
              [
                "35-36",
                "Lancez un dl O. Votre âge se modifie d'un nombre d'années égal au résultat obtenu. Si le résultat est pair, vous rajeunissez (mais vous ne pouvez pas avoir moins d'un an), s'il est impair, vous vieillissez.",
                "85-86",
                "Vous lancez Image miroir.",
              ],
              [
                "37-38",
                "ld6 flumphs contrôlés par le MD apparaissent dans un emplacement inoccupé situé dans un rayon de 60 pieds autour de vous. Ils sont terrorisés à votre vue et disparaissent au bout d'une minute.",
                "87-88",
                "Vous lancez Vol sur une créature aléatoire située dans les 60 pieds.",
              ],
              [
                "39-40",
                "Vous récupérez 2dl0 points de vie.",
                "89-90",
                "Vous devenez invisible pendant la minute qui vient. Pendant cette période, les autres créatures ne vous entendent pas. Vous redevenez visible si vous attaquez ou lancez un sort.",
              ],
              [
                "41-42",
                "Vous vous changez en plante verte poussant dans un pot jusqu'au début de votre prochain tour. En tant que plante, vous êtes neutralisé et vulnérable à tous les types de dégâts. Si vous tombez à 0 point de vie, le pot se brise et vous reprenez votre forme normale. ",
                "91-92",
                "Si vous mourez dans la minute qui vient, vous revenez immédiatement à la vie comme avec Réincarnation.s",
              ],
              [
                "43-44",
                "Pendant la minute qui vient, vous pouvez vous téléporter d'au maximum 20 pieds comme action bonus à chacun de vos tours",
                "93-94",
                "Votre taille augmente d'une catégorie pendant la minute qui vient.",
              ],
              [
                "45-46",
                "Vous lancez Lévitation sur votre personne",
                "95-96",
                "Vous et toutes les créatures situées dans un rayon de 60 pieds devenez vulnérables aux dégâts perforants pendant la minute qui vient.",
              ],
              [
                "47-48",
                "Une licorne contrôlée par le DM apparaît dans un emplacement situé dans un rayon de 5 pieds autour de vous et disparaît au bout d'une minute. ",
                "97-98",
                "Vous êtes entouré par une discrète musique éthérée pendant une minute.",
              ],
              [
                "49-50",
                "Vous êtes dans l'incapacité de parler pendant toute la minute qui vient. Quand vous essayez, des bulles roses sortent de votre bouche. ",
                "99-00",
                "Vous récupérez tous vos points de sorcellerie dépensés.",
              ],
            ],
          ),
        ],
      },
    ],
  },
};
