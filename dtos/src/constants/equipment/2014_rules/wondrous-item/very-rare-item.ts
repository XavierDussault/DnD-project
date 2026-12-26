import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { rechargeChargesBasedOnDiceRoll } from "~dtos/utils/commonUtils";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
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
  image: "https://www.dndbeyond.com/attachments/2/665/wondrousitem.jpg",
  canStack: false,
  weight: 0,
  equipmentType: EquipmentType.WONDROUS_ITEM,
  isContainer: false,
  isMagical: true,
  requireAttunement: {
    needsAttunement,
    ...attunement,
  },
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
        "While wearing this amulet, you can use an action to name a location that you are familiar with on another plane of existence. Then make a DC 15 Intelligence check. On a successful check, you cast the plane shift spell. On a failure, you and each creature and object within 15 feet of you travel to a random destination. Roll a d100. On a 1-60, you travel to a random location on the plane you named. On a 61-100, you travel to a randomly determined plane of existence.",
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
        "This bag resembles a Bag of Holding but is a feeding orifice for a gigantic extradimensional creature. Turning the bag inside out closes the orifice.",
        "The extradimensional creature attached to the bag can sense whatever is placed inside the bag. Animal or vegetable matter placed wholly in the bag is devoured and lost forever. When part of a living creature is placed in the bag, as happens when someone reaches inside it, there is a 50 percent chance that the creature is pulled inside the bag. A creature inside the bag can take an action to try to escape, doing so with a successful DC 15 Strength (Athletics) check. Another creature can take an action to reach into the bag to pull a creature out, doing so with a successful DC 20 Strength (Athletics) check, provided the puller isn’t pulled inside the bag first. Any creature that starts its turn inside the bag is devoured, its body destroyed.",
        "Inanimate objects can be stored in the bag, which can hold a cubic foot of such material. However, once each day, the bag swallows any objects inside it and spits them out into another plane of existence. The DM determines the time and plane.",
        "If the bag is pierced or torn, it is destroyed, and anything contained within it is transported to a random location on the Astral Plane.",
      ],
      [
        "Ce sac ressemble à un sac sans fond, mais il s'agit en fait d'un orifice d'alimentation pour une créature extradimensionnelle gigantesque. Retourner le sac permet de fermer l'orifice.",
        "La créature extradimensionnelle liée au sac peut percevoir tout ce qui s'y trouve. Toute matière animale ou végétale entièrement placée dans le sac est dévorée et perdue à jamais. Lorsqu'une partie d'une créature vivante est placée dans le sac, par exemple lorsqu'on y plonge la main, il y a 50 % de chances que la créature soit aspirée à l'intérieur. Une créature à l'intérieur du sac peut tenter de s'échapper en réussissant un jet de Force (Athlétisme) DC 15. Une autre créature peut tenter d'en extraire une créature en plongeant la main dans le sac, en réussissant un jet de Force (Athlétisme) DC 20, à condition de ne pas être aspirée à l'intérieur du sac en premier. Toute créature qui commence son tour à l'intérieur du sac est dévorée et son corps détruit.",
        "Les objets inanimés peuvent être stockés dans le sac, qui peut contenir un pied cube de matière. Cependant, une fois par jour, le sac engloutit tous les objets qu'il contient et les recrache dans un autre plan d'existence. Le Maître du Donjon détermine le moment et le plan.",
        "Si le sac est percé ou déchiré, il est détruit, et tout ce qu'il contient est transporté vers un lieu aléatoire du plan astral.",
      ],
    ),
    name: EquipmentName.BAG_OF_DEVOURING,
    isContainer: true,
  },
  {
    ...base(
      [
        "This slender taper is dedicated to a deity and shares that deity's alignment. The candle's alignment can be detected with the detect evil and good spell. The DM chooses the god and associated alignment or determines the alignment randomly.",
        createDescriptionTable(
          ["d20", "Alignmnt"],
          [
            ["1-2", "Chaotic evil"],
            ["3-4", "Chaotic neutral"],
            ["5-7", "Chaotic good"],
            ["8-9", "Neutral evil"],
            ["10-11", "Neutral"],
            ["12-13", "Neutral good"],
            ["14-15", "Lawful evil"],
            ["16-17", "Lawful neutral"],
            ["18-20", "Lawful good"],
          ],
        ),
        "The candle's magic is activated when the candle is lit, which requires an action. After burning for 4 hours, the candle is destroyed. You can snuff it out early for use at a later time. Deduct the time it burned in increments of 1 minute from the candle's total burn time.",
        "While lit, the candle sheds dim light in a 30-foot radius. Any creature within that light whose alignment matches that of the candle makes attack rolls, saving throws, and ability checks with advantage. In addition, a cleric or druid in the light whose alignment matches the candle's can cast 1st- level spells he or she has prepared without expending spell slots, though the spell's effect is as if cast with a 1st-level slot.",
        "Alternatively, when you light the candle for the first time, you can cast the Gate spell with it. Doing so destroys the candle.",
      ],
      [
        "Cette bougie effilée est dédiée à une divinité et partage son alignement. L'alignement de la bougie peut être détecté grâce au sort de détection du bien et du mal. Le DM choisit la divinité et son alignement, ou détermine l'alignement aléatoirement.",
        createDescriptionTable(
          ["d20", "Alignmnt"],
          [
            ["1-2", "Chaotique Mauvais"],
            ["3-4", "Chaotique Neutre"],
            ["5-7", "Chaotique Bon"],
            ["8-9", "Neutre Mauvais"],
            ["10-11", "Neutre"],
            ["12-13", "Neutre Bon"],
            ["14-15", "Loyal Mauvais"],
            ["16-17", "Loyal Neutre"],
            ["18-20", "Loyal Bon"],
          ],
        ),
        "La magie de la bougie s'active lorsqu'on l'allume, ce qui nécessite une action. Après 4 heures de combustion, la bougie se consume. Vous pouvez l'éteindre prématurément pour la réutiliser plus tard. Déduisez le temps de combustion par tranches d'une minute de la durée totale de combustion.",
        "Tant qu'elle est allumée, la bougie diffuse une faible lumière dans un rayon de 30 pieds. Toute créature se trouvant dans cette zone d'éclairage et dont l'alignement correspond à celui de la bougie effectue ses jets d'attaque, de sauvegarde et de caractéristique avec avantage. De plus, un clerc ou un druide se trouvant dans cette zone d'éclairage et dont l'alignement correspond à celui de la bougie peut lancer des sorts de niveau 1 qu'il a préparés sans dépenser d'emplacement de sort, l'effet du sort étant toutefois identique à celui d'un sort lancé avec un emplacement de niveau 1.",
        "Autrement, lorsque vous allumez la bougie pour la première fois, vous pouvez lancer le sort Portail avec elle. Ce faisant, la bougie est détruite.",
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
        "Vous pouvez prononcer le mot de commande du tapis pour le faire léviter et voler. Il se déplace selon vos instructions vocales, à condition que vous vous trouviez à moins de 30 pieds de lui.",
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
    isContainer: true,
    capacity: carpet.capacity * 2,
  })),
  {
    ...base(
      [
        "This fine garment is made of black silk interwoven with faint, silvery threads. While wearing it, you gain the following benefits.",
        "<strong>Poison Resistance. </strong>You have Resistance to Poison damage.",
        "<strong>Spider Climb.</strong> You have a Climb Speed equal to your Speed and can move up, down, and across vertical surfaces and along ceilings, while leaving your hands free.",
        "<strong>Spider Walk.</strong> You can’t be caught in webs of any sort and can move through webs as if they were Difficult Terrain.",
        "<strong>Web.</strong> You can cast Web (save DC 13). The web created by the spell fills twice its normal area. Once used, this property can’t be used again until the next dawn.",
      ],
      [
        "Ce vêtement raffiné est confectionné en soie noire tissée de fins fils argentés. Le porter vous apportera les bienfaits suivants.",
        "<strong>Résistance au poison.</strong> Vous êtes résistant aux dégâts de poison.",
        "<strong>Escalade d'araignée.</strong> Votre vitesse d'escalade est égale à votre vitesse et vous pouvez vous déplacer vers le haut, vers le bas et sur les surfaces verticales ainsi que le long des plafonds, tout en gardant les mains libres.",
        "<strong>Marche de l'araignée.</strong> Vous ne pouvez pas vous faire prendre dans les toiles d'araignée et vous pouvez vous déplacer à travers elles comme s'il s'agissait d'un terrain difficile.",
        "<strong>Toile d'araignée.</strong> Vous pouvez lancer le sort Toile d'araignée (jet de sauvegarde DC 13). La toile créée par le sort occupe une zone deux fois plus grande que la normale. Une fois utilisée, cette propriété ne peut être réutilisée qu'à l'aube suivante.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_ARACHNIDA,
    damageResistance: [{ type: DamageType.POISON }],
    spells: [{ name: SpellName.WEB, cost: 1, dc: 13 }],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      [
        "This painted brass bottle weighs 1 pound. When you use an action to remove the stopper, a cloud of thick smoke flows out of the bottle. At the end of your turn, the smoke disappears with a flash of harmless fire, and an efreeti appears in an unoccupied space within 30 feet of you.",
        "The first time the bottle is opened, the DM rolls to determine what happens.",
        createDescriptionTable(
          ["d100", "Effect"],
          [
            [
              "01-10",
              "The efreeti attacks you. After fighting for 5 rounds, the efreeti disappears, and the bottle loses its magic.",
            ],
            [
              "11-90",
              "The efreeti serves you for 1 hour, doing as you command. Then the efreeti returns to the bottle, and a new stopper contains it. The stopper can't be removed for 24 hours. The next two times the bottle is opened, the same effect occurs. If the bottle is opened a fourth time, the efreeti escapes and disappears, and the bottle loses its magic.",
            ],
            [
              "91-00",
              "The efreeti can cast the wish spell three times for you. It disappears when it grants the final Wish or after 1 hour, and the bottle loses its magic.",
            ],
          ],
        ),
      ],
      [
        "Cette bouteille en laiton peint pèse 1 livre. Lorsque vous retirez le bouchon, un nuage de fumée épaisse s'échappe. À la fin de votre tour, la fumée se dissipe dans un éclair de feu inoffensif, et un éfrit apparaît dans un espace inoccupé à moins de 30 pieds de vous.",
        "La première fois que la bouteille est ouverte, le maître du jeu lance les dés pour déterminer ce qui se passe.",
        createDescriptionTable(
          ["d100", "Effet"],
          [
            [
              "01-10",
              "L'éfrit vous attaque. Après cinq rounds de combat, l'éfrit disparaît et la bouteille perd ses pouvoirs magiques.",
            ],
            [
              "11-90",
              "L'éfrit vous sert pendant une heure, obéissant à vos ordres. Puis il retourne dans la bouteille, et un nouveau bouchon le retient prisonnier. Ce bouchon ne peut être retiré pendant 24 heures. Les deux fois suivantes, le même phénomène se produit. Si la bouteille est ouverte une quatrième fois, l'éfrit s'échappe et disparaît, et la bouteille perd son pouvoir magique.",
            ],
            [
              "91-00",
              "L'éfrit peut lancer le sort de Souhait trois fois pour vous. Il disparaît après avoir exaucé le dernier souhait ou au bout d'une heure, et la bouteille perd alors sa magie.",
            ],
          ],
        ),
      ],
    ),
    name: EquipmentName.EFREETI_BOTTLE,
    damageResistance: [{ type: DamageType.POISON }],
  },
  {
    ...base(
      [
        "This dazzling helm is set with 1d10 diamonds, 2d10 rubies, 3d10 fire opals, and 4d10 opals. Any gem pried from the helm crumbles to dust. When all the gems are removed or destroyed, the helm loses its magic.",
        "You gain the following benefits while wearing it:",
        createUnorderedListDescription([
          "You can use an action to cast one of the following spells (save DC 18), using one of the helm's gems of the specified type as a component: daylight (opal), fireball (fire opal), prismatic spray (diamond), or wall of fire (ruby). The gem is destroyed when the spell is cast and disappears from the helm.",
          "As long as it has at least one diamond, the helm emits dim light in a 30-foot radius when at least one undead is within that area. Any undead that starts its turn in that area takes 1d6 radiant damage.",
          "As long as the helm has at least one ruby, you have resistance to fire damage.",
          "As long as the helm has at least one fire opal, you can use an action and speak a command word to cause one weapon you are holding to burst into flames. The flames emit bright light in a 10-foot radius and dim light for an additional 10 feet. The flames are harmless to you and the weapon. When you hit with an attack using the blazing weapon, the target takes an extra 1d6 fire damage. The flames last until you use a bonus action to speak the command word again or until you drop or stow the weapon.",
        ]),
        "Roll a d20 if you are wearing the helm and take fire damage as a result of failing a saving throw against a spell. On a roll of 1, the helm emits beams of light from its remaining gems. Each creature within 60 feet of the helm other than you must succeed on a DC 17 Dexterity saving throw or be struck by a beam, taking radiant damage equal to the number of gems in the helm. The helm and its gems are then destroyed.",
      ],
      [
        "Ce heaume étincelant est serti de 1d10 diamants, 2d10 rubis, 3d10 opales de feu et 4d10 opales. Toute gemme retirée du heaume se réduit en poussière. Lorsque toutes les gemmes sont retirées ou détruites, le heaume perd sa magie.",
        "Vous bénéficiez des avantages suivants lorsque vous le portez:",
        createUnorderedListDescription([
          "Vous pouvez utiliser une action pour lancer l'un des sorts suivants (jet de sauvegarde DC 18), en utilisant comme composante l'une des gemmes du heaume du type spécifié: Lumière du jour (opale), Boule de feu (opale de feu), Bouffée prismatique (diamant) ou Msur de feu (rubis). La gemme est détruite lors du lancement du sort et disparaît du heaume.",
          "Tant qu'il comporte au moins un diamant, le heaume émet une faible lumière dans un rayon de 30 pieds lorsqu'au moins un mort-vivant se trouve dans cette zone. Tout mort-vivant qui commence son tour dans cette zone subit 1d6 dégâts radiants.",
          "Tant que le casque comporte au moins un rubis, vous bénéficiez d'une résistance aux dégâts de feu.",
          "Tant que le heaume comporte au moins une opale de feu, vous pouvez utiliser une action et prononcer un mot de commande pour enflammer une arme que vous tenez. Les flammes émettent une lumière vive dans un rayon de 10 pieds et une lumière faible dans un rayon supplémentaire de 10 pieds. Elles sont inoffensives pour vous et l'arme. Lorsque vous touchez avec une attaque utilisant l'arme enflammée, la cible subit 1d6 dégâts de feu supplémentaires. Les flammes persistent jusqu'à ce que vous utilisiez une action bonus pour prononcer à nouveau le mot de commande ou jusqu'à ce que vous lâchiez ou rangiez l'arme.",
        ]),
        "Lancez un d20 si vous portez le heaume et subissez des dégâts de feu suite à un échec à un jet de sauvegarde contre un sort. Sur un résultat de 1, le heaume émet des rayons de lumière depuis ses gemmes restantes. Chaque créature située à moins de 60 pieds du heaume, à l'exception de vous, doit réussir un jet de sauvegarde de Dextérité DC 17 sous peine d'être touchée par un rayon et de subir des dégâts radiants égaux au nombre de gemmes du heaume. Le heaume et ses gemmes sont alors détruits.",
      ],
      true,
    ),
    name: EquipmentName.HELM_OF_BRILLANCE,
    damageResistance: [{ type: DamageType.FIRE }],
  },
  {
    ...base(
      [
        "The typical crystal ball, a very rare item, is about 6 inches in diameter. While touching it, you can cast the Scrying spell (save DC 17) with it.",
      ],
      [
        "La boule de cristal classique, objet très rare, mesure environ 6 pouces de diamètre. En la touchant, vous pouvez lancer le sort Scrutation (jet de sauvegarde DC 17).",
      ],
      true,
    ),
    name: EquipmentName.CRYSTAL_BALL,
    spells: [{ name: SpellName.SCRYING, cost: 1, dc: 17 }],
  },
  {
    ...base(
      [
        "These iron horseshoes come in a set of four. While all four shoes are affixed to the hooves of a horse or similar creature, they allow the creature to move normally while floating 4 inches above the ground. This effect means the creature can cross or stand above non-solid or unstable surfaces, such as water or lava. The creature leaves no tracks and ignores difficult terrain. In addition, the creature can move at normal speed for up to 12 hours a day without suffering exhaustion from a forced march.",
      ],
      [
        "Ces fers à cheval en fer sont vendus par lot de quatre. Fixés aux sabots d'un cheval ou d'une créature similaire, ils lui permettent de se déplacer normalement tout en flottant à une dizaine de centimètres du sol. Ainsi, la créature peut traverser ou se tenir au-dessus de surfaces instables ou non solides, comme l'eau ou la lave. Elle ne laisse aucune trace et ignore les terrains difficiles. De plus, elle peut se déplacer à vitesse normale jusqu'à 12 heures par jour sans ressentir de fatigue due à une marche forcée.",
      ],
    ),
    name: EquipmentName.HORSESHOES_OF_A_ZEPHYR,
  },
  ...[
    {
      name: EquipmentName.MANUAL_OF_BODILY_HEALTH,
      ability: Ability.CONSTITUTION,
      descriptionEn: "health and nutrition tips",
      descriptionFr: "conseils de santé et de nutrition",
      abilityEn: "Constitution",
      abilityFr: "Constitution",
    },
    {
      name: EquipmentName.MANUAL_OF_GAINFUL_EXERCISE,
      ability: Ability.STRENGTH,
      descriptionEn: "fitness exercises",
      descriptionFr: "exercices d'entrainement physique",
      abilityEn: "Strength",
      abilityFr: "Force",
    },
    {
      name: EquipmentName.MANUAL_OF_QUICKNESS_OF_ACTIONS,
      ability: Ability.DEXTERITY,
      descriptionEn: "coordination and balance exercises",
      descriptionFr: "exercices de coordination et d'équilibre",
      abilityEn: "Dexterity",
      abilityFr: "Dextérité",
    },
    {
      name: EquipmentName.TOME_OF_CLEAR_THOUGHT,
      ability: Ability.INTELLIGENCE,
      descriptionEn: "memory and logic exercises",
      descriptionFr: "exercices de mémoire et de logique",
      abilityEn: "Intelligence",
      abilityFr: "Intelligence",
    },
    {
      name: EquipmentName.TOME_OF_LEADERSHIP_AND_INFLUENCE,
      ability: Ability.CHARISMA,
      descriptionEn: "guidelines for influencing and charming others",
      descriptionFr: "conseils pour influencer et charmer les autres",
      abilityEn: "Charisma",
      abilityFr: "Charisme",
    },
    {
      name: EquipmentName.TOME_OF_UNDERSTANDING,
      ability: Ability.WISDOM,
      descriptionEn: "intuition and insight exercises",
      descriptionFr: "exercices d'intuition et de perspicacité",
      abilityEn: "Wisdom",
      abilityFr: "Sagesse",
    },
  ].map((book) => ({
    ...base(
      [
        `This book contains ${book.descriptionEn}, and its words are charged with magic. If you spend 48 hours over a period of 6 days or fewer studying the book’s contents and practicing its guidelines, your ${book.abilityEn} increases by 2, to a maximum of 30. The manual then loses its magic but regains it in a century.`,
      ],
      [
        `Ce livre recèle des ${book.descriptionFr}, et ses mots sont empreints de magie. Si vous consacrez 48 heures, réparties sur 6 jours maximum, à l'étude de son contenu et à la mise en pratique de ses préceptes, votre ${book.abilityFr} augmente de 2, jusqu'à un maximum de 30. Le manuel perd ensuite sa magie, mais la retrouve au bout d'un siècle.`,
      ],
    ),
    name: book.name,
    abilitiesBonus: [{ ability: book.ability, bonus: 2 }],
  })),
  ...[
    {
      name: EquipmentName.MANUAL_OF_CLAY_GOLEMS,
      time: 30,
      cost: 65000,
      golemNameEn: "clay golem",
      golemNameFr: "golem d'argile ",
    },
    {
      name: EquipmentName.MANUAL_OF_FLESH_GOLEMS,
      time: 60,
      cost: 50000,
      golemNameEn: "flesh golem",
      golemNameFr: "golem de chair ",
    },
    {
      name: EquipmentName.MANUAL_OF_IRON_GOLEMS,
      time: 120,
      cost: 100000,
      golemNameEn: "iron golem",
      golemNameFr: "golem de fer ",
    },
    {
      name: EquipmentName.MANUAL_OF_STONE_GOLEMS,
      time: 90,
      cost: 80000,
      golemNameEn: "stone golem",
      golemNameFr: "golem de pierr ",
    },
  ].map((manual) => ({
    ...base(
      [
        `This tome contains information and incantations necessary to make a ${manual.golemNameEn}. To decipher and use the manual, you must be a spellcaster with at least two 5th-level spell slots. A creature that can't use a manual of golems and attempts to read it takes 6d6 psychic damage.`,
        `To create a clay golem, you must spend ${manual.time} days, working without interruption with the manual at hand and resting no more than 8 hours per day. You must also pay ${manual.cost}GP to purchase supplies.`,
        "Once you finish creating the golem, the book is consumed in eldritch flames. The golem becomes animate when the ashes of the manual are sprinkled on it. It is under your control, and it understands and obeys your spoken commands.",
      ],
      [
        `Ce grimoire contient les informations et les incantations nécessaires à la création d'un ${manual.golemNameFr}. Pour déchiffrer et utiliser ce manuel, vous devez être un lanceur de sorts possédant au moins deux emplacements de sorts de niveau 5. Une créature incapable d'utiliser un manuel de golems et qui tente de le lire subit 6d6 dégâts psychiques.`,
        `Pour créer un golem d'argile, vous devrez consacrer ${manual.time} jours à la création, en travaillant sans interruption avec le manuel fourni et en ne vous reposant pas plus de 8 heures par jour. Vous devrez également débourser ${manual.cost} pièces d'or pour l'achat des matériaux.`,
        "Une fois le golem créé, le livre est consumé par des flammes occultes. Le golem s'anime lorsque les cendres du manuel sont répandues sur lui. Il est alors sous votre contrôle, comprend et obéit à vos ordres.",
      ],
    ),
    name: manual.name,
  })),
  {
    ...base(
      [
        "When this 4-foot-tall mirror is viewed indirectly, its surface shows faint images of creatures. The mirror weighs 50 pounds, and it has AC 11, 10 hit points, and vulnerability to bludgeoning damage. It shatters and is destroyed when reduced to 0 hit points.",
        "If the mirror is hanging on a vertical surface and you are within 5 feet of it, you can use an action to speak its command word and activate it. It remains activated until you use an action to speak the command word again.",
        "Any creature other than you that sees its reflection in the activated mirror while within 30 feet of it must succeed on a DC 15 Charisma saving throw or be trapped, along with anything it is wearing or carrying, in one of the mirror's twelve extradimensional cells. This saving throw is made with advantage if the creature knows the mirror's nature, and constructs succeed on the saving throw automatically.",
        "An extradimensional cell is an infinite expanse filled with thick fog that reduces visibility to 10 feet. Creatures trapped in the mirror's cells don't age, and they don't need to eat, drink, or sleep. A creature trapped within a cell can escape using magic that permits planar travel. Otherwise, the creature is confined to the cell until freed.",
        "If the mirror traps a creature but its twelve extradimensional cells are already occupied, the mirror frees one trapped creature at random to accommodate the new prisoner. A freed creature appears in an unoccupied space within sight of the mirror but facing away from it. If the mirror is shattered, all creatures it contains are freed and appear in unoccupied spaces near it.",
        "In a similar way, you can use an action to speak a second command word and free one creature trapped in the mirror. The freed creature appears, along with its possessions, in the unoccupied space nearest to the mirror and facing away from it.",
      ],
      [
        "Ce miroir de 4 pieds de haut, vu indirectement, révèle à sa surface de faibles images de créatures. Le miroir pèse 50 livres, et il possède une CA de 11, 10 points de vie et une vulnérabilité aux dégâts contondants. Il se brise et est détruit lorsqu'il atteint 0 point de vie.",
        "Si le miroir est accroché à une surface verticale et que vous vous trouvez à moins de 5 pieds de celui-ci, vous pouvez utiliser une action pour prononcer son mot de commande et l'activer. Il reste activé jusqu'à ce que vous prononciez à nouveau le mot de commande.",
        "Toute créature autre que vous qui aperçoit son reflet dans le miroir activé à moins de  de 30 pieds celui-ci doit réussir un jet de sauvegarde de Charisme DC 15 sous peine d'être piégée, avec tout ce qu'elle porte ou transporte, dans l'une des douze cellules extradimensionnelles du miroir. Ce jet de sauvegarde est effectué avec avantage si la créature connaît la nature du miroir ; les créatures artificielles réussissent automatiquement leur jet de sauvegarde.",
        "Une cellule extradimensionnelle est une étendue infinie remplie d'un épais brouillard qui réduit la visibilité à 10 pieds. Les créatures prisonnières des cellules du miroir ne vieillissent pas et n'ont besoin ni de manger, ni de boire, ni de dormir. Une créature emprisonnée peut s'échapper grâce à une magie permettant le voyage interplanaire. Autrement, elle reste confinée dans la cellule jusqu'à sa libération.",
        "Si le miroir emprisonne une créature mais que ses douze cellules extradimensionnelles sont déjà occupées, il libère une créature au hasard pour accueillir le nouveau prisonnier. La créature libérée apparaît dans un espace libre visible par le miroir, mais lui tournant le dos. Si le miroir se brise, toutes les créatures qu'il contenait sont libérées et apparaissent dans des espaces libres à proximité.",
        "À moins de 5 pieds du miroir, vous pouvez utiliser une action pour prononcer le nom d'une créature qui y est emprisonnée ou nommer une cellule par son numéro. La créature nommée ou contenue dans la cellule nommée apparaît alors sous forme d'image sur la surface du miroir. Vous pouvez ensuite communiquer normalement avec elle.",
        "De la même manière, vous pouvez utiliser une action pour prononcer un second mot de commande et libérer une créature prisonnière du miroir. La créature libérée apparaît, avec ses possessions, dans l'espace libre le plus proche du miroir et lui tournant le dos.",
      ],
    ),
    name: EquipmentName.MIRROR_OF_LIFE_TRAPPING,
    weight: 50,
  },
  {
    ...base(
      [
        "Typically found in 1d4 pots inside a fine wooden box with a brush (weighing 1 pound in total), these pigments allow you to create three-dimensional objects by painting them in two dimensions. The paint flows from the brush to form the desired object as you concentrate on its image.",
        "Each pot of paint is sufficient to cover 1,000 square feet of a surface, which lets you create inanimate objects or terrain features--such as a door, a pit, flowers, trees, cells, rooms, or weapons-- that are up to 10,000 cubic feet. It takes 10 minutes to cover 100 square feet.",
        "When you complete the painting, the object or terrain feature depicted becomes a real, nonmagical object. Thus, painting a door on a wall creates an actual door that can be opened to whatever is beyond. Painting a pit on a floor creates a real pit, and its depth counts against the total area of objects you create.",
        "Nothing created by the pigments can have a value greater than 25GP. If you paint an object of greater value (such as a diamond or a pile of gold), the object looks authentic, but close inspection reveals it is made from paste, bone, or some other worthless material.",
        "If you paint a form of energy such as fire or lightning, the energy appears but dissipates as soon as you complete the painting, doing no harm to anything.",
      ],
      [
        "Généralement conditionnés en pots de 1d4 dans une jolie boîte en bois avec un pinceau (pesant au total 1 livre), ces pigments permettent de créer des objets tridimensionnels en les peignant en deux dimensions. La peinture s'écoule du pinceau pour former l'objet désiré, au fur et à mesure que l'on se concentre sur son image.",
        "Chaque pot de peinture suffit pour couvrir 1 000 pieds carrés de surface, ce qui vous permet de créer des objets inanimés ou des éléments de terrain — tels qu’une porte, une fosse, des fleurs, des arbres, des cellules, des pièces ou des armes — jusqu’à 10 000 pieds cubes. Il faut 10 minutes pour couvrir 100 pieds carrés.",
        "Une fois votre tableau terminé, l'objet ou l'élément du terrain représenté devient un objet réel, sans magie. Ainsi, peindre une porte sur un mur crée une véritable porte que l'on peut ouvrir sur ce qui se trouve derrière. Peindre un trou sur un sol crée un véritable trou, et sa profondeur est prise en compte dans la surface totale des objets que vous avez créés.",
        "Rien de ce qui est créé par les pigments ne peut avoir une valeur supérieure à 25PO. Si vous peignez un objet de grande valeur (comme un diamant ou un tas d'or), l'objet paraît authentique, mais un examen attentif révèle qu'il est fait de pâte, d'os ou d'un autre matériau sans valeur.",
        "Si vous peignez une forme d'énergie comme le feu ou la foudre, l'énergie apparaît mais se dissipe dès que vous avez terminé le tableau, sans rien endommager.",
      ],
    ),
    name: EquipmentName.NOLZURS_MARVELOUS_PIGMENTS,
    weight: 1,
  },
  {
    ...base(
      [
        "This robe has 3 charges, and it regains 1d3 expended charges daily at dawn. While you wear it, you can use an action and expend 1 charge to cause the garment to display a shifting pattern of dazzling hues until the end of your next turn. During this time, the robe sheds bright light in a 30-foot radius and dim light for an additional 30 feet. Creatures that can see you have disadvantage on attack rolls against you. In addition, any creature in the bright light that can see you when the robe's power is activated must succeed on a DC 15 Wisdom saving throw or become stunned until the effect ends.",
      ],
      [
        "Cette robe possède 3 charges et récupère 1d3 charges dépensées chaque jour à l'aube. Lorsque vous la portez, vous pouvez utiliser une action et dépenser 1 charge pour que le vêtement affiche un motif changeant de teintes éblouissantes jusqu'à la fin de votre prochain tour. Pendant ce temps, la robe émet une lumière vive dans un rayon de 30 pieds et une lumière tamisée dans un rayon supplémentaire de 30 pieds. Les créatures qui peuvent vous voir ont un désavantage aux jets d'attaque contre vous. De plus, toute créature se trouvant dans la lumière vive et pouvant vous voir lorsque le pouvoir de la robe est activé doit réussir un jet de sauvegarde de Sagesse DC 15 sous peine d'être étourdie jusqu'à la fin de l'effet.",
      ],
      true,
    ),
    name: EquipmentName.ROBE_OF_SCINTILLATING_COLORS,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      [
        "This black or dark blue robe is embroidered with small white or silver stars. You gain a +1 bonus to saving throws while you wear it.",
        "Six stars, located on the robe's upper front portion, are particularly large. While wearing this robe, you can use an action to pull off one of the stars and use it to cast magic missile as a 5th-level spell. Daily at dusk, 1d6 removed stars reappear on the robe.",
        "While you wear the robe, you can use an action to enter the Astral Plane along with everything you are wearing and carrying. You remain there until you use an action to return to the plane you were on. You reappear in the last space you occupied, or if that space is occupied, the nearest unoccupied space.",
      ],
      [
        "Cette robe noire ou bleu foncé est brodée de petites étoiles blanches ou argentées. Vous bénéficiez d'un bonus de +1 aux jets de sauvegarde lorsque vous la portez.",
        "Six étoiles, situées sur le devant de la robe, sont particulièrement grandes. Lorsque vous portez cette robe, vous pouvez utiliser une action pour arracher l'une des étoiles et l'utiliser pour lancer le sort projectile magique de niveau 5. Chaque jour au crépuscule, 1d6 étoiles retirées réapparaissent sur la robe.",
        "Tant que vous portez la robe, vous pouvez utiliser une action pour entrer dans le plan astral, emportant avec vous tout ce que vous portez et transportez. Vous y restez jusqu'à ce que vous utilisiez une action pour retourner sur le plan où vous vous trouviez. Vous réapparaissez dans le dernier espace occupé, ou si cet espace est occupé, dans l'espace libre le plus proche.",
      ],
      true,
    ),
    name: EquipmentName.ROBE_OF_STARS,
    savingThrowBonus: 1,
    spells: [{ name: SpellName.MAGIC_MISSILE, cost: 1, targetLevel: 5 }],
    uses: {
      amount: 6,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6),
    },
  },
];
