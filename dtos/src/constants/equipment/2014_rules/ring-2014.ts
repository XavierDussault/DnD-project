import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { rechargeChargesBasedOnDiceRoll } from "~dtos/utils/commonUtils";

import { DamageType } from "~dtos/enums/damage-type";
import { AQUAN, AURAN, IGNAN, TERRAN } from "~dtos/enums/languages/languages";
import { SpeedType } from "~dtos/enums/speed-type";
import { TimeUnit } from "~dtos/enums/time-unit";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
  needsAttunement = true,
) => ({
  rarity,
  image: "https://www.dndbeyond.com/attachments/2/668/ring.jpg",
  canStack: false,
  weight: 0,
  equipmentType: EquipmentType.RING,
  isContainer: false,
  isMagical: true,
  requireAttunement: {
    needsAttunement,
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

export const RINGS_2014: Equipment[] = [
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "This ring is linked to the Elemental Plane of Air.",
        "While wearing this ring, you have advantage on attack rolls against air elementals, and they have disadvantage on attack rolls against you. In addition, you have access to properties based on the Elemental Plane of Air.",
        "The ring has 5 charges. It regains 1d4 + 1 expended charges daily at dawn. Spells cast from the ring have a save DC of 17.",
        "You can expend 2 of the ring's charges to cast dominate monster on an air elemental. In addition, when you fall, you descend 60 feet per round and take no damage from falling. You can also speak and understand Auran.",
        "If you help slay an air elemental while attuned to the ring, you gain access to the following additional properties:",
        createUnorderedListDescription([
          "You have resistance to lightning damage.",
          "You have a flying speed equal to your walking speed and can hover.",
          "You can cast the following spells from the ring, expending the necessary number of charges: Chain Lightning (3 charges), Gust of Wind (2 charges), or Wind Wall (1 charge).",
        ]),
      ],
      [
        "Cet anneau est liée au plan élémentaire de l'air.",
        "Lorsque vous portez cet anneau, vous bénéficiez d'un avantage aux jets d'attaque contre les élémentaires d'air, et ils subissent un désavantage aux leurs. De plus, vous avez accès aux propriétés liées au plan élémentaire de l'air.",
        "L'anneau possède 5 charges. Il récupère 1d4 + 1 charges dépensées chaque jour à l'aube. Les sorts lancés depuis l'anneau ont un DC de sauvegarde de 17.",
        "Vous pouvez dépenser 2 charges de l'anneau pour lancer le sort Domination de monstre sur un élémentaire d'air. De plus, lors d'une chute, vous descendez de 60 pieds par round et ne subissez aucun dégât de chute. Vous pouvez également parler et comprendre l'aérien.",
        "Si vous aidez à vaincre un élémentaire d'air tout en étant en harmonie avec l'anneau, vous obtenez l'accès aux propriétés supplémentaires suivantes:",
        createUnorderedListDescription([
          "Vous êtes résistant aux dégâts de foudre.",
          "Votre vitesse de vol est égale à votre vitesse de marche et vous pouvez faire du surplace.",
          "Vous pouvez lancer les sorts suivants à partir de l'anneau, en dépensant le nombre de charges nécessaires : Chaîne d'éclairs (3 charges), Bourrasque (2 charges) ou Mur de vent (1 charge).",
        ]),
      ],
    ),
    name: EquipmentName.RING_OF_AIR_ELEMENTAL_COMMAND,
    uses: {
      amount: 5,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(4, 1),
    },
    spells: [
      { name: SpellName.DOMINATE_MONSTER, cost: 2, dc: 17 },
      { name: SpellName.CHAIN_LIGHTNING, cost: 3, dc: 17 },
      { name: SpellName.GUST_OF_WIND, cost: 2, dc: 17 },
      { name: SpellName.WIND_WALL, cost: 1, dc: 17 },
    ],
    damageResistance: [{ type: DamageType.LIGHTNING }],
    languages: [AURAN],
    mirrorWalkSpeed: SpeedType.FLYING,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "This ring is linked to the Elemental Plane of Earth.",
        "While wearing this ring, you have advantage on attack rolls against earth  elementals, and they have disadvantage on attack rolls against you. In addition, you have access to properties based on the Elemental Plane of Air.",
        "The ring has 5 charges. It regains 1d4 + 1 expended charges daily at dawn. Spells cast from the ring have a save DC of 17.",
        "You can expend 2 of the ring's charges to cast dominate monster on an earth elemental. In addition, you can move in difficult terrain that is composed of rubble, rocks, or dirt as if it were normal terrain. You can also speak and understand Terran.",
        "If you help slay an air elemental while attuned to the ring, you gain access to the following additional properties:",
        createUnorderedListDescription([
          "You have resistance to acid  damage.",
          "You can move through solid earth or rock as if those areas were difficult terrain. If you end your turn there, you are shunted out to the nearest unoccupied space you last occupied.",
          "You can cast the following spells from the ring, expending the necessary number of charges: Stone Shape (2 charges), Stoneskin (3 charges), or Wall of Stone (3 charges).",
        ]),
      ],
      [
        "Cet anneau est liée au plan élémentaire de la terre.",
        "Lorsque vous portez cet anneau, vous bénéficiez d'un avantage aux jets d'attaque contre les élémentaires de terre, et ils subissent un désavantage aux leurs. De plus, vous avez accès à des propriétés liées au plan élémentaire de la terre.",
        "L'anneau possède 5 charges. Il récupère 1d4 + 1 charges dépensées chaque jour à l'aube. Les sorts lancés depuis l'anneau ont un DC de sauvegarde de 17.",
        "Vous pouvez dépenser 2 charges de l'anneau pour lancer le sort Domination de monstre sur un élémentaire de terre. De plus, vous pouvez vous déplacer sur un terrain difficile composé de gravats, de rochers ou de terre comme s'il s'agissait d'un terrain normal. Vous pouvez également parler et comprendre le Terreux.",
        "Si vous aidez à vaincre un élémentaire de la terre tout en étant en harmonie avec l'anneau, vous obtenez l'accès aux propriétés supplémentaires suivantes:",
        createUnorderedListDescription([
          "Vous êtes résistant aux dégâts d'acide.",
          "Vous pouvez vous déplacer sur la terre ferme ou la roche comme s'il s'agissait d'un terrain difficile. Si vous terminez votre tour à cet endroit, vous êtes repoussé vers la case libre la plus proche que vous occupiez en dernier.",
          "Vous pouvez lancer les sorts suivants à partir de l'anneau, en dépensant le nombre de charges nécessaires : Façonner la pierre (2 charges), Peau de pierre (3 charges) ou Mur de pierre (3 charges).",
        ]),
      ],
    ),
    name: EquipmentName.RING_OF_EARTH_ELEMENTAL_COMMAND,
    uses: {
      amount: 5,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(4, 1),
    },
    spells: [
      { name: SpellName.DOMINATE_MONSTER, cost: 2, dc: 17 },
      { name: SpellName.STONE_SHAPE, cost: 2, dc: 17 },
      { name: SpellName.STONESKIN, cost: 3, dc: 17 },
      { name: SpellName.WALL_OF_STONE, cost: 3, dc: 17 },
    ],
    damageResistance: [{ type: DamageType.ACID }],
    languages: [TERRAN],
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "This ring is linked to the Elemental Plane of Fire.",
        "While wearing this ring, you have advantage on attack rolls against air elementals, and they have disadvantage on attack rolls against you. In addition, you have access to properties based on the Elemental Plane of Fire.",
        "The ring has 5 charges. It regains 1d4 + 1 expended charges daily at dawn. Spells cast from the ring have a save DC of 17.",
        "You can expend 2 of the ring's charges to cast dominate monster on an air elemental. In addition, you have resistance to fire damage. You can also speak and understand Ignan.",
        "If you help slay an fire elemental while attuned to the ring, you gain access to the following additional properties:",
        createUnorderedListDescription([
          "You have resistance to fire damage.",
          "You can cast the following spells from the ring, expending the necessary number of charges: Burning Hands (1 charge), Fireball (2 charges), and Wall of Fire (3 charges).",
        ]),
      ],
      [
        "Cet anneau est liée au plan élémentaire de feu.",
        "Lorsque vous portez cet anneau, vous bénéficiez d'un avantage aux jets d'attaque contre les élémentaires de feu, et ils subissent un désavantage aux leurs. De plus, vous avez accès à des propriétés liées au plan élémentaire du feu.",
        "L'anneau possède 5 charges. Il récupère 1d4 + 1 charges dépensées chaque jour à l'aube. Les sorts lancés depuis l'anneau ont un DC de sauvegarde de 17.",
        "Vous pouvez dépenser 2 charges de l'anneau pour lancer le sort Domination de monstre sur un élémentaire de feu. De plus, vous êtes résistant aux dégâts de feu. Vous parlez et comprenez également l'igné.",
        "Si vous aidez à vaincre un élémentaire de feu tout en étant en harmonie avec l'anneau, vous obtenez l'accès aux propriétés supplémentaires suivantes:",
        createUnorderedListDescription([
          "Vous êtes résistant aux dégâts de feu.",
          "Vous pouvez lancer les sorts suivants à partir de l'anneau, en dépensant le nombre de charges nécessaires : Mains brûlantes (1 charge), Boule de feu (2 charges) et Mur de feu (3 charges).",
        ]),
      ],
    ),
    name: EquipmentName.RING_OF_FIRE_ELEMENTAL_COMMAND,
    uses: {
      amount: 5,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(4, 1),
    },
    spells: [
      { name: SpellName.DOMINATE_MONSTER, cost: 2, dc: 17 },
      { name: SpellName.BURNING_HANDS, cost: 1, dc: 17 },
      { name: SpellName.FIREBALL, cost: 2, dc: 17 },
      { name: SpellName.WALL_OF_FIRE, cost: 1, dc: 17 },
    ],
    damageResistance: [{ type: DamageType.FIRE }],
    languages: [IGNAN],
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "This ring is linked to the Elemental Plane of Water.",
        "While wearing this ring, you have advantage on attack rolls against water elementals, and they have disadvantage on attack rolls against you. In addition, you have access to properties based on the Elemental Plane of Water.",
        "The ring has 5 charges. It regains 1d4 + 1 expended charges daily at dawn. Spells cast from the ring have a save DC of 17.",
        "You can expend 2 of the ring's charges to cast dominate monster on an air elemental. In addition, you can stand on and walk across liquid surfaces as if they were solid ground. You can also speak and understand Aquan.",
        "If you help slay an water elemental while attuned to the ring, you gain access to the following additional properties:",
        createUnorderedListDescription([
          "You can breathe underwater and have a swimming speed equal to your walking speed.",
          "You can cast the following spells from the ring, expending the necessary number of charges: Create or Destroy Water (1 charge), Control Water (3 charges), Ice Storm (2 charges), or Wall of Ice (3 charges).",
        ]),
      ],
      [
        "Cet anneau est liée au plan élémentaire de l'eau.",
        "Lorsque vous portez cet anneau, vous bénéficiez d'un avantage aux jets d'attaque contre les élémentaires d'eau, et ils subissent un désavantage aux leurs. De plus, vous avez accès à des propriétés liées au plan élémentaire de l'eau.",
        "L'anneau possède 5 charges. Il récupère 1d4 + 1 charges dépensées chaque jour à l'aube. Les sorts lancés depuis l'anneau ont un DC de sauvegarde de 17.",
        "Vous pouvez dépenser 2 charges de l'anneau pour lancer le sort Domination de monstre sur un élémentaire de l'eau. De plus, vous pouvez vous tenir debout et marcher sur les surfaces liquides comme s'il s'agissait de la terre ferme. Vous pouvez également parler et comprendre l'aquatique.",
        "Si vous aidez à vaincre un élémentaire de l'eau tout en étant en harmonie avec l'anneau, vous obtenez l'accès aux propriétés supplémentaires suivantes:",
        createUnorderedListDescription([
          "Vous pouvez respirer sous l'eau et avoir une vitesse de nage égale à votre vitesse de marche.",
          "Vous pouvez lancer les sorts suivants à partir de l'anneau, en dépensant le nombre de charges nécessaires : Créer ou détruire l'eau (1 charge), Contrôler l'eau (3 charges), Tempête de grêle (2 charges) ou Mur de glace (3 charges).",
        ]),
      ],
    ),
    name: EquipmentName.RING_OF_WATER_ELEMENTAL_COMMAND,
    uses: {
      amount: 5,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(4, 1),
    },
    spells: [
      { name: SpellName.DOMINATE_MONSTER, cost: 2, dc: 17 },
      { name: SpellName.CREATE_OR_DESTROY_WATER, cost: 1, dc: 17 },
      { name: SpellName.CONTROL_WATER, cost: 3, dc: 17 },
      { name: SpellName.ICE_STORM, cost: 2, dc: 17 },
      { name: SpellName.WALL_OF_ICE, cost: 3, dc: 17 },
    ],
    languages: [AQUAN],
    mirrorWalkSpeed: SpeedType.SWIMMING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This ring has 3 charges, and it regains 1d3 expended charges daily at dawn. While wearing the ring, you can use an action to expend 1 of its charges to cast one of the following spells:",
        createUnorderedListDescription([
          "Animal friendship (save DC 13)",
          "Fear (save DC 13), targeting only beasts that have an Intelligence of 3 or lower",
          "Speak with Animals",
        ]),
      ],
      [
        "Cet anneau possède 3 charges et récupère 1d3 charges dépensées chaque jour à l'aube. Lorsque vous portez l'anneau, vous pouvez utiliser une action pour dépenser 1 de ses charges afin de lancer l'un des sorts suivants :",
        createUnorderedListDescription([
          "Amitié avec les animaux (jet de sauvegarde DC 13)",
          "Peur (jet de sauvegarde DC 13), ciblant uniquement les bêtes ayant une Intelligence de 3 ou moins.",
          "Parler aux animaux",
        ]),
      ],
      false,
    ),
    name: EquipmentName.RING_OF_ANIMAL_INFLUENCE,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
    spells: [
      { name: SpellName.ANIMAL_FRIENDSHIP, cost: 1, dc: 13 },
      { name: SpellName.FEAR, cost: 1, dc: 13 },
      { name: SpellName.SPEAK_WITH_ANIMALS, cost: 1, dc: 13 },
    ],
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "While wearing this ring, you can speak its command word as an action to summon a particular djinni from the Elemental Plane of Air. The djinni appears in an unoccupied space you choose within 120 feet of you. It remains as long as you concentrate (as if concentrating on a spell), to a maximum of 1 hour, or until it drops to 0 hit points. It then returns to its home plane.",
        "While summoned, the djinni is friendly to you and your companions. It obeys any commands you give it, no matter what language you use. If you fail to command it, the djinni defends itself against attackers but takes no other actions.",
        "After the djinni departs, it can't be summoned again for 24 hours, and the ring becomes nonmagical if the djinni dies.",
      ],
      [
        "Lorsque vous portez cet anneau, vous pouvez prononcer son mot de commande pour invoquer un djinn spécifique du plan élémentaire de l'air. Le djinn apparaît dans un espace inoccupé de votre choix, à moins de 120pieds de vous. Il reste présent tant que vous vous concentrez (comme pour un sort), jusqu'à une heure maximum, ou jusqu'à ce que ses points de vie tombent à 0. Il retourne ensuite dans son plan d'origine.",
        "Une fois invoqué, le djinn est amical envers vous et vos compagnons. Il obéit à tous vos ordres, quelle que soit la langue utilisée. Si vous ne lui donnez aucun ordre, le djinn se défend contre les assaillants, mais n'entreprend aucune autre action.",
        "Une fois le djinn parti, il ne peut être invoqué à nouveau pendant 24 heures, et l'anneau devient non magique si le djinn meurt.",
      ],
    ),
    name: EquipmentName.RING_OF_DJINNI_SUMMONING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This ring has 3 charges, and it regains 1d3 expended charges daily at dawn. When you fail a Dexterity saving throw while wearing the ring, you can take a Reaction to expend 1 charge to succeed on that save instead.",
      ],
      [
        "Cet anneau possède 3 charges et récupère 1d3 charges dépensées chaque jour à l'aube. Si vous ratez un jet de sauvegarde de Dextérité en portant l'anneau, vous pouvez utiliser une réaction pour dépenser 1 charge et tenter de réussir ce jet.",
      ],
    ),
    name: EquipmentName.RING_OF_EVASION,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "When you fall while wearing this ring, you descend 60 feet per round and take no damage from falling.",
      ],
      [
        "Lorsque vous tombez en portant cet anneau, vous descendez de 60 pieds par descente et ne subissez aucun dommage dû à la chute.",
      ],
    ),
    name: EquipmentName.RING_OF_FEATHER_FALLING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "While you wear this ring, Difficult Terrain doesn’t cost you extra movement. In addition, magic can neither reduce any of your Speeds nor cause you to have the Paralyzed or Restrained condition.",
      ],
      [
        "Lorsque vous portez cet anneau, les terrains difficiles ne vous coûtent aucun déplacement supplémentaire. De plus, la magie ne peut ni réduire votre vitesse ni vous paralyser ou vous entraver.",
      ],
    ),
    name: EquipmentName.RING_OF_FREE_ACTION,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "While wearing this ring, you can turn invisible as an action. Anything you are wearing or carrying is invisible with you. You remain invisible until the ring is removed, until you attack or cast a spell, or until you use a bonus action to become visible again.",
      ],
      [
        "Lorsque vous portez cet anneau, vous pouvez devenir invisible en utilisant une action. Tout ce que vous portez ou transportez est également invisible avec vous. Vous restez invisible jusqu'à ce que l'anneau soit retiré, jusqu'à ce que vous attaquer ou lancez un sort, ou jusqu'à ce que vous utilisiez une action bonus pour devenir visible à nouveau.",
      ],
    ),
    name: EquipmentName.RING_OF_INVISIBILITY,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "While wearing this ring, you can cast the jump spell from it as a bonus action at will, but can target only yourself when you do so.",
      ],
      [
        "Lorsque vous portez cet anneau, vous pouvez lancer le sort de saut à partir de celle-ci comme une action bonus à volonté, mais vous ne pouvez cibler que vous-même lorsque vous le faites.",
      ],
    ),
    name: EquipmentName.RING_OF_JUMPING,
    spells: [
      {
        name: SpellName.JUMP,
        cost: 0,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
    ],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "While wearing this ring, you are immune to magic that allows other creatures to read your thoughts, determine whether you are lying, know your alignment, or know your creature type. Creatures can telepathically communicate with you only if you allow it.",
        "You can use an action to cause the ring to become invisible until you use another action to make it visible, until you remove the ring, or until you die.",
        "If you die while wearing the ring, your soul enters it, unless it already houses a soul. You can remain in the ring or depart for the afterlife. As long as your soul is in the ring, you can telepathically communicate with any creature wearing it. A wearer can't prevent this telepathic communication.",
      ],
      [
        "Lorsque vous portez cet anneau, vous êtes immunisé contre la magie qui permet aux autres créatures de lire dans vos pensées, de déterminer si vous mentez, de connaître votre alignement ou votre type de créature. Les créatures ne peuvent communiquer télépathiquement avec vous que si vous le permettez.",
        "Vous pouvez utiliser une action pour rendre l'anneau invisible jusqu'à ce que vous utilisiez une autre action pour le rendre visible, jusqu'à ce que vous retiriez l'anneau, ou jusqu'à votre mort.",
        "Si vous mourez en portant l'anneau, votre âme y entre, à moins qu'il n'en abrite déjà une. Vous pouvez y demeurer ou le quitter pour l'au-delà. Tant que votre âme est dans l'anneau, vous pouvez communiquer par télépathie avec toute créature qui le porte. Le porteur ne peut empêcher cette communication télépathique.",
      ],
    ),
    name: EquipmentName.RING_OF_MIND_SHIELDING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "You gain a +1 bonus to Armor Class and saving throws while wearing this ring.",
      ],
      [
        "Vous bénéficiez d'un bonus de +1 à la classe d'armure et aux jets de sauvegarde lorsque vous portez cet anneau.",
      ],
    ),
    name: EquipmentName.RING_OF_PROTECTION,
    armorClassBonus: 1,
    savingThrowBonus: 1,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While wearing this ring, you regain 1d6 Hit Points every 10 minutes if you have at least 1 Hit Point. If you lose a body part, the ring causes the missing part to regrow and return to full functionality after 1d6 + 1 days if you have at least 1 Hit Point the whole time.",
      ],
      [
        "Lorsque vous portez cet anneau, vous récupérez 1d6 points de vie toutes les 10 minutes si vous avez au moins 1 point de vie. Si vous perdez un membre, l'anneau permet à la partie manquante de repousser et de retrouver toutes ses fonctionnalités après 1d6 + 1 jours si vous avez conservé au moins 1 point de vie pendant toute cette période.",
      ],
    ),
    name: EquipmentName.RING_OF_REGENERATION,
  },
  ...[
    {
      name: EquipmentName.RING_OF_ACID_RESISTANCE,
      resistance: DamageType.ACID,
      en: { type: "acid", gem: "pearl" },
      fr: { type: "d'acide", gem: "pearle" },
    },
    {
      name: EquipmentName.RING_OF_COLD_RESISTANCE,
      resistance: DamageType.COLD,
      en: { type: "cold", gem: "tourmaline" },
      fr: { type: "de froid", gem: "tourmaline" },
    },
    {
      name: EquipmentName.RING_OF_FIRE_RESISTANCE,
      resistance: DamageType.FIRE,
      en: { type: "fire", gem: "garnet" },
      fr: { type: "de feu", gem: "grenat" },
    },
    {
      name: EquipmentName.RING_OF_FORCE_RESISTANCE,
      resistance: DamageType.FORCE,
      en: { type: "force", gem: "sapphire" },
      fr: { type: "de force", gem: "saphir" },
    },
    {
      name: EquipmentName.RING_OF_LIGHTNING_RESISTANCE,
      resistance: DamageType.LIGHTNING,
      en: { type: "ligntning", gem: "citrine" },
      fr: { type: "de foudre", gem: "citrine" },
    },
    {
      name: EquipmentName.RING_OF_NECROTIC_RESISTANCE,
      resistance: DamageType.NECROTIC,
      en: { type: "necrotic", gem: "jet" },
      fr: { type: "nécrotiques", gem: "jais" },
    },
    {
      name: EquipmentName.RING_OF_POISON_RESISTANCE,
      resistance: DamageType.POISON,
      en: { type: "poison", gem: "amethyst" },
      fr: { type: "de poison", gem: "améthyste" },
    },
    {
      name: EquipmentName.RING_OF_PSYCHIC_RESISTANCE,
      resistance: DamageType.PSYCHIC,
      en: { type: "psychic", gem: "jade" },
      fr: { type: "psychiques", gem: "jade" },
    },
    {
      name: EquipmentName.RING_OF_RADIANT_RESISTANCE,
      resistance: DamageType.RADIANT,
      en: { type: "radiant", gem: "topaz" },
      fr: { type: "radiants", gem: "topaze" },
    },
    {
      name: EquipmentName.RING_OF_THUNDER_RESISTANCE,
      resistance: DamageType.THUNDER,
      en: { type: "thunder", gem: "spinel" },
      fr: { type: "de tonnerre", gem: "spinelle" },
    },
  ].map((resistanceRing) => ({
    ...base(
      Rarity.RARE,
      [
        `You have resistance to ${resistanceRing.en.type} damage while wearing this ${resistanceRing.en.gem} ring.`,
      ],
      [
        `Vous bénéficiez d'une résistance aux dégâts ${resistanceRing.fr.type} en portant cet anneau en ${resistanceRing.fr.gem}.`,
      ],
    ),
    name: resistanceRing.name,
    damageResistance: [{ type: resistanceRing.resistance }],
  })),
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While wearing this ring in dim light or darkness, you can cast Dancing Lights and Light from the ring at will. Casting either spell from the ring requires an action.",
        "The ring has 6 charges for the following other properties. The ring regains 1d6 expended charges daily at dawn.",
        "<strong>Faerie Fire.</strong> You can expend 1 charge as an action to cast faerie fire from the ring.",
        "<strong>Ball Lightning.</strong> You can expend 2 charges as an action to create one to four 3-foot-diameter spheres of lightning. The more spheres you create, the less powerful each sphere is individually.",
        "Each sphere appears in an unoccupied space you can see within 120 feet of you. The spheres last as long as you concentrate (as if concentrating on a spell), up to 1 minute. Each sphere sheds dim light in a 30-foot radius.",
        "As a bonus action, you can move each sphere up to 30 feet, but no farther than 120 feet away from you. When a creature other than you comes within 5 feet of a sphere, the sphere discharges lightning at that creature and disappears. That creature must make a DC 15 Dexterity saving throw. On a failed save, the creature takes lightning damage based on the number of spheres you created.",
        createDescriptionTable(
          ["Spheres", "Lightning Damage"],
          [
            ["4", "2d4"],
            ["3", "2d6"],
            ["2", "5d4"],
            ["1", "4d12"],
          ],
        ),
        "Shooting Stars.</strong> You can expend 1 to 3 charges as an action. For every charge you expend, you launch a glowing mote of light from the ring at a point you can see within 60 feet of you. Each creature within a 15-foot cube originating from that point is showered in sparks and must make a DC 15 Dexterity saving throw, taking 5d4 fire damage on a failed save, or half as much damage on a successful one.",
      ],
      [
        "Lorsque vous portez cet anneau dans une lumière tamisée ou dans l'obscurité, vous pouvez lancer à volonté des sorts de Lumières dansantes et de Lumière depuis l'anneau. Lancer l'un ou l'autre de ces sorts depuis l'anneau nécessite une action.",
        "L'anneau possède 6 charges pour les propriétés suivantes. Il récupère 1d6 charges dépensées chaque jour à l'aube.",
        "<strong>Lueurs féeriques.</strong> Vous pouvez dépenser 1 charge (action) pour lancer du feu féerique depuis l'anneau.",
        "<strong>Boule de foudre.</strong> Vous pouvez dépenser 2 charges pour créer de une à quatre sphères de foudre de 3 pieds de diamètre. Plus vous créez de sphères, moins chacune est puissante.",
        "Chaque sphère apparaît dans un espace inoccupé visible à moins de 120 pieds de vous. Les sphères persistent tant que vous vous concentrez (comme pour un sort), jusqu'à une minute. Chaque sphère émet une faible lumière dans un rayon de 30 pieds.",
        "Comme action bonus, vous pouvez déplacer chaque sphère jusqu'à 30 pieds, sans toutefois dépasser 120 pieds de vous. Lorsqu'une créature autre que vous s'approche à moins de 5 pieds d'une sphère, celle-ci projette un éclair sur elle puis disparaît. La créature doit alors réussir un jet de sauvegarde de Dextérité DC 15. En cas d'échec, elle subit des dégâts de foudre proportionnels au nombre de sphères créées.",
        createDescriptionTable(
          ["Sphères", "Dégats de foudre"],
          [
            ["4", "2d4"],
            ["3", "2d6"],
            ["2", "5d4"],
            ["1", "4d12"],
          ],
        ),
        "<strong>Étoiles filantes.</strong> Vous pouvez dépenser 1 à 3 charges comme action. Chaque charge dépensée projette un point lumineux depuis l'anneau vers un point visible à 60 pieds ou moins. Chaque créature dans un cube de 15 pieds de côté centré sur ce point est touchée par une pluie d'étincelles et doit réussir un jet de sauvegarde de Dextérité DC 15. En cas d'échec, elle subit 5d4 dégâts de feu; en cas de réussite, elle n'en subit que la moitié.",
      ],
    ),
    name: EquipmentName.RING_OF_SHOOTING_STARS,
    uses: {
      amount: 6,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6),
    },
    spells: [
      { name: SpellName.DANCING_LIGHTS, cost: 0 },
      { name: SpellName.LIGHT, cost: 0 },
      { name: SpellName.FAERIE_FIRE, cost: 1 },
    ],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This ring stores spells cast into it, holding them until the attuned wearer uses them. The ring can store up to 5 levels worth of spells at a time. When found, it contains 1d6 - 1 levels of stored spells chosen by the DM.",
        "Any creature can cast a spell of level 1 through 5 into the ring by touching the ring as the spell is cast. The spell has no effect other than to be stored in the ring. If the ring can’t hold the spell, the spell is expended without effect. The level of the slot used to cast the spell determines how much space it uses.",
        "While wearing this ring, you can cast any spell stored in it. The spell uses the slot level, spell save DC, spell attack bonus, and spellcasting ability of the original caster but is otherwise treated as if you cast the spell. The spell cast from the ring is no longer stored in it, freeing up space.",
      ],
      [
        "Cet anneau stocke les sorts qui y sont lancés, les conservant jusqu'à ce que son porteur les utilise. Elle peut contenir jusqu'à 5 niveaux de sorts simultanément. Lorsqu'elle est trouvée, elle contient 1d6 - 1 niveaux de sorts stockés, choisis par le Maître du Donjon.",
        "Toute créature peut lancer un sort de niveau 1 à 5 dans l'anneau en le touchant au moment de l'incantation. Le sort n'a aucun autre effet que d'être stocké dans l'anneau. Si l'anneau ne peut pas contenir le sort, celui-ci est consommé sans effet. Le niveau de l'emplacement de sort utilisé détermine l'espace qu'il occupe.",
        "Lorsque vous portez cet anneau, vous pouvez lancer n'importe quel sort qui y est stocké. Le sort utilise le niveau d'emplacement, le DC du jet de sauvegarde, le bonus d'attaque de sort et la caractéristique d'incantation du lanceur d'origine, mais est traité comme si vous l'aviez lancé vous-même. Le sort lancé depuis l'anneau n'y est plus stocké, libérant ainsi de l'espace.",
      ],
    ),
    name: EquipmentName.RING_OF_SPELL_STORING,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "While wearing this ring, you have advantage on saving throws against any spell that targets only you (not in an area of effect). In addition, if you roll a 20 for the save and the spell is 7th level or lower, the spell has no effect on you and instead targets the caster, using the slot level, spell save DC, attack bonus, and spellcasting ability of the caster.",
      ],
      [
        "Lorsque vous portez cet anneau, vous bénéficiez d'un avantage aux jets de sauvegarde contre tout sort vous ciblant directement (et non dans une zone d'effet). De plus, si vous obtenez un 20 au jet de sauvegarde et que le sort est de niveau 7 ou inférieur, il est sans effet sur vous et cible le lanceur, en utilisant son niveau d'emplacement de sort, son DC de sauvegarde, son bonus d'attaque et sa caractéristique d'incantation.",
      ],
    ),
    name: EquipmentName.RING_OF_SPELL_TURNING,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      ["You have a Swim Speed of 40 feet while wearing this ring."],
      [
        "Vous avez une vitesse de nage de 40 pieds lorsque vous portez cet anneau.",
      ],
      false,
    ),
    name: EquipmentName.RING_OF_SWIMMING,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "While wearing this ring, you can cast the Telekinesis spell at will, but you can target only objects that aren't being worn or carried.",
      ],
      [
        "Lorsque vous portez cet anneau, vous pouvez lancer le sort de Télékinésie à volonté, mais vous ne pouvez cibler que des objets qui ne sont ni portés ni transportés.",
      ],
    ),
    name: EquipmentName.RING_OF_TELEKINESIS,
    spells: [{ name: SpellName.TELEKINESIS, cost: 0 }],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This ring has 3 charges, and it regains 1d3 expended charges daily at dawn. While wearing the ring, you can use an action to expend 1 to 3 of its charges to make a ranged spell attack against one creature you can see within 60 feet of you. The ring produces a spectral ram's head and makes its attack roll with a +7 bonus. On a hit, for each charge you spend, the target takes 2d10 force damage and is pushed 5 feet away from you.",
        "Alternatively, you can expend 1 to 3 of the ring's charges as an action to try to break an object you can see within 60 feet of you that isn't being worn or carried. The ring makes a Strength check with a +5 bonus for each charge you spend.",
      ],
      [
        "Cet anneau possède 3 charges et récupère 1d3 charges dépensées chaque jour à l'aube. Lorsque vous portez l'anneau, vous pouvez utiliser une action pour dépenser 1 à 3 de ses charges afin de lancer un sort à distance contre une créature visible à 60 pieds ou moins. L'anneau fait apparaître une tête de bélier spectrale et effectue son jet d'attaque avec un bonus de +7. En cas de succès, pour chaque charge dépensée, la cible subit 2d10 dégâts de force et est repoussée de 5 pieds.",
        "Vous pouvez également dépenser 1 à 3 charges de l'anneau (comme action) pour tenter de briser un objet visible à 60 pieds ou moins, qui n'est ni porté ni transporté. L'anneau effectue un jet de Force avec un bonus de +5 par charge dépensée.",
      ],
    ),
    name: EquipmentName.RING_OF_THE_RAM,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "While wearing this ring, you can expend 1 of its 3 charges to cast Wish from it. The ring becomes nonmagical when you use the last charge.",
      ],
      [
        "Lorsque vous portez cet anneau, vous pouvez dépenser 1 de ses 3 charges pour lancer le sort Souhait. L'anneau perd sa magie lorsque vous utilisez la dernière charge.",
      ],
      false,
    ),
    name: EquipmentName.RING_OF_THREE_WISHES,
    uses: {
      amount: 3,
      recharge: SlotRecharge.NONE,
      rechargeAmount: 0,
    },
    spells: [{ name: SpellName.WISH, cost: 1 }],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "While wearing this ring, you have resistance to cold damage. In addition, you and everything you wear and carry are unharmed by temperatures as low as -50 degrees Fahrenheit.",
      ],
      [
        "En portant cet anneau, vous êtes protégé(e) contre les dommages causés par le froid. De plus, vous et tout ce que vous portez et transportez êtes protégés par des températures aussi basses que -50 degrés Fahrenheit.",
      ],
    ),
    name: EquipmentName.RING_OF_WARMTH,
    damageResistance: [{ type: DamageType.COLD }],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "While wearing this ring, you can stand on and move across any liquid surface as if it were solid ground.",
      ],
      [
        "En portant cet anneau, vous pouvez vous tenir debout et vous déplacer sur n'importe quelle surface liquide comme s'il s'agissait d'un sol solide.",
      ],
      false,
    ),
    name: EquipmentName.RING_OF_WATER_WALKING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "While wearing this ring, you can use an action to speak its command word. When you do so, you can see into and through solid matter for 1 minute. This vision has a radius of 30 feet. To you, solid objects within that radius appear transparent and don't prevent light from passing through them. The vision can penetrate 1 foot of stone, 1 inch of common metal, or up to 3 feet of wood or dirt. Thicker substances block the vision, as does a thin sheet of lead.",
        "Whenever you use the ring again before taking a long rest, you must succeed on a DC 15 Constitution saving throw or gain one level of exhaustion.",
      ],
      [
        "Lorsque vous portez cet anneau, vous pouvez utiliser une action pour prononcer son mot de commande. Vous pourrez alors voir à travers la matière solide pendant une minute. Cette vision a un rayon de 30 pieds. Les objets solides situés dans ce rayon vous apparaissent transparents et la lumière peut les traverser. La vision peut pénétrer 1 pied de pierre, 1 pouce de métal courant, ou jusqu'à 3 pieds de bois ou de terre. Les substances plus épaisses bloquent la vision, de même qu'une fine feuille de plomb.",
        "Chaque fois que vous utilisez à nouveau l'anneau avant de prendre un repos long, vous devez réussir un jet de sauvegarde de Constitution DC 15 ou gagner un niveau d'épuisement.",
      ],
    ),
    name: EquipmentName.RING_OF_XRAY_VISION,
  },
];
