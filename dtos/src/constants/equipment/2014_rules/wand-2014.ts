import Equipment, {
  meetsSpellCastingAtunementCondition,
} from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { rechargeChargesBasedOnDiceRoll } from "~dtos/utils/commonUtils";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
) => ({
  rarity,
  image: "https://www.dndbeyond.com/attachments/2/663/wand.jpg",
  canStack: false,
  weight: 0,
  equipmentType: EquipmentType.WAND,
  isContainer: false,
  isMagical: true,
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

export const WANDS_2014: Equipment[] = [
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges for the following properties. It regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
        "<strong>Spells.</strong> While holding the wand, you can use an action to expend some of its charges to cast one of the following spells (save DC 17): hold monster (5 charges) or hold person (2 charges).",
        "<strong>Assisted Escape.</strong> While holding the wand, you can use your reaction to expend 1 charge and gain advantage on a saving throw you make to avoid being paralyzed or restrained, or you can expend 1 charge and gain advantage on any check you make to escape a grapple.",
      ],
      [
        "Cette baguette possède 7 charges pour les propriétés suivantes. Elle récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
        "<strong>Sorts.</strong> Lorsque vous tenez la baguette, vous pouvez utiliser une action pour dépenser certaines de ses charges afin de lancer l'un des sorts suivants (sauvegarde DC 17) : immobiliser un monstre (5 charges) ou immobiliser une personne (2 charges).",
        "<strong>Évasion assistée.</strong> En tenant la baguette, vous pouvez utiliser votre réaction pour dépenser 1 charge et obtenir un avantage sur un jet de sauvegarde que vous effectuez pour éviter d'être paralysé ou retenu, ou vous pouvez dépenser 1 charge et obtenir un avantage sur tout jet que vous effectuez pour échapper à une lutte. »",
      ],
    ),
    name: EquipmentName.WAND_OF_BINDING,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
    spells: [
      { name: SpellName.HOLD_MONSTER, cost: 5, dc: 17 },
      { name: SpellName.HOLD_PERSON, cost: 2, dc: 17 },
    ],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges. While holding it, you can use an action and expend 1 charge to speak its command word. For the next minute, you know the direction of the nearest creature hostile to you within 60 feet, but not its distance from you. The wand can sense the presence of hostile creatures that are ethereal, invisible, disguised, or hidden, as well as those in plain sight. The effect ends if you stop holding the wand.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action et dépenser 1 charge pour prononcer son mot de commande. Pendant la minute qui suit, vous connaissez la direction de la créature hostile la plus proche dans un rayon de 60 pieds, mais pas sa distance. La baguette peut détecter la présence de créatures hostiles éthérées, invisibles, déguisées ou cachées, ainsi que celles visibles. L'effet prend fin si vous cessez de tenir la baguette.",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_ENEMY_DETECTION,
    requireAttunement: {
      needsAttunement: true,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges for the following properties. It regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
        "<strong>Command.</strong> While holding the wand, you can use an action to expend 1 charge and command another creature to flee or grovel, as with the command spell (save DC 15).",
        "<strong>Cone of Fear.</strong> While holding the wand, you can use an action to expend 2 charges, causing the wand's tip to emit a 60-foot cone of amber light. Each creature in the cone must succeed on a DC 15 Wisdom saving throw or become frightened of you for 1 minute. While it is frightened in this way, a creature must spend its turns trying to move as far away from you as it can, and it can't willingly move to a space within 30 feet of you. It also can't take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If it has nowhere it can move, the creature can use the Dodge action. At the end of each of its turns, a creature can repeat the saving throw, ending the effect on itself on a success.",
      ],
      [
        "Cette baguette possède 7 charges pour les propriétés suivantes. Elle récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
        "<strong>Commandement.</strong> En tenant la baguette, vous pouvez utiliser une action pour dépenser 1 charge et ordonner à une autre créature de fuir ou de ramper, comme avec le sort de commandement (DC de sauvegarde 15).",
        "<strong>Cône de Peur.</strong> En tenant la baguette, vous pouvez utiliser une action pour dépenser 2 charges, ce qui fait que la pointe de la baguette émet un cône de lumière ambrée de 60 pieds. Chaque créature dans le cône doit réussir un jet de sauvegarde de Sagesse DC 15 pour ne pas avoir peur de vous pendant 1 minute. Tant qu'elle est effrayée de cette façon, une créature doit passer ses tours à essayer de s'éloigner le plus possible de vous, et elle ne peut pas volontairement se déplacer dans un espace à moins de 30 pieds de vous. Elle ne peut pas non plus utiliser de réactions. Pour son action, elle ne peut utiliser que l'action Foncer ou tenter d'échapper à un effet qui l'empêche de se déplacer. Si elle n'a aucun endroit où se déplacer, elle peut utiliser l'action d'Esquive. À la fin de chacun de ses tours, une créature peut retenter le jet de sauvegarde, mettant fin à l'effet sur elle-même en cas de réussite.",
      ],
    ),
    name: EquipmentName.WAND_OF_FEAR,
    requireAttunement: {
      needsAttunement: true,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to cast the Fireball spell (save DC 15) from it. For 1 charge, you cast the 3rd-level version of the spell. You can increase the spell slot level by one for each additional charge you expend.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser une ou plusieurs de ses charges et lancer le sort Boule de feu (DC 15). Pour 1 charge, vous lancez la version de niveau 3 du sort. Vous pouvez augmenter le niveau de l'emplacement du sort d'un point pour chaque charge supplémentaire dépensée.",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_FIREBALLS,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
    spells: [{ name: SpellName.FIREBALL, cost: 1, dc: 15 }],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to cast the Lightning Bolt spell (save DC 15) from it. For 1 charge, you cast the 3rd-level version of the spell. You can increase the spell slot level by one for each additional charge you expend.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser une ou plusieurs de ses charges et lancer le sort Éclair (DC 15). Pour 1 charge, vous lancez la version de niveau 3 du sort. Vous pouvez augmenter le niveau de l'emplacement du sort d'un point pour chaque charge supplémentaire dépensée.",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_LIGHTNING_BOLTS,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
    spells: [{ name: SpellName.LIGHTNING_BOLT, cost: 1, dc: 15 }],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This wand has 3 charges. While holding it, you can expend 1 charge as an action to cast the detect magic spell from it. The wand regains 1d3 expended charges daily at dawn.",
      ],
      [
        "Cette baguette possède 3 charges. En la tenant, vous pouvez dépenser 1 charge par action pour lancer le sort de Détection de la magie. La baguette récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
    ),
    name: EquipmentName.WAND_OF_MAGIC_DETECTION,
    requireAttunement: {
      needsAttunement: false,
    },
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
    spells: [{ name: SpellName.DETECT_MAGIC, cost: 1 }],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to cast the Magi Missile spell (save DC 15) from it. For 1 charge, you cast the 1st-level version of the spell. You can increase the spell slot level by one for each additional charge you expend.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser une ou plusieurs de ses charges et lancer le sort Projectile magique. Pour 1 charge, vous lancez la version de niveau 1 du sort. Vous pouvez augmenter le niveau de l'emplacement du sort d'un point pour chaque charge supplémentaire dépensée.",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_MAGIC_MISSILES,
    requireAttunement: {
      needsAttunement: false,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
    spells: [{ name: SpellName.MAGIC_MISSILE, cost: 1 }],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges to cause a thin blue ray to streak from the tip toward a creature you can see within 60 feet of you. The target must succeed on a DC 15 Constitution saving throw or be paralyzed for 1 minute. At the end of each of the target's turns, it can repeat the saving throw, ending the effect on itself on a success.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser 1 charge et faire jaillir un fin rayon bleu de son extrémité vers une créature visible à 60 pieds ou moins. La cible doit réussir un jet de sauvegarde de Constitution DC 15 sous peine d'être paralysée pendant 1 minute. À la fin de son tour, la cible peut retenter le jet de sauvegarde, en cas de réussite, l'effet prend fin.",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_PARALYSIS,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges to cast the Polymorph spell (save DC 15) from it.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser 1 de ses charges afin de lancer le sort Polymorphe (jet de sauvegarde DC 15).",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_POLYMORPH,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
    spells: [{ name: SpellName.POLYMORPH, cost: 1, dc: 15 }],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "The wand has 3 charges. While holding it, you can use an action to expend 1 of its charges, and if a secret door or trap is within 30 feet of you, the wand pulses and points at the one nearest to you. The wand regains 1d3 expended charges daily at dawn.",
      ],
      [
        "La baguette possède 3 charges. En la tenant, vous pouvez utiliser une action pour dépenser 1 de ses charges. Si une porte secrète ou un piège se trouve à moins de 30 pieds de vous, la baguette pulse et pointe vers le plus proche. La baguette récupère 1d3 charges dépensées chaque jour à l'aube.",
      ],
    ),
    name: EquipmentName.WAND_OF_SECRETS,
    requireAttunement: {
      needsAttunement: false,
    },
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
  ...[
    { rarity: Rarity.UNCOMMON, attackBonus: 1 },
    { rarity: Rarity.RARE, attackBonus: 2 },
    { rarity: Rarity.VERY_RARE, attackBonus: 3 },
  ].map(
    (buff) =>
      ({
        ...base(
          buff.rarity,
          [
            `While holding this wand, you gain a bonus to spell attack rolls of +${buff.attackBonus}. In addition, you ignore Half Cover when making a spell attack roll.`,
          ],
          [
            `Lorsque vous tenez cette baguette, vous obtenez un bonus de +${buff.attackBonus} aux jets d'attaque de sorts. De plus, vous ignorez la demi-couverture lors d'un jet d'attaque de sort.`,
          ],
        ),
        name: EquipmentName.WAND_OF_THE_WAR_MAGE,
        requireAttunement: {
          needsAttunement: true,
          ...meetsSpellCastingAtunementCondition,
        },
        attackBonus: buff.attackBonus,
      }) satisfies Equipment,
  ),
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges to cast the Web spell (save DC 15) from it.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser 1 de ses charges afin de lancer le sort Toile d'araignée (jet de sauvegarde DC 15).",
        "La baguette récupère 1d6 + 1 charge dépensée chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se réduit en cendres et est détruite.",
      ],
    ),
    name: EquipmentName.WAND_OF_WEB,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
    spells: [{ name: SpellName.WEB, cost: 1, dc: 15 }],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This wand has 7 charges. While holding it, you can use an action to expend 1 of its charges and choose a target within 120 feet of you. The target can be a creature, an object, or a point in space. Roll d100 and consult the following table to discover what happens.",
        "If the effect causes you to cast a spell from the wand, the spell's save DC is 15. If the spell normally has a range expressed in feet, its range becomes 120 feet if it isn't already. If an effect covers an area, you must center the spell on and include the target. If an effect has multiple possible subjects, the DM randomly determines which ones are affected.",
        "The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into dust and is destroyed.",
        createDescriptionTable(
          ["d100", "Effect"],
          [
            ["01-05", "You cast Slow."],
            ["06-10", "You cast Faerie Fire."],
            [
              "11-15",
              "You are stunned until the start of your next turn, believing something awesome just happened.",
            ],
            ["16-20", "You cast Gust of Wind."],
            [
              "21-25",
              "You cast Detect Thoughts on the target you chose. If you didn't target a creature, you instead take 1d6 psychic damage.",
            ],
            ["26-30", "You cast Stinking Cloud."],
            [
              "31-33",
              "Heavy rain falls in a 60-foot radius centered on the target. The area becomes lightly obscured. The rain falls until the start of your next turn.",
            ],
            [
              "34-36",
              "An animal appears in the unoccupied space nearest the target. The animal isn't under your control and acts as it normally would. Roll a d100 to determine which animal appears. On a 01-25, a rhinoceros appears; on a 26-50, an elephant appears; and on a 51-100, a rat appears.",
            ],
            ["37-46", "You cast Lightning Bolt."],
            [
              "47-49",
              "A cloud of 600 oversized butterflies fills a 30-foot radius centered on the target. The area becomes heavily obscured. The butterflies remain for 10 minutes.",
            ],
            [
              "50-53",
              "You enlarge the target as if you had cast Enlarge/Reduce. If the target can't be affected by that spell, or if you didn't target a creature, you become the target.",
            ],
            ["54-58", "You cast Darkness."],
            [
              "59-62",
              "Grass grows on the ground in a 60-foot radius centered on the target. If grass is already there, it grows to ten times its normal size and remains overgrown for 1 minute.",
            ],
            [
              "63-65",
              "An object of the DM's choice disappears into the Ethereal Plane. The object must be neither worn nor carried, within 120 feet of the target, and no larger than 10 feet in any dimension.",
            ],
            [
              "66-69",
              "You shrink yourself as if you had cast Enlarge/Reduce on yourself.",
            ],
            ["70-79", "You cast Fireball."],
            ["80-84", "You cast Invisibility on yourself."],
            [
              "85-87",
              "Leaves grow from the target. If you chose a point in space as the target, leaves sprout from the creature nearest to that point. Unless they are picked off, the leaves turn brown and fall off after 24 hours.",
            ],
            [
              "88-90",
              "A stream of 1d4 x 10 gems, each worth 1GP, shoots from the wand's tip in a line 30 feet long and 5 feet wide. Each gem deals 1 bludgeoning damage, and the total damage of the gems is divided equally among all creatures in the line.",
            ],
            [
              "91-95",
              "A burst of colorful shimmering light extends from you in a 30‐foot radius. You and each creature in the area that can see must succeed on a DC 15 Constitution saving throw or become blinded for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.",
            ],
            [
              "96-97",
              "The target's skin turns bright blue for 1d10 days. If you chose a point in space, the creature nearest to that point is affected.",
            ],
            [
              "98-00",
              "If you targeted a creature, it must make a DC 15 Constitution saving throw. If you didn't target a creature, you become the target and must make the saving throw. If the saving throw fails by 5 or more, the target is instantly petrified. On any other failed save, the target is restrained and begins to turn to stone. While restrained in this way, the target must repeat the saving throw at the end of its next turn, becoming petrified on a failure or ending the effect on a success. The petrification lasts until the target is freed by the Greater Restoration spell or similar magic.",
            ],
          ],
        ),
      ],
      [
        "Cette baguette possède 7 charges. En la tenant, vous pouvez utiliser une action pour dépenser 1 de ses charges et choisir une cible située à 120 pieds ou moins de vous. La cible peut être une créature, un objet ou un point dans l'espace. Lancez un d100 et consultez le tableau suivant pour découvrir le résultat.",
        "Si l'effet vous oblige à lancer un sort avec la baguette, le DC du jet de sauvegarde du sort est de 15. Si la portée du sort est normalement exprimée en pieds, elle passe à 120 pieds si ce n'est pas déjà le cas. Si un effet couvre une zone, vous devez centrer le sort sur la cible et l'inclure. Si un effet peut affecter plusieurs cibles, le DM détermine aléatoirement lesquelles sont affectées.",
        "La baguette récupère 1d6 + 1 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge de la baguette, lancez un d20. Sur un 1, la baguette se désintègre en poussière et est détruite.",
        createDescriptionTable(
          ["d100", "Effet"],
          [
            ["01-05", "Vous lancez Lenteur."],
            ["06-10", "Vous lancez Lueur féerique."],
            [
              "11-15",
              "Vous restez étourdi jusqu'au début de votre prochain tour, persuadé qu'il vient de se passer quelque chose d'extraordinaire.",
            ],
            ["16-20", "Vous lancez Bourrasque."],
            [
              "21-25",
              "Vous lancez Détection des pensées sur la cible que vous avez choisie. Si vous n’avez pas pris une créature pour cible, vous subissez 1d6 dégâts psychiques à la place.",
            ],
            ["26-30", "Vous lancez Nuage puant."],
            [
              "31-33",
              "Une pluie forte tombe dans un rayon de 60 pieds autour de la cible. La visibilité est réduite dans cette zone. La pluie tombe jusqu’au début de votre prochain tour.",
            ],
            [
              "34-36",
              "Un animal apparaît dans l’emplacement inoccupé le plus proche de la cible. Il n’est pas sous votre contrôle et agit comme il le ferait normalement. Lancez un dlOO pour déterminer quel animal apparaît. Sur un résultat delà 25, c’est un rhinocéros; sur un résultat de 26 à 50 un éléphant et sur un résultat de 51 à 100 un rat. Les profils de ces animaux sont décrits dans le Monster Manual.",
            ],
            ["37-46", "Vous lancez Éclair."],
            [
              "47-49",
              "Une nuée de 600 gros papillons envahit une zone de 30 pieds de rayon autour de la cible. La visibilité dans cette zone est nulle. Les papillons restent pendant 10 minutes.",
            ],
            [
              "50-53",
              "Vous agrandissez la cible comme si vous aviez lancé le sort Agrandir/Rétrécir. Si la cible ne peut pas être affectée parce sort ou si vous n'avez pas pris une créature pour cible, vous devenez la cible du sort.",
            ],
            ["54-58", "Vous lancez Ténèbres."],
            [
              "59-62",
              "De l’herbe pousse parterre dans un rayon de 60 pieds autour de la cible. S’il y a déjà de l’herbe, elle pousse pour atteindre dix fois sa taille normale et conserve cette taille pendant 1 minute.",
            ],
            [
              "63-65",
              "Un objet choisi par le MD disparaît dans le plan éthéré. Cet objet ne doit être ni porté ni transporté, il doit se trouver à 120 pieds ou moins de la cible et ses dimensions ne peuvent dépasser 10 pieds.",
            ],
            [
              "66-69",
              "Vous rétrécissez comme si vous aviez lancé le sort Agrandir/Rétrécir sur vous-même.",
            ],
            ["70-79", "Vous lancez Boule de feu."],
            ["80-84", "Vous lancez Invisibilité sur vous même."],
            [
              "85-87",
              "Des feuilles poussent sur la cible. Si vous choisissez pour cible un point dans l’espace, des feuilles poussent sur la créature la plus proche de ce point. À moins qu’elles ne soient préalablement arrachées, les feuilles brunissent et tombent au bout de 24 heures.",
            ],
            [
              "88-90",
              "Un flot de Id4xl0 pierres précieuses, d’une valeur de 1 po chacune, surgit brusquement de l’extrémité de la baguette sur une ligne de 30 pieds de long et de 5 pieds de large. Chaque pierre précieuse inflige 1 dégât contondant et les dégâts totaux infligés par les pierres précieuses sont divisés équitablement entre toutes les créatures présentes sur la ligne.",
            ],
            [
              "91-95",
              "Un éclat de lumière colorée et scintillante s’étend autour de vous sur un rayon de 30 pieds. Vous et chaque créature dotée de la perception visuelle dans la zone devez réussir un jet de sauvegarde de Constitution DC 15 pour ne pas être aveuglé pendant 1 minute. Une créature peut retenter le jet de sauvegarde à la fin de chacun de ses tours et mettre fin à l’effet dont elle est victime en cas de réussite.",
            ],
            [
              "96-97",
              "La peau de la cible devient d’un bleu vif pendant 1d1O jours. Si vous choisissez un point dans l’espace, c’est la créature la plus proche de ce point qui est affectée.",
            ],
            [
              "98-00",
              "Si vous avez pris une créature pour cible, elle doit effectuer un jet de sauvegarde de Constitution DC 15. Dans le cas contraire, vous devenez la cible et devez effectuer le jet de sauvegarde. Si le jet de sauvegarde rate de 5 points ou plus, la cible est instantanément pétrifiée. En cas d’échec inférieur à 5 points, la cible est entravée et commence à se pétrifier. Tant qu’elle est entravée de cette façon, elle peut retenter le jet de sauvegarde à la fin de son prochain tour. Elle est pétrifiée en cas d’échec ou met fin à l’effet en cas de réussite. La pétrification dure jusqu'à ce que la cible soit libérée grâce à un sort de Restauration supérieure ou une magie similaire.",
            ],
          ],
        ),
      ],
    ),
    name: EquipmentName.WAND_OF_WONDER,
    requireAttunement: {
      needsAttunement: true,
      ...meetsSpellCastingAtunementCondition,
    },
    uses: {
      amount: 7,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 1),
    },
  },
];
