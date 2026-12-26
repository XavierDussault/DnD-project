import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassName } from "~dtos/enums/class-name";
import { Condition } from "~dtos/enums/conditions";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { DWARVISH } from "~dtos/enums/languages/languages";
import { SkillName } from "~dtos/enums/skill-name";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SpeedType } from "~dtos/enums/speed-type";
import { TimeUnit } from "~dtos/enums/time-unit";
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
  rarity: Rarity.RARE,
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

export const RARE_ITEMS: Equipment[] = [
  {
    ...base(
      [
        "Your Constitution score is 19 while you wear this amulet. It has no effect on you if your Constitution is already 19 or higher without it.",
      ],
      [
        "Votre score de Constitution est de 19 lorsque vous portez cette amulette. Elle n'a aucun effet si votre Constitution est déjà de 19 ou plus sans elle.",
      ],
      true,
    ),
    name: EquipmentName.AMULET_OF_HEALTH,
    setScore: { ability: Ability.CONSTITUTION, score: 19 },
  },
  {
    ...base(
      [
        "Inside this heavy cloth bag are 3d4 dry beans. The bag weighs 1/2 pound plus 1/4 pound for each bean it contains.",
        "If you dump the bag's contents out on the ground, they explode in a 10-foot radius, extending from the beans. Each creature in the area, including you, must make a DC 15 Dexterity saving throw, taking 5d4 fire damage on a failed save, or half as much damage on a successful one. The fire ignites flammable objects in the area that aren't being worn or carried.",
        "If you remove a bean from the bag, plant it in dirt or sand, and then water it, the bean produces an effect 1 minute later from the ground where it was planted. The DM can choose an effect from the following table, determine it randomly, or create an effect.",
        createDescriptionTable(
          ["d100", "Effect"],
          [
            [
              "01",
              "5d4 toadstools sprout. If a creature eats a toadstool, roll any die. On an odd roll, the eater must succeed on a DC 15 Constitution saving throw or take 5d6 poison damage and become poisoned for 1 hour. On an even roll, the eater gains 5d6 temporary hit points for 1 hour.",
            ],
            [
              "02-10",
              "A geyser erupts and spouts water, beer, berry juice, tea, vinegar, wine, or oil (DM's choice) 30 feet into the air for 1d12 rounds.",
            ],
            [
              "11-20",
              "A treant sprouts. There's a 50 percent chance that the treant is chaotic evil and attacks.",
            ],
            [
              "21-30",
              "An animate, immobile stone statue in your likeness rises. It makes verbal threats against you. If you leave it and others come near, it describes you as the most heinous of villains and directs the newcomers to find and attack you. If you are on the same plane of existence as the statue, it knows where you are. The statue becomes inanimate after 24 hours.",
            ],
            [
              "31-40",
              "A campfire with blue flames springs forth and burns for 24 hours (or until it is extinguished).",
            ],
            ["41-50", "1d6 + 6 shriekers sprout"],
            [
              "51-60",
              "1d4 + 8 bright pink toads crawl forth. Whenever a toad is touched, it transforms into a Large or smaller monster of the DM's choice. The monster remains for 1 minute, then disappears in a puff of bright pink smoke.",
            ],
            ["61-70", "A hungry bulette burrows up and attacks."],
            [
              "71-80",
              "A fruit tree grows. It has 1d10 + 20 fruit, 1d8 of which act as randomly determined magic potions, while one acts as an ingested poison of the DM's choice. The tree vanishes after 1 hour. Picked fruit remains, retaining any magic for 30 days.",
            ],
            [
              "81-90",
              "A nest of 1d4 + 3 eggs springs up. Any creature that eats an egg must make a DC 20 Constitution saving throw. On a successful save, a creature permanently increases its lowest ability score by 1, randomly choosing among equally low scores. On a failed save, the creature takes 10d6 force damage from an internal magical explosion.",
            ],
            [
              "91-99",
              "A pyramid with a 60-foot‐square base bursts upward. Inside is a sarcophagus containing a mummy lord. The pyramid is treated as the mummy lord's lair, and its sarcophagus contains treasure of the DM's choice.",
            ],
            [
              "00",
              "A giant beanstalk sprouts, growing to a height of the DM's choice. The top leads where the DM chooses, such as to a great view, a cloud giant's castle, or a different plane of existence.",
            ],
          ],
        ),
      ],
      [
        "Ce sac en tissu épais contient 3d4 haricots secs. Le sac pèse 1/2 livre, plus 1/4 de livre par grain de haricot qu'il contient.",
        "Si vous videz le contenu du sac au sol, les gerbes explosent dans un rayon de 10 pieds. Chaque créature dans la zone, vous y compris, doit réussir un jet de sauvegarde de Dextérité DC 15. En cas d'échec, elle subit 5d4 dégâts de feu; en cas de réussite, elle n'en subit que la moitié. Le feu enflamme les objets inflammables présents dans la zone qui ne sont ni portés ni transportés.",
        "Si vous retirez un haricot du sachet, le plantez dans de la terre ou du sable, puis l'arrosez, le haricot produira un effet une minute plus tard, à l'endroit où il a été planté. Le DM peut choisir un effet dans le tableau suivant, le déterminer aléatoirement ou en créer un.",
        createDescriptionTable(
          ["d100", "Effet"],
          [
            [
              "01",
              "5d4 champignons poussent. Si une créature mange un champignon, lancez un dé. Sur un résultat impair, elle doit réussir un jet de sauvegarde de Constitution DC 15 ou subir 5d6 dégâts de poison et être empoisonnée pendant 1 heure. Sur un résultat pair, elle gagne 5d6 points de vie temporaires pendant 1 heure.",
            ],
            [
              "02-10",
              "Un geyser entre en éruption et projette de l'eau, de la bière, du jus de baies, du thé, du vinaigre, du vin ou de l'huile (au choix du DM) à 30 pieds de hauteur pendant 1d12 rounds.",
            ],
            [
              "11-20",
              "Un tréant apparaît. Il y a 50 % de chances qu'il soit chaotique mauvais et qu'il attaque.",
            ],
            [
              "21-30",
              "Une statue de pierre animée et immobile à votre effigie se dresse. Elle profère des menaces à votre encontre. Si vous la quittez et que d'autres s'approchent, elle vous décrit comme le pire des scélérats et ordonne aux nouveaux venus de vous trouver et de vous attaquer. Si vous vous trouvez sur le même plan d'existence que la statue, elle sait où vous vous trouvez. La statue redevient inanimée après 24 heures.",
            ],
            [
              "31-40",
              "Un feu de camp aux flammes bleues jaillit et brûle pendant 24 heures (ou jusqu'à ce qu'il s'éteigne).",
            ],
            ["41-50", "1d6 + 6 criards poussent"],
            [
              "51-60",
              "1d4 + 8 crapauds rose vif rampent surgir. Lorsqu'un crapaud est touché, il se transforme en un monstre de taille Grande ou inférieure, au choix du DM. Le monstre reste en place pendant 1 minute, puis disparaît dans un nuage de fumée rose vif.",
            ],
            ["61-70", "Une bulette affamée s'enfouit et attaque."],
            [
              "71-80",
              "Un arbre fruitier pousse. Il porte 1d10 + 20 fruits, dont 1d8 agissent comme des potions magiques aléatoires, tandis qu'un fruit, choisi par le DM, est un poison. L'arbre disparaît au bout d'une heure. Les fruits cueillis restent sur place et conservent leurs propriétés magiques pendant 30 jours.",
            ],
            [
              "81-90",
              "Un nid contenant 1d4 + 3 œufs apparaît. Toute créature qui mange un œuf doit réussir un jet de sauvegarde de Constitution DC 20. En cas de réussite, la créature augmente définitivement sa caractéristique la plus faible de 1, choisie aléatoirement parmi les valeurs égales et égales. En cas d'échec, la créature subit 10d6 dégâts de force suite à une explosion magique interne.",
            ],
            [
              "91-99",
              "Une pyramide à base carrée de 60 pieds de côté s'élève majestueusement. À l'intérieur se trouve un sarcophage renfermant la momie d'un seigneur. La pyramide sert de repaire à ce seigneur, et son sarcophage contient un trésor au choix du Maître du Jeu.",
            ],
            [
              "00",
              "Un haricot géant jaillit et pousse jusqu'à une hauteur choisie par le DM. Son sommet mène là où le DM le souhaite : un panorama exceptionnel, le château d'un géant des nuages ​ou un autre plan d'existence.",
            ],
          ],
        ),
      ],
    ),
    name: EquipmentName.BAG_OF_BEANS,
  },
  {
    ...base(
      [
        "This small black sphere measures 3/4 of an inch in diameter and weighs an ounce. Typically, 1d4 + 4 beads of force are found together.",
        "You can use an action to throw the bead up to 60 feet. The bead explodes on impact and is destroyed. Each creature within a 10-foot radius of where the bead landed must succeed on a DC 15 Dexterity saving throw or take 5d4 force damage. A sphere of transparent force then encloses the area for 1 minute. Any creature that failed the save and is completely within the area is trapped inside this sphere. Creatures that succeeded on the save, or are partially within the area, are pushed away from the center of the sphere until they are no longer inside it. Only breathable air can pass through the sphere's wall. No attack or other effect can.",
        "An enclosed creature can use its action to push against the sphere's wall, moving the sphere up to half the creature's walking speed. The sphere can be picked up, and its magic causes it to weigh only 1 pound, regardless of the weight of creatures inside.",
      ],
      [
        "Cette petite sphère noire mesure 3/4 de pouce de diamètre et pèse une once. On y trouve généralement 1d4 + 4 perles de force.",
        "Vous pouvez utiliser une action pour lancer la perle jusqu'à 60 pieds. La perle explose à l'impact et est détruite. Chaque créature dans un rayon de 10 pieds autour du point d'impact doit réussir un jet de sauvegarde de Dextérité DC 15 ou subir 5d4 dégâts de force. Une sphère de force transparente enveloppe alors la zone pendant 1 minute. Toute créature ayant raté son jet de sauvegarde et se trouvant entièrement dans la zone est piégée à l'intérieur de cette sphère. Les créatures ayant réussi leur jet de sauvegarde, ou se trouvant partiellement dans la zone, sont repoussées du centre de la sphère jusqu'à ce qu'elles en sortent. Seul l'air respirable peut traverser la paroi de la sphère. Aucune attaque ni aucun autre effet ne le peut.",
        "Une créature enfermée dans une sphère peut utiliser son action pour pousser contre sa paroi, déplaçant celle-ci jusqu'à la moitié de sa vitesse de déplacement. La sphère peut être ramassée, et sa magie fait qu'elle ne pèse que 1 livre, quel que soit le poids des créatures à l'intérieur.",
      ],
    ),
    name: EquipmentName.BEAD_OF_FORCE,
  },
  {
    ...base(
      [
        "While wearing this belt, you gain the following benefits:",
        "<strong>Dwarvish.</strong> You know Dwarvish.",
        "<strong>Friend of Dwarvenkind.</strong> You have Advantage on Charisma (Persuasion) checks made to interact with dwarves and duergar.",
        "<strong>Toughness.</strong> Your Constitution increases by 2, to a maximum of 20.",
        "In addition, while attuned to the belt, you have a 50 percent chance each day at dawn of growing a full beard if you can grow one, or a thicker beard if you already have one.",
        "If you aren't a dwarf or duergar, you gain the following additional benefits while wearing the belt:",
        "<strong>Darkvision.</strong> You have Darkvision with a range of 60 feet.",
        "<strong>Resilience.</strong></strong> You have Resistance to Poison damage. You also have Advantage on saving throws you make to avoid or end the Poisoned condition.",
      ],
      [
        "Le port de cette ceinture vous apporte les avantages suivants:",
        "<strong>Nain.</strong> Vous connaissez le langage Nain.",
        "<strong>Ami des nains.</strong> Vous avez un avantage aux jets de Charisme (Persuasion) effectués pour interagir avec les nains et les duergars.",
        "<strong>Robustesse.</strong> Votre Constitution augmente de 2, jusqu'à un maximum de 20.",
        "De plus, en étant en harmonie avec la ceinture, vous avez 50 % de chances chaque jour à l'aube de faire pousser une barbe complète si vous pouvez en avoir une, ou une barbe plus épaisse si vous en avez déjà une.",
        "Si vous n'êtes ni un nain ni un duergar, vous bénéficiez des avantagpes supplémentaires suivants lorsque vous portez la ceinture:",
        "<strong>Vision dans le noir.</strong> Vous disposez d'une vision nocturne d'une portée de 60 pieds.",
        "<strong>Résilience.</strong> Vous êtes résistant aux dégâts de poison. Vous bénéficiez également d'un avantage aux jets de sauvegarde effectués pour éviter ou mettre fin à l'état empoisonné.",
      ],
      true,
    ),
    name: EquipmentName.BELT_OF_DWARVENKIND,
    languages: [DWARVISH],
    damageResistance: [{ type: DamageType.POISON }],
    conditionAdvantage: [
      {
        name: Condition.POISONED,
        en: "against being poisoned",
        fr: "contre le poison",
      },
    ],
    sight: { Darkvision: 60, Blindsight: 0, Tremorsense: 0, Truesight: 0 },
    abilitiesBonus: [{ ability: Ability.CONSTITUTION, bonus: 2 }],
    skillAdvantage: [
      {
        name: SkillName.PERSUASION,
        en: "to interact with dwarves and duergar",
        fr: "pour interagir avec les nains et les duergars",
      },
    ],
  },
  ...[
    {
      rarity: Rarity.RARE,
      name: EquipmentName.BELT_OF_HILL_GIANT_STRENGTH,
      strength: 21,
    },
    {
      rarity: Rarity.VERY_RARE,
      name: EquipmentName.BELT_OF_FROST_GIANT_STRENGTH,
      strength: 23,
    },
    {
      rarity: Rarity.VERY_RARE,
      name: EquipmentName.BELT_OF_STONE_GIANT_STRENGTH,
      strength: 23,
    },
    {
      rarity: Rarity.VERY_RARE,
      name: EquipmentName.BELT_OF_FIRE_GIANT_STRENGTH,
      strength: 25,
    },
    {
      rarity: Rarity.LEGENDARY,
      name: EquipmentName.BELT_OF_CLOUD_GIANT_STRENGTH,
      strength: 27,
    },
    {
      rarity: Rarity.LEGENDARY,
      name: EquipmentName.BELT_OF_STORM_GIANT_STRENGTH,
      strength: 29,
    },
  ].map((giantBelt) => ({
    ...base(
      [
        `While wearing this belt, your Strength score changes to ${giantBelt.strength}. The item has no effect on you if your Strength without the belt is equal to or greater than ${giantBelt.strength}.`,
      ],
      [
        `Lorsque vous portez cette ceinture, votre score de Force passe à ${giantBelt.strength}. Cet objet n'a aucun effet si votre Force sans la ceinture est égale ou supérieure à ${giantBelt.strength}.`,
      ],
      true,
    ),
    name: giantBelt.name,
    rarity: giantBelt.rarity,
    setScore: { ability: Ability.STRENGTH, score: giantBelt.strength },
  })),
  {
    ...base(
      ["While you wear these boots, you can cast Levitate on yourself."],
      [
        "Lorsque vous portez ces bottes, vous pouvez lancer le sort Lévitation sur vous-même.",
      ],
      true,
    ),
    name: EquipmentName.BOOTS_OF_LEVITATION,
    spells: [{ name: SpellName.LEVITATE, cost: 0 }],
  },
  {
    ...base(
      [
        "While you wear these boots, you can take a Bonus Action to click the boots’ heels together. If you do, the boots double your Speed, and any creature that makes an Opportunity Attack against you has Disadvantage on the attack roll. If you click your heels together again, you end the effect.",
        "When you’ve used the boots’ property for a total of 10 minutes, the magic ceases to function for you until you finish a Long Rest.",
      ],
      [
        "Lorsque vous portez ces bottes, vous pouvez utiliser une action bonus pour claquer les talons. Dans ce cas, votre vitesse est doublée et toute créature effectuant une attaque d'opportunité contre vous subit un désavantage à son jet d'attaque. Si vous claquez à nouveau les talons, l'effet prend fin.",
        "Lorsque vous aurez utilisé la propriété des bottes pendant un total de 10 minutes, la magie cessera de fonctionner pour vous jusqu'à ce que vous ayez terminé un repos long.",
      ],
      true,
    ),
    name: EquipmentName.BOOTS_OF_SPEED,
  },
  {
    ...base(
      [
        "While this bowl is filled with water, you can use an action to speak the bowl's command word and summon a water elemental, as if you had cast the Conjure Elemental spell. The bowl can't be used this way again until the next dawn.",
        "The bowl is about 1 foot in diameter and half as deep. It weighs 3 pounds and holds about 3 gallons.",
      ],
      [
        "Tant que ce bol est rempli d'eau, vous pouvez utiliser une action pour prononcer le mot de commande du bol et invoquer un élémentaire d'eau, comme si vous aviez lancé le sort Invoquer un élémentaire. Le bol ne peut être utilisé de cette manière qu'à l'aube suivante.",
        "Le bol mesure environ 1 pied de diamètre et environ la moitié en profondeur. Il pèse 3 livres et contient environ 3 gallons.",
      ],
    ),
    name: EquipmentName.BOWL_OF_CAMMANDING_WATER_ELEMENTALS,
    weight: 3,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
    spells: [{ name: SpellName.CONJURE_ELEMENTAL, cost: 1 }],
  },
  {
    ...base(
      [
        "While wearing these bracers, you gain a +2 bonus to Armor Class if you are wearing no armor and using no Shield.",
      ],
      [
        "Lorsque vous portez ces brassards, vous obtenez un bonus de +2 à votre classe d'armure si vous ne portez aucune armure et n'utilisez aucun bouclier.",
      ],
      true,
    ),
    name: EquipmentName.BRACERS_OF_DEFENSE,
    armorClassBonusWithoutArmorOrShield: 2,
  },
  {
    ...base(
      [
        "While a fire burns in this brass brazier, you can use an action to speak the brazier’s command word and summon a fire elemental, as if you had cast the Conjure Elemental spell. The brazier can’t be used this way again until the next dawn.",
        "The brazier weighs 5 pounds.",
      ],
      [
        "Tant qu'un feu brûle dans ce brasero en laiton, vous pouvez utiliser une action pour prononcer le mot de commande du brasero et invoquer un élémentaire de feu, comme si vous aviez lancé le sort Invoquer un élémentaire. Le brasero ne pourra plus être utilisé de cette manière avant l'aube suivante.",
        "Le brasero pèse 5 livres.",
      ],
    ),
    name: EquipmentName.BRAZIER_OF_COMMANDING_FIRE_ELEMENTAL,
    weight: 5,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
    spells: [{ name: SpellName.CONJURE_ELEMENTAL, cost: 1 }],
  },
  {
    ...base(
      [
        "This cape smells faintly of brimstone. While wearing it, you can use it to cast the Dimension Door spell as an action. This property of the cape can't be used again until the next dawn.",
        "When you disappear, you leave behind a cloud of smoke, and you appear in a similar cloud of smoke at your destination. The smoke lightly obscures the space you left and the space you appear in, and it dissipates at the end of your next turn. A light or stronger wind disperses the smoke.",
      ],
      [
        "Cette cape dégage une légère odeur de soufre. En la portant, vous pouvez lancer le sort Porte dimensionnelle par une action. Cette propriété de la cape ne peut être utilisée à nouveau qu'à l'aube suivante.",
        "Lorsque vous disparaissez, vous laissez derrière vous un nuage de fumée, et vous réapparaissez dans un nuage similaire à votre destination. La fumée obscurcit légèrement l'espace que vous avez quitté et celui où vous apparaissez, et elle se dissipe à la fin de votre prochain tour. Un vent léger ou plus fort disperse la fumée.",
      ],
    ),
    name: EquipmentName.CAPE_OF_THE_MOUNTEBANK,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
    spells: [{ name: SpellName.DIMENSION_DOOR, cost: 1 }],
  },
  {
    ...base(
      [
        "While incense is burning in this censer, you can use an action to speak the censer's command word and summon an air elemental, as if you had cast the Conjure Elemental spell. The censer can't be used this way again until the next dawn.",
        "This 6-inch-wide, 1-foot-high vessel resembles a chalice with a decorated lid. It weighs 1 pound.",
      ],
      [
        "Tant que l'encens brûle dans cet encensoir, vous pouvez utiliser une action pour prononcer le mot de commande de l'encensoir et invoquer un élémentaire d'air, comme si vous aviez lancé le sort Invoquer un élémentaire. L'encensoir ne peut être utilisé de cette manière qu'à l'aube suivante.",
        "Ce récipient de 6 pouces de diamètre et 1 pied de hauteur ressemble à un calice avec un couvercle décoré. Il pèse 1 livre.",
      ],
    ),
    name: EquipmentName.CENSER_OF_CONTROLLING_AIR_ELEMENTALS,
    weight: 1,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
    spells: [{ name: SpellName.CONJURE_ELEMENTAL, cost: 1 }],
  },
  {
    ...base(
      [
        "This hollow metal tube measures about 1 foot long and weighs 1 pound. You can strike it as an action, pointing it at an object within 120 feet of you that can be opened, such as a door, lid, or lock. The chime issues a clear tone, and one lock or latch on the object opens unless the sound can't reach the object. If no locks or latches remain, the object itself opens.",
        "The chime can be used ten times. After the tenth time, it cracks and becomes useless.",
      ],
      [
        "Ce tube métallique creux mesure environ 1 pied de long et pèse 1 livre. Il suffit de le frapper en le pointant vers un objet ouvrable situé à moins de 120 pieds, comme une porte, un couvercle ou une serrure. Le carillon émet un son clair; si le son ne parvient pas à l'objet, une serrure ou un loquet s'ouvre. Si aucune serrure ou loquet n'est ouvert, l'objet s'ouvre de lui-même.",
        "La clochette peut être utilisée dix fois. Après la dixième utilisation, elle se fissure et devient inutilisable.",
      ],
    ),
    name: EquipmentName.CHIME_OF_OPENING,
    weight: 1,
    uses: { amount: 10, recharge: SlotRecharge.NONE, rechargeAmount: 0 },
  },
  {
    ...base(
      [
        "While you wear this cloak, it projects an illusion that makes you appear to be standing in a place near your actual location, causing any creature to have disadvantage on attack rolls against you. If you take damage, the property ceases to function until the start of your next turn. This property is suppressed while you are incapacitated, restrained, or otherwise unable to move.",
      ],
      [
        "Tant que vous portez cette cape, elle projette une illusion vous faisant apparaître comme si vous vous trouviez à proximité de votre position réelle, ce qui impose un désavantage aux jets d'attaque contre vous. Si vous subissez des dégâts, cet effet cesse jusqu'au début de votre prochain tour. Cet effet est supprimé si vous êtes incapable d'agir, entravé ou immobilisé.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_DISPLACEMENT,
  },
  {
    ...base(
      [
        "While wearing this cloak, you have advantage on Dexterity (Stealth) checks. In an area of Dim Light or Darkness, you can grip the edges of the cloak and use it to gain a Fly Speed of 40 feet. If you ever fail to grip the cloak’s edges while flying in this way, or if you are no longer in Dim Light or Darkness, you lose this Fly Speed.",
        "While wearing the cloak in an area of Dim Light or Darkness, you can cast Polymorph on yourself, shape-shifting into a Bat. While in that form, you retain your Intelligence, Wisdom, and Charisma scores. The cloak can’t be used this way again until the next dawn.",
      ],
      [
        "Lorsque vous portez cette cape, vous bénéficiez d'un avantage aux jets de Dextérité (Discrétion). Dans une zone de faible luminosité ou d'obscurité, vous pouvez saisir les bords de la cape et l'utiliser pour obtenir une vitesse de vol de 40 pieds. Si vous ne parvenez pas à vous agripper aux bords de la cape en volant de cette manière, ou si vous n'êtes plus dans une zone de faible luminosité ou d'obscurité, vous perdez cette vitesse de vol.",
        "Lorsque vous portez la cape dans une zone de faible luminosité ou d'obscurité, vous pouvez lancer le sort Polymorphe sur vous-même et vous transformer en chauve-souris. Sous cette forme, vous conservez vos scores d'Intelligence, de Sagesse et de Charisme. La cape ne peut être utilisée de cette manière qu'à l'aube suivante.",
      ],
      true,
    ),
    name: EquipmentName.CLOAK_OF_THE_BAT,
    skillAdvantage: [{ name: SkillName.STEALTH }],
  },
  {
    ...base(
      [
        "This cube is about an inch across. Each face has a distinct marking on it that can be pressed. The cube starts with 36 charges, and it regains 1d20 expended charges daily at dawn.",
        "You can use an action to press one of the cube's faces, expending a number of charges based on the chosen face, as shown in the Cube of Force Faces table. Each face has a different effect. If the cube has insufficient charges remaining, nothing happens. Otherwise, a barrier of invisible force springs into existence, forming a cube 15 feet on a side. The barrier is centered on you, moves with you, and lasts for 1 minute, until you use an action to press the cube's sixth face, or the cube runs out of charges. You can change the barrier's effect by pressing a different face of the cube and expending the requisite number of charges, resetting the duration.",
        "If your movement causes the barrier to come into contact with a solid object that can't pass through the cube, you can't move any closer to that object as long as the barrier remains.",
        createDescriptionTable(
          ["Face", "Charges", "Effect"],
          [
            [1, 1, "Gases, wind, and fog can't pass through the barrier."],
            [
              2,
              2,
              "Nonliving matter can't pass through the barrier. Walls, floors, and ceilings can pass through at your discretion.",
            ],
            [3, 3, "Living matter can't pass through the barrier."],
            [4, 4, "Spell effects can't pass through the barrier."],
            [
              5,
              5,
              "Nothing can pass through the barrier. Walls, floors, and ceilings can pass through at your discretion.",
            ],
            [6, 0, "The barrier deactivates."],
          ],
        ),
      ],
      [
        "Ce cube mesure environ un pouce de côté. Chaque face présente un marquage distinct sur lequel on peut appuyer. Le cube possède initialement 36 charges et récupère 1d20 charges dépensées chaque jour à l'aube.",
        "Vous pouvez utiliser une action pour appuyer sur l'une des faces du cube, dépensant ainsi un certain nombre de charges selon la face choisie, comme indiqué dans le tableau des faces du Cube de Force. Chaque face a un effet différent. Si le cube n'a plus assez de charges, rien ne se passe. Sinon, une barrière de force invisible surgit, formant un cube de 15 pieds de côté. La barrière est centrée sur vous, se déplace avec vous et dure 1 minute, jusqu'à ce que vous utilisiez une action pour appuyer sur la sixième face du cube, ou jusqu'à ce que le cube soit à court de charges. Vous pouvez modifier l'effet de la barrière en appuyant sur une autre face du cube et en dépensant le nombre de charges requis, ce qui réinitialise sa durée.",
        "Si votre mouvement amène la barrière à entrer en contact avec un objet solide qui ne peut pas traverser le cube, vous ne pouvez plus vous rapprocher de cet objet tant que la barrière reste en place.",
        createDescriptionTable(
          ["Face", "Charges", "Effet"],
          [
            [
              1,
              1,
              "Les gaz, le vent et le brouillard ne peuvent pas franchir la barrière.",
            ],
            [
              2,
              2,
              "La matière inanimée ne peut pas traverser la barrière. Les murs, les sols et les plafonds peuvent la traverser à votre discrétion.",
            ],
            [3, 3, "La matière vivante ne peut pas franchir cette barrière."],
            [
              4,
              4,
              "Les effets des sorts ne peuvent pas traverser la barrière.",
            ],
            [
              5,
              5,
              "Rien ne peut franchir la barrière. Les murs, les sols et les plafonds peuvent la traverser à votre discrétion.",
            ],
            [6, 0, "La barrière se désactive."],
          ],
        ),
      ],
      true,
    ),
    name: EquipmentName.CUBE_OF_FORCE,
    uses: {
      amount: 36,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(20),
    },
  },
  {
    ...base(
      [
        "You can use an action to place this 1-inch metal cube on the ground and speak its command word. The cube rapidly grows into a fortress that remains until you use an action to speak the command word that dismisses it, which works only if the fortress is empty.",
        "The fortress is a square tower, 20 feet on a side and 30 feet high, with arrow slits on all sides and a battlement atop it. Its interior is divided into two floors, with a ladder running along one wall to connect them. The ladder ends at a trapdoor leading to the roof. When activated, the tower has a small door on the side facing you. The door opens only at your command, which you can speak as a bonus action. It is immune to the Knock spell and similar magic, such as that of a chime of opening.",
        "Each creature in the area where the fortress appears must make a DC 15 Dexterity saving throw, taking 10d10 bludgeoning damage on a failed save, or half as much damage on a successful one. In either case, the creature is pushed to an unoccupied space outside but next to the fortress. Objects in the area that aren't being worn or carried take this damage and are pushed automatically.",
        "The tower is made of adamantine, and its magic prevents it from being tipped over. The roof, the door, and the walls each have 100 hit points, immunity to damage from nonmagical weapons excluding siege weapons, and resistance to all other damage. Only a Wish spell can repair the fortress (this use of the spell counts as replicating a spell of 8th level or lower). Each casting of Wish causes the roof, the door, or one wall to regain 50 hit points.",
      ],
      [
        "Vous pouvez utiliser une action pour placer ce cube métallique de 1 pouce au sol et prononcer son mot de commande. Le cube se transforme rapidement en forteresse qui reste en place jusqu'à ce que vous utilisiez une action pour prononcer le mot de commande qui la dissipe, ce qui ne fonctionne que si la forteresse est vide.",
        "La forteresse est une tour carrée, de 20 pieds de côté et de 30 pieds de haut, avec des meurtrières sur tous les côtés et un créneau à son sommet. Son intérieur est divisé en deux étages, reliés par une échelle longeant un mur. Cette échelle débouche sur une trappe menant au toit. Une fois activée, la tour révèle une petite porte sur le côté face à vous. Cette porte ne s'ouvre que sur votre ordre, que vous pouvez prononcer par une action bonus. Elle est immunisée contre le sort Déblocage et les sorts similaires, comme celui d'une sonnerie d'ouverture.",
        "Chaque créature présente dans la zone d'apparition de la forteresse doit réussir un jet de sauvegarde de Dextérité DC 15. En cas d'échec, elle subit 10d10 dégâts contondants ; en cas de réussite, elle n'en subit que la moitié. Dans les deux cas, la créature est repoussée vers un espace libre à l'extérieur, mais adjacent à la forteresse. Les objets présents dans la zone qui ne sont ni portés ni transportés subissent ces dégâts et sont automatiquement repoussés.",
        "La tour est faite d'adamantite et sa magie l'empêche de s'effondrer. Le toit, la porte et les murs possèdent chacun 100 points de vie, sont immunisés contre les dégâts des armes non magiques (à l'exception des armes de siège) et résistent à tous les autres types de dégâts. Seul le sort Souhait peut réparer la forteresse (cet usage du sort équivaut à la réplication d'un sort de niveau 8 ou inférieur). Chaque incantation de Souhait permet au toit, à la porte ou à un mur de récupérer 50 points de vie.",
      ],
    ),
    name: EquipmentName.DAERNS_INSTANT_FORTRESS,
    isContainer: true,
  },
  {
    ...base(
      [
        "You can use an action to place these shackles on an incapacitated creature. The shackles adjust to fit a creature of Small to Large size. In addition to serving as mundane manacles, the shackles prevent a creature bound by them from using any method of extradimensional movement, including teleportation or travel to a different plane of existence. They don't prevent the creature from passing through an interdimensional portal.",
        "You and any creature you designate when you use the shackles can use an action to remove them. Once every 30 days, the bound creature can make a DC 30 Strength (Athletics) check. On a success, the creature breaks free and destroys the shackles.",
      ],
      [
        "Vous pouvez utiliser une action pour placer ces chaînes sur une créature immobilisée. Les chaînes s'adaptent aux créatures de taille Petite à Grande. En plus de servir de menottes ordinaires, elles empêchent la créature qui les enchaîne d'utiliser toute méthode de déplacement extradimensionnel, y compris la téléportation ou le voyage vers un autre plan d'existence. Elles n'empêchent cependant pas la créature de traverser un portail interdimensionnel.",
        "Vous et toute créature désignée lors de l'utilisation des chaînes pouvez utiliser une action pour les retirer. Une fois tous les 30 jours, la créature enchaînée peut effectuer un jet de Force (Athlétisme) DC 30. En cas de réussite, elle se libère et détruit les chaînes.",
      ],
    ),
    name: EquipmentName.DIMENSIONAL_SHACKLES,
  },
  {
    ...base(
      [
        "This object appears as a wooden box that measures 12 inches long, 6 inches wide, and 6 inches deep. It weighs 4 pounds and floats. It can be opened to store items inside. This item also has three command words, each requiring you to use an action to speak it.",
        "One command word causes the box to unfold into a boat 10 feet long, 4 feet wide, and 2 feet deep. The boat has one pair of oars, an anchor, a mast, and a lateen sail. The boat can hold up to four Medium creatures comfortably.",
        "The second command word causes the box to unfold into a ship 24 feet long, 8 feet wide, and 6 feet deep. The ship has a deck, rowing seats, five sets of oars, a steering oar, an anchor, a deck cabin, and a mast with a square sail. The ship can hold fifteen Medium creatures comfortably.",
        "When the box becomes a vessel, its weight becomes that of a normal vessel its size, and anything that was stored in the box remains in the boat.",
        "The third command word causes the folding boat to fold back into a box, provided that no creatures are aboard. Any objects in the vessel that can't fit inside the box remain outside the box as it folds. Any objects in the vessel that can fit inside the box do so.",
      ],
      [
        "Cet objet se présente sous la forme d'une boîte en bois mesurant 12 pouces de long, 6 pouces de large et 6 pouces de profondeur. Il pèse 4 livres et flotte. On peut l'ouvrir pour y ranger des objets. Cet objet possède également trois mots de commande, chacun nécessitant une action pour être prononcé.",
        "Un mot de commande suffit à déplier la boîte pour révéler un bateau de 10 pieds de long, 4 pieds de large et 2 pieds de profondeur. Le bateau est équipé d'une paire de rames, d'une ancre, d'un mât et d'une voile latine. Il peut accueillir confortablement jusqu'à quatre créatures de taille moyenne.",
        "Le deuxième mot de commande permet de déplier la boîte pour former un navire de 24 pieds de long, 8 pieds de large et 6 pieds de profondeur. Le navire est équipé d'un pont, de sièges pour rameurs, de cinq paires de rames, d'une rame de gouvernail, d'une ancre, d'une cabine et d'un mât surmonté d'une voile carrée. Il peut accueillir confortablement quinze créatures de taille Moyenne.",
        "Lorsque la caisse se transforme en navire, son poids devient celui d'un navire normal de même taille, et tout ce qui était stocké dans la caisse reste à bord.",
        "Le troisième mot de commande permet au bateau pliable de se replier dans une boîte, à condition qu'aucune créature ne soit à bord. Tout objet se trouvant dans le bateau et ne pouvant entrer dans la boîte reste à l'extérieur lors du repliage. Tout objet pouvant entrer dans la boîte y entre.",
      ],
    ),
    name: EquipmentName.FOLDING_BOAT,
    weight: 4,
    isContainer: true,
  },
  {
    ...base(
      [
        "This gem has 3 charges. As an action, you can speak the gem's command word and expend 1 charge. For the next 10 minutes, you have truesight out to 120 feet when you peer through the gem.",
        "The gem regains 1d3 expended charges daily at dawn.",
      ],
      [
        "Cette gemme possède 3 charges. Vous pouvez l'activer en prononçant son mot de commande et en dépensant 1 charge. Pendant les 10 prochaines minutes, vous bénéficierez d'une vision nette jusqu'à 120 pieds en regardant à travers la gemme.",
        "La gemme récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
      true,
    ),
    name: EquipmentName.GEM_OF_SEEING,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      [
        "This helm has 3 charges. While wearing it, you can expend 1 charge to cast Teleport from it. The helm regains 1d3 expended charges daily at dawn.",
      ],
      [
        "Ce heaume possède 3 charges. En le portant, vous pouvez dépenser 1 charge pour lancer le sort Téléportation. Le heaume récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
      true,
    ),
    name: EquipmentName.HELM_OF_TELEPORTATION,
    spells: [{ name: SpellName.TELEPORT, cost: 1 }],
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  {
    ...base(
      [
        "This backpack has a central pouch and two side pouches, each of which is an extradimensional space. Each side pouch can hold up to 20 pounds of material, not exceeding a volume of 2 cubic feet. The large central pouch can hold up to 8 cubic feet or 80 pounds of material. The backpack always weighs 5 pounds, regardless of its contents.",
        "Placing an object in the haversack follows the normal rules for interacting with objects. Retrieving an item from the haversack requires you to use an action. When you reach into the haversack for a specific item, the item is always magically on top.",
        "The haversack has a few limitations. If it is overloaded, or if a sharp object pierces it or tears it, the haversack ruptures and is destroyed. If the haversack is destroyed, its contents are lost forever, although an artifact always turns up again somewhere. If the haversack is turned inside out, its contents spill forth, unharmed, and the haversack must be put right before it can be used again. If a breathing creature is placed within the haversack, the creature can survive for up to 10 minutes, after which time it begins to suffocate.",
        "Placing the haversack inside an extradimensional space created by a bag of holding, portable hole, or similar item instantly destroys both items and opens a gate to the Astral Plane. The gate originates where the one item was placed inside the other. Any creature within 10 feet of the gate is sucked through it and deposited in a random location on the Astral Plane. The gate then closes. The gate is one-way only and can't be reopened.",
      ],
      [
        "Ce sac à dos possède une poche centrale et deux poches latérales, chacune étant un espace extradimensionnel. Chaque poche latérale peut contenir jusqu'à 20 livres de matériau, sans dépasser un volume de 2 pieds cubes. La grande poche centrale peut contenir jusqu'à 8 pieds cubes ou 80 livres de matériau. Le sac à dos pèse toujours 5 livres, quel que soit son contenu.",
        "Placer un objet dans le sac à dos suit les règles habituelles d'interaction avec les objets. Récupérer un objet du sac à dos nécessite une action. Lorsque vous cherchez un objet spécifique dans le sac à dos, celui-ci apparaît toujours comme par magie au-dessus.",
        "Le sac à dos présente quelques limitations. S'il est surchargé, ou si un objet pointu le perce ou le déchire, il se rompt et est détruit. Si le sac à dos est détruit, son contenu est perdu à jamais, bien qu'un artefact réapparaisse toujours quelque part. Si le sac à dos est retourné, son contenu se répand intact, et il faut le remettre à l'endroit avant de pouvoir l'utiliser à nouveau. Si une créature respirante est placée dans le sac à dos, elle peut survivre jusqu'à 10 minutes, après quoi elle commence à suffoquer.",
        "Placer le sac à dos dans un espace extradimensionnel créé par un sac sans fond, un trou portable ou un objet similaire détruit instantanément les deux objets et ouvre un portail vers le plan astral. Ce portail prend naissance à l'endroit où un objet a été placé dans l'autre. Toute créature se trouvant à moins de 10 pieds du portail est aspirée à travers celui-ci et déposée à un endroit aléatoire du plan astral. Le portail se referme ensuite. Il est à sens unique et ne peut être rouvert.",
      ],
    ),
    name: EquipmentName.HEWARDS_HANDY_HAVERSACK,
    weight: 5,
    isContainer: true,
    capacity: 120,
  },
  {
    ...base(
      [
        "You can use an action to speak the horn's command word and then blow the horn, which emits a thunderous blast in a 30-foot cone that is audible 600 feet away. Each creature in the cone must make a DC 15 Constitution saving throw. On a failed save, a creature takes 5d6 thunder damage and is deafened for 1 minute. On a successful save, a creature takes half as much damage and isn't deafened. Creatures and objects made of glass or crystal have disadvantage on the saving throw and take 10d6 thunder damage instead of 5d6.",
        "Each use of the horn's magic has a 20 percent chance of causing the horn to explode. The explosion deals 10d6 fire damage to the blower and destroys the horn.",
      ],
      [
        "Vous pouvez utiliser une action pour prononcer le mot de commande du cor, puis souffler dedans. Un coup de tonnerre retentit alors dans un cône de 30 pieds de diamètre, audible à 600 pieds. Chaque créature dans le cône doit réussir un jet de sauvegarde de Constitution DC 15. En cas d'échec, elle subit 5d6 dégâts de tonnerre et est assourdie pendant 1 minute. En cas de réussite, elle subit la moitié des dégâts et n'est pas assourdie. Les créatures et objets en verre ou en cristal ont un désavantage à ce jet de sauvegarde et subissent 10d6 dégâts de tonnerre au lieu de 5d6.",
        "Chaque utilisation du pouvoir magique du cor a 20 % de chances de provoquer son explosion. L'explosion inflige 10d6 dégâts de feu au sonneur et détruit le cor.",
      ],
    ),
    name: EquipmentName.HORN_OF_BLASTING,
    weight: 5,
  },
  ...[
    {
      name: EquipmentName.HORN_OF_VALHALLA_SILVER,
      summoned: "2d4 + 2",
      rarity: Rarity.RARE,
    },
    {
      name: EquipmentName.HORN_OF_VALHALLA_BRASS,
      summoned: "3d4 + 3",
      rarity: Rarity.RARE,
      requirement: { en: "simple weapons", fr: "armes simples" },
    },
    {
      name: EquipmentName.HORN_OF_VALHALLA_BRONZE,
      summoned: "4d4 + 4",
      rarity: Rarity.VERY_RARE,
      requirement: { en: "medium armor", fr: "armures moyennes" },
    },
    {
      name: EquipmentName.HORN_OF_VALHALLA_IRON,
      summoned: "5d4 + 5",
      rarity: Rarity.LEGENDARY,
      requirement: { en: "martial weapons", fr: "armes de guerre" },
    },
  ].map((horn) => ({
    ...base(
      [
        `You can use an action to blow this horn. In response, ${horn.summoned} warrior spirits from the Valhalla appear within 60 feet of you. They use the statistics of a berserker. They return to Valhalla after 1 hour or when they drop to 0 hit points. Once you use the horn, it can't be used again until 7 days have passed.`,
        horn.requirement
          ? `If you blow the horn without having proficiency with all ${horn.requirement.en}, the summoned berserkers attack you. If you meet the requirement, they are friendly to you and your companions and follow your commands.`
          : "",
      ],
      [
        `Vous pouvez utiliser une action pour sonner de cette corne. En réponse, ${horn.summoned} esprits guerriers du Valhalla apparaissent à moins de 60 pieds de vous. Leurs statistiques sont celles d'un berserker. Ils retournent au Valhalla après 1 heure ou lorsqu'ils tombent à 0 point de vie. Une fois utilisée, la corne ne peut être réutilisée qu'après 7 jours.`,
        horn.requirement
          ? `Si vous sonnez du cor sans maîtriser toutes les ${horn.requirement.fr}, les berserkers invoqués vous attaqueront. Si vous remplissez les conditions requises, ils seront amicaux envers vous et vos compagnons et obéiront à vos ordres.`
          : "",
      ],
    ),
    name: horn.name,
    rarity: horn.rarity,
  })),
  {
    ...base(
      [
        "These iron horseshoes come in a set of four. While all four shoes are affixed to the hooves of a horse or similar creature, they increase the creature's walking speed by 30 feet.",
      ],
      [
        "Ces fers à cheval en fer sont vendus par lot de quatre. Tant que les quatre fers sont fixés aux sabots d'un cheval ou d'une créature similaire, ils augmentent la vitesse de marche de la créature de 30 pieds.",
      ],
    ),
    name: EquipmentName.HORSESHOE_OF_SPEED,
    speedBoost: 30,
    speedBoostType: SpeedType.WALKING,
  },
  ...[
    {
      name: EquipmentName.IOUN_STONE_OF_ABSORPTION,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "While this pale lavender ellipsoid orbits your head, you can use your reaction to cancel a spell of 4th level or lower cast by a creature you can see and targeting only you.",
        "Once the stone has canceled 20 levels of spells, it burns out and turns dull gray, losing its magic. If you are targeted by a spell whose level is higher than the number of spell levels the stone has left, the stone can't cancel it.",
      ],
      descriptionFr: [
        "Tant que cet ellipsoïde lavande pâle orbite autour de votre tête, vous pouvez utiliser votre réaction pour annuler un sort de niveau 4 ou inférieur lancé par une créature que vous pouvez voir et qui vous cible uniquement.",
        "Once the stone has canceled 20 levels of spells, it burns out and turns dull gray, losing its magic. If you are targeted by a spell whose level is higher than the number of spell levels the stone has left, the stone can't cancel it.",
      ],
      uses: { amount: 20, recharge: SlotRecharge.NONE, rechargeAmount: 0 },
    },
    {
      name: EquipmentName.IOUN_STONE_OF_AGILITY,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "Your Dexterity score increases by 2, to a maximum of 20, while this deep red sphere orbits your head.",
      ],
      descriptionFr: [
        "Votre score de Dextérité augmente de 2, jusqu'à un maximum de 20, tandis que cette sphère rouge foncé orbite autour de votre tête.",
      ],
      abilitiesBonus: [{ ability: Ability.DEXTERITY, bonus: 2 }],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_AWARENESS,
      rarity: Rarity.RARE,
      descriptionEn: [
        "You can't be surprised while this dark blue rhomboid orbits your head.",
      ],
      descriptionFr: [
        "Impossible d'être surpris pendant que ce losange bleu foncé orbite autour de votre tête.",
      ],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_FORTITUDE,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "Your Constitution score increases by 2, to a maximum of 20, while this pink rhomboid orbits your head.",
      ],
      descriptionFr: [
        "Votre score de Constitution augmente de 2, jusqu'à un maximum de 20, tandis que ce losange rose orbite autour de votre tête.",
      ],
      abilitiesBonus: [{ ability: Ability.CONSTITUTION, bonus: 2 }],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_GREATER_ABSORPTION,
      rarity: Rarity.LEGENDARY,
      descriptionEn: [
        "While this marbled lavender and green ellipsoid orbits your head, you can use your reaction to cancel a spell of 8th level or lower cast by a creature you can see and targeting only you.",
        "Once the stone has canceled 50 levels of spells, it burns out and turns dull gray, losing its magic. If you are targeted by a spell whose level is higher than the number of spell levels the stone has left, the stone can't cancel it.",
      ],
      descriptionFr: [
        "Tant que cet ellipsoïde marbré lavande et vert orbite autour de votre tête, vous pouvez utiliser votre réaction pour annuler un sort de niveau 8 ou inférieur lancé par une créature que vous pouvez voir et qui vous cible uniquement.",
        "Une fois que la pierre a annulé des sorts de 50 niveaux, elle s'éteint et devient grisâtre, perdant ainsi sa magie. Si vous êtes la cible d'un sort dont le niveau est supérieur au nombre de niveaux de sorts restants à la pierre, celle-ci ne pourra pas l'annuler.",
      ],
      uses: { amount: 50, recharge: SlotRecharge.NONE, rechargeAmount: 0 },
    },
    {
      name: EquipmentName.IOUN_STONE_OF_INSIGHT,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "Your Wisdom score increases by 2, to a maximum of 20, while this incandescent blue sphere orbits your head.",
      ],
      descriptionFr: [
        "Votre score de Sagesse augmente de 2, jusqu'à un maximum de 20, tandis que cette sphère bleue incandescente orbite autour de votre tête.",
      ],
      abilitiesBonus: [{ ability: Ability.WISDOM, bonus: 2 }],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_INTELLECT,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "Your Intelligence score increases by 2, to a maximum of 20, while this marbled scarlet and blue sphere orbits your head.",
      ],
      descriptionFr: [
        "Votre score d'Intelligence augmente de 2, jusqu'à un maximum de 20, tandis que cette sphère marbrée écarlate et bleue orbite autour de votre tête.",
      ],
      abilitiesBonus: [{ ability: Ability.INTELLIGENCE, bonus: 2 }],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_LEADERSHIP,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "Your Charisma score increases by 2, to a maximum of 20, while this marbled pink and green sphere orbits your head.",
      ],
      descriptionFr: [
        "Votre score de Charisme augmente de 2, jusqu'à un maximum de 20, tandis que cette sphère marbrée rose et verte orbite autour de votre tête.",
      ],
      abilitiesBonus: [{ ability: Ability.CHARISMA, bonus: 2 }],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_MASTERY,
      rarity: Rarity.LEGENDARY,
      descriptionEn: [
        "Your proficiency bonus increases by 1 while this pale green prism orbits your head.",
      ],
      descriptionFr: [
        "Votre bonus de maîtrise augmente de 1 tant que ce prisme vert pâle orbite autour de votre tête.",
      ],
      proficiencyBonus: 1,
    },
    {
      name: EquipmentName.IOUN_STONE_OF_PROTECTION,
      rarity: Rarity.RARE,
      descriptionEn: [
        "You gain a +1 bonus to AC while this dusty rose prism orbits your head.",
      ],
      descriptionFr: [
        "Vous bénéficiez d'un bonus de +1 à votre CA tant que ce prisme rose poussiéreux orbite autour de votre tête.",
      ],
      armorClassBonus: 1,
    },
    {
      name: EquipmentName.IOUN_STONE_OF_REGENERATION,
      rarity: Rarity.LEGENDARY,
      descriptionEn: [
        "You regain 15 hit points at the end of each hour this pearly white spindle orbits your head, provided that you have at least 1 hit point.",
      ],
      descriptionFr: [
        "Vous récupérez 15 points de vie à la fin de chaque heure où cette sphère blanche nacrée orbite autour de votre tête, à condition d'avoir au moins 1 point de vie.",
      ],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_RESERVE,
      rarity: Rarity.RARE,
      descriptionEn: [
        "This vibrant purple prism stores spells cast into it, holding them until you use them. The stone can store up to 3 levels worth of spells at a time. When found, it contains 1d4−1 levels of stored spells chosen by the DM.",
        "Any creature can cast a spell of 1st through 3rd level into the stone by touching it as the spell is cast. The spell has no effect, other than to be stored in the stone. If the stone can't hold the spell, the spell is expended without effect. The level of the slot used to cast the spell determines how much space it uses.",
        "While this stone orbits your head, you can cast any spell stored in it. The spell uses the slot level, spell save DC, spell attack bonus, and spellcasting ability of the original caster, but is otherwise treated as if you cast the spell. The spell cast from the stone is no longer stored in it, freeing up space.",
      ],
      descriptionFr: [
        "Ce prisme d'un violet éclatant emmagasine les sorts qui y sont lancés, les conservant jusqu'à leur utilisation. La pierre peut contenir jusqu'à 3 niveaux de sorts à la fois. Lorsqu'elle est découverte, elle renferme 1d4−1 niveaux de sorts choisis par le DM.",
        "Toute créature peut lancer un sort de niveau 1 à 3 dans la pierre en la touchant au moment de l'incantation. Le sort n'a aucun effet, si ce n'est d'être stocké dans la pierre. Si la pierre ne peut pas contenir le sort, celui-ci est consommé sans effet. Le niveau de l'emplacement de sort utilisé détermine l'espace qu'il occupe.",
        "Tant que cette pierre orbite autour de votre tête, vous pouvez lancer n'importe quel sort qui y est stocké. Le sort utilise le niveau d'emplacement, le DC du jet de sauvegarde, le bonus d'attaque et la caractéristique d'incantation du lanceur d'origine, mais est par ailleurs traité comme si vous le lanciez vous-même. Le sort lancé depuis la pierre n'y est plus stocké, libérant ainsi de l'espace.",
      ],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_STRENGTH,
      rarity: Rarity.VERY_RARE,
      descriptionEn: [
        "Your Strength score increases by 2, to a maximum of 20, while this pale blue rhomboid orbits your head.",
      ],
      descriptionFr: [
        "Votre score de Force augmente de 2, jusqu'à un maximum de 20, tandis que ce losange bleu pâle orbite autour de votre tête.",
      ],
      abilitiesBonus: [{ ability: Ability.STRENGTH, bonus: 2 }],
    },
    {
      name: EquipmentName.IOUN_STONE_OF_SUSTENANCE,
      rarity: Rarity.RARE,
      descriptionEn: [
        "You don't need to eat or drink while this clear spindle orbits your head.",
      ],
      descriptionFr: [
        "Vous n'avez pas besoin de manger ni de boire pendant que cette aiguille transparente orbite autour de votre tête.",
      ],
    },
  ].map((iounStone) => ({
    ...base(
      [
        "An <strong>Ioun stone</strong> is named after Ioun, a god of knowledge and prophecy revered on some worlds. Many types of <strong>Ioun stone</strong> exist, each type a distinct combination of shape and color.",
        "When you use an action to toss one of these stones into the air, the stone orbits your head at a distance of 1d3 feet and confers a benefit to you. Thereafter, another creature must use an action to grasp or net the stone to separate it from you, either by making a successful attack roll against AC 24 or a successful DC 24 Dexterity (Acrobatics) check. You can use an action to seize and stow the stone, ending its effect.",
        "A stone has AC 24, 10 hit points, and resistance to all damage. It is considered to be an object that is being worn while it orbits your head.",
        ...iounStone.descriptionEn,
      ],
      [
        "Une <strong>pierre de Ioun</strong> doit son nom à Ioun, un dieu du savoir et des prophéties, vénéré sur certains mondes. Il existe de nombreux types de <strong>pierres de Ioun</strong> avec une forme et des couleurs spécifiques à chacune.",
        "Quand vous utilisez une action pour lancer une de ces pierres en l’air, elle se met en orbite autour de votre tête à une distance de ld3 pieds et vous confère un avantage. Par la suite, une autre créature doit utiliser une action pour attraper la pierre et la détacher de vous, soit en réussissant un jet d’attaque contre une CA de 24, soit en réussissant un test de Dextérité (Acrobaties) DC 24. Vous pouvez utiliser une action pour vous emparer de la pierre et la mettre à l’abri, ce qui met fin à son effet.",
        "Une pierre possède une CA de 24,10 points de vie et une résistance contre tous les types de dégâts. On considère que l’objet est porté quand il tourne autour de votre tête.",
        ...iounStone.descriptionFr,
      ],
      true,
    ),
    name: iounStone.name,
    rarity: iounStone.rarity,
    uses: iounStone.uses,
    abilitiesBonus: iounStone.abilitiesBonus,
    armorClassBonus: iounStone.armorClassBonus,
    proficiencyBonus: iounStone.proficiencyBonus,
  })),
  {
    ...base(
      [
        "This rusty iron sphere measures 3 inches in diameter and weighs 1 pound. You can use an action to speak the command word and throw the sphere at a Huge or smaller creature you can see within 60 feet of you. As the sphere moves through the air, it opens into a tangle of metal bands.",
        "Make a ranged attack roll with an attack bonus equal to your Dexterity modifier plus your proficiency bonus. On a hit, the target is restrained until you take a bonus action to speak the command word again to release it. Doing so, or missing with the attack, causes the bands to contract and become a sphere once more.",
        "A creature, including the one restrained, can use an action to make a DC 20 Strength check to break the iron bands. On a success, the item is destroyed, and the restrained creature is freed. If the check fails, any further attempts made by that creature automatically fail until 24 hours have elapsed.",
        "Once the bands are used, they can't be used again until the next dawn.",
      ],
      [
        "Cette sphère en fer rouillé mesure 3 pouces de diamètre et pèse 1 livre. Vous pouvez utiliser une action pour prononcer le mot de commande et lancer la sphère sur une créature de Très Grande taille ou plus petite que vous pouvez voir à moins de 60 pieds. En vol, la sphère se désagrège en un enchevêtrement de bandes métalliques.",
        "Effectuez un jet d'attaque à distance avec un bonus d'attaque égal à votre modificateur de Dextérité plus votre bonus de maîtrise. En cas de succès, la cible est entravée jusqu'à ce que vous utilisiez une action bonus pour prononcer à nouveau le mot de commande afin de la libérer. Si vous y parvenez, ou si votre attaque rate, les liens se contractent et forment à nouveau une sphère.",
        "Une créature, y compris celle qui est entravée, peut utiliser une action pour effectuer un test de Force (DC 20) afin de briser les liens de fer. En cas de réussite, l'objet est détruit et la créature entravée est libérée. En cas d'échec, toute tentative ultérieure de cette créature échouera automatiquement pendant 24 heures.",
        "Une fois utilisées, les liens ne peuvent plus être utilisées avant l'aube suivante.",
      ],
      false,
    ),
    name: EquipmentName.IRON_BANDS_OF_BILARRO,
    weight: 1,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: 1 },
  },
  {
    ...base(
      [
        "You have Advantage on saving throws against spells while you wear this cloak.",
      ],
      [
        "Vous bénéficiez d'un avantage aux jets de sauvegarde contre les sorts lorsque vous portez cette cape.",
      ],
      true,
    ),
    name: EquipmentName.MANTLE_OF_SPELL_RESISTANCE,
    spellSavingThrowAdvantage: true,
  },
  {
    ...base(
      [
        "Every shield guardian has an amulet magically linked to it. A shield guardian can have only one corresponding amulet, and if that amulet is destroyed, the shield guardian is incapacitated until a replacement amulet is created.",
        "A shield guardian’s amulet is subject to direct attack if it isn’t being worn or carried. It has AC 10, 10 hit points, and immunity to poison and psychic damage. Crafting an amulet requires 1 week and costs 1,000 gp in components.",
        "A shield guardian’s solitary focus is to protect the amulet’s wearer. The amulet’s wearer can command the guardian to attack its enemies or to guard the wielder against attack. If an attack threatens to injure the wearer, the construct can magically absorb the blow into its own body, even at a distance.",
      ],
      [
        "Chaque Gardien animé est associé à une amulette magique. Un Gardien animé ne peut posséder qu'une seule amulette, et si celle-ci est détruite, le gardien est mis hors d'état de nuire jusqu'à ce qu'une amulette de remplacement soit créée.",
        "L'amulette d'un Gardien animé est vulnérable aux attaques directes si elle n'est pas portée. Elle possède une CA de 10, 10 points de vie et est immunisée contre le poison et les dégâts psychiques. Sa fabrication prend une semaine et coûte 1000PO en composants.",
        "Le seul but d'un Gardien animé est de protéger le porteur de l'amulette. Ce dernier peut ordonner au gardien d'attaquer ses ennemis ou de le protéger contre toute attaque. Si une attaque menace de blesser le porteur, le gardien peut absorber magiquement le coup, même à distance.",
      ],
      false,
    ),
    name: EquipmentName.MASTERS_AMULET,
  },
  {
    ...base(
      [
        "This necklace has 1d6 + 3 beads hanging from it. You can use an action to detach a bead and throw it up to 60 feet away. When it reaches the end of its trajectory, the bead detonates as a 3rd-level fireball spell (save DC 15).",
        "You can hurl multiple beads, or even the whole necklace, as one action. When you do so, increase the level of the fireball by 1 for each bead beyond the first.",
      ],
      [
        "Ce collier comporte 1d6 + 3 perles. Vous pouvez utiliser une action pour détacher une perle et la lancer jusqu'à 60 pieds. Lorsqu'elle atteint le bout de sa trajectoire, la perle explose comme un sort de boule de feu de niveau 3 (jet de sauvegarde DC 15).",
        "Vous pouvez lancer plusieurs perles, voire le collier entier, en une seule action. Dans ce cas, augmentez le niveau de la boule de feu de 1 pour chaque perle supplémentaire.",
      ],
      false,
    ),
    name: EquipmentName.NECKLACE_OF_FIREBALLS,
  },
  {
    ...base(
      [
        "This necklace has 1d4 + 2 magic beads made from aquamarine, black pearl, or topaz. It also has many nonmagical beads made from stones such as amber, bloodstone, citrine, coral, jade, pearl, or quartz. If a magic bead is removed from the necklace, that bead loses its magic.",
        "Six types of magic beads exist. The DM decides the type of each bead on the necklace or determines it randomly. A necklace can have more than one bead of the same type. To use one, you must be wearing the necklace. Each bead contains a spell that you can cast from it as a bonus action (using your spell save DC if a save is necessary). Once a magic bead's spell is cast, that bead can't be used again until the next dawn.",
        createDescriptionTable(
          ["d20", "Bead of...", "Spell"],
          [
            ["1-6", "Blessing", "Bless"],
            ["7-12", "Curing", "Cure Wounds (2nd level) or Lesser Restoration"],
            ["13-16", "Favor", "Greater Restoration"],
            ["17-18", "Smiting", "Branding Smite"],
            ["19", "Summons", "Planar Ally"],
            ["20", "Wind walking", "Wind Walk"],
          ],
        ),
      ],
      [
        "Ce collier comporte 1d4 + 2 perles magiques en aigue-marine, perle noire ou topaze. Il est également orné de nombreuses perles non magiques en pierres telles que l'ambre, l'héliotrope, la citrine, le corail, le jade, la perle ou le quartz. Toute perle magique retirée du collier perd ses pouvoirs.",
        "Il existe six types de perles magiques. Le DM choisit le type de chaque perle du collier ou le détermine aléatoirement. Un collier peut comporter plusieurs perles du même type. Pour utiliser une perle, il faut porter le collier. Chaque perle renferme un sort que vous pouvez lancer par une action bonus (en utilisant votre DC de sauvegarde si nécessaire). Une fois le sort d'une perle magique lancé, celle-ci ne peut être réutilisée qu'à l'aube suivante.",
        createDescriptionTable(
          ["d20", "Perle de...", "Sort"],
          [
            ["1-6", "Bénédiction", "Bénédiction"],
            [
              "7-12",
              "Soins",
              "Soin des blessures (niveau 2) ou Restauration inférieure",
            ],
            ["13-16", "Faveur", "Restauration supérieure"],
            ["17-18", "Châtiment", "Frappe lumineuse"],
            ["19", "Invocation", "Allié planaire"],
            ["20", "Vent", "Marche sur le vent"],
          ],
        ),
      ],
      true,
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.CLERIC,
            ClassName.DRUID,
            ClassName.PALADIN,
          ]),
        en: "requires attunement by a Cleric, Druid, or Paladin",
        fr: "harmonisation requise avec un Clerc, Druide ou Paladin",
      },
    ),
    name: EquipmentName.NECKLACE_OF_PRAYER_BEADS,
    spells: [
      {
        name: SpellName.BLESS,
        cost: 1,
        maxLevel: 1,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
      {
        name: SpellName.CURE_WOUNDS,
        cost: 1,
        targetLevel: 2,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
      {
        name: SpellName.LESSER_RESTORATION,
        cost: 1,
        maxLevel: 2,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
      {
        name: SpellName.GREATER_RESTORATION,
        cost: 1,
        maxLevel: 5,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
      {
        name: SpellName.BRANDING_SMITE,
        cost: 1,
        maxLevel: 2,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
      {
        name: SpellName.PLANAR_ALLY,
        cost: 1,
        maxLevel: 6,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
      {
        name: SpellName.WIND_WALK,
        cost: 1,
        maxLevel: 6,
        useSpellcastingModifier: true,
        castingTime: { value: 1, unit: TimeUnit.BONUS_ACTION },
      },
    ],
  },
  {
    ...base(
      [
        "This delicate silver chain has a brilliant-cut black gem pendant. While you wear it, poisons have no effect on you. You are immune to the poisoned condition and have immunity to poison damage.",
      ],
      [
        "Cette délicate chaîne en argent est ornée d'un pendentif en pierre noire taille brillant. Tant que vous la portez, les poisons n'ont aucun effet sur vous. Vous êtes immunisé(e) contre l'empoisonnement et ses effets néfastes.",
      ],
      false,
    ),
    name: EquipmentName.PERIAPT_OF_PROOF_AGAINST_POISON,
    conditionImmunity: [Condition.POISONED],
    damageImmunity: [{ type: DamageType.POISON }],
  },
  {
    ...base(
      [
        "This fine black cloth, soft as silk, is folded up to the dimensions of a handkerchief. It unfolds into a circular sheet 6 feet in diameter.",
        "You can use an action to unfold a portable hole and place it on or against a solid surface, whereupon the portable hole creates an extradimensional hole 10 feet deep. The cylindrical space within the hole exists on a different plane, so it can’t be used to create open passages. Any creature inside an open portable hole can exit the hole by climbing out of it.",
        "You can use an action to close a portable hole by taking hold of the edges of the cloth and folding it up. Folding the cloth closes the hole, and any creatures or objects within remain in the extradimensional space. No matter what’s in it, the hole weighs next to nothing.",
        "If the hole is folded up, a creature within the hole’s extradimensional space can use an action to make a DC 10 Strength check. On a successful check, the creature forces its way out and appears within 5 feet of the portable hole or the creature carrying it. A breathing creature within a closed portable hole can survive for up to 10 minutes, after which time it begins to suffocate.",
        "Placing a portable hole inside an extradimensional space created by a bag of holding, handy haversack, or similar item instantly destroys both items and opens a gate to the Astral Plane. The gate originates where the one item was placed inside the other. Any creature within 10 feet of the gate is sucked through it and deposited in a random location on the Astral Plane. The gate then closes. The gate is one-way only and can’t be reopened.",
      ],
      [
        "Ce fin tissu noir, doux comme de la soie, se plie aux dimensions d'un mouchoir. Elle se déplie en une feuille circulaire de 6 pieds de diamètre.",
        "Vous pouvez utiliser une action pour déplier un trou portable et le placer sur ou contre une surface solide. Le trou portable crée alors un espace extradimensionnel de 10 pieds de profondeur. L'espace cylindrique à l'intérieur du trou se situe sur un plan différent et ne peut donc pas servir à créer des passages ouverts. Toute créature se trouvant à l'intérieur d'un trou portable ouvert peut en sortir en grimpant.",
        "Vous pouvez utiliser une action pour fermer un trou portable en saisissant les bords du tissu et en le repliant. Le tissu se ferme alors, et les créatures ou objets qui s'y trouvent restent dans l'espace extradimensionnel. Quel que soit son contenu, le trou est quasiment immatériel.",
        "Si le trou est replié, une créature se trouvant dans l'espace extradimensionnel qu'il contient peut utiliser une action pour effectuer un test de Force (DC 10). En cas de réussite, la créature parvient à s'échapper et réapparaît à moins de 5 pieds du trou portable ou de la créature qui le porte. Une créature qui respire à l'intérieur d'un trou portable fermé peut survivre jusqu'à 10 minutes, après quoi elle commence à suffoquer.",
        "Placer un puits portable dans un autre espace extradimensionnel comme un sac sans fond, un havresac magique d'Hévard ou tout autre objet similaire détruit instantanément les deux objets et ouvre un portail sur le plan Astral. Le portail ouvre vers l'endroit où était placé l'objet à l'intérieur de l'autre. Toute créature située à 10 pieds ou moins de la porte y est aspirée et laissée à une position aléatoire du plan Astral. Le portail se referme alors immédiatement. C'est un portail à sens unique qui ne peut être ré-ouvert.",
      ],
      false,
    ),
    name: EquipmentName.PORTABLE_HOLE,
    isContainer: true,
  },
  ...[
    {
      name: EquipmentName.QUAALS_FEATHER_TOKEN_ANCHOR,
      descriptionEn: [
        "You can use an action to touch the token to a boat or ship. For the next 24 hours, the vessel can't be moved by any means. Touching the token to the vessel again ends the effect. When the effect ends, the token disappears.",
      ],
      descriptionFr: [
        "Vous pouvez utiliser une action pour toucher un bateau ou un navire avec la plume. Pendant les 24 heures suivantes, le navire sera immobilisé. Toucher à nouveau le navire avec la plume met fin à l'effet. Une fois l'effet terminé, la plume disparaît.",
      ],
    },
    {
      name: EquipmentName.QUAALS_FEATHER_TOKEN_BIRD,
      descriptionEn: [
        "You can use an action to toss the token 5 feet into the air. The token disappears and an enormous, multicolored bird takes its place. The bird has the statistics of a roc, but it obeys your simple commands and can't attack. It can carry up to 500 pounds while flying at its maximum speed (16 miles an hour for a maximum of 144 miles per day, with a one-hour rest for every 3 hours of flying), or 1,000 pounds at half that speed. The bird disappears after flying its maximum distance for a day or if it drops to 0 hit points. You can dismiss the bird as an action.",
      ],
      descriptionFr: [
        "Vous pouvez utiliser une action pour lancer la plume à 5 pieds de hauteur. la plume disparaît et un oiseau multicolore gigantesque prend sa place. Cet oiseau possède les caractéristiques d'un roc, mais il obéit à vos ordres simples et ne peut pas attaquer. Il peut transporter jusqu'à 500 livres en volant à sa vitesse maximale (16 miles par heure pour un maximum de 144 miles par jour, avec une heure de repos toutes les 3 heures de vol), ou 1 000 livres à la moitié de cette vitesse. L'oiseau disparaît après avoir parcouru la distance maximale qu'il a atteinte en une journée ou si ses points de vie tombent à 0. Vous pouvez le renvoyer par une action.",
      ],
    },
    {
      name: EquipmentName.QUAALS_FEATHER_TOKEN_FAN,
      descriptionEn: [
        "If you are on a boat or ship, you can use an action to toss the token up to 10 feet in the air. The token disappears, and a giant flapping fan takes its place. The fan floats and creates a wind strong enough to fill the sails of one ship, increasing its speed by 5 miles per hour for 8 hours. You can dismiss the fan as an action.",
      ],
      descriptionFr: [
        "Si vous êtes sur un bateau, vous pouvez utiliser une action pour lancer la plume jusqu'à 5 pieds de hauteur. la plume disparaît et un immense éventail flotte à sa place. Cet éventail crée un vent suffisamment puissant pour gonfler les voiles d'un navire, augmentant sa vitesse de 5 miles par heures pendant 8 heures. Vous pouvez ensuite faire disparaître le ventilateur.",
      ],
    },
    {
      name: EquipmentName.QUAALS_FEATHER_TOKEN_SWAN_BOAT,
      descriptionEn: [
        "You can use an action to touch the token to a body of water at least 60 feet in diameter. The token disappears, and a 50-foot-long, 20-foot- wide boat shaped like a swan takes its place. The boat is self-propelled and moves across water at a speed of 6 miles per hour. You can use an action while on the boat to command it to move or to turn up to 90 degrees. The boat can carry up to thirty-two Medium or smaller creatures. A Large creature counts as four Medium creatures, while a Huge creature counts as nine. The boat remains for 24 hours and then disappears. You can dismiss the boat as an action.",
      ],
      descriptionFr: [
        "Vous pouvez utiliser une action pour toucher la plume avec une étendue d'eau d'au moins 60 pieds de diamètre. la plume disparaît et est remplacé par un bateau de 50 pieds de long sur 20 pieds de large, en forme de cygne. Le bateau est autopropulsé et se déplace sur l'eau à une vitesse de 6 miles par heure. Vous pouvez utiliser une action à bord pour lui ordonner de se déplacer ou de tourner jusqu'à 90 degrés. Le bateau peut transporter jusqu'à trente-deux créatures de taille Moyenne ou inférieure. Une créature de grande taille compte pour quatre créatures de taille Moyenne, tandis qu'une créature de Très Grande taille compte pour neuf. Le bateau reste en place pendant 24 heures, puis disparaît. Vous pouvez le faire disparaître par une action.",
      ],
    },
    {
      name: EquipmentName.QUAALS_FEATHER_TOKEN_TREE,
      descriptionEn: [
        "You must be outdoors to use this token. You can use an action to touch it to an unoccupied space on the ground. The token disappears, and in its place a nonmagical oak tree springs into existence. The tree is 60 feet tall and has a 5-foot-diameter trunk, and its branches at the top spread out in a 20-foot radius.",
      ],
      descriptionFr: [
        "Vous devez être à l'extérieur pour utiliser ce jeton. Vous pouvez utiliser une action pour le poser sur un espace libre au sol. la plume disparaît et, à sa place, un chêne non magique apparaît. L'arbre mesure 60 pieds de haut, son tronc a un diamètre de 5 pieds et ses branches s'étendent sur un rayon de 20 pieds.",
      ],
    },
    {
      name: EquipmentName.QUAALS_FEATHER_TOKEN_WHIP,
      descriptionEn: [
        "You can use an action to throw the token to a point within 10 feet of you. The token disappears, and a floating whip takes its place. You can then use a bonus action to make a melee spell attack against a creature within 10 feet of the whip, with an attack bonus of +9. On a hit, the target takes 1d6 + 5 force damage.",
        "As a bonus action on your turn, you can direct the whip to fly up to 20 feet and repeat the attack against a creature within 10 feet of it. The whip disappears after 1 hour, when you use an action to dismiss it, or when you are incapacitated or die.",
      ],
      descriptionFr: [
        "Vous pouvez utiliser une action pour lancer la plume à un point situé à moins de 10 pieds de vous. la plume disparaît et un fouet flottant apparaît à sa place. Vous pouvez ensuite utiliser une action bonus pour effectuer une attaque de sort au corps à corps contre une créature située à moins de 10 pieds du fouet, avec un bonus d'attaque de +9. En cas de succès, la cible subit 1d6 + 5 dégâts de force.",
        "Lors de votre tour, vous pouvez, par une action bonus, diriger le fouet vers une distance maximale de 20 pieds et répéter l'attaque contre une créature située à moins de 10 pieds. Le fouet disparaît au bout d'une heure, lorsque vous utilisez une action pour le faire disparaître, ou lorsque vous êtes mis hors de combat ou mourez.",
      ],
    },
  ].map((featherToken) => ({
    ...base(
      [
        "This tiny object looks like a feather. Different types of feather tokens exist, each with a different single-use effect. The DM chooses the kind of token or determines it randomly.",
        ...featherToken.descriptionEn,
      ],
      [
        "Ce petit objet ressemble à une plume. Il existe différents types de jetons de plume, chacun ayant un effet unique. Le DM choisit le type de jeton ou le détermine aléatoirement.",
        ...featherToken.descriptionFr,
      ],
      false,
    ),
    name: featherToken.name,
  })),
  {
    ...base(
      [
        "This robe is adorned with eyelike patterns. While you wear the robe, you gain the following benefits:",
        createUnorderedListDescription([
          "The robe lets you see in all directions, and you have advantage on Wisdom (Perception) checks that rely on sight.",
          "You have darkvision out to a range of 120 feet.",
          "You can see invisible creatures and objects, as well as see into the Ethereal Plane, out to a range of 120 feet.",
        ]),
        "The eyes on the robe can't be closed or averted. Although you can close or avert your own eyes, you are never considered to be doing so while wearing this robe.",
        "A light spell cast on the robe or a daylight spell cast within 5 feet of the robe causes you to be blinded for 1 minute. At the end of each of your turns, you can make a Constitution saving throw (DC 11 for light or DC 15 for daylight), ending the blindness on a success.",
      ],
      [
        "Cette robe est ornée de motifs en forme d'œil. En la portant, vous bénéficiez des avantages suivants:",
        createUnorderedListDescription([
          "La robe vous permet de voir dans toutes les directions, et vous avez un avantage aux jets de Sagesse (Perception) qui reposent sur la vue.",
          "Vous bénéficiez d'une vision dans le noir jusqu'à une portée de 120 pieds.",
          "Vous pouvez voir les créatures et les objets invisibles, ainsi que voir dans le Plan Éthérique, jusqu'à une portée de 120 pieds.",
        ]),
        "Les yeux dessinés sur la robe ne peuvent être ni fermés ni détournés. Bien que vous puissiez fermer ou détourner les yeux, cela n'est jamais considéré comme une action commise lorsque vous portez cette robe.",
        "Un sort de Lumière lancé sur la robe ou un sort de Lumière du jour lancé à moins de 5 pieds de la robe vous rend aveugle pendant 1 minute. À la fin de chacun de vos tours, vous pouvez effectuer un jet de sauvegarde de Constitution (DC 11 pour Lumière ou DC 15 pour la Lumière du jour); en cas de réussite, la cécité prend fin.",
      ],
      true,
    ),
    name: EquipmentName.ROBE_OF_EYES,
    sight: { Darkvision: 120, Blindsight: 0, Tremorsense: 0, Truesight: 0 },
    skillAdvantage: [
      {
        name: SkillName.PERCEPTION,
        en: "checks that rely on sight",
        fr: "jets basés sur la vue",
      },
    ],
  },
  {
    ...base(
      [
        "This rope is 30 feet long and weighs 3 pounds. If you hold one end of the rope and use an action to speak its command word, the other end darts forward to entangle a creature you can see within 20 feet of you. The target must succeed on a DC 15 Dexterity saving throw or become restrained.",
        "You can release the creature by using a bonus action to speak a second command word. A target restrained by the rope can use an action to make a DC 15 Strength or Dexterity check (target’s choice). On a success, the creature is no longer restrained by the rope.",
        "The rope has AC 20 and 20 hit points. It regains 1 hit point every 5 minutes as long as it has at least 1 hit point. If the rope drops to 0 hit points, it is destroyed.",
      ],
      [
        "Cette corde mesure 30 pieds de long et pèse 3 livres. Si vous tenez une extrémité de la corde et utilisez une action pour prononcer son mot de commande, l'autre extrémité se projette vers l'avant et enchevêtre une créature visible à moins de 20 pieds. La cible doit réussir un jet de sauvegarde de Dextérité DC 15 pour éviter d'être immobilisée.",
        "Vous pouvez libérer la créature en utilisant une action bonus pour prononcer un second mot de commande. Une cible retenue par la corde peut utiliser une action pour effectuer un jet de Force ou de Dextérité (au choix de la cible) DC 15. En cas de réussite, la créature n'est plus retenue par la corde.",
        "La corde possède une CA de 20 et 20 points de vie. Elle récupère 1 point de vie toutes les 5 minutes tant qu'il lui en reste au moins 1. Si ses points de vie tombent à 0, elle est détruite.",
      ],
      false,
    ),
    name: EquipmentName.ROPE_OF_ENTANGLEMENT,
    weight: 3,
  },
  {
    ...base(
      [
        "If the stone is touching the ground, you can use an action to speak its command word and summon an earth elemental, as if you had cast the Conjure Elemental spell. The stone can't be used this way again until the next dawn. The stone weighs 5 pounds.",
      ],
      [
        "Si la pierre touche le sol, vous pouvez utiliser une action pour prononcer son mot de commande et invoquer un élémentaire de terre, comme si vous aviez lancé le sort Invoquer un élémentaire. La pierre ne peut être utilisée de cette manière qu'à l'aube suivante. La pierre pèse 5 livres.",
      ],
      false,
    ),
    name: EquipmentName.STONE_OF_CONTROLLING_EARTH_ELEMENTALS,
    weight: 5,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
    spells: [{ name: SpellName.CONJURE_ELEMENTAL, cost: 1 }],
  },
  {
    ...base(
      [
        "While wearing this cloak, you can use an action to speak its command word. This turns the cloak into a pair of bat wings or bird wings on your back for 1 hour or until you repeat the command word as an action. The wings give you a flying speed of 60 feet. When they disappear, you can't use them again for 1d12 hours.",
      ],
      [
        "Lorsque vous portez cette cape, vous pouvez utiliser une action pour prononcer son mot de commande. La cape se transforme alors en une paire d'ailes de chauve-souris ou d'oiseau dans votre dos pendant 1 heure ou jusqu'à ce que vous répétiez le mot de commande par une action. Les ailes vous permettent d'atteindre une vitesse de vol de 60 pieds. Une fois disparues, vous ne pouvez plus les utiliser pendant 1d12 heures.",
      ],
      true,
    ),
    name: EquipmentName.WINGS_OF_FLYING,
  },
];
