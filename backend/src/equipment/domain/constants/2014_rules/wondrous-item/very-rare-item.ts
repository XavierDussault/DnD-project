import { Character } from 'src/character/domain/character';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { DamageType } from '~dtos/enums/damage-type';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { Source } from '~dtos/enums/source';
import { createDescriptionTable } from '~dtos/utils/descriptionsUtils';
import Equipment from '../../../equipment';
const base = (
  descriptionEn: string[],
  descriptionFr: string[],
  needsAttunement = false,
  attunement?: {
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  },
) => ({
  rarity: Rarity.VERY_RARE,
  weight: 0,
  equipmentType: EquipmentType.WONDROUS_ITEM,
  isContainer: false,
  isMagical: true,
  requireAttunement: {
    needsAttunement,
    ...attunement,
  },
  damageResistance: [],
  damageImmunity: [],
  source: Source.DUNGEON_MASTER_GUIDE,
  edition: 2014 as const,
  descriptionEn: {
    paragraphs: [
      {
        content: descriptionEn,
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: descriptionFr,
      },
    ],
  },
});

export const VERY_RARE_ITEMS: Equipment[] = [
  {
    ...base(
      [
        'While wearing this amulet, you can use an action to name a location that you are familiar with on another plane of existence. Then make a DC 15 Intelligence check. On a successful check, you cast the plane shift spell. On a failure, you and each creature and object within 15 feet of you travel to a random destination. Roll a d100. On a 1-60, you travel to a random location on the plane you named. On a 61-100, you travel to a randomly determined plane of existence.',
      ],
      [
        "Lorsque vous portez cette amulette, vous pouvez utiliser une action pour nommer un lieu que vous connaissez sur un autre plan d'existence. Effectuez ensuite un test d'Intelligence DC 15. En cas de réussite, vous lancez le sort Changement de plan. En cas d'échec, vous et chaque créature ou objet situé à moins de 15 pieds de vous êtes transportés vers une destination aléatoire. Lancez un d100. Sur un résultat de 1 à 60, vous êtes transporté vers un lieu aléatoire du plan que vous avez nommé. Sur un résultat de 61 à 100, vous êtes transporté vers un plan d'existence déterminé aléatoirement.",
      ],
      true,
    ),
    name: EquipmentName.AMULET_OF_THE_PLANES,
    spells: [{ name: SpellName.PLANE_SHIFT, cost: 0 }],
  },
  {
    ...base(
      [
        'This bag resembles a Bag of Holding but is a feeding orifice for a gigantic extradimensional creature. Turning the bag inside out closes the orifice.',
        'The extradimensional creature attached to the bag can sense whatever is placed inside the bag. Animal or vegetable matter placed wholly in the bag is devoured and lost forever. When part of a living creature is placed in the bag, as happens when someone reaches inside it, there is a 50 percent chance that the creature is pulled inside the bag. A creature inside the bag can take an action to try to escape, doing so with a successful DC 15 Strength (Athletics) check. Another creature can take an action to reach into the bag to pull a creature out, doing so with a successful DC 20 Strength (Athletics) check, provided the puller isn’t pulled inside the bag first. Any creature that starts its turn inside the bag is devoured, its body destroyed.',
        'Inanimate objects can be stored in the bag, which can hold a cubic foot of such material. However, once each day, the bag swallows any objects inside it and spits them out into another plane of existence. The DM determines the time and plane.',
        'If the bag is pierced or torn, it is destroyed, and anything contained within it is transported to a random location on the Astral Plane.',
      ],
      [
        "Ce sac ressemble à un sac sans fond, mais il s'agit en fait d'un orifice d'alimentation pour une créature extradimensionnelle gigantesque. Retourner le sac permet de fermer l'orifice.",
        "La créature extradimensionnelle liée au sac peut percevoir tout ce qui s'y trouve. Toute matière animale ou végétale entièrement placée dans le sac est dévorée et perdue à jamais. Lorsqu'une partie d'une créature vivante est placée dans le sac, par exemple lorsqu'on y plonge la main, il y a 50 % de chances que la créature soit aspirée à l'intérieur. Une créature à l'intérieur du sac peut tenter de s'échapper en réussissant un jet de Force (Athlétisme) DC 15. Une autre créature peut tenter d'en extraire une créature en plongeant la main dans le sac, en réussissant un jet de Force (Athlétisme) DC 20, à condition de ne pas être aspirée à l'intérieur du sac en premier. Toute créature qui commence son tour à l'intérieur du sac est dévorée et son corps détruit.",
        "Les objets inanimés peuvent être stockés dans le sac, qui peut contenir un pied cube de matière. Cependant, une fois par jour, le sac engloutit tous les objets qu'il contient et les recrache dans un autre plan d'existence. Le Maître du Donjon détermine le moment et le plan.",
        "Si le sac est percé ou déchiré, il est détruit, et tout ce qu'il contient est transporté vers un lieu aléatoire du plan astral.",
      ],
    ),
    name: EquipmentName.BAG_OF_DEVOURING,
    spells: [{ name: SpellName.PLANE_SHIFT, cost: 0 }],
  },
  {
    ...base(
      [
        "This slender taper is dedicated to a deity and shares that deity's alignment. The candle's alignment can be detected with the detect evil and good spell. The GM chooses the god and associated alignment or determines the alignment randomly.",
        createDescriptionTable(
          ['d20', 'Alignmnt'],
          [
            ['1-2', 'Chaotic evil'],
            ['3-4', 'Chaotic neutral'],
            ['5-7', 'Chaotic good'],
            ['8-9', 'Neutral evil'],
            ['10-11', 'Neutral'],
            ['12-13', 'Neutral good'],
            ['14-15', 'Lawful evil'],
            ['16-17', 'Lawful neutral'],
            ['18-20', 'Lawful good'],
          ],
        ),
        "The candle's magic is activated when the candle is lit, which requires an action. After burning for 4 hours, the candle is destroyed. You can snuff it out early for use at a later time. Deduct the time it burned in increments of 1 minute from the candle's total burn time.",
        "While lit, the candle sheds dim light in a 30-foot radius. Any creature within that light whose alignment matches that of the candle makes attack rolls, saving throws, and ability checks with advantage. In addition, a cleric or druid in the light whose alignment matches the candle's can cast 1st- level spells he or she has prepared without expending spell slots, though the spell's effect is as if cast with a 1st-level slot.",
        'Alternatively, when you light the candle for the first time, you can cast the Gate spell with it. Doing so destroys the candle.',
      ],
      [
        "Cette bougie effilée est dédiée à une divinité et partage son alignement. L'alignement de la bougie peut être détecté grâce au sort de détection du bien et du mal. Le MJ choisit la divinité et son alignement, ou détermine l'alignement aléatoirement.",
        createDescriptionTable(
          ['d20', 'Alignmnt'],
          [
            ['1-2', 'Chaotique Mauvais'],
            ['3-4', 'Chaotique Neutre'],
            ['5-7', 'Chaotique Bon'],
            ['8-9', 'Neutre Mauvais'],
            ['10-11', 'Neutre'],
            ['12-13', 'Neutre Bon'],
            ['14-15', 'Loyal Mauvais'],
            ['16-17', 'Loyal Neutre'],
            ['18-20', 'Loyal Bon'],
          ],
        ),
        "La magie de la bougie s'active lorsqu'on l'allume, ce qui nécessite une action. Après 4 heures de combustion, la bougie se consume. Vous pouvez l'éteindre prématurément pour la réutiliser plus tard. Déduisez le temps de combustion par tranches d'une minute de la durée totale de combustion.",
        "Tant qu'elle est allumée, la bougie diffuse une faible lumière dans un rayon de 30 pieds. Toute créature se trouvant dans cette zone d'éclairage et dont l'alignement correspond à celui de la bougie effectue ses jets d'attaque, de sauvegarde et de caractéristique avec avantage. De plus, un clerc ou un druide se trouvant dans cette zone d'éclairage et dont l'alignement correspond à celui de la bougie peut lancer des sorts de niveau 1 qu'il a préparés sans dépenser d'emplacement de sort, l'effet du sort étant toutefois identique à celui d'un sort lancé avec un emplacement de niveau 1.",
        'Autrement, lorsque vous allumez la bougie pour la première fois, vous pouvez lancer le sort Portail avec elle. Ce faisant, la bougie est détruite.',
      ],
      true,
    ),
    name: EquipmentName.CANDLE_OF_INVOCATION,
    weight: 3,
  },
  ...[
    {
      name: EquipmentName.CARPET_OF_FLYING_3_5,
      width: 3,
      length: 5,
      capacity: 200,
      speed: 80,
    },
    {
      name: EquipmentName.CARPET_OF_FLYING_4_6,
      width: 4,
      length: 6,
      capacity: 400,
      speed: 60,
    },
    {
      name: EquipmentName.CARPET_OF_FLYING_5_7,
      width: 5,
      length: 7,
      capacity: 600,
      speed: 40,
    },
    {
      name: EquipmentName.CARPET_OF_FLYING_6_9,
      width: 6,
      length: 9,
      capacity: 800,
      speed: 30,
    },
  ].map((carpet) => ({
    ...base(
      [
        "You can speak the carpet's command word as an action to make the carpet hover and fly. It moves according to your spoken directions, provided that you are within 30 feet of it.",
        `This carpet is ${carpet.width} feet by ${
          carpet.length
        } feet and has a flying speed of ${
          carpet.speed
        } feet. It can carry up to ${
          carpet.capacity * 2
        } pounds, but its flying speed becomes ${
          carpet.speed / 2
        } feet while carrying over ${carpet.capacity} pounds.`,
      ],
      [
        'Vous pouvez prononcer le mot de commande du tapis pour le faire léviter et voler. Il se déplace selon vos instructions vocales, à condition que vous vous trouviez à moins de 30 pieds de lui.',
        `Ce tapis mesure ${carpet.width} pieds par ${
          carpet.length
        } pieds et a une vitesse de vol de ${
          carpet.speed
        }. Il peut transporter jusqu'à ${
          carpet.capacity * 2
        } livres, mais sa vitesse de vol tombe à ${
          carpet.speed / 2
        } pieds lorsqu'il transporte plus de ${carpet.capacity} livres.`,
      ],
    ),
    name: carpet.name,
  })),
  {
    ...base(
      [
        'This fine garment is made of black silk interwoven with faint, silvery threads. While wearing it, you gain the following benefits.',
        '<strong>Poison Resistance. </strong>You have Resistance to Poison damage.',
        '<strong>Spider Climb.</strong> You have a Climb Speed equal to your Speed and can move up, down, and across vertical surfaces and along ceilings, while leaving your hands free.',
        '<strong>Spider Walk.</strong> You can’t be caught in webs of any sort and can move through webs as if they were Difficult Terrain.',
        '<strong>Web.</strong> You can cast Web (save DC 13). The web created by the spell fills twice its normal area. Once used, this property can’t be used again until the next dawn.',
      ],
      [
        'Ce vêtement raffiné est confectionné en soie noire tissée de fins fils argentés. Le porter vous apportera les bienfaits suivants.',
        '<strong>Résistance au poison.</strong> Vous êtes résistant aux dégâts de poison.',
        "<strong>Escalade d'araignée.</strong> Votre vitesse d'escalade est égale à votre vitesse et vous pouvez vous déplacer vers le haut, vers le bas et sur les surfaces verticales ainsi que le long des plafonds, tout en gardant les mains libres.",
        "<strong>Marche de l'araignée.</strong> Vous ne pouvez pas vous faire prendre dans les toiles d'araignée et vous pouvez vous déplacer à travers elles comme s'il s'agissait d'un terrain difficile.",
        "<strong>Toile d'araignée.</strong> Vous pouvez lancer le sort Toile (jet de sauvegarde DC 13). La toile créée par le sort occupe une zone deux fois plus grande que la normale. Une fois utilisée, cette propriété ne peut être réutilisée qu'à l'aube suivante.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_ARACHNIDA,
    damageResistance: [DamageType.POISON],
    spells: [{ name: SpellName.WEB, cost: 1 }],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: 'all' },
  },
  {
    ...base(
      [
        'This painted brass bottle weighs 1 pound. When you use an action to remove the stopper, a cloud of thick smoke flows out of the bottle. At the end of your turn, the smoke disappears with a flash of harmless fire, and an efreeti appears in an unoccupied space within 30 feet of you.',
        'The first time the bottle is opened, the DM rolls to determine what happens.',
        createDescriptionTable(
          ['d100', 'Effect'],
          [
            [
              '01-10',
              'The efreeti attacks you. After fighting for 5 rounds, the efreeti disappears, and the bottle loses its magic.',
            ],
            [
              '11-90',
              "The efreeti serves you for 1 hour, doing as you command. Then the efreeti returns to the bottle, and a new stopper contains it. The stopper can't be removed for 24 hours. The next two times the bottle is opened, the same effect occurs. If the bottle is opened a fourth time, the efreeti escapes and disappears, and the bottle loses its magic.",
            ],
            [
              '91-00',
              'The efreeti can cast the wish spell three times for you. It disappears when it grants the final Wish or after 1 hour, and the bottle loses its magic.',
            ],
          ],
        ),
      ],
      [
        "Cette bouteille en laiton peint pèse 1 livre. Lorsque vous retirez le bouchon, un nuage de fumée épaisse s'échappe. À la fin de votre tour, la fumée se dissipe dans un éclair de feu inoffensif, et un éfrit apparaît dans un espace inoccupé à moins de 30 pieds de vous.",
        'La première fois que la bouteille est ouverte, le maître du jeu lance les dés pour déterminer ce qui se passe.',
        createDescriptionTable(
          ['d100', 'Effet'],
          [
            [
              '01-10',
              "L'éfrit vous attaque. Après cinq rounds de combat, l'éfrit disparaît et la bouteille perd ses pouvoirs magiques.",
            ],
            [
              '11-90',
              "L'éfrit vous sert pendant une heure, obéissant à vos ordres. Puis il retourne dans la bouteille, et un nouveau bouchon le retient prisonnier. Ce bouchon ne peut être retiré pendant 24 heures. Les deux fois suivantes, le même phénomène se produit. Si la bouteille est ouverte une quatrième fois, l'éfrit s'échappe et disparaît, et la bouteille perd son pouvoir magique.",
            ],
            [
              '91-00',
              "L'éfrit peut lancer le sort de Souhait trois fois pour vous. Il disparaît après avoir exaucé le dernier souhait ou au bout d'une heure, et la bouteille perd alors sa magie.",
            ],
          ],
        ),
      ],
    ),
    name: EquipmentName.EFREETI_BOTTLE,
    damageResistance: [DamageType.POISON],
    spells: [{ name: SpellName.WEB, cost: 1 }],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: 'all' },
  },
];
