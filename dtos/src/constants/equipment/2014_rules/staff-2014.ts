import Equipment from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { rechargeChargesBasedOnDiceRoll } from "~dtos/utils/commonUtils";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { meetsClassAtunementCondition } from "~dtos/utils/equipmentBuilderUtils";

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
  attunement?: {
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  },
) => ({
  rarity,
  image: "https://www.dndbeyond.com/attachments/2/662/staff.jpg",
  canStack: false,
  weight: 0,
  equipmentType: EquipmentType.STAFF,
  isContainer: false,
  isMagical: true,
  requireAttunement: {
    needsAttunement: true,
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

export const STAFFS_2014: Equipment[] = [
  {
    ...base(
      Rarity.RARE,
      [
        "While holding this staff, you can use an action to expend 1 of its 10 charges to cast Charm Person, Command, or Comprehend Languages from it using your spell save DC. The staff can also be used as a magic quarterstaff.",
        "If you are holding the staff and fail a saving throw against an enchantment spell that targets only you, you can turn your failed save into a successful one. You can't use this property of the staff again until the next dawn. If you succeed on a save against an enchantment spell that targets only you, with or without the staff's intervention, you can use your reaction to expend 1 charge from the staff and turn the spell back on its caster as if you had cast the spell.",
        "The staff regains 1d8 + 2 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff becomes a nonmagical quarterstaff.",
      ],
      [
        "En tenant ce bâton, vous pouvez utiliser une action pour dépenser 1 de ses 10 charges afin de lancer les sorts Charme-personne, Ordre ou Compréhension des langues en utilisant votre DC de sauvegarde de sort. Le bâton peut également être utilisé comme un bâton magique.",
        "Si vous tenez le bâton et ratez un jet de sauvegarde contre un sort d'enchantement qui vous cible uniquement, vous pouvez transformer votre échec en réussite. Vous ne pouvez plus utiliser cette propriété du bâton jusqu'à l'aube suivante. Si vous réussissez un jet de sauvegarde contre un sort d'enchantement qui vous cible uniquement, avec ou sans l'intervention du bâton, vous pouvez utiliser votre réaction pour dépenser 1 charge du bâton et retourner le sort contre son lanceur comme si vous l'aviez lancé vous-même.",
        "Le bâton récupère 1d8 + 2 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton devient un bâton non magique.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.BARD,
            ClassName.CLERIC,
            ClassName.DRUID,
            ClassName.SORCERER,
            ClassName.WARLOCK,
            ClassName.WIZARD,
          ]),
        en: "requires attunement by a Bard, Cleric, Druid, Sorcerer, Warlock, or Wizard",
        fr: "harmonisation requise avec un Barde, Clerc, Druide, Sorcier, Démoniste ou Magicien",
      },
    ),
    name: EquipmentName.STAFF_OF_CHARMING,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(8, 2),
    },
    spells: [
      { name: SpellName.CHARM_PERSON, cost: 1, useSpellcastingModifier: true },
      { name: SpellName.COMMAND, cost: 1, useSpellcastingModifier: true },
      {
        name: SpellName.COMPREHEND_LANGUAGES,
        cost: 1,
        useSpellcastingModifier: true,
      },
    ],
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "You have resistance to fire damage while you hold this staff.",
        "The staff has 10 charges. While holding it, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC: burning hands (1 charge), fireball (3 charges), or wall of fire (4 charges).",
        "The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff blackens, crumbles into cinders, and is destroyed.",
      ],
      [
        "Vous bénéficiez d'une résistance aux dégâts de feu tant que vous tenez ce bâton.",
        "Le bâton possède 10 charges. Lorsque vous le tenez, vous pouvez utiliser une action pour dépenser 1 ou plusieurs de ses charges afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort: Mains brûlantes (1 charge), Boule de feu (3 charges) ou Mur de feu (4 charges).",
        "Le bâton récupère 1d6 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton noircit, se réduit en cendres et est détruit.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.DRUID,
            ClassName.SORCERER,
            ClassName.WARLOCK,
            ClassName.WIZARD,
          ]),
        en: "requires attunement by a Druid, Sorcerer, Warlock, or Wizard",
        fr: "harmonisation requise avec un Druide, Sorcier, Démoniste ou Magicien",
      },
    ),
    name: EquipmentName.STAFF_OF_FIRE,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4),
    },
    spells: [
      { name: SpellName.BURNING_HANDS, cost: 1, useSpellcastingModifier: true },
      { name: SpellName.FIREBALL, cost: 3, useSpellcastingModifier: true },
      { name: SpellName.WALL_OF_FIRE, cost: 4, useSpellcastingModifier: true },
    ],
    damageResistance: [{ type: DamageType.FIRE }],
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "You have resistance to cold damage while you hold this staff.",
        "The staff has 10 charges. While holding it, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC: Cone of Cold (5 charges), Fog Cloud (1 charge), Ice Storm (4 charges), or Wall of Ice (4 charges).",
        "The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff turns to water and is destroyed.",
      ],
      [
        "Vous bénéficiez d'une résistance aux dégâts de froid tant que vous tenez ce bâton.",
        "Le bâton possède 10 charges. Lorsque vous le tenez, vous pouvez utiliser une action pour dépenser 1 ou plusieurs de ses charges afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort: Cône de froid (5 charge), Nappe de brouillard (1 charges), Tempête de grêle (4 charges) ou Mur de glace (4 charges).",
        "Le bâton récupère 1d6 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton se transforme en eau et est détruit.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.DRUID,
            ClassName.SORCERER,
            ClassName.WARLOCK,
            ClassName.WIZARD,
          ]),
        en: "requires attunement by a Druid, Sorcerer, Warlock, or Wizard",
        fr: "harmonisation requise avec un Druide, Sorcier, Démoniste ou Magicien",
      },
    ),
    name: EquipmentName.STAFF_OF_FROST,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4),
    },
    spells: [
      { name: SpellName.CONE_OF_COLD, cost: 5, useSpellcastingModifier: true },
      { name: SpellName.FOG_CLOUD, cost: 1, useSpellcastingModifier: true },
      { name: SpellName.ICE_STORM, cost: 4, useSpellcastingModifier: true },
      { name: SpellName.WALL_OF_ICE, cost: 4, useSpellcastingModifier: true },
    ],
    damageResistance: [{ type: DamageType.COLD }],
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This staff has 10 charges. While holding it, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC and spellcasting ability modifier: cure wounds (1 charge per spell level, up to 4th), lesser restoration (2 charges), or mass cure wounds (5 charges).",
        "The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff vanishes in a flash of light, lost forever.",
      ],
      [
        "Ce bâton possède 10 charges. Lorsque vous le tenez, vous pouvez utiliser une action pour dépenser 1 ou plusieurs de ses charges afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort et votre modificateur d'attribut de lancement de sorts: Soin des blessures (1 charge par niveau de sort, jusqu'au 4e), Restauration inférieure (2 charges) ou Soin de blessures de groupe (5 charges).",
        "Le bâton récupère 1d6 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton disparaît dans un éclair de lumière, perdu à jamais.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.BARD,
            ClassName.CLERIC,
            ClassName.DRUID,
          ]),
        en: "requires attunement by a Bard, Cleric or Druid",
        fr: "harmonisation requise avec un Barde, Clerc ou Druide",
      },
    ),
    name: EquipmentName.STAFF_OF_HEALING,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4),
    },
    spells: [
      {
        name: SpellName.CURE_WOUNDS,
        cost: 1,
        maxLevel: 4,
        useSpellcastingModifier: true,
      },
      {
        name: SpellName.LESSER_RESTORATION,
        cost: 2,
        useSpellcastingModifier: true,
      },
      {
        name: SpellName.MASS_CURE_WOUNDS,
        cost: 5,
        useSpellcastingModifier: true,
      },
    ],
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you gain a +2 bonus to Armor Class, saving throws, and spell attack rolls.",
        "The staff has 20 charges for the following properties. The staff regains 2d8 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff retains its +2 bonus to attack and damage rolls but loses all other properties. On a 20, the staff regains 1d8 + 2 charges.",
        "<strong>Power Strike.</strong> When you hit with a melee attack using the staff, you can expend 1 charge to deal an extra 1d6 force damage to the target.",
        "<strong>Spells.</strong> While holding this staff, you can use an action to expend 1 or more of its charges to cast one of the following spells from it, using your spell save DC and spell attack bonus: Cone of Cold (5 charges), Fireball (5th-level version, 5 charges), Globe of Invulnerability (6 charges), Hold Monster (5 charges), Levitate (2 charges), Lightning Bolt (5th-level version, 5 charges), Magic Missile (1 charge), Ray of Enfeeblement (1 charge), or Wall of Force (5 charges).",
        "<strong>Retributive Strike.</strong> You can use an action to break the staff over your knee or against a solid surface, performing a retributive strike. The staff is destroyed and releases its remaining magic in an explosion that expands to fill a 30-foot-radius sphere centered on it.",
        "You have a 50 percent chance to instantly travel to a random plane of existence, avoiding the explosion. If you fail to avoid the effect, you take force damage equal to 16 x the number of charges in the staff. Every other creature in the area must make a DC 17 Dexterity saving throw. On a failed save, a creature takes an amount of damage based on how far away it is from the point of origin, as shown in the following table. On a successful save, a creature takes half as much damage.",
        createDescriptionTable(
          ["Distance from Origin", "Damage"],
          [
            ["10 ft. away or closer", "8 x the number of charges in the staff"],
            ["11 to 20 ft. away", "6 x the number of charges in the staff"],
            ["21 to 30 ft. away", "4 x the number of charges in the staff"],
          ],
        ),
      ],
      [
        "Ce bâton peut être utilisé comme un bâton magique conférant un bonus de +2 aux jets d'attaque et de dégâts effectués avec lui. Lorsque vous le tenez, vous obtenez un bonus de +2 à la CA, aux jets de sauvegarde et aux jets d'attaque de sorts.",
        "Le bâton possède 20 charges pour les propriétés suivantes. Il récupère 2d8 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton conserve son bonus de +2 aux jets d'attaque et de dégâts, mais perd toutes ses autres propriétés. Sur un 20, le bâton récupère 1d8 + 2 charges.",
        "<strong>Frappe puissante.</strong> Lorsque vous touchez avec une attaque au corps à corps utilisant le bâton, vous pouvez dépenser 1 charge pour infliger 1d6 dégâts de force supplémentaires à la cible.",
        "<strong>Sorts.</strong> Lorsque vous tenez ce bâton, vous pouvez utiliser une action pour dépenser 1 ou plusieurs de ses charges afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort et votre bonus d'attaque de sort: Cône de froid (5 charges), Boule de feu (version de niveau 5, 5 charges), Globe d'invulnérabilité (6 charges), Immobiliser un monstre (5 charges), Lévitation (2 charges), Éclair (version de niveau 5, 5 charges), Projectile magique (1 charge), Rayon d'affaiblissement (1 charge) ou Mur de force (5 charges).",
        "<strong>Frappe punitive.</strong> Vous pouvez utiliser une action pour briser le bâton sur votre genou ou contre une surface solide, effectuant ainsi une frappe punitive. Le bâton est détruit et libère sa magie restante dans une explosion qui s'étend jusqu'à remplir une sphère de 30 pieds de rayon centrée sur lui.",
        "Vous avez 50 % de chances de vous téléporter instantanément vers un plan d'existence aléatoire, évitant ainsi l'explosion. Si vous échouez, vous subissez des dégâts de force égaux à 16 fois le nombre de charges du bâton. Toutes les autres créatures dans la zone doivent effectuer un jet de sauvegarde de Dextérité DC 17. En cas d'échec, la créature subit des dégâts proportionnels à sa distance du point d'origine, comme indiqué dans le tableau suivant. En cas de réussite, la créature subit la moitié des dégâts.",
        createDescriptionTable(
          ["Distance de l'origine", "Dégats"],
          [
            ["à 10 pieds ou moins", "8 x le nombre de charges dans le bâton"],
            ["de 11 à 20 pieds", "6 x le nombre de charges dans le bâton"],
            ["de 21 à 30 pieds", "4 x le nombre de charges dans le bâton"],
          ],
        ),
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.SORCERER,
            ClassName.WARLOCK,
            ClassName.WIZARD,
          ]),
        en: "requires attunement by a Sorcerer, Warlock, or Wizard",
        fr: "harmonisation requise avec un Sorcier, Démoniste ou Magicien",
      },
    ),
    name: EquipmentName.STAFF_OF_POWER,
    attackBonus: 2,
    damageBonus: 2,
    armorClassBonus: 2,
    spellAttackBonus: 2,
    savingThrowBonus: 2,
    uses: {
      amount: 20,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4, 2),
    },
    spells: [
      { name: SpellName.CONE_OF_COLD, cost: 5, useSpellcastingModifier: true },
      {
        name: SpellName.FIREBALL,
        cost: 5,
        targetLevel: 5,
        useSpellcastingModifier: true,
      },
      {
        name: SpellName.GLOBE_OF_INVULNERABILITY,
        cost: 6,
        useSpellcastingModifier: true,
      },
      { name: SpellName.HOLD_MONSTER, cost: 5, useSpellcastingModifier: true },
      { name: SpellName.LEVITATE, cost: 2, useSpellcastingModifier: true },
      {
        name: SpellName.LIGHTNING_BOLT,
        cost: 5,
        targetLevel: 5,
        useSpellcastingModifier: true,
      },
      { name: SpellName.MAGIC_MISSILE, cost: 1, useSpellcastingModifier: true },
      {
        name: SpellName.RAY_OF_ENFEEBLEMENT,
        cost: 1,
        useSpellcastingModifier: true,
      },
      { name: SpellName.WALL_OF_FORCE, cost: 5, useSpellcastingModifier: true },
    ],
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "This staff can be wielded as a magic Quarterstaff that grants a +3 bonus to attack rolls and damage rolls made with it.",
        "The staff has 10 charges. When you hit with a melee attack using it, you can expend up to 3 charges. For each charge you expend, the target takes an extra 1d6 Force damage.",
        "<strong>Regaining Charges.</strong> The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll 1d20. On a 1, the staff becomes a nonmagical Quarterstaff.",
      ],
      [
        "Ce bâton peut être utilisé comme un bâton magique qui confère un bonus de +3 aux jets d'attaque et de dégâts effectués avec lui.",
        "Le bâton possède 10 charges. Lorsque vous touchez une cible avec une attaque au corps à corps, vous pouvez dépenser jusqu'à 3 charges. Pour chaque charge dépensée, la cible subit 1d6 dégâts de Force supplémentaires.",
        "<strong>Récupération de charges.</strong> Le bâton récupère 1d6 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez 1d20. Sur un 1, le bâton redevient un bâton non magique.",
      ],
    ),
    name: EquipmentName.STAFF_OF_STRIKING,
    attackBonus: 3,
    damageBonus: 3,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4),
    },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "The staff regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, a swarm of insects consumes and destroys the staff, then disperses.",
        "<strong>Spells.</strong> While holding the staff, you can use an action to expend some of its charges to cast one of the following spells from it, using your spell save DC: giant insect (4 charges) or insect plague (5 charges).",
        "<strong>Insect Cloud.</strong> While holding the staff, you can use an action and expend 1 charge to cause a swarm of harmless flying insects to spread out in a 30-foot radius from you. The insects remain for 10 minutes, making the area heavily obscured for creatures other than you. The swarm moves with you, remaining centered on you. A wind of at least 10 miles per hour disperses the swarm and ends the effect.",
      ],
      [
        "Le bâton récupère 1d6 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, un essaim d'insectes dévore et détruit le bâton, puis se disperse.",
        "<strong>Sorts.</strong> Lorsque vous tenez le bâton, vous pouvez utiliser une action pour dépenser certaines de ses charges afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort: Insecte géant (4 charges) ou Fléau d'insectes (5 charges).",
        "<strong>Nuage d'insectes.</strong> Lorsque vous tenez le bâton, vous pouvez utiliser une action et dépenser 1 charge pour provoquer la propagation d'un essaim d'insectes volants inoffensifs dans un rayon de 30 pieds autour de vous. Les insectes restent pendant 10 minutes, rendant la zone fortement obscurcie pour les créatures autres que vous. L'essaim se déplace avec vous, restant centré sur vous. Un vent d'au moins 10 miles par heure disperse l'essaim et met fin à l'effet.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.BARD,
            ClassName.CLERIC,
            ClassName.DRUID,
            ClassName.SORCERER,
            ClassName.WARLOCK,
            ClassName.WIZARD,
          ]),
        en: "requires attunement by a Bard, Cleric, Druid, Sorcerer, Warlock, or Wizard",
        fr: "harmonisation requise avec un Barde, Clerc, Druide, Sorcier, Démoniste ou Magicien",
      },
    ),
    name: EquipmentName.STAFF_OF_SWARMING_INSECTS,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4),
    },
    spells: [
      { name: SpellName.GIANT_INSECT, cost: 4 },
      { name: SpellName.INSECT_PLAGUE, cost: 5, useSpellcastingModifier: true },
    ],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "You can use a bonus action to speak this staff's command word and make the head of the staff become that of an animate poisonous snake for 1 minute. By using another bonus action to speak the command word again, you return the staff to its normal inanimate form.",
        "You can make a melee attack using the snake head, which has a reach of 5 feet. Your proficiency bonus applies to the attack roll. On a hit, the target takes 1d6 piercing damage and must succeed on a DC 15 Constitution saving throw or take 3d6 poison damage.",
        "The snake head can be attacked while it is animate. It has an Armor Class of 15 and 20 hit points. If the head drops to 0 hit points, the staff is destroyed. As long as it's not destroyed, the staff regains all lost hit points when it reverts to its inanimate form.",
      ],
      [
        "Vous pouvez utiliser une action bonus pour prononcer le mot de commande de ce bâton et transformer sa tête en un serpent venimeux animé pendant 1 minute. En utilisant une autre action bonus pour prononcer à nouveau le mot de commande, le bâton reprend sa forme inanimée normale.",
        "Vous pouvez effectuer une attaque au corps à corps avec la tête de serpent, d'une allonge de 5 pieds. Votre bonus de maîtrise s'applique au jet d'attaque. En cas de succès, la cible subit 1d6 dégâts perforants et doit réussir un jet de sauvegarde de Constitution DC 15 pour éviter de subir 3d6 dégâts de poison.",
        "La tête de serpent peut être attaquée tant qu'elle est animée. Elle possède une Classe d'Armure de 15 et 20 points de vie. Si ses points de vie tombent à 0, le bâton est détruit. Tant qu'il n'est pas détruit, le bâton récupère tous ses points de vie perdus lorsqu'il reprend sa forme inanimée.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.CLERIC,
            ClassName.DRUID,
            ClassName.WARLOCK,
          ]),
        en: "requires attunement by a Cleric, Druid or Warlock",
        fr: "harmonisation requise avec un Clerc, Druide ou Démoniste",
      },
    ),
    name: EquipmentName.STAFF_OF_THE_ADDER,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you gain a +2 bonus to Armor Class, saving throws, and spell attack rolls.",
        "The staff has 20 charges for the following properties. The staff regains 2d8 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff retains its +2 bonus to attack and damage rolls but loses all other properties. On a 20, the staff regains 1d8 + 2 charges.",
        "<strong>Spell Absorption.</strong> While holding the staff, you have advantage on saving throws against spells. In addition, you can use your reaction when another creature casts a spell that targets only you. If you do, the staff absorbs the magic of the spell, canceling its effect and gaining a number of charges equal to the absorbed spell's level. However, if doing so brings the staff's total number of charges above 50, the staff explodes as if you activated its retributive strike (see below).",
        "<strong>Spells.</strong> While holding the staff, you can use an action to expend some of its charges to cast one of the following spells from it, using your spell save DC and spellcasting ability: Conjure elemental (7 charges), Dispel Magic (3 charges), Fireball (7th-level version, 7 charges), Flaming Sphere (2 charges), Ice Storm (4 charges), Invisibility (2 charges), Knock (2 charges), Lightning Bolt (7th-level version, 7 charges), Passwall (5 charges), Plane Shift (7 charges), Telekinesis (5 charges), Wall of Fire (4 charges), or Web (2 charges).",
        "You can also use an action to cast one of the following spells from the staff without using any charges: Arcane Lock, Detect Magic, Enlarge/Reduce, Light, Mage Hand, or Protection from Evil and Good.",
        "<strong>Retributive Strike.</strong> You can use an action to break the staff over your knee or against a solid surface, performing a retributive strike. The staff is destroyed and releases its remaining magic in an explosion that expands to fill a 30-foot-radius sphere centered on it.",
        "You have a 50 percent chance to instantly travel to a random plane of existence, avoiding the explosion. If you fail to avoid the effect, you take force damage equal to 16 x the number of charges in the staff. Every other creature in the area must make a DC 17 Dexterity saving throw. On a failed save, a creature takes an amount of damage based on how far away it is from the point of origin, as shown in the following table. On a successful save, a creature takes half as much damage.",
        createDescriptionTable(
          ["Distance from Origin", "Damage"],
          [
            ["10 ft. away or closer", "8 x the number of charges in the staff"],
            ["11 to 20 ft. away", "6 x the number of charges in the staff"],
            ["21 to 30 ft. away", "4 x the number of charges in the staff"],
          ],
        ),
      ],
      [
        "Ce bâton peut être utilisé comme un bâton magique conférant un bonus de +2 aux jets d'attaque et de dégâts effectués avec lui. Lorsque vous le tenez, vous obtenez un bonus de +2 à la CA, aux jets de sauvegarde et aux jets d'attaque de sorts.",
        "Le bâton possède 20 charges pour les propriétés suivantes. Il récupère 2d8 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton conserve son bonus de +2 aux jets d'attaque et de dégâts, mais perd toutes ses autres propriétés. Sur un 20, le bâton récupère 1d8 + 2 charges.",
        "Absorption de sorts. Lorsque vous tenez le bâton, vous bénéficiez d'un avantage aux jets de sauvegarde contre les sorts. De plus, vous pouvez utiliser votre réaction lorsqu'une autre créature lance un sort qui vous cible uniquement. Dans ce cas, le bâton absorbe la magie du sort, annulant son effet et gagnant un nombre de charges égal au niveau du sort absorbé. Cependant, si cela porte le nombre total de charges du bâton à plus de 50, le bâton explose comme si vous aviez activé sa frappe punitive (voir ci-dessous).",
        "<strong>Sorts.</strong> Lorsque vous tenez le bâton, vous pouvez utiliser une action pour dépenser certaines de ses charges afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort et votre caractéristique d'incantation: Invoquer un élémentaire (7 charges), Dissipation de la magie (3 charges), Boule de feu (version de niveau 7, 7 charges), Sphère enflammée (2 charges), Tempête de grêle (4 charges), Invisibilité (2 charges), Déblocage (2 charges), Éclair (version de niveau 7, 7 charges), Passe-muraille (5 charges), Changement de plan (7 charges), Télékinésie (5 charges), Mur de feu (4 charges) ou Toile d'araignée(2 charges).",
        "Vous pouvez également utiliser une action pour lancer l'un des sorts suivants à partir du bâton sans utiliser de charges: Verrou arcanique, Détection de la magie, Agrandir/Rétrécir, Lumière, Main de mage ou Protection contre le mal et le bien.",
        "<strong>Frappe punitive.</strong> Vous pouvez utiliser une action pour briser le bâton sur votre genou ou contre une surface solide, effectuant ainsi une frappe punitive. Le bâton est détruit et libère sa magie restante dans une explosion qui s'étend jusqu'à remplir une sphère de 30 pieds de rayon centrée sur lui.",
        "Vous avez 50 % de chances de vous téléporter instantanément vers un plan d'existence aléatoire, évitant ainsi l'explosion. Si vous échouez, vous subissez des dégâts de force égaux à 16 fois le nombre de charges du bâton. Toutes les autres créatures dans la zone doivent effectuer un jet de sauvegarde de Dextérité DC 17. En cas d'échec, la créature subit des dégâts proportionnels à sa distance du point d'origine, comme indiqué dans le tableau suivant. En cas de réussite, la créature subit la moitié des dégâts.",
        createDescriptionTable(
          ["Distance de l'origine", "Dégats"],
          [
            ["à 10 pieds ou moins", "8 x le nombre de charges dans le bâton"],
            ["de 11 à 20 pieds", "6 x le nombre de charges dans le bâton"],
            ["de 21 à 30 pieds", "4 x le nombre de charges dans le bâton"],
          ],
        ),
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.SORCERER,
            ClassName.WARLOCK,
            ClassName.WIZARD,
          ]),
        en: "requires attunement by a Sorcerer, Warlock, or Wizard",
        fr: "harmonisation requise avec un Sorcier, Démoniste ou Magicien",
      },
    ),
    name: EquipmentName.STAFF_OF_THE_MAGI,
    attackBonus: 2,
    damageBonus: 2,
    spellAttackBonus: 2,
    spellSavingThrowAdvantage: true,
    uses: {
      amount: 50,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 2, 4),
    },
    spells: [
      {
        name: SpellName.CONJURE_ELEMENTAL,
        cost: 7,
        useSpellcastingModifier: true,
      },
      { name: SpellName.DISPEL_MAGIC, cost: 3, useSpellcastingModifier: true },
      {
        name: SpellName.FIREBALL,
        cost: 7,
        targetLevel: 7,
        useSpellcastingModifier: true,
      },
      {
        name: SpellName.FLAMING_SPHERE,
        cost: 2,
        useSpellcastingModifier: true,
      },
      { name: SpellName.ICE_STORM, cost: 4, useSpellcastingModifier: true },
      { name: SpellName.INVISIBILITY, cost: 2, useSpellcastingModifier: true },
      { name: SpellName.KNOCK, cost: 2, useSpellcastingModifier: true },
      {
        name: SpellName.LIGHTNING_BOLT,
        cost: 7,
        targetLevel: 7,
        useSpellcastingModifier: true,
      },
      { name: SpellName.PASSWALL, cost: 5, useSpellcastingModifier: true },
      { name: SpellName.PLANE_SHIFT, cost: 7, useSpellcastingModifier: true },
      { name: SpellName.TELEKINESIS, cost: 5, useSpellcastingModifier: true },
      { name: SpellName.WALL_OF_FIRE, cost: 4, useSpellcastingModifier: true },
      { name: SpellName.WEB, cost: 2, useSpellcastingModifier: true },
      { name: SpellName.ARCANE_LOCK, cost: 0, useSpellcastingModifier: true },
      { name: SpellName.DETECT_MAGIC, cost: 0, useSpellcastingModifier: true },
      {
        name: SpellName.ENLARGE_REDUCE,
        cost: 0,
        useSpellcastingModifier: true,
      },
      { name: SpellName.LIGHT, cost: 0, useSpellcastingModifier: true },
      { name: SpellName.MAGE_HAND, cost: 0, useSpellcastingModifier: true },
      {
        name: SpellName.PROTECTION_FROM_EVIL_AND_GOOD,
        cost: 0,
        useSpellcastingModifier: true,
      },
    ],
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "You can use an action to speak this staff's command word and throw the staff on the ground within 10 feet of you. The staff becomes a giant constrictor snake under your control and acts on its own initiative count. By using a bonus action to speak the command word again, you return the staff to its normal form in a space formerly occupied by the snake.",
        "On your turn, you can mentally command the snake if it is within 60 feet of you and you aren't incapacitated. You decide what action the snake takes and where it moves during its next turn, or you can issue it a general command, such as to attack your enemies or guard a location.",
        "If the snake is reduced to 0 hit points, it dies and reverts to its staff form. The staff then shatters and is destroyed. If the snake reverts to staff form before losing all its hit points, it regains all of them.",
      ],
      [
        "Vous pouvez utiliser une action pour prononcer le mot de commande de ce bâton et le jeter au sol à moins de 10 pieds de vous. Le bâton se transforme alors en un serpent constricteur géant sous votre contrôle et agit selon sa propre initiative. En utilisant une action bonus pour prononcer à nouveau le mot de commande, vous reprenez la forme normale du bâton à l'endroit précédemment occupé par le serpent.",
        "À votre tour, vous pouvez commander mentalement le serpent s'il se trouve à moins de 60 pieds de vous et que vous n'êtes pas incapable d'agir. Vous décidez de l'action que le serpent entreprend et de son déplacement lors de son prochain tour, ou vous pouvez lui donner un ordre général, comme attaquer vos ennemis ou garder un lieu.",
        "Si le serpent tombe à 0 point de vie, il meurt et reprend sa forme de bâton. Le bâton se brise alors et est détruit. Si le serpent reprend sa forme de bâton avant d'avoir perdu tous ses points de vie, il les récupère tous.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.CLERIC,
            ClassName.DRUID,
            ClassName.WARLOCK,
          ]),
        en: "requires attunement by a Cleric, Druid or Warlock",
        fr: "harmonisation requise avec un Clerc, Druide ou Démoniste",
      },
    ),
    name: EquipmentName.STAFF_OF_THE_PYTHON,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. While holding it, you have a +2 bonus to spell attack rolls.",
        "The staff has 10 charges for the following properties. It regains 1d6 + 4 expended charges daily at dawn. If you expend the last charge, roll a d20. On a 1, the staff loses its properties and becomes a nonmagical quarterstaff.",
        "<strong>Spells.</strong> You can use an action to expend 1 or more of the staff's charges to cast one of the following spells from it, using your spell save DC: Animal Friendship (2 charges), Awaken (5 charges), Barkskin (2 charges), Locate Animals or Plants (2 charges), Speak With Animals (1 charges), Speak With Plants (1 charges), or Wall of Thorns (6 charges).",
        "You can also use an action to cast the pass without trace spell from the staff without using any charges.",
        "<strong>Tree Form.</strong> You can use an action to plant one end of the staff in fertile earth and expend 1 charge to transform the staff into a healthy tree. The tree is 60 feet tall and has a 5-foot-diameter trunk, and its branches at the top spread out in a 20-foot radius. The tree appears ordinary but radiates a faint aura of transmutation magic if targeted by detect magic. While touching the tree and using another action to speak its command word, you return the staff to its normal form. Any creature in the tree falls when it reverts to a staff.",
      ],
      [
        "Ce bâton peut être utilisé comme un bâton magique qui confère un bonus de +2 aux jets d'attaque et de dégâts effectués avec lui. Lorsque vous le tenez, vous bénéficiez d'un bonus de +2 aux jets d'attaque de sorts.",
        "Le bâton possède 10 charges pour les propriétés suivantes. Il récupère 1d6 + 4 charges dépensées chaque jour à l'aube. Si vous dépensez la dernière charge, lancez un d20. Sur un 1, le bâton perd ses propriétés et devient un bâton non magique.",
        "<strong>Sorts.</strong> Vous pouvez utiliser une action pour dépenser 1 ou plusieurs charges du bâton afin de lancer l'un des sorts suivants, en utilisant votre DC de sauvegarde de sort: Amitié avec les animaux (2 charges), Éveil (5 charges), Peau d'écorce (2 charges), Localiser des animaux ou des plantes (2 charges), Parler aux animaux (1 charge), Parler aux plantes (1 charge) ou Mur d'épines (6 charges).",
        "Vous pouvez également utiliser Une action pour lancer le sort Passage sans trace à partir du bâton sans utiliser de charges.",
        "<strong>Forme d'arbre.</strong> Vous pouvez utiliser une action pour planter une extrémité du bâton dans une terre fertile et dépenser 1 charge pour transformer le bâton en un arbre vigoureux. L'arbre mesure 60 pieds de haut et son tronc a un diamètre de 5 pieds. Ses branches supérieures s'étendent sur un rayon de 20 pieds. L'arbre paraît ordinaire, mais il dégage une faible aura de magie de transmutation s'il est ciblé par Détection de la magie. En touchant l'arbre et en utilisant une autre action pour prononcer son mot de commande, vous reprenez la forme normale du bâton. Toute créature se trouvant dans l'arbre tombe lorsqu'il reprend sa forme de bâton.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [ClassName.DRUID]),
        en: "requires attunement by a Druid",
        fr: "harmonisation requise avec un Druide",
      },
    ),
    name: EquipmentName.STAFF_OF_THE_WOODLANDS,
    attackBonus: 2,
    damageBonus: 2,
    spellAttackBonus: 2,
    uses: {
      amount: 10,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(6, 4),
    },
    spells: [
      { name: SpellName.PASS_WITHOUT_TRACE, cost: 0 },
      { name: SpellName.ANIMAL_FRIENDSHIP, cost: 2 },
      { name: SpellName.AWAKEN, cost: 5 },
      { name: SpellName.BARKSKIN, cost: 2 },
      { name: SpellName.LOCATE_ANIMALS_OR_PLANTS, cost: 2 },
      { name: SpellName.SPEAK_WITH_ANIMALS, cost: 1 },
      { name: SpellName.SPEAK_WITH_PLANTS, cost: 1 },
      { name: SpellName.WALL_OF_THORNS, cost: 6 },
    ],
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "This staff can be wielded as a magic quarterstaff that grants a +2 bonus to attack and damage rolls made with it. It also has the following additional properties. When one of these properties is used, it can't be used again until the next dawn.",
        "<strong>Lightning.</strong> When you hit with a melee attack using the staff, you can cause the target to take an extra 2d6 lightning damage.",
        "<strong>Thunder.</strong> When you hit with a melee attack using the staff, you can cause the staff to emit a crack of thunder, audible out to 300 feet. The target you hit must succeed on a DC 17 Constitution saving throw or become stunned until the end of your next turn.",
        "<strong>Lightning Strike.</strong> You can use an action to cause a bolt of lightning to leap from the staff's tip in a line that is 5 feet wide and 120 feet long. Each creature in that line must make a DC 17 Dexterity saving throw, taking 9d6 lightning damage on a failed save, or half as much damage on a successful one.",
        "<strong>Thunderclap.</strong> You can use an action to cause the staff to issue a deafening thunderclap, audible out to 600 feet. Each creature within 60 feet of you (not including you) must make a DC 17 Constitution saving throw. On a failed save, a creature takes 2d6 thunder damage and becomes deafened for 1 minute. On a successful save, a creature takes half damage and isn't deafened.",
        "<strong>Thunder and Lightning.</strong> You can use an action to use the Lightning Strike and Thunderclap properties at the same time. Doing so doesn't expend the daily use of those properties, only the use of this one.",
      ],
      [
        "Ce bâton peut être utilisé comme un bâton magique qui confère un bonus de +2 aux jets d'attaque et de dégâts effectués avec lui. Il possède également les propriétés supplémentaires suivantes. Lorsqu'une de ces propriétés est utilisée, elle ne peut être réutilisée qu'à l'aube suivante.",
        "<strong>Foudre.</strong> Lorsque vous touchez une cible avec une attaque de corps à corps utilisant le bâton, vous pouvez lui infliger 2d6 dégâts de foudre supplémentaires.",
        "<strong>Tonnerre.</strong> Lorsque vous touchez une cible avec une attaque de corps à corps utilisant le bâton, vous pouvez faire en sorte que celui-ci émette un coup de tonnerre, audible jusqu'à 300 pieds. La cible touchée doit réussir un jet de sauvegarde de Constitution DC 17 ou être étourdie jusqu'à la fin de votre prochain tour.",
        "<strong>Frappe de foudre.</strong> Vous pouvez utiliser une action pour faire jaillir un éclair de l'extrémité du bâton, formant une ligne de 5 pieds de large et 120 pieds de long. Chaque créature sur cette ligne doit effectuer un jet de sauvegarde de Dextérité DC 17. En cas d'échec, elle subit 9d6 dégâts de foudre; en cas de réussite, elle n'en subit que la moitié.",
        "<strong>Coup de tonnerre.</strong> Vous pouvez utiliser une action pour que le bâton émette un coup de tonnerre assourdissant, audible jusqu'à 300 pieds. Chaque créature à moins de 60 pieds de vous (vous exclu) doit effectuer un jet de sauvegarde de Constitution DC 17. En cas d'échec, elle subit 2d6 dégâts de tonnerre et est assourdie pendant 1 minute. En cas de réussite, elle subit la moitié des dégâts et n'est pas assourdie.",
        "<strong>Tonnerre et foudre.</strong> Vous peut utiliser une action pour utiliser simultanément les propriétés Éclair et Coup de tonnerre. Cela ne consomme pas l'utilisation quotidienne de ces propriétés, seulement celle de celle-ci.",
      ],
    ),
    name: EquipmentName.STAFF_OF_THUNDER_AND_LIGHTING,
    attackBonus: 2,
    damageBonus: 2,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This staff has 3 charges and regains 1d3 expended charges daily at dawn.",
        "The staff can be wielded as a magic Quarterstaff. On a hit, it deals damage as a normal Quarterstaff , and you can expend 1 charge to deal an extra 2d10 Necrotic damage to the target and force it to make a DC 15 Constitution saving throw. On a failed save, the target has Disadvantage for 1 hour on any ability check or saving throw that uses Strength or Constitution.",
      ],
      [
        "Ce bâton possède 3 charges et récupère 1d3 charges dépensées chaque jour à l'aube.",
        "Le bâton peut être utilisé comme un bâton magique. En cas de coup réussi, il inflige les dégâts d'un bâton normal, et vous pouvez dépenser 1 charge pour infliger 2d10 dégâts nécrotiques supplémentaires à la cible et l'obliger à effectuer un jet de sauvegarde de Constitution DC 15. En cas d'échec, la cible subit un désavantage pendant 1 heure à tous ses tests de caractéristique ou jets de sauvegarde utilisant la Force ou la Constitution.",
      ],
      {
        condition: (character) =>
          meetsClassAtunementCondition(character, [
            ClassName.CLERIC,
            ClassName.DRUID,
            ClassName.WARLOCK,
          ]),
        en: "requires attunement by a Cleric, Druid or Warlock",
        fr: "harmonisation requise avec un Clerc, Druide ou Démoniste",
      },
    ),
    name: EquipmentName.STAFF_WITHERING,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
  },
];
