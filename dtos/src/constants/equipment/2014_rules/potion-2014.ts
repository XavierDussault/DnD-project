import Equipment from '~dtos/constants/equipment/equipment';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { EquipmentType } from '~dtos/enums/equipment/equipment-type';
import { Rarity } from '~dtos/enums/equipment/rarity';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { Source } from '~dtos/enums/source';

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
) => ({
  rarity,
  image: 'https://www.dndbeyond.com/attachments/2/667/potion.jpg',
  canStack: true,
  weight: 0,
  equipmentType: EquipmentType.POTION,
  isContainer: false,
  isMagical: true,
  uses: {
    amount: 1,
    recharge: SlotRecharge.NONE,
    rechargeAmount: 0,
  },
  requireAttunement: {
    needsAttunement: false,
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

export const POTIONS_2014: Equipment[] = [
  {
    ...base(
      Rarity.RARE,
      [
        'When you drink this potion, it cures any disease afflicting you, and it removes the blinded, deafened, paralyzed, and poisoned conditions. The clear red liquid has tiny bubbles of light in it.',
      ],
      [
        'Cette potion guérit de toutes les maladies et fait disparaître la cécité, la surdité, la paralysie et les empoisonnements. Le liquide rouge clair contient de minuscules bulles de lumière.',
      ],
    ),
    name: EquipmentName.ELIXIR_OF_HEALTH,
  },
  {
    ...base(
      Rarity.RARE,
      [
        'One vial of this oil can cover one Medium or smaller creature, along with the equipment it’s wearing and carrying (one additional vial is required for each size category above Medium). Applying the oil takes 10 minutes. The affected creature then gains the effect of the Etherealness spell for 1 hour.',
        'Beads of this cloudy, gray oil form on the outside of its container and quickly evaporate.',
      ],
      [
        "Une fiole de cette huile suffit pour une créature de taille Moyenne ou inférieure, ainsi que pour son équipement (une fiole supplémentaire est nécessaire pour chaque catégorie de taille supérieure à Moyenne). L'application de l'huile prend 10 minutes. La créature affectée bénéficie alors de l'effet du sort Forme éthérée pendant 1 heure.",
        "Des gouttelettes de cette huile trouble et grise se forment à l'extérieur de son récipient et s'évaporent rapidement.",
      ],
    ),
    name: EquipmentName.OIL_OF_ETHERALNESS,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        'This clear, gelatinous oil sparkles with tiny, ultrathin silver shards. The oil can coat one slashing or piercing weapon or up to 5 pieces of slashing or piercing ammunition. Applying the oil takes 1 minute. For 1 hour, the coated item is magical and has a +3 bonus to attack and damage rolls.',
      ],
      [
        "Cette huile transparente et gélatineuse scintille de minuscules éclats d'argent. Elle permet d'enduire une arme tranchante ou perforante, ou jusqu'à cinq munitions tranchantes ou perforantes. L'application prend une minute. Pendant une heure, l'objet enduit est magique et bénéficie d'un bonus de +3 aux jets d'attaque et de dégâts.",
      ],
    ),
    name: EquipmentName.OIL_OF_SHARPNESS,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This sticky black unguent is thick and heavy in the container, but it flows quickly when poured. The oil can cover a Medium or smaller creature, along with the equipment it's wearing and carrying (one additional vial is required for each size category above Medium). Applying the oil takes 10 minutes. The affected creature then gains the effect of a Freedom of Movement spell for 8 hours.",
        'Alternatively, the oil can be poured on the ground as an action, where it covers a 10-foot square, duplicating the effect of the grease spell in that area for 8 hours.',
      ],
      [
        "Cet onguent noir et collant est épais et lourd dans son récipient, mais s'écoule rapidement lorsqu'on le verse. L'huile peut enduire une créature de taille Moyenne ou inférieure, ainsi que son équipement (une fiole supplémentaire est nécessaire pour chaque catégorie de taille supérieure à Moyenne). L'application de l'huile prend 10 minutes. La créature affectée bénéficie alors de l'effet d'un sort de Liberté de mouvement pendant 8 heures.",
        "Alternativement: verser l'huile sur le sol en une seule action, de manière à couvrir une surface de 10 pieds carrés et à reproduire l'effet du sortilège de Graisse dans cette zone pendant 8 heures.",
      ],
    ),
    name: EquipmentName.OIL_OF_SLIPERINESS,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "The next time you see a creature within 10 minutes after drinking this philter, you become charmed by that creature for 1 hour. If the creature is of a species and gender you are normally attracted to, you regard it as your true love while you are charmed. This potion's rose-hued, effervescent liquid contains one easy-to-miss bubble shaped like a heart.",
      ],
      [
        "La prochaine fois que vous croiserez une créature dans les dix minutes suivant l'ingestion de cette potion, vous serez sous son charme pendant une heure. Si la créature appartient à une espèce et un sexe qui vous attirent habituellement, vous la considérerez comme votre âme sœur durant toute la durée du charme. Le liquide pétillant et rosé de cette potion renferme une bulle discrète en forme de cœur.",
      ],
    ),
    name: EquipmentName.PHILTER_OF_LOVE,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        'When you drink this potion, you can cast the animal friendship spell (save DC 13) for 1 hour at will. Agitating this muddy liquid brings little bits into view: a fish scale, a hummingbird tongue, a cat claw, or a squirrel hair.',
      ],
      [
        "Lorsque vous buvez cette potion, vous pouvez lancer le sort d'Amitié avec les animaux (jet de sauvegarde DC 13) pendant 1 heure à volonté. En remuant ce liquide boueux, vous en découvrirez de petits morceaux: une écaille de poisson, une langue de colibri, une griffe de chat ou un poil d'écureuil.",
      ],
    ),
    name: EquipmentName.POTION_OF_ANIMAL_FRIENSHIP,
  },
  {
    ...base(
      Rarity.RARE,
      [
        'When you drink this potion, you gain the effect of the Clairvoyance spell (no Concentration required).',
        'An eyeball bobs in this potion’s yellowish liquid but vanishes when the potion is opened.',
      ],
      [
        "Lorsque vous buvez cette potion, vous bénéficiez de l'effet du sort de Clairvoyance (aucune concentration requise).",
        'Un globe oculaire flotte dans le liquide jaunâtre de cette potion, mais disparaît lorsque la potion est ouverte.',
      ],
    ),
    name: EquipmentName.POTION_OF_CLAIVOYANCE,
  },
  {
    ...base(
      Rarity.COMMON,
      [
        'When you drink this potion, you gain a Climb Speed equal to your Speed for 1 hour. During this time, you have Advantage on Strength (Athletics) checks to climb.',
        'This potion is separated into brown, silver, and gray layers resembling bands of stone. Shaking the bottle fails to mix the colors.',
      ],
      [
        "Lorsque vous buvez cette potion, votre vitesse d'escalade est augmentée d'une fois pendant 1 heure. Durant cette période, vous bénéficiez d'un avantage aux jets de Force (Athlétisme) pour escalader.",
        'Cette potion se compose de couches brunes, argentées et grises, évoquant des bandes de pierre. Secouer le flacon ne permet pas de mélanger les couleurs.',
      ],
    ),
    name: EquipmentName.POTION_OF_CLIMBING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        'When you drink this potion, you gain the “reduce” effect of the Enlarge/Reduce spell for 1d4 hours (no Concentration required).',
        'The red in the potion’s liquid continuously contracts to a tiny bead and then expands to color the clear liquid around it. Shaking the bottle fails to interrupt this process.',
      ],
      [
        "Lorsque vous buvez cette potion, vous obtenez l'effet « réduction » du sort Agrandir/Rétrécir pendant 1d4 heures (aucune concentration requise).",
        'Le pigment rouge contenu dans le liquide de la potion se contracte continuellement en une minuscule goutte, puis se dilate pour colorer le liquide transparent environnant. Secouer le flacon ne parvient pas à interrompre ce processus.',
      ],
    ),
    name: EquipmentName.POTION_OF_DIMINUTION,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        'After drinking this potion, you can use a bonus action to exhale fire at a target within 30 feet of you. The target must make a DC 13 Dexterity saving throw, taking 4d6 fire damage on a failed save, or half as much damage ona successful one. The effect ends after you exhale the fire three times or when 1 hour has passed.',
        "This potion's orange liquid flickers, and smoke fills the top of the container and wafts out whenever it is opened.",
      ],
      [
        "Après avoir bu cette potion, vous pouvez utiliser une action bonus pour cracher du feu sur une cible située à moins de 30pieds. La cible doit réussir un jet de sauvegarde de Dextérité DC 13, subissant 4d6 dégâts de feu en cas d'échec, ou la moitié en cas de réussite. L'effet prend fin après trois expirations de feu ou au bout d'une heure.",
        "Le liquide orange de cette potion scintille et de la fumée s'échappe du récipient dès qu'on l'ouvre.",
      ],
    ),
    name: EquipmentName.POTION_OF_FIRE_BREATH,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        'When you drink this potion, you gain a Fly Speed equal to your Speed for 1 hour and can hover. If you’re in the air when the potion wears off, you fall unless you have some other means of staying aloft.',
        'This potion’s clear liquid floats at the top of its container and has cloudy white impurities drifting in it.',
      ],
      [
        "Lorsque vous buvez cette potion, vous gagnez une vitesse de vol égale à votre vitesse habituelle pendant une heure et vous pouvez faire du surplace. Si vous êtes en l'air lorsque l'effet de la potion se dissipe, vous tombez, sauf si vous disposez d'un autre moyen de vous maintenir en l'air.",
        'Le liquide transparent de cette potion flotte à la surface de son récipient et contient des impuretés blanches et troubles qui y flottent.',
      ],
    ),
    name: EquipmentName.POTION_OF_FLYING,
  },
  {
    ...base(
      Rarity.RARE,
      [
        'When you drink this potion, you gain the effect of the Gaseous Form spell for 1 hour (no Concentration required) or until you end the effect as a Bonus Action.',
        'This potion’s container seems to hold fog that moves and pours like water.',
      ],
      [
        "Lorsque vous buvez cette potion, vous bénéficiez de l'effet du sort Forme gazeuse pendant 1 heure (aucune concentration requise) ou jusqu'à ce que vous mettiez fin à l'effet comme action bonus.",
        "Le récipient de cette potion semble contenir un brouillard qui se déplace et se déverse comme de l'eau.",
      ],
    ),
    name: EquipmentName.POTION_OF_GASEOUS_FORM,
  },
  ...[
    {
      rarity: Rarity.UNCOMMON,
      name: EquipmentName.POTION_OF_HILL_GIANT_STRENGTH,
      strength: 21,
      en: 'hill',
      fr: 'des collines',
    },
    {
      rarity: Rarity.RARE,
      name: EquipmentName.POTION_OF_FROST_GIANT_STRENGTH,
      strength: 23,
      en: 'frost',
      fr: 'de givre',
    },
    {
      rarity: Rarity.RARE,
      name: EquipmentName.POTION_OF_STONE_GIANT_STRENGTH,
      strength: 23,
      en: 'stone',
      fr: 'de pierre',
    },
    {
      rarity: Rarity.RARE,
      name: EquipmentName.POTION_OF_FIRE_GIANT_STRENGTH,
      strength: 25,
      en: 'fire',
      fr: 'de feu',
    },
    {
      rarity: Rarity.VERY_RARE,
      name: EquipmentName.POTION_OF_CLOUD_GIANT_STRENGTH,
      strength: 27,
      en: 'cloud',
      fr: 'des nuages',
    },
    {
      rarity: Rarity.LEGENDARY,
      name: EquipmentName.POTION_OF_STORM_GIANT_STRENGTH,
      strength: 29,
      en: 'storm',
      fr: 'des tempêtes',
    },
  ].map((giantPotion) => ({
    ...base(
      giantPotion.rarity,
      [
        `When you drink this potion, your Strength score changes to ${giantPotion.strength} for 1 hour. The potion has no effect on you if your Strength is equal to or greater than that score.`,
        `This potion's transparent liquid has floating in it a sliver of fingernail from a ${giantPotion.en} giant.`,
      ],
      [
        `Lorsque vous buvez cette potion, votre score de Force passe à ${giantPotion.strength} pendant 1 heure. La potion est sans effet si votre Force est égale ou supérieure à ce score.`,
        `Ce liquide transparent renferme un fragment d'ongle de géant ${giantPotion.fr} qui flotte en lui.`,
      ],
    ),
    name: giantPotion.name,
  })),
  {
    ...base(
      Rarity.UNCOMMON,
      [
        'When you drink this potion, you gain the “enlarge” effect of the Enlarge/Reduce spell for 1d4 hours (no concentration required). The red in the potion’s liquid continuously expands from a tiny bead to color the clear liquid around it and then contracts. Shaking the bottle fails to interrupt this process.',
      ],
      [
        "Lorsque vous buvez cette potion, vous bénéficiez de l'effet Agrandir du sort Agrandir/Rétrécir pendant 1d4 heures (aucune concentration requise). La substance rouge contenue dans la potion se dilate continuellement, passant d'une minuscule goutte à la couleur du liquide transparent environnant, puis se contracte. Secouer la bouteille n'interrompt pas ce processus.",
      ],
    ),
    name: EquipmentName.POTION_OF_GROWTH,
  },
  {
    ...base(
      Rarity.RARE,
      [
        'When you drink this potion, you gain 10 Temporary Hit Points that last for 1 hour. For the same duration, you are under the effect of the Bless spell (no Concentration required).',
        'This potion’s blue liquid bubbles and steams as if boiling.',
      ],
      [
        "Lorsque vous buvez cette potion, vous gagnez 10 points de vie temporaires qui durent 1 heure. Pendant la même durée, vous êtes sous l'effet du sort Bénédiction (aucune concentration requise).",
        "Le liquide bleu de cette potion bouillonne et dégage de la vapeur comme s'il était en ébullition.",
      ],
    ),
    name: EquipmentName.POTION_OF_HEROISM,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "This potion's container looks empty but feels as though it holds liquid. When you drink it, you become invisible for 1 hour. Anything you wear or carry is invisible with you. The effect ends early if you attack or cast a spell.",
      ],
      [
        "Le récipient de cette potion semble vide, mais on a l'impression qu'il contient du liquide. En la buvant, vous devenez invisible pendant une heure. Tout ce que vous portez ou transportez devient invisible avec vous. L'effet prend fin prématurément si vous attaquez ou lancez un sort.",
      ],
    ),
    name: EquipmentName.POTION_OF_INVISIBILITY,
  },
  {
    ...base(
      Rarity.RARE,
      [
        'For 1 minute after you drink this potion, you have Resistance to all damage.',
        'This potion’s syrupy liquid looks like liquefied iron.',
      ],
      [
        "Pendant 1 minute après avoir bu cette potion, vous bénéficiez d'une résistance à tous les dégâts.",
        'Ce liquide sirupeux ressemble à du fer liquéfié.',
      ],
    ),
    name: EquipmentName.POTION_OF_INVUNERABILITY,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        'When you drink this potion, your physical age is reduced by 1d6 + 6 years, to a minimum of 13 years. Each time you subsequently drink a Potion of Longevity, there is 10 percent cumulative chance that you instead age by 1d6 + 6 years.',
        'Suspended in this amber liquid is a tiny heart that, against all reason, is still beating. These ingredients vanish when the potion is opened.',
      ],
      [
        "Lorsque vous buvez cette potion, votre âge physique est réduit de 1d6 + 6 ans, jusqu'à un minimum de 13 ans. Chaque fois que vous buvez ensuite une Potion de Longévité, vous avez 10 % de chances cumulées de vieillir de 1d6 + 6 ans.",
        "Un minuscule cœur, qui bat encore contre toute logique, est suspendu dans ce liquide ambré. Ces ingrédients disparaissent à l'ouverture de la potion.",
      ],
    ),
    name: EquipmentName.POTION_OF_LONGEVITY,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "When you drink this potion, you gain the effect of the detect thoughts spell (save DC 13). The potion's dense, purple liquid has an ovoid cloud of pink floating in it.",
      ],
      [
        "Lorsque vous buvez cette potion, vous bénéficiez de l'effet du sort détection des pensées (jet de sauvegarde DC 13). Le liquide dense et violet de la potion contient un nuage ovoïde rose qui flotte à sa surface.",
      ],
    ),
    name: EquipmentName.POTION_OF_MIND_READING,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        'This concoction looks, smells, and tastes like a potion of healing or other beneficial potion. However, it is actually poison masked by illusion magic. An identify spell reveals its true nature.',
        'If you drink it, you take 3d6 poison damage, and you must succeed on a DC 13 Constitution saving throw or be poisoned. At the start of each of your turns while you are poisoned in this way, you take 3d6 poison damage. At the end of each of your turns, you can repeat the saving throw. On a successful save, the poison damage you take on your subsequent turns decreases by 1d6. The poison ends when the damage decreases to 0.',
      ],
      [
        "Cette mixture ressemble à une potion de guérison ou à une autre potion bienfaisante, tant par son apparence que par son odeur et son goût. Pourtant, il s'agit en réalité d'un poison dissimulé par un sortilège d'illusion. Un sort d'identification révélera sa véritable nature.",
        "Si vous buvez cette potion, vous subissez 3d6 dégâts de poison et devez réussir un jet de sauvegarde de Constitution DC 13 pour éviter d'être empoisonné. Au début de chacun de vos tours tant que vous êtes empoisonné de cette manière, vous subissez 3d6 dégâts de poison. À la fin de chacun de vos tours, vous pouvez retenter le jet de sauvegarde. En cas de réussite, les dégâts de poison subis lors de vos tours suivants diminuent de 1d6. L'effet du poison cesse lorsque les dégâts atteignent 0.",
      ],
    ),
    name: EquipmentName.POTION_OF_POISON,
  },
  ...[
    {
      name: EquipmentName.POTION_OF_ACID_RESISTANCE,
      en: 'acid',
      fr: "d'acide",
    },
    {
      name: EquipmentName.POTION_OF_COLD_RESISTANCE,
      en: 'cold',
      fr: 'de froid',
    },
    {
      name: EquipmentName.POTION_OF_FIRE_RESISTANCE,
      en: 'fire',
      fr: 'de feu',
    },
    {
      name: EquipmentName.POTION_OF_FORCE_RESISTANCE,
      en: 'force',
      fr: 'de force',
    },
    {
      name: EquipmentName.POTION_OF_LIGHTNING_RESISTANCE,
      en: 'ligntning',
      fr: 'de foudre',
    },
    {
      name: EquipmentName.POTION_OF_NECROTIC_RESISTANCE,
      en: 'necrotic',
      fr: 'nécrotiques',
    },
    {
      name: EquipmentName.POTION_OF_POISON_RESISTANCE,
      en: 'poison',
      fr: 'de poison',
    },
    {
      name: EquipmentName.POTION_OF_PSYCHIC_RESISTANCE,
      en: 'psychic',
      fr: 'psychiques',
    },
    {
      name: EquipmentName.POTION_OF_RADIANT_RESISTANCE,
      en: 'radiant',
      fr: 'radiants',
    },
    {
      name: EquipmentName.POTION_OF_THUNDER_RESISTANCE,
      en: 'thunder',
      fr: 'de tonnerre',
    },
  ].map((resistancePotion) => ({
    ...base(
      Rarity.UNCOMMON,
      [
        `When you drink this potion, you gain resistance to ${resistancePotion.en} damage for 1 hour.`,
      ],
      [
        `En buvant cette potion, vous gagnez une résistance aux dégâts ${resistancePotion.fr} pendant 1 heure.`,
      ],
    ),
    name: resistancePotion.name,
  })),
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "When you drink this potion, you gain the effect of the Haste spell for 1 minute (no concentration required). The potion's yellow fluid is streaked with black and swirls on its own.",
      ],
      [
        "Lorsque vous buvez cette potion, vous bénéficiez de l'effet du sort Hâte pendant 1 minute (aucune concentration requise). Le liquide jaune de la potion est strié de noir et tourbillonne de lui-même.",
      ],
    ),
    name: EquipmentName.POTION_OF_SPEED,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        'When you drink this potion, it removes any Exhaustion levels you have and ends the Poisoned condition on you. For the next 24 hours, you regain the maximum number of Hit Points for any Hit Point Die you spend.',
        'This potion’s crimson liquid regularly pulses with dull light, calling to mind a heartbeat.',
      ],
      [
        "Lorsque vous buvez cette potion, elle dissipe tout niveau d'épuisement et met fin à l'état empoisonné. Pendant les 24 heures suivantes, vous récupérez le nombre maximal de points de vie pour chaque dé de points de vie dépensé.",
        "Le liquide cramoisi de cette potion pulse régulièrement d'une lumière terne, évoquant un battement de cœur.",
      ],
    ),
    name: EquipmentName.POTION_OF_VITALITY,
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        'You can breathe underwater for 1 hour after drinking this potion. Its cloudy green fluid smells of the sea and has a jellyfish-like bubble floating in it.',
      ],
      [
        "Vous pouvez respirer sous l'eau pendant une heure après avoir bu cette potion. Son liquide vert trouble a une odeur marine et contient une bulle ressemblant à une méduse.",
      ],
    ),
    name: EquipmentName.POTION_OF_WATER_BREATHING,
  },
  {
    ...base(
      Rarity.COMMON,
      [
        'This potion is a magic item. As a Bonus Action, you can drink it or administer it to another creature within 5 feet of yourself. The creature that drinks the magical red fluid in this vial regains 2d4 + 2 Hit Points.',
      ],
      [
        "Cette potion est un objet magique. Comme action bonus, vous pouvez la boire ou l'administrer à une autre créature située à moins de 5 pieds de vous. La créature qui boit le liquide rouge magique contenu dans cette fiole récupère 2d4 + 2 points de vie.",
      ],
    ),
    name: EquipmentName.POTION_OF_HEALING,
  },
  ...[
    {
      name: EquipmentName.GREATER_POTION_OF_HEALING,
      rarity: Rarity.UNCOMMON,
      healing: '4d4 + 4',
    },
    {
      name: EquipmentName.SUPERIOR_POTION_OF_HEALING,
      rarity: Rarity.RARE,
      healing: '8d4 + 8',
    },
    {
      name: EquipmentName.SUPREME_POTION_OF_HEALING,
      rarity: Rarity.VERY_RARE,
      healing: '10d4 + 20',
    },
  ].map((healingPotion) => ({
    ...base(
      healingPotion.rarity,
      [
        `You regain ${healingPotion.healing} Hit Points when you drink this potion.`,
        'Whatever its potency, the potion’s red liquid glimmers when agitated.',
      ],
      [
        `Vous récupérez ${healingPotion.healing} points de vie lorsque vous buvez cette potion.`,
        "Quelle que soit sa puissance, le liquide rouge de la potion scintille lorsqu'on l'agite.",
      ],
    ),
    name: healingPotion.name,
  })),
];
