import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { FightingStyleName } from "~dtos/enums/fighting-style-name";
import { SightType } from "~dtos/enums/sight-type";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { ActionGrant } from "~dtos/types/action-grant";
import { LimitedUse } from "~dtos/types/limited-use.type";
import { OptionGroup } from "~dtos/types/options.type";
import { Sighted } from "~dtos/types/sighted.type";
import {
  getManeuversActionGrants,
  mapManeuver,
} from "./subClasses/Fighter/fighterHelper";

export type WeaponUsage = "ranged" | "singleOneHanded" | "thrown";

export interface WeaponUsageBonus {
  usage: WeaponUsage;
  attackBonus?: number;
  damageBonus?: number;
}

export interface FightingStyle extends Sighted {
  name: FightingStyleName;
  classes: ClassName[];
  source: Source;
  descriptionEn: { title: string; content: string[] };
  descriptionFr: { title: string; content: string[] };
  actionGrants?: ActionGrant[];
  uses?: LimitedUse;
  options?: OptionGroup[];
  weaponBonus?: WeaponUsageBonus;
  armoredArmorClassBonus?: number;
  cantripClass?: ClassName;
}

export const ARCHERY: FightingStyle = {
  name: FightingStyleName.ARCHERY,
  classes: [ClassName.FIGHTER, ClassName.RANGER],
  source: Source.PLAYER_HANDBOOK,
  weaponBonus: { usage: "ranged", attackBonus: 2 },
  descriptionEn: {
    title: "Archery",
    content: [
      "You gain a +2 bonus to attack rolls you make with ranged weapons.",
    ],
  },
  descriptionFr: {
    title: "Tir à l'arc",
    content: [
      "Vous bénéficiez d'un bonus de +2 aux jets d'attaque que vous effectuez avec des armes à distance.",
    ],
  },
};

export const BLESSED_WARRIOR: FightingStyle = {
  name: FightingStyleName.BLESSED_WARRIOR,
  classes: [ClassName.PALADIN],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  cantripClass: ClassName.CLERIC,
  descriptionEn: {
    title: "Blessed Warrior",
    content: [
      "You learn two cantrips of your choice from the cleric spell list. They count as paladin spells for you, and Charisma is your spellcasting ability for them. Whenever you gain a level in this class, you can replace one of these cantrips with another cantrip from the cleric spell list",
    ],
  },
  descriptionFr: {
    title: "Guerrier béni",
    content: [
      "Vous apprenez deux tours de magie de votre choix dans la liste des sorts de clerc. Ils comptent comme des sorts de paladin pour vous, et Charisme est votre capacité de lancement de sorts pour eux. Chaque fois que vous gagnez un niveau dans cette classe, vous pouvez remplacer l'un de ces tours de magie par un autre. de la liste des sorts de clerc",
    ],
  },
};

export const BLIND_FIGHTING: FightingStyle = {
  name: FightingStyleName.BLIND_FIGHTING,
  classes: [ClassName.FIGHTER, ClassName.PALADIN, ClassName.RANGER],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  sight: {
    [SightType.BLINDSIGHT]: 10,
    [SightType.DARKVISION]: 0,
    [SightType.TREMORSENSE]: 0,
    [SightType.TRUESIGHT]: 0,
  },
  descriptionEn: {
    title: "Blind Fighting",
    content: [
      "You have blindsight with a range of 10 feet. Within that range, you can effectively see anything that isn't behind total cover, even if you're blinded or in darkness. Moreover, you can see an invisible creature within that range, unless the creature successfully hides from you.",
    ],
  },
  descriptionFr: {
    title: "Combat aveugle",
    content: [
      "Vous avez la vue aveugle avec une portée de 10 pieds. Dans cette portée, vous pouvez effectivement voir tout ce qui n'est pas derrière une couverture totale, même si vous êtes aveuglé ou dans l'obscurité. De plus, vous pouvez voir une créature invisible dans cette portée, à moins que la créature ne réussisse à se cacher de vous.",
    ],
  },
};

export const DEFENSE: FightingStyle = {
  name: FightingStyleName.DEFENSE,
  classes: [ClassName.FIGHTER, ClassName.PALADIN, ClassName.RANGER],
  source: Source.PLAYER_HANDBOOK,
  armoredArmorClassBonus: 1,
  descriptionEn: {
    title: "Defense",
    content: ["While you are wearing armor, you gain a +1 bonus to AC."],
  },
  descriptionFr: {
    title: "Défense",
    content: [
      "Tant que vous portez une armure, vous gagnez un bonus de +1 sur votre CA.",
    ],
  },
};

export const DRUIDIC_WARRIOR: FightingStyle = {
  name: FightingStyleName.DRUIDIC_WARRIOR,
  classes: [ClassName.RANGER],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  cantripClass: ClassName.DRUID,
  descriptionEn: {
    title: "Druidic Warrior",
    content: [
      "You learn two cantrips of your choice from the druid spell list. They count as ranger spells for you, and Wisdom is your spellcasting ability for them. Whenever you gain a level in this class, you can replace one of these cantrips with another cantrip from the druid spell list.",
    ],
  },
  descriptionFr: {
    title: "Guerrier druidique",
    content: [
      "Vous apprenez deux tours de magie de votre choix dans la liste des sorts du druide. Ils comptent comme des sorts de rôdeur pour vous, et la Sagesse est votre capacité de lancement de sorts pour eux. Chaque fois que vous gagnez un niveau dans cette classe, vous pouvez remplacer l'un de ces tours de magie par un autre tour de magie. de la liste des sorts du druide.",
    ],
  },
};

export const DUELING: FightingStyle = {
  name: FightingStyleName.DUELING,
  classes: [
    ClassName.BARD,
    ClassName.FIGHTER,
    ClassName.PALADIN,
    ClassName.RANGER,
  ],
  source: Source.PLAYER_HANDBOOK,
  weaponBonus: { usage: "singleOneHanded", damageBonus: 2 },
  descriptionEn: {
    title: "Dueling",
    content: [
      "When you are wielding a melee weapon in one hand and no other weapons, you gain a +2 bonus to damage rolls with that weapon.",
    ],
  },
  descriptionFr: {
    title: "Duel",
    content: [
      "Lorsque vous maniez une arme de mêlée dans une main et aucune autre arme, vous gagnez un bonus de +2 aux jets de dégâts avec cette arme.",
    ],
  },
};

export const GREAT_WEAPON_FIGHTING: FightingStyle = {
  name: FightingStyleName.GREAT_WEAPON_FIGHTING,
  classes: [ClassName.FIGHTER, ClassName.PALADIN],
  source: Source.PLAYER_HANDBOOK,
  descriptionEn: {
    title: "Great Weapon Fighting",
    content: [
      "When you roll a 1 or 2 on a damage die for an attack you make with a melee weapon that you are wielding with two hands, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2. The weapon must have the two-handed or versatile property for you to gain this benefit.",
    ],
  },
  descriptionFr: {
    title: "Combat à grande armes",
    content: [
      "Lorsque vous obtenez un 1 ou un 2 sur un dé de dégât pour une attaque que vous effectuez avec une arme de mêlée que vous maniez à deux mains, vous pouvez relancer le dé et devez utiliser le nouveau jet, même si le nouveau jet est un 1 ou un 2. L'arme doit avoir la propriété à deux mains ou polyvalente pour que vous puissiez bénéficier de cet avantage.",
    ],
  },
};

export const INTERCEPTION: FightingStyle = {
  name: FightingStyleName.INTERCEPTION,
  classes: [ClassName.FIGHTER, ClassName.PALADIN],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Interception",
      nameFr: "Interception",
      actionTime: TimeUnit.REACTION,
      shortDescriptionEn:
        "When a creature you can see hits a target, other than you, within 5 feet of you with an attack, you can use your reaction to reduce the damage the target takes by 1d10 + your proficiency bonus (to a minimum of 0 damage). You must be wielding a shield or a simple or martial weapon to use this reaction.",
      shortDescriptionFr:
        "Lorsqu'une créature que vous pouvez voir touche une cible autre que vous, à moins de 5 pieds de vous avec une attaque, vous pouvez utiliser votre réaction pour réduire les dégâts subis par la cible de 1d10 + votre bonus de maîtrise (jusqu'à un minimum de 0 dégâts) . Vous devez manier un bouclier ou une arme simple ou martiale pour utiliser cette réaction.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    title: "Interception",
    content: [
      "When a creature you can see hits a target, other than you, within 5 feet of you with an attack, you can use your reaction to reduce the damage the target takes by 1d10 + your proficiency bonus (to a minimum of 0 damage). You must be wielding a shield or a simple or martial weapon to use this reaction.",
    ],
  },
  descriptionFr: {
    title: "Interception",
    content: [
      "Lorsqu'une créature que vous pouvez voir touche une cible autre que vous, à moins de 5 pieds de vous avec une attaque, vous pouvez utiliser votre réaction pour réduire les dégâts subis par la cible de 1d10 + votre bonus de maîtrise (jusqu'à un minimum de 0 dégâts) . Vous devez manier un bouclier ou une arme simple ou martiale pour utiliser cette réaction.",
    ],
  },
};

export const PROTECTION: FightingStyle = {
  name: FightingStyleName.PROTECTION,
  classes: [ClassName.FIGHTER, ClassName.PALADIN],
  source: Source.PLAYER_HANDBOOK,
  actionGrants: [
    {
      kind: "action",
      nameEn: "Protection",
      nameFr: "Protection",
      actionTime: TimeUnit.REACTION,
      shortDescriptionEn:
        "When a creature you can see attacks a target other than you that is within 5 feet of you, you can use your reaction to impose disadvantage on the attack roll. You must be wielding a shield.",
      shortDescriptionFr:
        "Lorsqu'une créature que vous pouvez voir attaque une cible autre que vous qui se trouve à moins de 5 pieds de vous, vous pouvez utiliser votre réaction pour imposer un désavantage au jet d'attaque. Vous devez manier un bouclier.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    title: "Protection",
    content: [
      "When a creature you can see attacks a target other than you that is within 5 feet of you, you can use your reaction to impose disadvantage on the attack roll. You must be wielding a shield.",
    ],
  },
  descriptionFr: {
    title: "Protection",
    content: [
      "Lorsqu'une créature que vous pouvez voir attaque une cible autre que vous qui se trouve à moins de 5 pieds de vous, vous pouvez utiliser votre réaction pour imposer un désavantage au jet d'attaque. Vous devez porter un bouclier.",
    ],
  },
};

export const SUPERIOR_TECHNIQUE: FightingStyle = {
  name: FightingStyleName.SUPERIOR_TECHNIQUE,
  classes: [ClassName.FIGHTER],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  actionGrants: getManeuversActionGrants(
    `${ClassName.FIGHTER}.${ClassFeatureName.FIGHTING_STYLE}`,
  ),
  options: [
    {
      section: "classSelection",
      type: "maneuver",
      isInfinite: false,
      upgrades: { times: 1 },
      options: mapManeuver(),
    },
  ],
  uses: {
    amount: 1,
    recharge: SlotRecharge.SHORT_REST,
    rechargeAmount: "all",
  },
  descriptionEn: {
    title: "Superior Technique",
    content: [
      "You learn one maneuver of your choice from among those available to the Battle Master archetype. If a maneuver you use requires your target to make a saving throw to resist the maneuver's effects, the saving throw DC equals 8 + your proficiency bonus + your Strength or Dexterity modifier (your choice). You gain one superiority die, which is a d6 (this die is added to any superiority dice you have from another source). This die is used to fuel your maneuvers. A superiority die is expended when you use it. You regain your expended superiority dice when you finish a short or long rest.",
    ],
  },
  descriptionFr: {
    title: "Technique supérieure",
    content: [
      "Vous apprenez une manœuvre de votre choix parmi celles disponibles pour l'archétype Maître de combat. Si une manœuvre que vous utilisez nécessite que votre cible effectue un jet de sauvegarde pour résister aux effets de la manœuvre, le DC du jet de sauvegarde est égal à 8 + votre bonus de maîtrise + votre modificateur de Force ou de Dextérité (au choix). Vous gagnez un dé de supériorité, qui est un d6 (ce dé s'ajoute à tous les dés de supériorité que vous possédez d'une autre source). Ce dé est utilisé pour alimenter vos manœuvres. Vous récupérez vos dés de supériorité dépensés lorsque vous terminez un court ou long repos.",
    ],
  },
};

export const THROWN_WEAPON_FIGHTING: FightingStyle = {
  name: FightingStyleName.THROWN_WEAPON_FIGHTING,
  classes: [ClassName.BARD, ClassName.FIGHTER, ClassName.RANGER],
  source: Source.PLAYER_HANDBOOK,
  weaponBonus: { usage: "thrown", damageBonus: 2 },
  descriptionEn: {
    title: "Thrown Weapon Fighting",
    content: [
      "You can draw a weapon that has the thrown property as part of the attack you make with the weapon. In addition, when you hit with a ranged attack using a thrown weapon, you gain a +2 bonus to the damage roll.",
    ],
  },
  descriptionFr: {
    title: "Combat à armes lancées",
    content: [
      "Vous pouvez dégainer une arme qui a la propriété de lancer dans le cadre de l'attaque que vous effectuez avec l'arme. De plus, lorsque vous frappez avec une attaque à distance en utilisant une arme de lancer, vous gagnez un bonus de +2 au jet de dégâts.",
    ],
  },
};

export const TWO_WEAPON_FIGHTING: FightingStyle = {
  name: FightingStyleName.TWO_WEAPON_FIGHTING,
  classes: [ClassName.FIGHTER, ClassName.RANGER],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  descriptionEn: {
    title: "Two-Weapon Fighting",
    content: [
      "When you engage in two-weapon fighting, you can add your ability modifier to the damage of the second attack.",
    ],
  },
  descriptionFr: {
    title: "Combat à deux armes",
    content: [
      "Lorsque vous engagez un combat à deux armes, vous pouvez ajouter votre modificateur de capacité aux dégâts de la deuxième attaque.",
    ],
  },
};

export const UNARMED_FIGHTING: FightingStyle = {
  name: FightingStyleName.UNARMED_FIGHTING,
  classes: [ClassName.FIGHTER],
  source: Source.TASHAS_CAULDRON_OF_EVERYTHING,
  actionGrants: [
    {
      kind: "damage",
      nameEn: "Grapple Damage",
      nameFr: "Dégâts de lutte",
      actionTime: TimeUnit.ACTION,
      range: 5,
      damage: {
        type: DamageType.BLUDGEONING,
        value: { amount: 1, dieValue: 4 },
      },
      shortDescriptionEn:
        "At the start of each of your turns, one creature you are grappling can take 1d4 bludgeoning damage.",
      shortDescriptionFr:
        "Au début de chacun de vos tours, une créature que vous agrippez peut subir 1d4 dégâts contondants.",
      isGranted: true,
    },
  ],
  descriptionEn: {
    title: "Unarmed Fighting",
    content: [
      "Your unarmed strikes can deal bludgeoning damage equal to ld6 + your Strength modifier on a hit. If you aren't wielding any weapons or a shield when you make the attack roll, the d6 becomes a d8. At the start of each of your turns, you can deal ld4 bludgeoning damage to one creature grapled by you.",
    ],
  },
  descriptionFr: {
    title: "Combats à mains nues",
    content: [
      "Vos frappes à mains nues peuvent infliger des dégâts contondants égaux à 1d6 + votre modificateur de Force en cas de coup. Si vous ne portez aucune arme ni aucun bouclier lorsque vous effectuez le jet d'attaque, le d6 devient un d8. Au début de chacun de vos jets d'attaque, tours, vous pouvez infliger 1d4 dégâts contondants à une créature agrippée par vous.",
    ],
  },
};

export const ALL_FIGHTING_STYLES: FightingStyle[] = [
  ARCHERY,
  BLESSED_WARRIOR,
  BLIND_FIGHTING,
  DEFENSE,
  DRUIDIC_WARRIOR,
  DUELING,
  GREAT_WEAPON_FIGHTING,
  INTERCEPTION,
  PROTECTION,
  SUPERIOR_TECHNIQUE,
  THROWN_WEAPON_FIGHTING,
  TWO_WEAPON_FIGHTING,
  UNARMED_FIGHTING,
];
