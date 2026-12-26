import Equipment, {
  meetsSpellCastingAtunementCondition,
} from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { WeaponGroupName } from "~dtos/enums/equipment/weapon-classification";
import { SkillName } from "~dtos/enums/skill-name";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SpeedType } from "~dtos/enums/speed-type";
import { rechargeChargesBasedOnDiceRoll } from "~dtos/utils/commonUtils";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import { meetsClassAtunementCondition } from "~dtos/utils/equipmentBuilderUtils";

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
  rarity: Rarity.UNCOMMON,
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

export const UNCOMMON_ITEMS: Equipment[] = [
  {
    ...base(
      [
        "This ceramic jug appears to be able to hold a gallon of liquid and weighs 12 pounds whether full or empty. Sloshing sounds can be heard from within the jug when it is shaken, even if the jug is empty.",
        "You can use an action and name one liquid from the table below to cause the jug to produce the chosen liquid. Afterward, you can uncork the jug as an action and pour that liquid out, up to 2 gallons per minute. The maximum amount of liquid the jug can produce depends on the liquid you named.",
        "Once the jug starts producing a liquid, it can't produce a different one, or more of one that has reached its maximum, until the next dawn.",
        createDescriptionTable(
          ["Liquid", "Max Amount", "Liquid", "Max Amount"],
          [
            ["Acid", "8 ounces", "Oil", "1 quart"],
            ["Basic Poison", "1/2 ounce", "Vinegar", "2 gallons"],
            ["Beer", "4 gallons", "Water, fresh", "8 gallons"],
            ["Honey", "1 gallon", "Water, salt", "12 gallons"],
            ["Mayonnaise", "2 gallons", "Wine", "1 gallon"],
          ],
        ),
      ],
      [
        "Cette cruche en céramique semble pouvoir contenir un gallon de liquide et pèse 12 livres, qu'elle soit pleine ou vide. On entend un bruit de clapotis à l'intérieur lorsqu'on la secoue, même si elle est vide.",
        "Vous pouvez utiliser une action et nommer un liquide du tableau ci-dessous pour que la carafe produise le liquide choisi. Ensuite, vous pouvez déboucher la carafe d'un simple geste et verser le liquide, jusqu'à 2 gallons par minute. La quantité maximale de liquide que la carafe peut produire dépend du liquide que vous avez nommé.",
        "Une fois que la cruche commence à produire un liquide, elle ne peut pas en produire un autre, ni davantage d'un liquide ayant atteint son niveau maximal, avant l'aube suivante.",
        createDescriptionTable(
          ["Liquide", "Quantité max.", "Liquide", "Quantité max."],
          [
            ["Acide", "8 onces", "Hle", "1 quart"],
            ["Poison", "1/2 once", "Vinaigre", "2 gallons"],
            ["Bière", "4 gallons", "Eau douce", "8 gallons"],
            ["Miel", "1 gallon", "Eau salée", "12 gallons"],
            ["Mayonnaise", "2 gallons", "Vin", "1 gallon"],
          ],
        ),
      ],
    ),
    name: EquipmentName.ALCHEMY_JUG,
  },
  {
    ...base(
      [
        "While wearing this amulet, you can’t be targeted by Divination spells or perceived through magical scrying sensors unless you allow it.",
      ],
      [
        "Lorsque vous portez cette amulette, vous ne pouvez pas être la cible de sorts de divination ni être perçu par des capteurs de divination magique, sauf si vous le permettez.",
      ],
      true,
    ),
    name: EquipmentName.AMULET_OF_PROOF_AGAINST_DETECTION_AND_LOCATION,
  },
  {
    ...base(
      [
        "This bag has an interior space considerably larger than its outside dimensions, roughly 2 feet in diameter at the mouth and 4 feet deep. The bag can hold up to 500 pounds, not exceeding a volume of 64 cubic feet. The bag weighs 15 pounds, regardless of its contents. Retrieving an item from the bag requires an action.",
        "If the bag is overloaded, pierced, or torn, it ruptures and is destroyed, and its contents are scattered in the Astral Plane. If the bag is turned inside out, its contents spill forth, unharmed, but the bag must be put right before it can be used again. Breathing creatures inside the bag can survive up to a number of minutes equal to 10 divided by the number of creatures (minimum 1 minute), after which time they begin to suffocate.",
        "Placing a bag of holding inside an extradimensional space created by a handy haversack, portable hole, or similar item instantly destroys both items and opens a gate to the Astral Plane. The gate originates where the one item was placed inside the other. Any creature within 10 feet of the gate is sucked through it to a random location on the Astral Plane. The gate then closes. The gate is one-way only and can’t be reopened.",
      ],
      [
        "Ce sac possède un volume intérieur nettement supérieur à ses dimensions extérieures: environ 2 pieds de diamètre à l'ouverture et 4 pieds de profondeur. Le sac peut contenir jusqu'à 500 livres, sans dépasser un volume de 64 pieds cubes. Le sac pèse 15 livres, quel que soit son contenu. Récupérer un objet à l’intérieur du sac nécessite une action.",
        "Si le sac est surchargé, percé ou déchiré, il se rompt et est détruit, et son contenu se disperse dans le plan astral. Si le sac est retourné, son contenu se répand intact, mais il faut le remettre à l'endroit avant de pouvoir l'utiliser à nouveau. Les créatures qui respirent à l'intérieur du sac peuvent survivre pendant un nombre de minutes égal à 10 divisé par leur nombre (minimum 1 minute), après quoi elles commencent à suffoquer.",
        "Placer un sac sans fond dans un espace extradimensionnel créé par un havresac pratique, un trou portable ou un objet similaire détruit instantanément les deux objets et ouvre un portail vers le plan astral. Le portail prend naissance à l'endroit où un objet a été placé dans l'autre. Toute créature se trouvant à moins de 10 pieds du portail est aspirée à travers celui-ci vers un lieu aléatoire du plan astral. Le portail se referme ensuite. Il est à sens unique et ne peut être rouvert.",
      ],
    ),
    name: EquipmentName.BAG_OF_HOLDING,
    isContainer: true,
    capacity: 500,
  },
  ...[
    {
      name: EquipmentName.GRAY_BAG_OF_TRICKS,
      tableEn: createDescriptionTable(
        ["d8", "Creature"],
        [
          [1, "Weasel"],
          [2, "Giant rat"],
          [3, "Badger"],
          [4, "Boar"],
          [5, "Panther"],
          [6, "Giant badger"],
          [7, "Dire wolf"],
          [8, "Giant elk"],
        ],
      ),
      tableFr: createDescriptionTable(
        ["d8", "Créature"],
        [
          [1, "Belette"],
          [2, "Rat géant"],
          [3, "Blaireau"],
          [4, "Sanglier"],
          [5, "Panthère"],
          [6, "Blaireau géant"],
          [7, "Loup sanguinaire"],
          [8, "Élan géant"],
        ],
      ),
    },
    {
      name: EquipmentName.RUST_BAG_OF_TRICKS,
      tableEn: createDescriptionTable(
        ["d8", "Creature"],
        [
          [1, "Rat"],
          [2, "Owl"],
          [3, "Mastiff"],
          [4, "Goat"],
          [5, "Giant goat"],
          [6, "Giant boar"],
          [7, "Lion"],
          [8, "Brown bear"],
        ],
      ),
      tableFr: createDescriptionTable(
        ["d8", "Créature"],
        [
          [1, "Rat"],
          [2, "Chouette"],
          [3, "Mastiff"],
          [4, "Chèvre"],
          [5, "Chèvre géante"],
          [6, "Sanglier géant"],
          [7, "Lion"],
          [8, "Ours brun"],
        ],
      ),
    },
    {
      name: EquipmentName.TAN_BAG_OF_TRICKS,
      tableEn: createDescriptionTable(
        ["d8", "Creature"],
        [
          [1, "Jackal"],
          [2, "Ape"],
          [3, "Baboon"],
          [4, "Axe beak"],
          [5, "Black bear"],
          [6, "Giant weasel"],
          [7, "Giant hyena"],
          [8, "Tiger"],
        ],
      ),
      tableFr: createDescriptionTable(
        ["d8", "Créature"],
        [
          [1, "Chacal"],
          [2, "Gand singe"],
          [3, "Babouin"],
          [4, "Bec de hache"],
          [5, "Ours noir"],
          [6, "Belette géante"],
          [7, "Hyène géante"],
          [8, "Tigre"],
        ],
      ),
    },
  ].map((bag) => ({
    ...base(
      [
        "This ordinary bag, made from gray, rust, or tan cloth, appears empty. Reaching inside the bag, however, reveals the presence of a small, fuzzy object. The bag weighs 1/2 pound.",
        "You can use an action to pull the fuzzy object from the bag and throw it up to 20 feet. When the object lands, it transforms into a creature you determine by rolling a d8 and consulting the table that corresponds to the bag's color. See the Monsters Listing for the creature's statistics. The creature vanishes at the next dawn or when it is reduced to 0 hit points.",
        "The creature is friendly to you and your companions, and it acts on your turn. You can use a bonus action to command how the creature moves and what action it takes on its next turn, or to give it general orders, such as to attack your enemies. In the absence of such orders, the creature acts in a fashion appropriate to its nature.",
        "Once three fuzzy objects have been pulled from the bag, the bag can't be used again until the next dawn.",
        bag.tableEn,
      ],
      [
        "Ce sac ordinaire, en tissu gris, rouille ou beige, paraît vide. Pourtant, en y plongeant la main, on découvre un petit objet duveteux. Le sac pèse 1/2 livre.",
        "Vous pouvez utiliser une action pour sortir l'objet duveteux du sac et le lancer jusqu'à 20 pieds. À l'atterrissage, l'objet se transforme en une créature que vous déterminez en lançant un d8 et en consultant la table correspondant à la couleur du sac. Consultez la liste des monstres pour connaître les caractéristiques de la créature. La créature disparaît à l'aube suivante ou lorsqu'il ne lui reste plus aucun point de vie.",
        "La créature est amicale envers vous et vos compagnons, et elle agit pendant votre tour. Vous pouvez utiliser une action bonus pour lui commander ses déplacements et l'action qu'elle effectuera à son prochain tour, ou pour lui donner des ordres généraux, comme attaquer vos ennemis. En l'absence de tels ordres, la créature agit conformément à sa nature.",
        "Une fois que trois objets duveteux ont été retirés du sac, celui-ci ne peut plus être utilisé avant l'aube suivante.",
        bag.tableFr,
      ],
    ),
    name: bag.name,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: "all" as const,
    },
  })),
  {
    ...base(
      [
        "While you wear these boots, your steps make no sound, regardless of the surface you are moving across. You also have advantage on Dexterity (Stealth) checks.",
      ],
      [
        "Lorsque vous portez ces bottes, vos pas sont silencieux, quelle que soit la surface sur laquelle vous vous déplacez. Vous bénéficiez également d'un avantage aux jets de Dextérité (Discrétion).",
      ],
    ),
    name: EquipmentName.BOOTS_OF_ELVENKIND,
    skillAdvantage: [
      { name: SkillName.STEALTH, en: "sound only", fr: "uniquement le son" },
    ],
  },
  {
    ...base(
      [
        "While you wear these boots, your walking speed becomes 30 feet, unless your walking speed is higher, and your speed isn't reduced if you are encumbered or wearing heavy armor. In addition, you can jump three times the normal distance, though you can't jump farther than your remaining movement would allow.",
      ],
      [
        "Lorsque vous portez ces bottes, votre vitesse de déplacement passe à 30 pieds, sauf si votre vitesse de déplacement est supérieure, et votre vitesse n'est pas réduite si vous êtes encombré ou si vous portez une armure lourde. De plus, vous pouvez sauter trois fois plus loin que la normale, sans toutefois dépasser la distance de déplacement restante.",
      ],
      true,
    ),
    name: EquipmentName.BOOTS_OF_STRIDING_AND_SPRINGING,
    minWalkSpeed: 30,
  },
  {
    ...base(
      [
        "These furred boots are snug and feel warm. While wearing them, you gain the following benefits.",
        "<strong>Cold Resistance.</strong> You have Resistance to Cold damage and can tolerate temperatures of 0 degrees Fahrenheit or lower without any additional protection.",
        "<strong>Winter Strider.</strong> You ignore Difficult Terrain created by ice or snow.",
      ],
      [
        "Ces bottes fourrées sont confortables et chaudes. En les portant, vous bénéficiez des avantages suivants.",
        "<strong>Résistance au froid.</strong> Vous bénéficiez d'une résistance aux dommages causés par le froid et pouvez supporter des températures de 0 degré Fahrenheit ou moins sans protection supplémentaire.",
        "<strong>Marche hivernale.</strong> Vous ignorez les terrains difficiles créés par la glace ou la neige.",
      ],
      true,
    ),
    name: EquipmentName.BOOTS_OF_THE_WINTERLANDS,
    damageResistance: [{ type: DamageType.COLD }],
  },
  {
    ...base(
      [
        "While wearing these bracers, you have proficiency with the Longbow and Shortbow, and you gain a +2 bonus to damage rolls made with such weapons.",
      ],
      [
        "Lorsque vous portez ces brassards, vous maîtrisez l'arc long et l'arc court, et vous obtenez un bonus de +2 aux jets de dégâts effectués avec ces armes.",
      ],
      true,
    ),
    name: EquipmentName.BRACERS_OF_ARCHERY,
    weaponProficiencies: [WeaponGroupName.LONGBOW, WeaponGroupName.SHORTBOW],
    weaponDamageBonus: {
      weapons: [WeaponGroupName.LONGBOW, WeaponGroupName.SHORTBOW],
      bonus: 2,
    },
  },
  {
    ...base(
      [
        "While wearing this brooch, you have Resistance to Force damage, and you have Immunity to damage from the Magic Missile spell.",
      ],
      [
        "Lorsque vous portez cette broche, vous bénéficiez d'une résistance aux dégâts de force et d'une immunité aux dégâts du sort Projectile magique.",
      ],
      true,
    ),
    name: EquipmentName.BROOCH_OF_SHIELDING,
    damageResistance: [{ type: DamageType.FORCE }],
  },
  {
    ...base(
      [
        "This wooden broom, which weighs 3 pounds, functions like a mundane broom until you stand astride it and speak its command word. It then hovers beneath you and can be ridden in the air. It has a flying speed of 50 feet. It can carry up to 400 pounds, but its flying speed becomes 30 feet while carrying over 200 pounds. The broom stops hovering when you land.",
        "You can send the broom to travel alone to a destination within 1 mile of you if you speak the command word, name the location, and are familiar with that place. The broom comes back to you when you speak another command word, provided that the broom is still within 1 mile of you.",
      ],
      [
        "Ce balai en bois, qui pèse 3 livres, fonctionne comme un balai ordinaire jusqu'à ce que vous vous teniez à califourchon dessus et prononciez son mot de commande. Il se met alors à léviter sous vous et vous pouvez vous en servir pour voler. Sa vitesse de vol est de 50 pieds. Il peut transporter jusqu'à 400 livres, mais sa vitesse de vol est réduite à 30 pieds lorsqu'il transporte plus de 90 kg. Le balai cesse de léviter lorsque vous atterrissez.",
        "Vous pouvez envoyer le balai se déplacer seul vers une destination située à moins de 1 mile de vous si vous prononcez le mot de commande, nommez le lieu et connaissez cet endroit. Le balai revient vers vous lorsque vous prononcez un autre mot de commande, à condition qu'il se trouve toujours à moins de 1,6 km de vous.",
      ],
    ),
    name: EquipmentName.BROOM_OF_FLYING,
    weight: 3,
  },
  {
    ...base(
      [
        "While wearing this cap underwater, you can speak its command word as an action to create a bubble of air around your head. It allows you to breathe normally underwater. This bubble stays with you until you speak the command word again, the cap is removed, or you are no longer underwater. ",
      ],
      [
        "Sous l'eau, en portant ce bonnet, vous pouvez prononcer son mot de commande pour créer une bulle d'air autour de votre tête. Cela vous permet de respirer normalement sous l'eau. Cette bulle reste en place jusqu'à ce que vous prononciez à nouveau le mot de commande, que vous retiriez le bonnet ou que vous sortiez de l'eau.",
      ],
    ),
    name: EquipmentName.CAP_OF_WATER_BREATHING,
  },
  {
    ...base(
      [
        "While wearing this circlet, you can cast Scorching Ray with it (+5 to hit). The circlet can’t cast this spell again until the next dawn.",
      ],
      [
        "En portant ce diadème, vous pouvez lancer Rayon ardent (+5 au jet d'attaque). Le diadème ne peut pas relancer ce sort avant l'aube suivante.",
      ],
    ),
    name: EquipmentName.CIRCLET_OF_BLASTING,
    spells: [{ name: SpellName.SCORCHING_RAY, cost: 1, toHitBonus: 5 }],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      [
        "While you wear this cloak with its hood up, Wisdom (Perception) checks made to see you have disadvantage, and you have advantage on Dexterity (Stealth) checks made to hide, as the cloak's color shifts to camouflage you. Pulling the hood up or down requires an action.",
      ],
      [
        "Lorsque vous portez cette cape à capuche relevée, les jets de Sagesse (Perception) effectués pour vous voir sont désavantagés, et vous bénéficiez d'un avantage aux jets de Dextérité (Discrétion) effectués pour vous cacher, car la couleur de la cape change pour vous camoufler. Relever ou abaisser la capuche nécessite une action.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_ELVENKIND,
    skillAdvantage: [
      {
        name: SkillName.STEALTH,
        en: "while the hood is up, checks made to Hide",
        fr: "tant que la capuche est relevée, les jets de Discrétion pour se cacher",
      },
    ],
  },
  {
    ...base(
      [
        "You gain a +1 bonus to Armor Class and saving throws while you wear this cloak.",
      ],
      [
        "You gain a +1 bonus to Armor Class and saving throws while you wear this cloak.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_PROTECTION,
    armorClassBonus: 1,
    savingThrowBonus: 1,
  },
  {
    ...base(
      [
        "While wearing this cloak with its hood up, you can breathe underwater, and you have a swimming speed of 60 feet. Pulling the hood up or down requires an action.",
      ],
      [
        "Lorsque vous portez cette cape avec sa capuche relevée, vous pouvez respirer sous l'eau et vous avez une vitesse de nage de 60 pieds. Relever ou abaisser la capuche nécessite une action.",
      ],
    ),
    name: EquipmentName.CLOAK_OF_THE_MANTA_RAY,
    grantsSpeedType: { speed: 60, type: SpeedType.SWIMMING },
  },
  {
    ...base(
      [
        "This stoppered flask sloshes when shaken, as if it contains water. The decanter weighs 2 pounds.",
        "You can use an action to remove the stopper and speak one of three command words, whereupon an amount of fresh water or salt water (your choice) pours out of the flask. The water stops pouring out at the start of your next turn. Choose from the following options:",
        createUnorderedListDescription([
          `"Stream" produces 1 gallon of water.`,
          `"Fountain" produces 5 gallons of water.`,
          `"Geyser" produces 30 gallons of water that gushes forth in a geyser 30 feet long and 1 foot wide. As a bonus action while holding the decanter, you can aim the geyser at a creature you can see within 30 feet of you. The target must succeed on a DC 13 Strength saving throw or take 1d4 bludgeoning damage and fall prone. Instead of a creature, you can target an object that isn't being worn or carried and that weighs no more than 200 pounds. The object is either knocked over or pushed up to 15 feet away from you.`,
        ]),
      ],
      [
        "Ce flacon bouché clapotis lorsqu'on l'agite, comme s'il contenait de l'eau. La carafe pèse 2 livres.",
        "Vous pouvez utiliser une action pour retirer le bouchon et prononcer l'un des trois mots de commande. De l'eau douce ou de l'eau salée (à votre choix) s'écoulera alors de la fiole. L'écoulement s'arrêtera au début de votre prochain tour. Choisissez parmi les options suivantes:",
        createUnorderedListDescription([
          "« Courant » produit 1 gallon d'eau.",
          "« Fontaine » produit 5 gallons d'eau.",
          "« Geyser » produit 30 gallons d'eau jaillissant en un geyser de 30 pieds de long et 1 pied de large. Comme action bonus, en tenant la carafe, vous pouvez diriger le geyser vers une créature visible à 30 pieds ou moins. La cible doit réussir un jet de sauvegarde de Force DC 13 ou subir 1d4 dégâts contondants et tomber à terre. Vous pouvez également cibler un objet non porté et ne pesant pas plus de 90 kg. L'objet est alors renversé ou repoussé jusqu'à 15 pieds de vous.",
        ]),
      ],
    ),
    name: EquipmentName.DECANTER_OF_ENDLESS_WATER,
    weight: 2,
  },
  {
    ...base(
      [
        "This box contains a set of parchment cards. A full deck has 34 cards. A deck found as treasure is usually missing 1d20 - 1 cards.",
        "The magic of the deck functions only if cards are drawn at random (you can use an altered deck of playing cards to simulate the deck). You can use an action to draw a card at random from the deck and throw it to the ground at a point within 30 feet of you.",
        "An illusion of one or more creatures forms over the thrown card and remains until dispelled. An illusory creature appears real, of the appropriate size, and behaves as if it were a real creature except that it can do no harm. While you are within 120 feet of the illusory creature and can see it, you can use an action to move it magically anywhere within 30 feet of its card. Any physical interaction with the illusory creature reveals it to be an illusion, because objects pass through it. Someone who uses an action to visually inspect the creature identifies it as illusory with a successful DC 15 Intelligence (Investigation) check. The creature then appears translucent.",
        "The illusion lasts until its card is moved or the illusion is dispelled. When the illusion ends, the image on its card disappears, and that card can't be used again.",
        createDescriptionTable(
          ["Playing Card", "Illusion"],
          [
            ["Ace of hearts", "Red dragon"],
            ["King of hearts", "Knight and four guards"],
            ["Queen of hearts", "Succubus or incubus"],
            ["Jack of hearts", "Druid"],
            ["Ten of hearts", "Cloud giant"],
            ["Nine of hearts", "Ettin"],
            ["Eight of hearts", "Bugbear"],
            ["Two of hearts", "Goblin"],
            ["Ace of diamonds", "Beholder"],
            ["King of diamonds", "Archmage and mage apprentice"],
            ["Queen of diamonds", "Night hag"],
            ["Jack of diamonds", "Assassin"],
            ["Ten of diamonds", "Fire giant"],
            ["Nine of diamonds", "Ogre mage"],
            ["Eight of diamonds", "Gnoll"],
            ["Two of diamonds", "Kobold"],
            ["Ace of spades", "Lich"],
            ["King of spades", "Priest and two acolytes"],
            ["Queen of spades", "Medusa"],
            ["Jack of spades", "Veteran"],
            ["Ten of spades", "Frost giant"],
            ["Nine of spades", "Troll"],
            ["Eight of spades", "Hobgoblin"],
            ["Two of spades", "Goblin"],
            ["Ace of clubs", "Iron golem"],
            ["King of clubs", "Bandit captain and three bandits"],
            ["Queen of clubs", "Erinyes"],
            ["Jack of clubs", "Berserker"],
            ["Ten of clubs", "Hill giant"],
            ["Nine of clubs", "Ogre"],
            ["Eight of clubs", "Orc"],
            ["Two of clubs", "Kobold"],
            ["Jokers (2)", "You (the deck's owner)"],
          ],
        ),
      ],
      [
        "Cette boîte contient un jeu de cartes en parchemin. Un jeu complet compte 34 cartes. Un jeu trouvé en guise de trésor est généralement incomplet (il manque généralement 1d20 - 1 cartes).",
        "La magie du jeu n'opère que si les cartes sont tirées au hasard (vous pouvez utiliser un jeu de cartes modifié pour simuler le tirage). Vous pouvez utiliser une action pour tirer une carte au hasard et la jeter au sol à un point situé à moins de 30 pieds de vous.",
        "Une illusion d'une ou plusieurs créatures se forme au-dessus de la carte lancée et persiste jusqu'à sa dissipation. La créature illusoire paraît réelle, de la taille appropriée, et se comporte comme telle, à l'exception de son incapacité à nuire. Tant que vous vous trouvez à moins de 120 pieds de la créature illusoire et que vous pouvez la voir, vous pouvez utiliser une action pour la déplacer magiquement n'importe où à moins de 30 pieds de sa carte. Toute interaction physique avec la créature illusoire révèle qu'il s'agit d'une illusion, car les objets la traversent. Une personne qui utilise une action pour examiner visuellement la créature l'identifie comme illusoire en réussissant un jet d'Intelligence (Investigation) DC 15. La créature apparaît alors translucide.",
        "L'illusion persiste jusqu'à ce que la carte soit déplacée ou qu'elle soit dissipée. Une fois l'illusion terminée, l'image sur la carte disparaît et cette dernière ne peut plus être utilisée.",
        createDescriptionTable(
          ["Carte `jouer", "Illusion"],
          [
            ["As de coeur", "Dragon rouge"],
            ["Roi de coeur", "Chevalier et quatre gardes"],
            ["Dame de coeur", "Succube ou incube"],
            ["Valet de coeur", "Druide"],
            ["Dix de coeur", "Géant des nuages"],
            ["Neuf de coeur", "Ettin"],
            ["Huit de coeur", "Gobelours"],
            ["Deux de coeur", "Gobelin"],
            ["As de carreau", "Tyrannœil"],
            ["Roi de carreau", "Archimage et apprenti-magicien"],
            ["Dame de carreau", "Guenaude noire"],
            ["Valet de carreau", "Assassin"],
            ["Dix de carreau", "Géant du feu"],
            ["Neuf de carreau", "Ogre mage"],
            ["Huit de carreau", "Gnoll"],
            ["Deux de carreau", "Kobold"],
            ["As de pique", "Liche"],
            ["Roi de pique", "Prêtre et deux acolytes"],
            ["Dame de pique", "Méduse"],
            ["Valet de pique", "Vétéran"],
            ["Dix de pique", "Géant du givre"],
            ["Neuf de pique", "Troll"],
            ["Huit de pique", "Hobgobelin"],
            ["Deux de pique", "Gobelin"],
            ["As de trèfle", "Golem de fer"],
            ["Roi de trèfle", "Capitaine-bandit et trois bandits"],
            ["Dame de trèfle", "Érinye"],
            ["Valet de trèfle", "Berserker"],
            ["Dix de trèfle", "Géant des collines"],
            ["Neuf de trèfle", "Ogre"],
            ["Huit de trèfle", "Orc"],
            ["Deux de trèfle", "Kobold"],
            ["Jokers (2)", "Vous (le propriétaire du jeu)"],
          ],
        ),
      ],
    ),
    name: EquipmentName.DECK_OF_ILLUSIONS,
  },
  {
    ...base(
      [
        "This small sphere of thick glass weighs 1 pound. If you are within 60 feet of it, you can speak its command word and cause it to emanate the Light or Daylight spell. Once used, the Daylight effect can't be used again until the next dawn.",
        "You can speak another command word as an action to make the illuminated globe rise into the air and float no more than 5 feet off the ground. The globe hovers in this way until you or another creature grasps it. If you move more than 60 feet from the hovering globe, it follows you until it is within 60 feet of you. It takes the shortest route to do so. If prevented from moving, the globe sinks gently to the ground and becomes inactive, and its light winks out.",
      ],
      [
        "Cette petite sphère en verre épais pèse 1 livre. Si vous vous trouvez à 60 pieds ou moins d’elle, vous pouvez prononcer son mot de commande pour qu’elle produise l’effet d’un sort de Lumière ou de Lumière du jour. Une fois l’effet de lumière du jour utilisé, vous devez attendre l’aube prochaine avant de pouvoir le réutiliser.",
        "Vous pouvez prononcer un autre mot de commande pour faire s'élever le globe lumineux dans les airs et le maintenir à une hauteur maximale de 5 pieds. Le globe reste ainsi en suspension jusqu'à ce que vous ou une autre créature le saisissiez. Si vous vous éloignez de plus de 60 pieds du globe, il vous suit jusqu'à ce qu'il se trouve à moins de 60 pieds de vous, en empruntant le chemin le plus court. Si vous l'empêchez de bouger, le globe retombe doucement au sol, s'éteint et sa lumière s'éteint également.",
      ],
    ),
    name: EquipmentName.DRIFTGLOBE,
    weight: 1,
    spells: [
      { name: SpellName.LIGHT, cost: 0 },
      { name: SpellName.DAYLIGHT, cost: 1 },
    ],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      [
        "Found in a small packet, this powder resembles very fine sand. There is enough of it for one use. When you use an action to throw the dust into the air, you and each creature and object within 10 feet of you become invisible for 2d4 minutes. The duration is the same for all subjects, and the dust is consumed when its magic takes effect. If a creature affected by the dust attacks or casts a spell, the invisibility ends for that creature.",
      ],
      [
        "Cette poudre, contenue dans un petit sachet, ressemble à du sable très fin. La quantité est suffisante pour une utilisation. Lorsque vous utilisez une action pour jeter la poussière en l'air, vous et chaque créature et objet à moins de 10 pieds de vous devenez invisibles pendant 2d4 minutes. La durée est identique pour tous, et la poudre est consommée dès que son effet magique se produit. Si une créature affectée par la poudre attaque ou lance un sort, son invisibilité prend fin.",
      ],
    ),
    name: EquipmentName.DUST_OF_DISAPPEARANCE,
  },
  {
    ...base(
      [
        "This small packet contains 1d6 + 4 pinches of dust. You can use an action to sprinkle a pinch of it over water. The dust turns a cube of water 15 feet on a side into one marble-sized pellet, which floats or rests near where the dust was sprinkled. The pellet's weight is negligible.",
        "Someone can use an action to smash the pellet against a hard surface, causing the pellet to shatter and release the water the dust absorbed. Doing so ends that pellet's magic.",
        "An elemental composed mostly of water that is exposed to a pinch of the dust must make a DC 13 Constitution saving throw, taking 10d6 necrotic damage on a failed save, or half as much damage on a successful one.",
      ],
      [
        "Ce petit sachet contient 1d6 + 4 pincées de poussière. Vous pouvez utiliser une action pour en saupoudrer une pincée sur de l'eau. La poussière transforme un cube d'eau de 15 pieds de côté en une petite bille de la taille d'une bille, qui flotte ou se dépose près de l'endroit où la poussière a été saupoudrée. Le poids de la bille est négligeable.",
        "On peut utiliser une action pour briser la pastille contre une surface dure, ce qui provoque la libération de l'eau absorbée par la poussière. Ce faisant, la pastille perd son pouvoir magique.",
        "Un élémentaire composé principalement d'eau qui est exposé à une pincée de poussière doit effectuer un jet de sauvegarde de Constitution DC 13, subissant 10d6 dégâts nécrotiques en cas d'échec, ou la moitié de ces dégâts en cas de réussite.",
      ],
    ),
    name: EquipmentName.DUST_OF_DRYNESS,
  },
  {
    ...base(
      [
        "Found in a small container, this powder resembles very fine sand. It appears to be Dust of disappearance, and an identify spell reveals it to be such. There is enough of it for one use.",
        "When you use an action to throw a handful of the dust into the air, you and each creature that needs to breathe within 30 feet of you must succeed on a DC 15 Constitution saving throw or become unable to breathe, while sneezing uncontrollably. A creature affected in this way is incapacitated and suffocating. As long as it is conscious, a creature can repeat the saving throw at the end of each of its turns, ending the effect on it on a success. The lesser restoration spell can also end the effect on a creature.",
      ],
      [
        "Cette poudre, contenue dans un petit récipient, ressemble à du sable très fin. Elle semble être une Poussière de disparition, et un sort d'identification le confirme. La quantité est suffisante pour une seule utilisation.",
        "Lorsque vous utilisez une action pour projeter une poignée de poussière en l'air, vous et chaque créature ayant besoin de respirer à moins de 30 pieds de vous devez réussir un jet de sauvegarde de Constitution DC 15 sous peine d'être incapable de respirer et d'éternuer de façon incontrôlable. Une créature ainsi affectée est incapable d'agir et suffoque. Tant qu'elle est consciente, une créature peut retenter le jet de sauvegarde à la fin de chacun de ses tours; en cas de réussite, l'effet prend fin. Le sort de restauration mineure peut également mettre fin à l'effet.",
      ],
    ),
    name: EquipmentName.DUST_OF_SNEEZING_AND_CHOCKING,
  },
  {
    ...base(
      [
        "This gem contains a mote of elemental energy. When you use an action to break the gem, an elemental is summoned as if you had cast the Conjure Elemental spell, and the gem's magic is lost. The type of gem determines the elemental summoned by the spell.",
        createDescriptionTable(
          ["Gem", "Summoned Elemental"],
          [
            ["Blue Sapphire", "Air Elemental"],
            ["Yellow Diamond", "Earth Elemental"],
            ["Red Corundum", "Fire Elemental"],
            ["Emerald", "Water Elemental"],
          ],
        ),
      ],
      [
        "Cette gemme renferme une particule d'énergie élémentaire. Si vous la brisez, un élémentaire est invoqué comme si vous aviez lancé le sort Invoquer un élémentaire, et la magie de la gemme disparaît. Le type de gemme détermine l'élémentaire invoqué.",
        createDescriptionTable(
          ["Gemme", "Élémentaire convoqué"],
          [
            ["Saphir bleu", "Élémentiare de l'air"],
            ["Diamant jaune", "Élémentiare de la terre"],
            ["Corindon rouge", "Élémentiare de feu"],
            ["Émeraude", "Élémentiare de l'eau"],
          ],
        ),
      ],
    ),
    name: EquipmentName.ELEMENTAL_GEM,
  },
  {
    ...base(
      [
        "Smoke leaks from the lead-stoppered mouth of this brass bottle, which weighs 1 pound. When you use an action to remove the stopper, a cloud of thick smoke pours out in a 60-foot radius from the bottle. The cloud's area is heavily obscured. Each minute the bottle remains open and within the cloud, the radius increases by 10 feet until it reaches its maximum radius of 120 feet.",
        "The cloud persists as long as the bottle is open. Closing the bottle requires you to speak its command word as an action. Once the bottle is closed, the cloud disperses after 10 minutes. A moderate wind (11 to 20 miles per hour) can also disperse the smoke after 1 minute, and a strong wind (21 or more miles per hour) can do so after 1 round.",
      ],
      [
        "De la fumée s'échappe du goulot en laiton de cette bouteille de 450 grammes, fermé par un bouchon de plomb. Lorsqu'on retire le bouchon, un épais nuage de fumée se répand dans un rayon de 60 pieds autour de la bouteille. La zone d'influence de ce nuage est fortement obscurcie. À chaque minute où la bouteille reste ouverte et à l'intérieur du nuage, le rayon augmente de 10 pieds jusqu'à atteindre son rayon maximal de 120 pieds.",
        "Le nuage persiste tant que la bouteille est ouverte. Pour la fermer, il faut prononcer le mot de commande. Une fois fermée, le nuage se dissipe au bout de 10 minutes. Un vent modéré (11 à 20 miles par heure) peut également disperser la fumée après 1 minute, et un vent fort (21 miles par heure ou plus) peut le faire après 1 tour.",
      ],
    ),
    name: EquipmentName.EVERSMOKING_BOTTLE,
  },
  {
    ...base(
      [
        "These crystal lenses fit over the eyes. They have 3 charges. While wearing them, you can expend 1 charge as an action to cast the Charm Person spell (save DC 13) on a humanoid within 30 feet of you, provided that you and the target can see each other. The lenses regain all expended charges daily at dawn.",
      ],
      [
        "Ces lentilles de cristal se placent sur les yeux. Elles possèdent 3 charges. Lorsque vous les portez, vous pouvez dépenser 1 charge comme action pour lancer le sort Charme-personne (jet de sauvegarde DC 13) sur un humanoïde situé à moins de 30 pieds, à condition que vous et la cible puissiez vous voir. Les lentilles récupèrent toutes leurs charges dépensées chaque jour à l'aube.",
      ],
      true,
    ),
    name: EquipmentName.EYES_OF_CHARMING,
    spells: [{ name: SpellName.CHARM_PERSON, cost: 1, dc: 13 }],
    uses: { amount: 3, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      [
        "These crystal lenses fit over the eyes. While wearing them, you can see much better than normal out to a range of 1 foot. You have advantage on Intelligence (Investigation) checks that rely on sight while searching an area or studying an object within that range.",
      ],
      [
        "Ces lentilles en cristal se placent sur les yeux. Grâce à elles, votre vision est nettement améliorée jusqu'à 1 pied. Vous bénéficiez d'un avantage aux jets d'Intelligence (Investigation) basés sur la vue lorsque vous explorez une zone ou examinez un objet dans cette zone.",
      ],
    ),
    name: EquipmentName.EYES_OF_MINUTE_SEEING,
    skillAdvantage: [
      {
        name: SkillName.INVESTIGATION,
        en: "while searching an area or studying an object within range",
        fr: "lorsque vous explorez une zone ou examinez un objet dans cette zone",
      },
    ],
  },
  {
    ...base(
      [
        "These crystal lenses fit over the eyes. While wearing them, you have advantage on Wisdom (Perception) checks that rely on sight. In conditions of clear visibility, you can make out details of even extremely distant creatures and objects as small as 2 feet across.",
      ],
      [
        "Ces lentilles de cristal se placent sur les yeux. Lorsque vous les portez, vous bénéficiez d'un avantage aux jets de Sagesse (Perception) basés sur la vue. Par temps clair, vous pouvez distinguer les détails des créatures et objets extrêmement éloignés, même s'ils ne mesurent que 2 pieds de large.",
      ],
      true,
    ),
    name: EquipmentName.EYES_OF_THE_EAGLE,
    skillAdvantage: [
      {
        name: SkillName.PERCEPTION,
        en: "checks that rely on sight",
        fr: "jets basés sur la vue",
      },
    ],
  },
  ...[
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_BRONZE_GRIFFON,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Bronze Griffon.</strong> This bronze statuette is of a griffon rampant. It can become a griffon for up to 6 hours. Once it has been used, it can't be used again until 5 days have passed.",
      ],
      descriptionFr: [
        "<strong>Griffon en bronze.</strong> Cette statuette en bronze représente un griffon rampant. Elle peut se transformer en griffon pendant 6 heures maximum. Après utilisation, elle ne peut être réutilisée qu'après 5 jours.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_EBONY_FLY,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Ebony Fly.</strong> This ebony statuette is carved in the likeness of a horsefly. It can become a giant fly for up to 12 hours and can be ridden as a mount. Once it has been used, it can’t be used again until 2 days have passed.",
      ],
      descriptionFr: [
        "<strong>Mouche d'ébène.</strong> Cette statuette en ébène est sculptée à l'image d'un taon. Elle peut se transformer en mouche géante pendant 12 heures et servir de monture. Après utilisation, il faut attendre deux jours avant de pouvoir l'utiliser à nouveau.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_GOLDEN_LIONS,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Golden Lions.</strong> These gold statuettes of lions are always created in pairs. You can use one figurine or both simultaneously. Each can become a lion for up to 1 hour. Once a lion has been used, it can't be used again until 7 days have passed.",
      ],
      descriptionFr: [
        "<strong>Lions d'or.</strong> Ces statuettes de lions en or sont toujours créées par paires. Vous pouvez utiliser une seule figurine ou les deux simultanément. Chaque figurine peut se transformer en lion pendant une heure maximum. Une fois utilisée, une figurine ne peut être réutilisée qu'après 7 jours.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_IVORY_GOAT,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Ivory Goats.</strong> These ivory statuettes of goats are always created in sets of three. Each goat looks unique and functions differently from the others. Their properties are as follows:",
        createUnorderedListDescription([
          "The goat of traveling can become a Large goat with the same statistics as a riding horse. It has 24 charges, and each hour or portion thereof it spends in beast form costs 1 charge. While it has charges, you can use it as often as you wish. When it runs out of charges, it reverts to a figurine and can't be used again until 7 days have passed, when it regains all its charges.",
          "The goat of travail becomes a giant goat for up to 3 hours. Once it has been used, it can't be used again until 30 days have passed.",
          "The goat of terror becomes a giant goat for up to 3 hours. The goat can't attack, but you can remove its horns and use them as weapons. One horn becomes a lance, +1, and the other becomes a longsword, +2. Removing a horn requires an action, and the weapons disappear and the horns return when the goat reverts to figurine form. In addition, the goat radiates a 30-foot-radius aura of terror while you are riding it. Any creature hostile to you that starts its turn in the aura must succeed on a DC 15 Wisdom saving throw or be frightened of the goat for 1 minute, or until the goat reverts to figurine form. The frightened creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. Once it successfully saves against the effect, a creature is immune to the goat's aura for the next 24 hours. Once the figurine has been used, it can't be used again until 15 days have passed.",
        ]),
      ],
      descriptionFr: [
        "<strong>Chèvres d’ivoire.</strong> Ces statuettes de chèvre en ivoire sont toujours créées par trois. Chaque chèvre est différente et fonctionne différemment des autres. Voici leurs propriétés :",
        createUnorderedListDescription([
          "La chèvre voyageuse peut se transformer en une chèvre de grande taille possédant les mêmes statistiques qu'un cheval de selle. Elle dispose de 24 charges, et chaque heure passée sous forme animale consomme 1 charge. Tant qu'elle a des charges, vous pouvez l'utiliser à volonté. Lorsqu'elle n'a plus de charges, elle redevient une figurine et ne peut être réutilisée qu'après 7 jours, le temps qu'elle récupère toutes ses charges.",
          "La chèvre des travaux se transforme en chèvre géante pendant trois heures maximum. Une fois utilisée, elle ne peut être réutilisée avant trente jours.",
          "La chèvre de la terreur se transforme en chèvre géante pendant 3 heures maximum. Elle ne peut pas attaquer, mais vous pouvez lui retirer ses cornes et les utiliser comme armes. Une corne devient une lance (+1) et l'autre une épée longue (+2). Retirer une corne nécessite une action. Les armes disparaissent et les cornes réapparaissent lorsque la chèvre reprend sa forme de figurine. De plus, la chèvre dégage une aura de terreur de 30 pieds de rayon tant que vous la chevauchez. Toute créature hostile qui commence son tour dans cette aura doit réussir un jet de sauvegarde de Sagesse DC 15 sous peine d'être effrayée par la chèvre pendant 1 minute, ou jusqu'à ce qu'elle reprenne sa forme de figurine. La créature effrayée peut retenter le jet de sauvegarde à la fin de chacun de ses tours; en cas de réussite, l'effet prend fin. Une fois le jet de sauvegarde réussi, la créature est immunisée contre l'aura de la chèvre pendant 24 heures. Après utilisation, la figurine ne peut être réutilisée avant 15 jours.",
        ]),
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_MARBLE_ELEPHANT,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Marble Elephant.</strong> This marble statuette is about 4 inches high and long. It can become an elephant for up to 24 hours. Once it has been used, it can't be used again until 7 days have passed.",
      ],
      descriptionFr: [
        "<strong>Éléphant de marbre.</strong> Cette statuette en marbre mesure environ 4 pouces de haut et de long. Elle peut se transformer en éléphant pendant 24 heures maximum. Après utilisation, elle ne peut être réutilisée qu'après 7 jours.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_OBSIDIAN_STEED,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "<strong>Obsidian Steed.</strong> This polished obsidian horse can become a Nightmare for up to 24 hours. The Nightmare fights only to defend itself. Once it has been used, it can't be used again until 5 days have passed.",
        "If you have a good alignment, the figurine has a 10 percent chance each time you use it to ignore your orders, including a command to revert to figurine form. If you mount the nightmare while it is ignoring your orders, you and the nightmare are instantly transported to a random location on the plane of Hades, where the nightmare reverts to figurine form.",
      ],
      descriptionFr: [
        "<strong>Destrier d'obsidienne.</strong> Ce cheval d’obsidienne lustré peut prendre la forme d’un destrier noir pendant une durée maximale de 24 heures. Le destrier noir combat uniquement pour se défendre. Une fois utilisé, vous devez attendre que 5 jours se soient écoulés avant de pouvoir le réutiliser.",
        "Si vous êtes d’alignement bon, il y a 10% de chances, lors de chaque utilisation, que le destrier n’obéisse pas à vos ordres, y compris lorsque vous prononcez le mot de commande pour qu’il reprenne sa forme de figurine. Si vous chevauchez le destrier noir alors qu’il ignore vos ordres, vous et lui êtes instantanément transportés vers un endroit aléatoire sur le plan d’Hadès, suite à quoi le destrier noir redevient une figurine.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_ONYX_DOG,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Onyx Dog.</strong> This onyx statuette of a dog can become a mastiff for up to 6 hours. The mastiff has an Intelligence of 8 and can speak Common. It also has darkvision out to a range of 60 feet and can see invisible creatures and objects within that range. Once it has been used, it can't be used again until 7 days have passed.",
      ],
      descriptionFr: [
        "<strong>Chien d'onyx.</strong> Cette statuette de chien en onyx peut se transformer en mastiff pendant 6 heures maximum. Le mastiff possède une intelligence de 8 et parle le commun. Il bénéficie également d'une vision nocturne jusqu'à 60 pieds et peut voir les créatures et objets invisibles dans ce rayon. Après utilisation, il ne peut être réutilisé qu'après 7 jours.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_SERPENTINE_OWL,
      rarity: Rarity.RARE,
      descriptionEn: [
        "<strong>Serpentine Owl.</strong> This serpentine statuette of an owl can become a giant owl for up to 8 hours. Once it has been used, it can't be used again until 2 days have passed. The owl can telepathically communicate with you at any range if you and it are on the same plane of existence.",
      ],
      descriptionFr: [
        "<strong>Chouette de serpentine.</strong> Cette statuette serpentine de hibou peut se transformer en hibou géant pendant 8 heures maximum. Après utilisation, elle ne peut être réutilisée qu'après 2 jours. Le hibou peut communiquer télépathiquement avec vous à n'importe quelle distance si vous vous trouvez sur le même plan d'existence.",
      ],
    },
    {
      name: EquipmentName.FIGURINE_OF_WONDROUS_POWER_SILVER_RAVEN,
      rarity: Rarity.UNCOMMON,
      descriptionEn: [
        "<strong>Silver Raven.</strong> This silver statuette of a raven can become a raven for up to 12 hours. Once it has been used, it can't be used again until 2 days have passed. While in raven form, the figurine allows you to cast the animal messenger spell on it at will.",
      ],
      descriptionFr: [
        "<strong>Corbeau d'argent.</strong> Cette statuette en argent représentant un corbeau peut se transformer en corbeau pendant 12 heures maximum. Après utilisation, elle ne peut être réutilisée qu'après 2 jours. Sous sa forme de corbeau, la figurine permet de lancer à volonté le sort de messager animal.",
      ],
    },
  ].map((figurine) => ({
    ...base(
      [
        "A <strong>figurine of wondrous</strong> power is a statuette of a beast small enough to fit in a pocket. If you use an action to speak the command word and throw the figurine to a point on the ground within 60 feet of you, the figurine becomes a living creature. If the space where the creature would appear is occupied by other creatures or objects, or if there isn't enough space for the creature, the figurine doesn't become a creature.",
        "The creature is friendly to you and your companions. It understands your languages and obeys your spoken commands. If you issue no commands, the creature defends itself but takes no other actions.",
        "The creature exists for a duration specific to each figurine. At the end of the duration, the creature reverts to its figurine form. It reverts to a figurine early if it drops to 0 hit points or if you use an action to speak the command word again while touching it. When the creature becomes a figurine again, its property can't be used again until a certain amount of time has passed, as specified in the figurine's description.",
        ...figurine.descriptionEn,
      ],
      [
        "Une <strong>figurine merveilleuse</strong> est une statuette d'une créature suffisamment petite pour tenir dans une poche. Si vous utilisez une action pour prononcer le mot de commande et lancer la figurine au sol à moins de 60 pieds de vous, elle prend vie. Si l'espace où la créature devrait apparaître est occupé par d'autres créatures ou objets, ou s'il n'y a pas assez de place, la figurine ne se transforme pas.",
        "La créature est amicale envers vous et vos compagnons. Elle comprend vos langues et obéit à vos ordres. Si vous ne lui donnez aucun ordre, elle se défend mais n'entreprend aucune autre action.",
        "La créature existe pendant une durée spécifique à chaque figurine. À la fin de cette durée, elle reprend sa forme de figurine. Elle reprend sa forme de figurine prématurément si ses points de vie tombent à 0 ou si vous utilisez une action pour prononcer à nouveau le mot de commande en la touchant. Une fois redevenue une figurine, sa propriété ne peut plus être utilisée avant un certain délai, indiqué dans la description de la figurine.",
        ...figurine.descriptionFr,
      ],
    ),
    name: figurine.name,
    rarity: figurine.rarity,
  })),
  {
    ...base(
      [
        "Your Strength score is 19 while you wear these gauntlets. They have no effect on you if your Strength is 19 or higher without them.",
      ],
      [
        "Votre score de Force est de 19 lorsque vous portez ces gantelets. Ils n'ont aucun effet si votre Force est déjà de 19 ou plus sans eux.",
      ],
      true,
    ),
    name: EquipmentName.GAUNTLETS_OF_OGRE_POWER,
    setScore: { ability: Ability.STRENGTH, score: 19 },
  },
  {
    ...base(
      [
        "This prism has 50 charges. While you are holding it, you can use an action to speak one of three command words to cause one of the following effects:",
        createUnorderedListDescription([
          "The first command word causes the gem to shed bright light in a 30-foot radius and dim light for an additional 30 feet. This effect doesn't expend a charge. It lasts until you use a bonus action to repeat the command word or until you use another function of the gem.",
          "The second command word expends 1 charge and causes the gem to fire a brilliant beam of light at one creature you can see within 60 feet of you. The creature must succeed on a DC 15 Constitution saving throw or become blinded for 1 minute. The creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.",
          "The third command word expends 5 charges and causes the gem to flare with blinding light in a 30- foot cone originating from it. Each creature in the cone must make a saving throw as if struck by the beam created with the second command word.",
        ]),
        "When all of the gem's charges are expended, the gem becomes a nonmagical jewel worth 50 gp.",
      ],
      [
        "Ce prisme possède 50 charges. Lorsque vous le tenez, vous pouvez utiliser une action pour prononcer l'un des trois mots de commande afin de provoquer l'un des effets suivants:",
        createUnorderedListDescription([
          "Le premier mot de commande fait en sorte que la gemme émette une lumière vive dans un rayon de 30 pieds et une lumière tamisée sur 30 pieds supplémentaires. Cet effet ne consomme aucune charge. Il dure jusqu'à ce que vous utilisiez une action bonus pour répéter le mot de commande ou jusqu'à ce que vous utilisiez une autre fonction de la gemme.",
          "Le second mot de commande consomme 1 charge et permet à la gemme de projeter un faisceau lumineux intense sur une créature visible à 60 pieds ou moins. La créature doit réussir un jet de sauvegarde de Constitution DC 15 sous peine d'être aveuglée pendant 1 minute. Elle peut retenter ce jet à la fin de chacun de ses tours; en cas de réussite, l'effet prend fin.",
          "Le troisième mot de commande consomme 5 charges et provoque l'éclatement de la gemme avec une lumière aveuglante dans un cône de 30 pieds partant de celle-ci. Chaque créature dans ce cône doit effectuer un jet de sauvegarde comme si elle était touchée par le rayon créé par le deuxième mot de commande.",
        ]),
        "Lorsque toutes les charges de la gemme sont épuisées, celle-ci devient un bijou non magique d'une valeur de 50 po.",
      ],
    ),
    name: EquipmentName.GEM_OF_BRIGHTNESS,
    uses: { amount: 50, recharge: SlotRecharge.NONE, rechargeAmount: 0 },
  },
  {
    ...base(
      [
        "These gloves seem to almost meld into your hands when you don them. When a ranged weapon attack hits you while you're wearing them, you can use your reaction to reduce the damage by 1d10 + your Dexterity modifier, provided that you have a free hand. If you reduce the damage to 0, you can catch the missile if it is small enough for you to hold in that hand.",
      ],
      [
        "Ces gants semblent faire corps avec vos mains. Si vous êtes touché par une attaque à distance alors que vous les portez, vous pouvez utiliser votre réaction pour réduire les dégâts de 1d10 + votre modificateur de Dextérité, à condition d'avoir une main libre. Si vous réduisez les dégâts à 0, vous pouvez rattraper le projectile s'il est suffisamment petit pour être tenu dans cette main.",
      ],
      true,
    ),
    name: EquipmentName.GLOVES_OF_MISSILE_SNARING,
  },
  {
    ...base(
      [
        "While wearing these gloves, climbing and swimming don't cost you extra movement, and you gain a +5 bonus to Strength (Athletics) checks made to climb or swim.",
      ],
      [
        "Lorsque vous portez ces gants, l'escalade et la nage ne vous coûtent pas de mouvement supplémentaire, et vous obtenez un bonus de +5 aux tests de Force (Athlétisme) effectués pour escalader ou nager.",
      ],
      true,
    ),
    name: EquipmentName.GLOVES_OF_SWIMMING_AND_CLIMBING,
  },
  {
    ...base(
      [
        "These gloves are invisible while worn. While wearing them, you gain a +5 bonus to Dexterity (Sleight of Hand) checks and Dexterity checks made to pick locks.",
      ],
      [
        "Ces gants sont invisibles lorsqu'on les porte. En les portant, vous bénéficiez d'un bonus de +5 aux tests de Dextérité (Escamotage) et aux tests de Dextérité effectués pour crocheter des serrures.",
      ],
    ),
    name: EquipmentName.GLOVES_OF_THIEVERY,
  },
  {
    ...base(
      [
        "While wearing these dark lenses, you have Darkvision out to 60 feet. If you already have Darkvision, wearing the goggles increases its range by 60 feet.",
      ],
      [
        "Avec ces verres foncés, vous bénéficiez d'une vision nocturne jusqu'à 60 pieds. Si vous possédez déjà un système de vision nocturne, le port de ces lunettes augmente sa portée de 60 pieds.",
      ],
    ),
    name: EquipmentName.GOGGLES_OF_NIGHT,
    sightBonus: { Darkvision: 60 },
  },
  {
    ...base(
      [
        "While wearing this hat, you can cast the Disguise Self spell. The spell ends if the hat is removed.",
      ],
      [
        "En portant ce chapeau, vous pouvez lancer le sort Déguisement. Le sort prend fin si le chapeau est retiré.",
      ],
      true,
    ),
    name: EquipmentName.HAT_OF_DISGUISE,
    spells: [{ name: SpellName.DISGUISE_SELF, cost: 0 }],
  },
  {
    ...base(
      [
        "Your Intelligence score is 19 while you wear this headband. They have no effect on you if your Intelligence is 19 or higher without it.",
      ],
      [
        "Votre score d'Intelligence est de 19 lorsque vous portez ce bandeau. Ils n'ont aucun effet si votre Intelligence est déjà de 19 ou plus sans lui.",
      ],
      true,
    ),
    name: EquipmentName.HEADBAND_OF_INTELLECT,
    setScore: { ability: Ability.INTELLIGENCE, score: 19 },
  },
  {
    ...base(
      ["While wearing this helm, you can cast Comprehend Languages from it."],
      [
        "Lorsque vous portez ce casque, vous pouvez lancer le sort Comprendre les langues.",
      ],
    ),
    name: EquipmentName.HELM_OF_COMPREHENDING_LANGUAGES,
    spells: [{ name: SpellName.COMPREHEND_LANGUAGES, cost: 0 }],
  },
  {
    ...base(
      [
        "While wearing this helm, you can use an action to cast the Detect Thoughts spell (save DC 13) from it. As long as you maintain concentration on the spell, you can use a bonus action to send a telepathic message to a creature you are focused on. It can reply--using a bonus action to do so--while your focus on it continues.",
        "While focusing on a creature with Detect Thoughts, you can use an action to cast the Suggestion spell (save DC 13) from the helm on that creature. Once used, the Suggestion property can't be used again until the next dawn.",
      ],
      [
        "Lorsque vous portez ce heaume, vous pouvez utiliser une action pour lancer le sort Détection de la pensée (jet de sauvegarde DC 13). Tant que vous maintenez votre concentration sur le sort, vous pouvez utiliser une action bonus pour envoyer un message télépathique à une créature sur laquelle vous vous concentrez. Celle-ci peut répondre (en utilisant une action bonus pour ce faire) tant que votre concentration sur elle se poursuit.",
        "En vous concentrant sur une créature dotée du don Détection de la pensée, vous pouvez utiliser une action pour lancer le sort Suggestion (jet de sauvegarde DC 13) depuis le heaume de cette créature. Une fois utilisé, le sort Suggestion ne peut être réutilisé qu'à l'aube suivante.",
      ],
      true,
    ),
    name: EquipmentName.HELM_OF_TELEPATHY,
    spells: [
      { name: SpellName.DETECT_THOUGHTS, cost: 0, dc: 13 },
      { name: SpellName.SUGGESTION, cost: 1, dc: 13 },
    ],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  ...[
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_ANSTRUTH_HARP,
      rarity: Rarity.VERY_RARE,
      spells: [
        { name: SpellName.CONTROL_WEATHER },
        { name: SpellName.CURE_WOUNDS, targetLevel: 5 },
        { name: SpellName.WALL_OF_THORNS },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Control Weather, Cure Wounds (5th level), Wall of Thorns. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Contôle du climat, Soin des blessures (niveau 5), Mur d'épines. Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_CANAITH_MANDOLIN,
      rarity: Rarity.RARE,
      spells: [
        { name: SpellName.CURE_WOUNDS, targetLevel: 3 },
        { name: SpellName.DISPEL_MAGIC },
        { name: SpellName.PROTECTION_FROM_ENERGY },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Cure Wounds (3rd level), Dispel Magic, Protection From Energy (lightning only). Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Soin des blessures (niveau 3), Dissipation de la magie, Protection contre l'énergie (foudre seulement). Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_CLI_LYRE,
      rarity: Rarity.RARE,
      spells: [
        { name: SpellName.STONE_SHAPE },
        { name: SpellName.WALL_OF_FIRE },
        { name: SpellName.WIND_WALL },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Stone Shape, Wall of Fire, Wind Wall. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Contôle du climat, Mur de feu, Mur de vent. Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_DOSS_LUTH,
      rarity: Rarity.UNCOMMON,
      spells: [
        { name: SpellName.ANIMAL_FRIENDSHIP },
        { name: SpellName.PROTECTION_FROM_ENERGY },
        { name: SpellName.PROTECTION_FROM_POISON },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Animal Friendship, Protection From Energy (fire only), Protection From Poison. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Amitié avec les animaux, Protection contre l'énergie (feu seulement), Protection contre le poison. Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_FOCHLUAN_BANDORE,
      rarity: Rarity.UNCOMMON,
      spells: [
        { name: SpellName.ENTANGLE },
        { name: SpellName.FAERIE_FIRE },
        { name: SpellName.SHILLELAGH },
        { name: SpellName.SPEAK_WITH_ANIMALS },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Entangle, Faerie Fire, Shillelagh, Speak With Animals. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Enchevêtrement, Lueurs féeriques, Gourdin magique, Parler aux animaux. Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_MAC_FUIRMIDH_CITTERN,
      rarity: Rarity.UNCOMMON,
      spells: [
        { name: SpellName.BARKSKIN },
        { name: SpellName.CURE_WOUNDS },
        { name: SpellName.FOG_CLOUD },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Barkskin, Cure Wounds, Fog Cloud. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Peau d'écorce, Soin des blessures, Nappe de brouillard. Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
    {
      name: EquipmentName.INSTRUMENT_OF_THE_BARDS_OLLAMH_HARP,
      rarity: Rarity.LEGENDARY,
      spells: [
        { name: SpellName.CONFUSION },
        { name: SpellName.CONTROL_WEATHER },
        { name: SpellName.FIRE_STORM },
      ],
      descriptionEn:
        "You can use an action to play the instrument and cast one of its spells: Fly, Invisibility, Levitate, Protection from Evil and Good, Confusion, Control Weather, Fire Storm. Once the instrument has been used to cast a spell, it can't be used to cast that spell again until the next dawn. The spells use your spellcasting ability and spell save DC.",
      descriptionFr:
        "Vous pouvez utiliser une action pour jouer de l'instrument et lancer l'un de ses sorts: Vol, Invisibilité, Lévitation, Protection contre le mal et le bien, Confusion, Contôle du climat, Tempête de feu. Une fois l'instrument utilisé pour lancer un sort, vous ne pourrez plus l'utiliser avant l'aube suivante. Les sorts utilisent votre caractéristique d'incantation et votre DC de sauvegarde contre les sorts.",
    },
  ].map((instrument) => ({
    ...base(
      [
        "An instrument of the bards is an exquisite example of its kind, superior to an ordinary instrument in every way. Seven types of these instruments exist, each named after a legendary bard college. A creature that attempts to play the instrument without being attuned to it must succeed on a DC 15 Wisdom saving throw or take 2d4 psychic damage.",
        instrument.descriptionEn,
        "When you use the instrument to cast a spell that causes targets to become charmed on a failed save, the targets have disadvantage on the saving throw. This effect applies whether you are using the instrument as the source of the spell or as a spellcasting focus.",
      ],
      [
        "Un instrument de barde est un exemple exquis de son genre, supérieur en tout point à un instrument ordinaire. Il existe sept types de ces instruments, chacun portant le nom d'un collège de bardes légendaire. Une créature qui tente d'en jouer sans y être accordée doit réussir un jet de sauvegarde de Sagesse DC 15 ou subir 2d4 dégâts psychiques.",
        instrument.descriptionFr,
        "Lorsque vous utilisez l'instrument pour lancer un sort qui charme les cibles en cas d'échec de leur jet de sauvegarde, ces dernières subissent un désavantage à ce jet. Cet effet s'applique que vous utilisiez l'instrument comme source du sort ou comme focalisateur de sorts.",
      ],
      true,
    ),
    name: instrument.name,
    rarity: instrument.rarity,
    spells: [
      { name: SpellName.FLY, cost: 1, useSpellcastingModifier: true },
      { name: SpellName.INVISIBILITY, cost: 1, useSpellcastingModifier: true },
      { name: SpellName.LEVITATE, cost: 1, useSpellcastingModifier: true },
      {
        name: SpellName.PROTECTION_FROM_EVIL_AND_GOOD,
        cost: 1,
        useSpellcastingModifier: true,
      },
      ...instrument.spells.map((spell) => ({
        ...spell,
        cost: 1,
        useSpellcastingModifier: true,
      })),
    ],
    uses: {
      amount: 1,
      recharge: SlotRecharge.DAY,
      rechargeAmount: "all" as const,
    },
    condition: (character: Character) =>
      meetsClassAtunementCondition(character, [ClassName.BARD]),
    en: "requires attunement by a Bard",
    fr: "harmonisation requise avec un Barde",
  })),
  {
    ...base(
      [
        "This glass jar, 3 inches in diameter, contains 1d4 + 1 doses of a thick mixture that smells faintly of aloe. The jar and its contents weigh 1/2 pound.",
        "As an action, one dose of the ointment can be swallowed or applied to the skin. The creature that receives it regains 2d8 + 2 hit points, ceases to be poisoned, and is cured of any disease.",
      ],
      [
        "Ce bocal en verre de 3 pouces de diamètre contient 1d4 + 1 doses d'une préparation épaisse à l'odeur légère d'aloès. Le bocal et son contenu pèsent 1/2 livre.",
        "Comme action, une dose de pommade peut être ingérée ou appliquée sur la peau. La créature qui la reçoit récupère 2d8 + 2 points de vie, cesse d'être empoisonnée et est guérie de toute maladie.",
      ],
    ),
    name: EquipmentName.KEOGHTOMS_OINTMENT,
    weight: 0.5,
  },
  {
    ...base(
      [
        "While lit, this hooded lantern burns for 6 hours on 1 pint of oil, shedding bright light in a 30-foot radius and dim light for an additional 30 feet. Invisible creatures and objects are visible as long as they are in the lantern's bright light. You can use an action to lower the hood, reducing the light to dim light in a 5-foot radius.",
      ],
      [
        "Allumée, cette lanterne à capuchon brûle pendant 6 heures avec 1 pinte d'huile, diffusant une lumière vive dans un rayon de 30 pieds et une lumière tamisée dans un rayon supplémentaire de 30 pieds. Les créatures et objets invisibles sont visibles tant qu'ils se trouvent dans le faisceau lumineux de la lanterne. Vous pouvez utiliser une action pour abaisser le capuchon, réduisant ainsi la lumière à une faible lueur dans un rayon de 5 pieds.",
      ],
    ),
    name: EquipmentName.LANTERN_OF_REVEALING,
    weight: 0.5,
  },
  {
    ...base(
      [
        "The medallion has 3 charges. While wearing it, you can use an action and expend 1 charge to cast the Detect Thoughts spell (save DC 13) from it. The medallion regains 1d3 expended charges daily at dawn.",
      ],
      [
        "Le médaillon possède 3 charges. Lorsque vous le portez, vous pouvez utiliser une action et dépenser 1 charge pour lancer le sort Détection de la pensée (jet de sauvegarde DC 13). Le médaillon récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
      true,
    ),
    name: EquipmentName.MEDALLION_OF_THOUGHTS,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
    spells: [{ name: SpellName.DETECT_THOUGHTS, cost: 1, dc: 13 }],
  },
  {
    ...base(
      [
        "While wearing this necklace, you can breathe normally in any environment, and you have Advantage on saving throws made to avoid or end the Poisoned condition.",
      ],
      [
        "Lorsque vous portez ce collier, vous pouvez respirer normalement dans n'importe quel environnement et vous bénéficiez d'un avantage aux jets de sauvegarde effectués pour éviter ou mettre fin à l'état Empoisonné.",
      ],
      true,
    ),
    name: EquipmentName.NECKLACE_OF_ADAPTATION,
    conditionAdvantage: [
      {
        name: Condition.POISONED,
        en: "against being poisoned",
        fr: "contre le poison",
      },
    ],
  },
  {
    ...base(
      [
        "While this pearl is on your person, you can use an action to speak its command word and regain one expended spell slot. If the expended slot was of 4th level or higher, the new slot is 3rd level. Once you use the pearl, it can't be used again until the next dawn.",
      ],
      [
        "Tant que vous portez cette perle, vous pouvez utiliser une action pour prononcer son mot de commande et récupérer un emplacement de sort dépensé. Si cet emplacement était de niveau 4 ou supérieur, le nouvel emplacement sera de niveau 3. Une fois utilisée, la perle ne pourra plus être utilisée avant l'aube suivante.",
      ],
    ),
    name: EquipmentName.PEARL_OF_POWER,
    uses: {
      amount: 1,
      recharge: SlotRecharge.DAY,
      rechargeAmount: "all",
    },
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
  },
  {
    ...base(
      [
        "You are immune to contracting any disease while you wear this pendant. If you are already infected with a disease, the effects of the disease are suppressed while you wear the pendant.",
      ],
      [
        "Vous êtes immunisé contre toute maladie tant que vous portez ce pendentif. Si vous êtes déjà atteint d'une maladie, ses effets sont atténués tant que vous portez le pendentif.",
      ],
    ),
    diseaseImmunity: true,
    name: EquipmentName.PERIAPT_OF_HEALTH,
  },
  {
    ...base(
      [
        "While you wear this pendant, you stabilize whenever you are dying at the start of your turn. In addition, whenever you roll a Hit Die to regain hit points, double the number of hit points it restores.",
      ],
      [
        "Lorsque vous portez ce pendentif, vous êtes stabilisé lorsque vous êtes sur le point de mourir au début de votre tour. De plus, chaque fois que vous lancez un dé de vie pour récupérer des points de vie, doublez le nombre de points de vie restaurés.",
      ],
      true,
    ),
    name: EquipmentName.PERIAPT_OF_WOUND_CLOSURE,
  },
  {
    ...base(
      [
        "You must be proficient with wind instruments to use these pipes. They have 3 charges. You can use an action to play them and expend 1 charge to create an eerie, spellbinding tune. Each creature within 30 feet of you that hears you play must succeed on a DC 15 Wisdom saving throw or become frightened of you for 1 minute. If you wish, all creatures in the area that aren't hostile toward you automatically succeed on the saving throw. A creature that fails the saving throw can repeat it at the end of each of its turns, ending the effect on itself on a success. A creature that succeeds on its saving throw is immune to the effect of these pipes for 24 hours. The pipes regain 1d3 expended charges daily at dawn.",
      ],
      [
        "Vous devez maîtriser les instruments à vent pour utiliser cette flûte. Elle possède 3 charges. Vous pouvez utiliser une action pour en jouer et dépenser 1 charge afin de créer une mélodie étrange et envoûtante. Chaque créature située à 30 pieds ou moins de vous et qui vous entend jouer doit réussir un jet de sauvegarde de Sagesse DD 15 ou être effrayée par vous pendant 1 minute. Si vous le souhaitez, toutes les créatures de la zone qui ne vous sont pas hostiles réussissent automatiquement le jet de sauvegarde. Une créature qui échoue peut recommencer le jet de sauvegarde à la fin de chacun de ses tours et met fin à l'effet en cas de réussite. Une créature qui réussit son jet de sauvegarde est immunisée contre l'effet de cette flûte pendant 24 heures. La flûte récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
    ),
    name: EquipmentName.PIPES_OF_HAUNTING,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      [
        "You must be proficient with wind instruments to use these pipes. While you are attuned to the pipes, ordinary rats and giant rats are indifferent toward you and will not attack you unless you threaten or harm them.",
        "The pipes have 3 charges. If you play the pipes as an action, you can use a bonus action to expend 1 to 3 charges, calling forth one swarm of rats with each expended charge, provided that enough rats are within half a mile of you to be called in this fashion (as determined by the DM). If there aren't enough rats to form a swarm, the charge is wasted. Called swarms move toward the music by the shortest available route but aren't under your control otherwise. The pipes regain 1d3 expended charges daily at dawn.",
        "Whenever a swarm of rats that isn't under another creature's control comes within 30 feet of you while you are playing the pipes, you can make a Charisma check contested by the swarm's Wisdom check. If you lose the contest, the swarm behaves as it normally would and can't be swayed by the pipes' music for the next 24 hours. If you win the contest, the swarm is swayed by the pipes' music and becomes friendly to you and your companions for as long as you continue to play the pipes each round as an action. A friendly swarm obeys your commands. If you issue no commands to a friendly swarm, it defends itself but otherwise takes no actions. If a friendly swarm starts its turn and can't hear the pipes' music, your control over that swarm ends, and the swarm behaves as it normally would and can't be swayed by the pipes' music for the next 24 hours.",
      ],
      [
        "Vous devez maîtriser les instruments à vent pour utiliser ces tuyaux. Tant que vous êtes en harmonie avec les tuyaux, les rats ordinaires et les rats géants vous restent indifférents et ne vous attaqueront pas à moins que vous ne les menaciez ou ne leur fassiez du mal.",
        "Les flûtes possèdent 3 charges. Si vous jouez des cornemuses en tant qu'action, vous pouvez utiliser une action bonus pour dépenser 1 à 3 charges, appelant un essaim de rats à chaque charge dépensée, à condition qu'il y ait suffisamment de rats à moins d'un demi-mile de vous pour être appelés de cette manière (selon l'appréciation du DM). S'il n'y a pas assez de rats pour former un essaim, la charge est perdue. Les essaims invoqués se dirigent vers la musique par le chemin le plus court, mais vous n'avez aucun contrôle sur eux. Les flûtes récupèrent 1d3 charges dépensées chaque jour à l'aube.",
        "Lorsqu'un essaim de rats non contrôlé par une autre créature s'approche à moins de 30 pieds de vous pendant que vous jouez de la flûte, vous pouvez effectuer un jet de Charisme opposé à un jet de Sagesse de l'essaim. Si vous perdez le jet, l'essaim se comporte normalement et reste insensible à la musique de la flûte pendant 24 heures. Si vous gagnez le jet, l'essaim est influencé par la musique et devient amical envers vous et vos compagnons tant que vous continuez à jouer de la flûte à chaque round (action). Un essaim amical obéit à vos ordres. Si vous ne donnez aucun ordre à un essaim amical, il se défend mais n'entreprend aucune autre action. Si un essaim amical commence son tour et n'entend pas la musique de la flûte, vous perdez le contrôle sur lui et il se comporte normalement, restant insensible à la musique de la flûte pendant 24 heures.",
      ],
      true,
    ),
    name: EquipmentName.PIPES_OF_THE_SEWERS,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      [
        "Each of the quiver’s three compartments connects to an extradimensional space that allows the quiver to hold numerous items while never weighing more than 2 pounds. The shortest compartment can hold up to 60 Arrows, Bolts, or similar objects. The midsize compartment holds up to 18 Javelins or similar objects. The longest compartment holds up to 6 long objects, such as bows, Quarterstaffs, or Spears.",
        "You can draw any item the quiver contains as if doing so from a regular quiver or scabbard.",
      ],
      [
        "Chacun des trois compartiments du carquois est relié à un espace extradimensionnel permettant de contenir de nombreux objets sans jamais dépasser un kilo. Le plus petit compartiment peut contenir jusqu'à 60 flèches, carreaux d'arbalète ou objets similaires. Le compartiment moyen peut contenir jusqu'à 18 javelots ou objets similaires. Le plus long peut contenir jusqu'à 6 objets longs, tels que des arcs, des bâtons ou des lances.",
        "Vous pouvez tirer n'importe quel objet contenu dans le carquois comme s'il s'agissait d'un carquois ou d'un fourreau ordinaire.",
      ],
    ),
    name: EquipmentName.QUIVER_OF_EHLONNA,
    weight: 2,
    isContainer: true,
  },
  {
    ...base(
      [
        "This robe has cloth patches of various shapes and colors covering it. While wearing the robe, you can use an action to detach one of the patches, causing it to become the object or creature it represents. Once the last patch is removed, the robe becomes an ordinary garment.",
        "The robe has two of each of the following patches:",
        createUnorderedListDescription([
          "Dagger",
          "Bullseye lantern (filled and lit)",
          "Steel mirror",
          "10-foot pole",
          "Hempen rope (50 feet, coiled)",
          "Sack",
        ]),
        "In addition, the robe has 4d4 other patches. The DM chooses the patches or determines them randomly.",
        createDescriptionTable(
          ["d100", "Patch"],
          [
            ["01-08", "Bag of 100GP"],
            [
              "09-15",
              "Silver coffer (1 foot long, 6 inches wide and deep) worth 500GP",
            ],
            [
              "16,22",
              "Iron door (up to 10 feet wide and 10 feet high, barred on one side of your choice), which you can place in an opening you can reach; it conforms to fit the opening, attaching and hinging itself",
            ],
            ["23-30", "10 gems worth 100 gp each"],
            ["31-44", "Wooden ladder (24 feet long)"],
            ["45-51", "A riding horse with saddle bags"],
            [
              "52-59",
              "Pit (a cube 10 feet on a side), which you can place on the ground within 10 feet of you",
            ],
            ["60-68", "Potion of healing (4)"],
            ["69-75", "Rowboat (12 feet long)"],
            ["76-83", "Spell scroll containing one spell of 1st to 3rd level"],
            ["84-90", "Mastiff (2)"],
            [
              "91-96",
              "Window (2 feet by 4 feet, up to 2 feet deep), which you can place on a vertical surface you can reach",
            ],
            ["97-00", "Portable ram"],
          ],
        ),
      ],
      [
        "Cette robe est ornée de pièces de tissu de formes et de couleurs variées. En la portant, vous pouvez utiliser une action pour détacher l'une de ces pièces, qui se transforme alors en l'objet ou la créature qu'elle représente. Une fois la dernière pièce retirée, la robe redevient un vêtement ordinaire.",
        "Sur la robe sont cousus deux exemplaires de chacune des pièces suivantes:",
        createUnorderedListDescription([
          "Dague",
          "Lanterne sourde (remplie d'huile et allumée)",
          "Miroir en acier",
          "Perce de 10 pieds",
          "Corde en chanvre (50 pieds, enroulée)",
          "Sac",
        ]),
        "4d4 pièces de tissu supplémentaires sont cousues sur la robe. C’est au MD de les choisir ou les déterminer au hasard.",
        createDescriptionTable(
          ["d100", "Pièces de tissu"],
          [
            ["01-08", "Sac de 100 po"],
            [
              "09-15",
              "Coffre en argent (30 cm de long, 15 cm de large et de profondeur) d’une valeur de 500 po",
            ],
            [
              "16,22",
              "Porte de fer (d’une largeur et d'une hauteur maximales de 10 pieds et que l’on peut barrer d'un côté) que vous pouvez encastrer dans une ouverture à votre portée ; la taille de la porte s’adapte à l’ouverture elle se fixe et se gonde d’elle-même",
            ],
            ["23-30", "10 pierres précieuses valant 100 po chacune"],
            ["31-44", "Échelle de bois (de 24 pieds de long)"],
            ["45-51", "Cheval de selle avec des fontes."],
            [
              "52-59",
              "Fosse (un cube de 10 pieds d’arête) que vous pouvez placer sur le sol dans un rayon de 10 pieds autour de vous",
            ],
            ["60-68", "4 potions de soins"],
            ["69-75", "Barque (de 12 pieds de long)"],
            [
              "76-83",
              "Parchemin magique contenant un sort de niveau 1, 2 ou 3",
            ],
            ["84-90", "2 mastiffs"],
            [
              "91-96",
              "Fenêtre (2 pieds par 4 pieds et jusqu’à 2 pieds de profondeur), que vous pouvez placer contre une surface verticale à votre portée",
            ],
            ["97-00", "Bélier portable"],
          ],
        ),
      ],
    ),
    name: EquipmentName.ROBE_OF_USEFUL_ITEMS,
    isContainer: true,
  },
  {
    ...base(
      [
        "This 60-foot length of silk rope weighs 3 pounds and can hold up to 3,000 pounds. If you hold one end of the rope and use an action to speak the command word, the rope animates. As a bonus action, you can command the other end to move toward a destination you choose. That end moves 10 feet on your turn when you first command it and 10 feet on each of your turns until reaching its destination, up to its maximum length away, or until you tell it to stop. You can also tell the rope to fasten itself securely to an object or to unfasten itself, to knot or unknot itself, or to coil itself for carrying.",
        "If you tell the rope to knot, large knots appear at 1- foot intervals along the rope. While knotted, the rope shortens to a 50-foot length and grants advantage on checks made to climb it.",
        "The rope has AC 20 and 20 hit points. It regains 1 hit point every 5 minutes as long as it has at least 1 hit point. If the rope drops to 0 hit points, it is destroyed.",
      ],
      [
        "Cette corde de soie de 60 pieds pèse 3 livres et peut supporter jusqu'à 3000 livres. Si vous tenez une extrémité de la corde et prononcez le mot de commande, elle s'anime. Par une action bonus, vous pouvez ordonner à l'autre extrémité de se déplacer vers une destination de votre choix. Cette extrémité se déplace de 10 pieds lors de votre premier tour, puis de 10 pieds à chaque tour suivant jusqu'à atteindre sa destination, dans la limite de sa distance maximale, ou jusqu'à ce que vous lui ordonniez de s'arrêter. Vous pouvez également ordonner à la corde de s'attacher solidement à un objet ou de se détacher, de faire ou de défaire un nœud, ou de s'enrouler pour être transportée.",
        "Si vous demandez à la corde de faire des nœuds, de gros nœuds apparaissent à intervalles de 1 pied le long de la corde. Une fois nouée, la corde se raccourcit à une longueur de 50 pieds et offre un avantage lors des vérifications effectuées pour la grimper.",
        "La corde possède une CA de 20 et 20 points de vie. Elle récupère 1 point de vie toutes les 5 minutes tant qu'il lui en reste au moins 1. Si ses points de vie tombent à 0, elle est détruite.",
      ],
    ),
    name: EquipmentName.ROPE_OF_CLIMBING,
    weight: 3,
    skillAdvantage: [
      {
        name: SkillName.ATHLETICS,
        en: "while climbing",
        fr: "lors de l'escalade",
      },
    ],
  },
  {
    ...base(
      [
        "While in this saddle on a mount, you can't be dismounted against your will if you're conscious, and attack rolls against the mount have disadvantage. ",
      ],
      [
        "Lorsque vous êtes installé sur cette selle, vous ne pouvez pas être désarçonné contre votre gré si vous êtes conscient, et les jets d'attaque contre la monture sont effectués avec désavantage.",
      ],
    ),
    name: EquipmentName.SADDLE_OF_THE_CAVALIER,
  },
  {
    ...base(
      [
        "Sending stones come in pairs, with each smooth stone carved to match the other so the pairing is easily recognized. While you touch one stone, you can use an action to cast the sending spell from it. The target is the bearer of the other stone. If no creature bears the other stone, you know that fact as soon as you use the stone and don't cast the spell.",
        "Once sending is cast through the stones, they can't be used again until the next dawn. If one of the stones in a pair is destroyed, the other one becomes nonmagical.",
      ],
      [
        "Les pierres messagères se présentent par paires, chaque pierre lisse étant taillée de façon à correspondre à l'autre, ce qui permet de les reconnaître facilement. Lorsque vous touchez une pierre, vous pouvez utiliser une action pour lancer le sort de communication. La cible est le porteur de l'autre pierre. Si aucune créature ne porte l'autre pierre, vous le savez dès que vous utilisez la pierre et vous ne lancez donc pas le sort.",
        "Une fois  lancéEnvoi de message à travers les pierres, il ne peut plus être utilisé avant l'aube suivante. Si l'une des pierres d'une paire est détruite, l'autre perd ses propriétés magiques.",
      ],
    ),
    name: EquipmentName.SENDING_STONES,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      [
        "While you wear these light shoes, you can move up, down, and across vertical surfaces and along ceilings, while leaving your hands free. You have a Climb Speed equal to your Speed. However, the slippers don’t allow you to move this way on a slippery surface, such as one covered by ice or oil.",
      ],
      [
        "Grâce à ces chaussures légères, vous pouvez vous déplacer en hauteur, sur des surfaces verticales et le long des plafonds, tout en gardant les mains libres. Votre vitesse d'ascension est égale à votre vitesse de déplacement. Cependant, ces pantoufles ne vous permettent pas de vous déplacer de cette manière sur une surface glissante, comme une surface verglacée ou huileuse.",
      ],
      true,
    ),
    name: EquipmentName.SLIPPERS_OF_SPIDER_CLIMBING,
  },
  {
    ...base(
      [
        "While this polished agate is on your person, you gain a +1 bonus to ability checks and saving throws.",
      ],
      [
        "Tant que vous portez cette agate polie, vous bénéficiez d'un bonus de +1 aux tests d'attributs et aux jets de sauvegarde.",
      ],
      true,
    ),
    name: EquipmentName.STONE_OF_GOOD_LUCK,
    savingThrowBonus: 1,
    abilitiesBonus: Object.values(Ability).map((ability) => ({
      ability,
      bonus: 1,
    })),
  },
  {
    ...base(
      [
        "While holding this fan, you can cast Gust of Wind (save DC 13) from it. Each subsequent time the fan is used before the next dawn, it has a cumulative 20 percent chance of not working; if the fan fails to work, it tears into useless, nonmagical tatters.",
      ],
      [
        "En tenant cet éventail, vous pouvez lancer le sort Bourrasque (jet de sauvegarde DC 13). Chaque fois que l'éventail est utilisé avant l'aube suivante, il y a 20 % de chances supplémentaires qu'il ne fonctionne pas; s'il ne fonctionne pas, il se déchire en lambeaux inutilisables et non magiques.",
      ],
    ),
    name: EquipmentName.WIND_FAN,
    spells: [{ name: SpellName.GUST_OF_WIND, cost: 0, dc: 13 }],
  },
  {
    ...base(
      [
        "While you wear these boots, you have a flying speed equal to your walking speed. You can use the boots to fly for up to 4 hours, all at once or in several shorter flights, each one using a minimum of 1 minute from the duration. If you are flying when the duration expires, you descend at a rate of 30 feet per round until you land.",
        "The boots regain 2 hours of flying capability for every 12 hours they aren't in use.",
      ],
      [
        "Lorsque vous portez ces bottes, votre vitesse de vol est égale à votre vitesse de marche. Vous pouvez voler jusqu'à 4 heures d'affilée ou en plusieurs vols plus courts, chaque vol durant au minimum 1 minute. Si vous êtes en vol lorsque la durée maximale est atteinte, vous descendez à une vitesse de 30 pieds par tour jusqu'à l'atterrissage.",
        "Les bottes récupèrent 2 heures de capacité de vol pour chaque période de 12 heures où elles ne sont pas utilisées.",
      ],
      true,
    ),
    name: EquipmentName.WINGED_BOOTS,
    mirrorWalkSpeed: SpeedType.FLYING,
  },
];
