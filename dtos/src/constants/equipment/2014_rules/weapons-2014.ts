import { Weapon } from "~dtos/constants/equipment/equipment";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { Alignment } from "~dtos/enums/alignment";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { EquipmentType } from "~dtos/enums/equipment/equipment-type";
import { Rarity } from "~dtos/enums/equipment/rarity";
import {
  WeaponCategory,
  WeaponGroupName,
  WeaponProperty,
} from "~dtos/enums/equipment/weapon-classification";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SpeciesName } from "~dtos/enums/species/species-name";
import EquipmentBuff from "~dtos/types/equipment-buff.type";
import { WeaponGroup } from "~dtos/types/weapon-group.type";
import {
  meetsAlignmentAtunementCondition,
  meetsLawfulAlignmentAtunementCondition,
} from "~dtos/utils/alignment-utils";
import { resolveBuffValue } from "~dtos/utils/buffsUtils";
import { rechargeChargesBasedOnDiceRoll } from "~dtos/utils/commonUtils";
import { meetsRacialAtunementCondition } from "~dtos/utils/equipmentBuilderUtils";
import {
  DAGGER,
  GREATSWORD,
  JAVELIN,
  LONGBOW,
  LONGSWORD,
  MACE,
  MAUL,
  SCIMITAR,
  TRIDENT,
  WARHAMMER,
  WEAPON_GROUPS,
} from "../weapon-group";
import {
  BERSERKER_AXE_BUFF,
  BONUS_BUFFS,
  DANCING_SWORD_BUFF,
  DEFENDER_SWORD_BUFF,
  DRAGON_SLAYER_BUFF,
  FLAME_TONGUE_BUFF,
  FROST_BRAND_BUFF,
  GIANT_SLAYER_BUFF,
  HOLY_AVENGER_BUFF,
  LUCK_BLADE_BUFF,
  NINE_LIVES_STEALER_BUFF,
  SWORD_OF_LIFE_STEALING_BUFF,
  SWORD_OF_SHARPNESS_BUFF,
  SWORD_OF_VENGEANCE_BUFF,
  SWORD_OF_WOUNDING_BUFF,
  VICIOUS_WEAPON_BUFF,
  VORPAL_SWORD_BUFF,
  WEAPON_OF_WARNING_BUFF,
} from "./buffs-2014";

const base = (
  rarity: Rarity,
  descriptionEn: string[],
  descriptionFr: string[],
  weaponGroup: WeaponGroup,
  needsAttunement = false,
  attunement?: {
    condition?: (character: Character) => boolean;
    en?: string;
    fr?: string;
  },
) => ({
  rarity,
  image: "https://www.dndbeyond.com/attachments/2/664/weapon.jpg",
  canStack: false,
  equipmentType: EquipmentType.WEAPON,
  requireAttunement: {
    needsAttunement,
    ...attunement,
  },
  weaponGroup,
  ...weaponGroup,
  isContainer: false,
  isMagical: true,
  alwaysProficient: false,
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

const mapWeaponsWithBuffs = (baseWeapon: Weapon, buff: EquipmentBuff) => ({
  ...base(
    resolveBuffValue(buff.rarity, baseWeapon),
    [],
    [],
    baseWeapon.weaponGroup,
  ),
  name: baseWeapon.name,
  requireAttunement: buff.requireAttunement,
  buff: buff.name,
  ...buff.buff,
  attackBonus: resolveBuffValue(buff.buff.attackBonus, baseWeapon),
  damageBonus: resolveBuffValue(buff.buff.damageBonus, baseWeapon),
  armorClassBonus: resolveBuffValue(buff.buff.armorClassBonus, baseWeapon),
  descriptionEn: resolveBuffValue(buff.buff.descriptionEn, baseWeapon),
  descriptionFr: resolveBuffValue(buff.buff.descriptionFr, baseWeapon),
});

export const BASE_WEAPONS_2014: Weapon[] = WEAPON_GROUPS.map((weaponGroup) => ({
  ...weaponGroup,
  name: weaponGroup.name,
  image: "https://www.dndbeyond.com/attachments/2/664/weapon.jpg",
  canStack: false,
  weaponGroup,
  weight: weaponGroup.weight,
  equipmentType: EquipmentType.WEAPON,
  requireAttunement: { needsAttunement: false },
  isMagical: false,
  rarity: Rarity.COMMON,
  isContainer: false,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014 as const,
}));

const simpleAndMartialWeapons = BASE_WEAPONS_2014.filter(
  (weapon) => weapon.weaponGroup.category !== WeaponCategory.FIREARMS,
);

const swordsWeapons = simpleAndMartialWeapons.filter((weapon) =>
  [
    WeaponGroupName.GREATSWORD,
    WeaponGroupName.LONGSWORD,
    WeaponGroupName.RAPIER,
    WeaponGroupName.SCIMITAR,
    WeaponGroupName.SHORTSWORD,
  ].includes(weapon.weaponGroup.name),
);

const slashingSwords = swordsWeapons.filter(
  (weapon) => weapon.weaponGroup.damage.type === DamageType.SLASHING,
);

const axesWeapons = simpleAndMartialWeapons.filter((weapon) =>
  [
    WeaponGroupName.BATTLEAXE,
    WeaponGroupName.GREATAXE,
    WeaponGroupName.HALBERD,
  ].includes(weapon.weaponGroup.name),
);

const WEAPONS_WITH_BUFFS: Weapon[] = [
  axesWeapons.flatMap((baseWeapon) =>
    mapWeaponsWithBuffs(baseWeapon, BERSERKER_AXE_BUFF),
  ),
  slashingSwords.flatMap((baseWeapon) =>
    mapWeaponsWithBuffs(baseWeapon, VORPAL_SWORD_BUFF),
  ),
  swordsWeapons.flatMap((baseWeapon) =>
    [
      DANCING_SWORD_BUFF,
      DEFENDER_SWORD_BUFF,
      DRAGON_SLAYER_BUFF,
      FLAME_TONGUE_BUFF,
      FROST_BRAND_BUFF,
      HOLY_AVENGER_BUFF,
      LUCK_BLADE_BUFF,
      NINE_LIVES_STEALER_BUFF,
      SWORD_OF_LIFE_STEALING_BUFF,
      SWORD_OF_SHARPNESS_BUFF,
      SWORD_OF_VENGEANCE_BUFF,
      SWORD_OF_WOUNDING_BUFF,
    ].flatMap((buff) => mapWeaponsWithBuffs(baseWeapon, buff)),
  ),
  simpleAndMartialWeapons.flatMap((baseWeapon) =>
    mapWeaponsWithBuffs(baseWeapon, GIANT_SLAYER_BUFF),
  ),
  BASE_WEAPONS_2014.flatMap((baseWeapon) =>
    [...BONUS_BUFFS, VICIOUS_WEAPON_BUFF, WEAPON_OF_WARNING_BUFF].flatMap(
      (buff) => mapWeaponsWithBuffs(baseWeapon, buff),
    ),
  ),
].flat();

export const WEAPONS_2014: Weapon[] = [
  ...BASE_WEAPONS_2014,
  ...WEAPONS_WITH_BUFFS,
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "Hidden in the dungeon of White Plume Mountain, Blackrazor shines like a piece of night sky filled with stars. Its black scabbard is decorated with pieces of cut obsidian.",
        "You gain a +3 bonus to attack and damage rolls made with this magic weapon. It has the following additional properties.",
        "<strong>Devour Soul.</strong></strong> Whenever you use it to reduce a creature to 0 hit points, the sword slays the creature and devours its soul, unless it is a construct or an undead. A creature whose soul has been devoured by Blackrazor can be restored to life only by a Wish spell.",
        "When it devours a soul, Blackrazor grants you temporary hit points equal to the slain creature's hit point maximum. These hit points fade after 24 hours. As long as these temporary hit points last and you keep Blackrazor in hand, you have advantage on attack rolls, saving throws, and ability checks.",
        "If you hit an undead with this weapon, you take 1d10 necrotic damage and the target regains 1d10 hit points. If this necrotic damage reduces you to 0 hit points, Blackrazor devours your soul.",
        "<strong>Soul Hunter.</strong> While you hold the weapon. you are aware of the presence of Tiny or larger creatures within 60 feet of you that aren't constructs or undead. You also can't be charmed or frightened.",
        "Blackrazor can cast the Haste spell on you once per day. It decides when to cast the spell and maintains concentration on it so that you don't have to.",
        "<strong>Sentience.</strong> Blackrazor is a sentient chaotic neutral weapon with an Intelligence of 17, a Wisdom of 10, and a Charisma of 19. It has hearing and darkvision out to a range of 120 feet.",
        "The weapon can speak, read, and understand Common, and can communicate with its wielder telepathically. Its voice is deep and echoing. While you are attuned to it, Blackrazor also understands every language you know.",
        "<strong>Personality.</strong> Blackrazor speaks with an imperious tone, as though accustomed to being obeyed. The sword's purpose is to consume souls. It doesn't care whose souls it eats, including the wielder's. The sword believes that all matter and energy sprang from a void of negative energy and will one day return to it. Blackrazor is meant to hurry that process along.",
        "Despite its nihilism, Blackrazor feels a strange kinship to Wave and Whelm, two other weapons locked away under White Plume Mountain. It wants the three weapons to be united again and wielded together in combat, even though it violently disagrees with Whelm and finds Wave tedious.",
        "Blackrazor's hunger for souls must be regularly fed. If the sword goes three days or more without consuming a soul, a conflict between it and its wielder occurs at the next sunset.",
      ],
      [
        "Cachée dans le donjon de la montagne au Plumet Blanc, Noir Rasoir brille comme un morceau de ciel nocturne rempli d'étoiles. Son fourreau noir est décoré de morceaux d'obsidienne taillée.",
        "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique. Elle possède les propriétés supplémentaires suivantes.",
        "<strong>Dévoration d'âmes.</strong> Chaque fois que vous l'utilisez pour réduire une créature à 0 points de vie, l'épée tue la créature et dévore son âme, à moins qu'il ne s'agisse d'un construit ou d'un mort-vivant. Une créature dont l'âme a été dévorée par Noir Rasoir ne peut être ramenée à la vie que par un sort de Souhait.",
        "Lorsqu'elle dévore une âme, Noir Rasoir vous accorde des points de vie temporaires égaux au maximum de points de vie de la créature tuée. Ces points de vie disparaissent après 24 heures. Tant que ces points de vie temporaires durent et que vous gardez Noir Rasoir en main, vous avez l'avantage aux jets d'attaque, aux jets de sauvegarde et aux tests de caractéristique.",
        "Si vous touchez un mort-vivant avec cette arme, vous subissez 1d10 dégâts nécrotiques et la cible regagne 1d10 points de vie. Si ces dégâts nécrotiques vous réduisent à 0 points de vie, Noir Rasoir dévore votre âme.",
        "<strong>Traqueur d'âmes.</strong> Tant que vous tenez l'arme, vous êtes conscient de la présence de créatures de taille Petite ou plus grandes situées dans un rayon de 60 pieds autour de vous qui ne sont pas des construits ou des morts-vivants. Vous ne pouvez pas non plus être charmé ou effrayé.",
        "Noir Rasoir peut lancer le sort de Hâte sur vous une fois par jour. C'est elle qui décide quand lancer le sort et qui maintient la concentration dessus afin que vous n'ayez pas à le faire.",
        "<strong>Intelligence.</strong> Noir Rasoir est une arme chaotique neutre sensible avec une Intelligence de 17, une Sagesse de 10 et un Charisme de 19. Elle a l'ouïe et la vision dans le noir jusqu'à une portée de 120 pieds.",
        "L'arme peut parler, lire et comprendre le commun, et peut communiquer télépathiquement avec son porteur. Sa voix est profonde et résonnante. Tant que vous y êtes accordé, Noir Rasoir comprend également toutes les langues que vous connaissez.",
        "<strong>Personnalité.</strong> Noir Rasoir parle sur un ton impérial, comme si elle avait l'habitude d'être obéie. Le but de l'épée est de consommer des âmes. Elle se moque de savoir dont les âmes elle mange, y compris celle de son porteur. L'épée croit que toute matière et énergie a jailli d'un vide d'énergie négative et y retournera un jour. Noir Rasoir est destinée à accélérer ce processus.",
        "Malgré son nihilisme, Noir Rasoir ressent une étrange parenté avec Wave et Whelm, deux autres armes enfermées sous la Montagne de la Plume Blanche. Elle veut que les trois armes soient à nouveau réunies et utilisées ensemble au combat, même si elle est en profond désaccord avec Whelm et trouve Wave ennuyeuse.",
        "La faim de Noir Rasoir pour les âmes doit être régulièrement nourrie. Si l'épée passe trois jours ou plus sans consommer d'âme, un conflit entre elle et son porteur se produit au prochain coucher du soleil.",
      ],
      GREATSWORD,
      true,
      {
        condition: (character: Character) =>
          !meetsLawfulAlignmentAtunementCondition(character),
        en: "requires attunement by a creature of non-lawful alignment",
        fr: "harmonisation requise avec une créature dont l’alignement n ’est pas loyal",
      },
    ),
    name: EquipmentName.BLACKRAZOR,
    attackBonus: 3,
    damageBonus: 3,
    spells: [{ name: SpellName.HASTE, cost: 1 }],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "You gain a +1 bonus to attack and damage rolls made with this magic weapon.",
        "You can use an action to cause thick, black poison to coat the blade. The poison remains for 1 minute or until an attack using this weapon hits a creature. That creature must succeed on a DC 15 Constitution saving throw or take 2d10 poison damage and become poisoned for 1 minute. The dagger can't be used this way again until the next dawn.",
      ],
      [
        "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
        "Vous pouvez utiliser une action pour faire en sorte qu'un poison épais et noir recouvre la lame. Le poison reste pendant 1 minute ou jusqu'à ce qu'une attaque utilisant cette arme touche une créature. Cette créature doit réussir un jet de sauvegarde de Constitution DC 15 ou subir 2d10 dégâts de poison et devenir empoisonnée pendant 1 minute. Le poignard ne peut pas être utilisé de cette manière à nouveau avant la prochaine aube.",
      ],
      DAGGER,
    ),
    name: EquipmentName.DAGGER_OF_VENOM,
    attackBonus: 1,
    damageBonus: 1,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "You gain a +3 bonus to attack rolls and damage rolls made with this magic weapon. It has the Thrown property with a normal range of 20 feet and a long range of 60 feet. When you hit with a ranged attack using this weapon, it deals an extra 1d8 Force damage, or an extra 2d8 Force damage if the target is a Giant. Immediately after hitting or missing, the weapon flies back to your hand.",
      ],
      [
        "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique. Elle possède la propriété de Lancer avec une portée normale de 20 pieds et une portée longue de 60 pieds. Lorsque vous touchez avec une attaque à distance utilisant cette arme, elle inflige 1d8 dégâts de Force supplémentaires, ou 2d8 dégâts de Force supplémentaires si la cible est un Géant. Immédiatement après",
      ],
      WARHAMMER,
      true,
    ),
    name: EquipmentName.DWARVEN_THROWER,
    attackBonus: 3,
    damageBonus: 3,
    properties: WARHAMMER.properties.concat([WeaponProperty.THROWN]),
    range: { min: 20, max: 60 },
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "You gain a +1 bonus to attack and damage rolls made with this magic weapon.",
        "<strong>Giant's Bane (Requires Attunement).</strong> You must be wearing a belt of giant strength (any variety) and gauntlets of ogre power to attune to this weapon. The attunement ends if you take off either of those items. While you are attuned to this weapon and holding it, your Strength score increases by 4 and can exceed 20, but not 30. When you roll a 20 on an attack roll made with this weapon against a giant, the giant must succeed on a DC 17 Constitution saving throw or die.",
        "The hammer also has 5 charges. While attuned to it, you can expend 1 charge and make a ranged weapon attack with the hammer, hurling it as if it had the thrown property with a normal range of 20 feet and a long range of 60 feet. If the attack hits, the hammer unleashes a thunderclap audible out to 300 feet. The target and every creature within 30 feet of it must succeed on a DC 17 Constitution saving throw or be stunned until the end of your next turn. The hammer regains 1d4 + 1 expended charges daily at dawn.",
      ],
      [
        "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique.",
        "<strong>Fléau des Géants (nécessite une harmonisation).</strong> Vous devez porter une ceinture de force de géant (de n'importe quelle variété) et des gantelets de puissance d'ogre pour vous harmoniser avec cette arme. L'harmonisation prend fin si vous retirez l'un de ces objets. Tant que vous êtes harmonisé avec cette arme et que vous la tenez, votre score de Force augmente de 4 et peut dépasser 20, mais pas 30. Lorsque vous obtenez un 20 naturel sur un jet d'attaque effectué avec cette arme contre un géant, le géant doit réussir un jet de sauvegarde de Constitution DC 17 ou mourir.",
        "Le marteau possède également 5 charges. Tant que vous y êtes harmonisé, vous pouvez dépenser 1 charge et effectuer une attaque d'arme à distance avec le marteau, le lançant comme s'il avait la propriété de Lancer avec une portée normale de 20 pieds et une portée longue de 60 pieds. Si l'attaque touche, le marteau déclenche un coup de tonnerre audible jusqu'à 300 pieds. La cible et chaque créature située dans un rayon de 30 pieds autour d'elle doivent réussir un jet de sauvegarde de Constitution DC 17 ou être étourdis jusqu'à la fin de votre prochain tour. Le marteau regagne 1d4 + 1 charges dépensées quotidiennement à l'aube.",
      ],
      MAUL,
      true,
    ),
    name: EquipmentName.HAMMER_OF_THUNDERBOLTS,
    requireAttunement: {
      needsAttunement: true,
      effectsWithoutAttunement: ["attackBonus", "damageBonus"],
    },
    attackBonus: 1,
    damageBonus: 1,
    stackingBonus: { ability: Ability.STRENGTH, score: 4 },
    uses: {
      amount: 5,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(4, 1),
    },
  },
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This javelin is a magic weapon. When you hurl it and speak its command word, it transforms into a bolt of lightning, forming a line 5 feet wide that extends out from you to a target within 120 feet. Each creature in the line excluding you and the target must make a DC 13 Dexterity saving throw, taking 4d6 lightning damage on a failed save, and half as much damage on a successful one. The lightning bolt turns back into a javelin when it reaches the target. Make a ranged weapon attack against the target. On a hit, the target takes damage from the javelin plus 4d6 lightning damage.",
        "The javelin's property can't be used again until the next dawn. In the meantime, the javelin can still be used as a magic weapon.",
      ],
      [
        "Ce javelot est une arme magique. Lorsque vous le lancez et prononcez son mot de commande, il se transforme en un éclair, formant une ligne de 5 pieds de large qui s'étend de vous jusqu'à une cible située dans un rayon de 120 pieds. Chaque créature dans la ligne, à l'exception de vous et de la cible, doit réussir un jet de sauvegarde de Dextérité DC 13, subissant 4d6 dégâts de foudre en cas d'échec, et la moitié des dégâts en cas de réussite. L'éclair se transforme en javelot lorsqu'il atteint la cible. Effectuez une attaque d'arme à distance contre la cible. En cas de réussite, la cible subit des dégâts du javelot plus 4d6 dégâts de foudre.",
        "La propriété du javelot ne peut pas être utilisée à nouveau avant la prochaine aube. En attendant, le javelot peut toujours être utilisé comme une arme magique.",
      ],
      JAVELIN,
    ),
    name: EquipmentName.JAVELIN_OF_LIGHTNING,
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
  {
    ...base(
      Rarity.RARE,
      [
        "When you hit a Fiend or an Undead with this magic weapon, that creature takes an extra 2d6 Radiant damage. If the target has 25 Hit Points or fewer after taking this damage, it must succeed on a DC 15 Wisdom saving throw or be destroyed. On a successful save, the creature has the Frightened condition until the end of your next turn.",
        "<strong>Light.</strong> While you hold this weapon, it sheds Bright Light in a 20-foot radius and Dim Light for an additional 20 feet.",
      ],
      [
        "Lorsque vous touchez un démon ou un mort-vivant avec cette arme magique, cette créature subit 2d6 dégâts radiants supplémentaires. Si la cible a 25 points de vie ou moins après avoir subi ces dégâts, elle doit réussir un jet de sauvegarde de Sagesse DC 15 ou être détruite. En cas de réussite, la créature subit la condition Effrayé jusqu'à la fin de votre prochain tour.",
        "<strong>Lumière.</strong> Tant que vous tenez cette arme, elle émet une lumière vive dans un rayon de 20 pieds et une lumière tamisée sur 20 pieds supplémentaires.",
      ],
      MACE,
      true,
    ),
    name: EquipmentName.MACE_OF_DISRUPTION,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "You gain a +1 bonus to attack rolls and damage rolls made with this magic weapon. The bonus increases to +3 when you use the weapon to attack a Construct.",
        "When you roll a 20 on an attack roll made with this weapon, the target takes an extra 7 Bludgeoning damage, or 14 Bludgeoning damage if it’s a Construct. If a Construct has 25 Hit Points or fewer after taking this damage, it is destroyed.",
      ],
      [
        "Vous bénéficiez d'un bonus de +1 aux jets d'attaque et de dégâts effectués avec cette arme magique. Le bonus augmente à +3 lorsque vous utilisez l'arme pour attaquer une construction.",
        "Lorsque vous obtenez un 20 naturel sur un jet d'attaque effectué avec cette arme, la cible subit 7 dégâts contondants supplémentaires, ou 14 dégâts contondants si c'est une construction. Si une construction a 25 points de vie ou moins après avoir subi ces dégâts, il est détruit.",
      ],
      MACE,
    ),
    name: EquipmentName.MACE_OF_SMITING,
    attackBonus: 1,
    damageBonus: 1,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This magic weapon has 3 charges. While holding it, you can use an action and expend 1 charge to release a wave of terror. Each creature of your choice in a 30-foot radius extending from you must succeed on a DC 15 Wisdom saving throw or become frightened of you for 1 minute. While it is frightened in this way, a creature must spend its turns trying to move as far away from you as it can, and it can't willingly move to a space within 30 feet of you. It also can't take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If it has nowhere it can move, the creature can use the Dodge action. At the end of each of its turns, a creature can repeat the saving throw, ending the effect on itself on a success.",
        "The mace regains 1d3 expended charges daily at dawn.",
      ],
      [
        "Cette arme magique possède 3 charges. En la tenant, vous pouvez utiliser une action et dépenser 1 charge pour libérer une onde de terreur. Chaque créature de votre choix dans un rayon de 30 pieds s'étendant depuis vous doit réussir un jet de sauvegarde de Sagesse DC 15 ou devenir effrayée par vous pendant 1 minute. Tant qu'elle est effrayée de cette manière, une créature doit passer ses tours à essayer de s'éloigner le plus possible de vous, et elle ne peut pas se déplacer volontairement dans un espace situé à moins de 30 pieds de vous. Elle ne peut pas non plus effectuer de réactions. Pour son action, elle ne peut utiliser que l'action de Course ou tenter d'échapper à un effet qui l'empêche de se déplacer. Si elle n'a nulle part où aller, la créature peut utiliser l'action Esquive. À la fin de chacun de ses tours, une créature peut répéter le jet de sauvegarde, mettant fin à l'effet sur elle-même en cas de réussite.",
        "La masse regagne 1d3 charges dépensées quotidiennement à l'aube.",
      ],
      MACE,
      true,
    ),
    name: EquipmentName.MACE_OF_TERROR,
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
        "While wearing this armor, you gain a +1 bonus to Armor Class. You can also take a Bonus Action to cause the armor to assume the appearance of a normal set of clothing or some other kind of armor. You decide what it looks like—including color, style, and accessories—but the armor retains its normal bulk and weight. The illusory appearance lasts until you use this property again or doff the armor.",
      ],
      [
        "Lorsque vous portez cette armure, vous gagnez un bonus de +1 à la Classe d'Armure. Vous pouvez également utiliser une action bonus pour faire en sorte que l'armure prenne l'apparence d'un ensemble normal de vêtements ou d'un autre type d'armure. Vous décidez de son apparence, y compris la couleur, le style et les accessoires, mais l'armure conserve son volume et son poids normaux. L'apparence illusoire dure jusqu'à ce que vous utilisiez à nouveau cette propriété ou que vous enleviez l'armure.",
      ],
      LONGSWORD,
    ),
    name: EquipmentName.GLAMOURED_STUDDED_LEATHER,
    armorClassBonus: 1,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        `When you nock an arrow on this bow, it whispers in Elvish, "Swift defeat to my enemies." When you use this weapon to make a ranged attack, you can, as a command phrase, say, "Swift death to you who have wronged me." The target of your attack becomes your sworn enemy until it dies or until dawn seven days later. You can have only one such sworn enemy at a time. When your sworn enemy dies, you can choose a new one after the next dawn.`,
        "When you make a ranged attack roll with this weapon against your sworn enemy, you have advantage on the roll. In addition, your target gains no benefit from cover, other than total cover, and you suffer no disadvantage due to long range. If the attack hits, your sworn enemy takes an extra 3d6 piercing damage.",
        "While your sworn enemy lives, you have disadvantage on attack rolls with all other weapons.",
      ],
      [
        "Lorsque vous encochez une flèche sur cet arc, il murmure en elfique: «Vite défaite à mes ennemis.» Lorsque vous utilisez cette arme pour une attaque à distance, vous pouvez, comme formule de commandement, dire: «Mort rapide à vous qui m’avez offensé.» La cible de votre attaque devient votre ennemi juré jusqu’à sa mort ou jusqu’à l’aube sept jours plus tard. Vous ne pouvez avoir qu’un seul ennemi juré à la fois. Lorsque votre ennemi juré meurt, vous pouvez en choisir un nouveau après l’aube suivante.",
        "Lorsque vous effectuez un jet d'attaque à distance avec cette arme contre votre ennemi juré, vous avez l'avantage sur le jet. De plus, votre cible ne bénéficie d'aucun avantage de couverture, autre que la couverture totale, et vous ne subissez aucun désavantage en raison de la longue portée. Si l'attaque touche, votre ennemi juré subit 3d6 dégâts perforants supplémentaires.",
        "Tant que votre ennemi juré vit, vous avez un désavantage sur les jets d'attaque avec toutes les autres armes.",
      ],
      LONGBOW,
      true,
    ),
    name: EquipmentName.OATHBOW,
  },
  {
    ...base(
      Rarity.VERY_RARE,
      [
        "You gain a +2 bonus to attack rolls and damage rolls made with this magic weapon. In addition, you can make one attack with it as a Bonus Action on each of your turns.",
      ],
      [
        "Vous bénéficiez d'un bonus de +2 aux jets d'attaque et de dégâts effectués avec cette arme magique. De plus, vous pouvez effectuer une attaque avec elle en tant qu'action bonus à chacun de vos tours.",
      ],
      SCIMITAR,
      true,
    ),
    name: EquipmentName.SCIMITAR_OF_SPEED,
    attackBonus: 2,
    damageBonus: 2,
  },
  {
    ...base(
      Rarity.RARE,
      [
        "This item appears to be a longsword hilt. While grasping the hilt, you can use a bonus action to cause a blade of pure radiance to spring into existence, or make the blade disappear. While the blade exists, this magic longsword has the finesse property. If you are proficient with shortswords or longswords, you are proficient with the sun blade.",
        "You gain a +2 bonus to attack and damage rolls made with this weapon, which deals radiant damage instead of slashing damage. When you hit an undead with it, that target takes an extra 1d8 radiant damage.",
        "The sword's luminous blade emits bright light in a 15-foot radius and dim light for an additional 15 feet. The light is sunlight. While the blade persists, you can use an action to expand or reduce its radius of bright and dim light by 5 feet each, to a maximum of 30 feet each or a minimum of 10 feet each.",
      ],
      [
        "Cet objet semble être la garde d'une épée longue. En saisissant la poignée, vous pouvez utiliser une action bonus pour faire apparaître une lame de pure radiance, ou faire disparaître la lame. Tant que la lame existe, cette épée longue magique possède la propriété de finesse. Si vous êtes compétent avec les épées courtes ou longues, vous êtes compétent avec la lame solaire.",
        "Vous bénéficiez d'un bonus de +2 aux jets d'attaque et de dégâts effectués avec cette arme, qui inflige des dégâts radiants au lieu de dégâts tranchants. Lorsque vous touchez un mort-vivant avec elle, cette cible subit 1d8 dégâts radiants supplémentaires.",
        "La lame lumineuse de l'épée émet une lumière vive dans un rayon de 15 pieds et une lumière tamisée sur 15 pieds supplémentaires. La lumière est une lumière du jour. Tant que la lame persiste, vous pouvez utiliser une action pour agrandir ou réduire son rayon de lumière vive et tamisée de 5 pieds chacun, jusqu'à un maximum de 30 pieds chacun ou un minimum de 10 pieds chacun.",
      ],
      LONGSWORD,
      true,
    ),
    name: EquipmentName.SUN_BLADE,
    attackBonus: 2,
    damageBonus: 2,
    properties: LONGSWORD.properties.concat([WeaponProperty.FINESSE]),
  },
  ...[
    {
      name: EquipmentName.SWORD_OF_ANSWERING_ANSWERER,
      swordNameEn: "Answerer",
      swordNameFr: "Réponse",
      alignment: Alignment.CHAOTIC_GOOD,
      alignmentEn: "Chaotic Good",
      alignmentFr: "Chaotique bon",
      gemEn: "Emerald",
      gemFr: "Émeraude",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_BACK_TALKER,
      swordNameEn: "Back Talker",
      swordNameFr: "Insulte",
      alignment: Alignment.CHAOTIC_EVIL,
      alignmentEn: "Chaotic Evil",
      alignmentFr: "Chaotique mauvais",
      gemEn: "Jet",
      gemFr: "Jais",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_CONCLUDER,
      swordNameEn: "Concluder",
      swordNameFr: "Conclusion",
      alignment: Alignment.LAWFUL_NEUTRAL,
      alignmentEn: "Lawful Neutral",
      alignmentFr: "Loyal neutre",
      gemEn: "Amethyst",
      gemFr: "Améthyste",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_LAST_QUIP,
      swordNameEn: "Last Quip",
      swordNameFr: "Boutade",
      alignment: Alignment.CHAOTIC_NEUTRAL,
      alignmentEn: "Chaotic Neutral",
      alignmentFr: "Chaotique neutre",
      gemEn: "Tourmaline",
      gemFr: "Tourmaline",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_REBUTTER,
      swordNameEn: "Rebutter",
      swordNameFr: "Objection",
      alignment: Alignment.NEUTRAL_GOOD,
      alignmentEn: "Neutral Good",
      alignmentFr: "Neutre bon",
      gemEn: "Topaz",
      gemFr: "Topaze",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_REPLIER,
      swordNameEn: "Replier",
      swordNameFr: "Réplique",
      alignment: Alignment.NEUTRAL,
      alignmentEn: "Neutral",
      alignmentFr: "Neutre",
      gemEn: "Peridot",
      gemFr: "Péridot",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_RETORTER,
      swordNameEn: "Retorter",
      swordNameFr: "Riposte",
      alignment: Alignment.LAWFUL_GOOD,
      alignmentEn: "Lawful Good",
      alignmentFr: "Loyal bon",
      gemEn: "Aquamarine",
      gemFr: "Aigue-marine",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_SCATHER,
      swordNameEn: "Scather",
      swordNameFr: "Critique",
      alignment: Alignment.LAWFUL_EVIL,
      alignmentEn: "Lawful Evil",
      alignmentFr: "Loyal mauvais",
      gemEn: "Garnet",
      gemFr: "Grenat",
    },
    {
      name: EquipmentName.SWORD_OF_ANSWERING_SQUELCHER,
      swordNameEn: "Squelcher",
      swordNameFr: "Interruption",
      alignment: Alignment.NEUTRAL_EVIL,
      alignmentEn: "Neutral Evil",
      alignmentFr: "Neutre mauvais",
      gemEn: "Spinel",
      gemFr: "Spinelle",
    },
  ].map((sword) => ({
    ...base(
      Rarity.VERY_RARE,
      [
        `In the world of Greyhawk, only nine of these blades are known to exist. Each is patterned after the legendary sword Fragarach, which is variously translated as "Final Word." This sword is known as  ${sword.swordNameEn} and it's alignment is ${sword.alignmentEn}. It bears a ${sword.gemEn} encrusted in it's pommel.`,
        "You gain a +3 bonus to attack and damage rolls made with this sword. In addition, while you hold the sword, you can use your reaction to make one melee attack with it against any creature in your reach that deals damage to you. You have advantage on the attack roll, and any damage dealt with this special attack ignores any damage immunity or resistance the target has.",
      ],
      [
        `Dans le monde de Greyhawk, seulement neuf de ces lames sont connues pour exister. Chacune est conçue d'après l'épée légendaire Fragarach, qui se traduit par "Dernier Mot". Cette épée est connue sous le nom de ${sword.swordNameFr} et son alignement est ${sword.alignmentFr}. Elle porte une ${sword.gemFr} incrustée dans son pommeau.`,
        "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette épée. De plus, tant que vous tenez l'épée, vous pouvez utiliser votre réaction pour effectuer une attaque de mêlée avec elle contre toute créature à votre portée qui vous inflige des dégâts. Vous avez l'avantage sur le jet d'attaque, et tous les dégâts infligés avec cette attaque spéciale ignorent toute immunité ou résistance aux dégâts que la cible possède.",
      ],
      LONGSWORD,
      true,
      {
        condition: (character: Character) =>
          meetsAlignmentAtunementCondition(character, sword.alignment),
        en: `requires attunement by a creature of ${sword.alignmentEn} alignment`,
        fr: `harmonisation requise avec une créature dont l’alignement est ${sword.alignmentFr}`,
      },
    ),
    name: sword.name,
    attackBonus: 3,
    damageBonus: 3,
  })),
  {
    ...base(
      Rarity.UNCOMMON,
      [
        "This magic weapon has 3 charges, and it regains 1d3 expended charges daily at dawn. While you carry it, you can expend 1 charge to cast Dominate Beast (save DC 15) from it on a Beast that has a Swim Speed.",
      ],
      [
        "Cette arme magique a 3 charges, et elle récupère 1d3 charges dépensées chaque jour à l'aube. Tant que vous la portez, vous pouvez dépenser 1 charge pour lancer Dominer une bête (DD 15) à partir de celle-ci sur une bête qui a une vitesse de nage.",
      ],
      TRIDENT,
      true,
    ),
    name: EquipmentName.TRIDENT_OF_FISH_COMMAND,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
    spells: [{ name: SpellName.DOMINATE_BEAST, cost: 1, dc: 15 }],
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "Held in the dungeon of White Plume Mountain, this trident is an exquisite weapon engraved with images of waves, shells, and sea creatures. Although you must worship a god of the sea to attune to this weapon, Wave happily accepts new converts.",
        "You gain a +3 bonus to attack and damage rolls made with this magic weapon. If you score a critical hit with it, the target takes extra necrotic damage equal to half its hit point maximum.",
        "The weapon also functions as a Trident of Fish Command and a Weapon of Warning. It can confer the benefit of a Cap of Water Breathing while you hold it, and you can use it as a Cube of Force by choosing the effect, instead of pressing cube sides to select it.",
        "<strong>Sentience.</strong> Wave is a sentient weapon of neutral alignment, with an Intelligence of 14, a Wisdom of 10, and a Charisma of 18. It has hearing and darkvision out to a range of 120 feet.",
        "The weapon communicates telepathically with its wielder and can speak, read, and understand Aquan. It can also speak with aquatic animals as if using a speak with animals spell, using telepathy to involve its wielder in the conversation.",
        "<strong>Personality.</strong> When it grows restless, Wave has a habit of humming tunes that vary from sea chanteys to sacred hymns of the sea gods.",
        "Wave zealously desires to convert mortals to the worship of one or more sea gods, or else to consign the faithless to death. Conflict arises if the wielder fails to further the weapon's objectives in the world.",
        "The trident has a nostalgic attachment to the place where it was forged, a desolate island called Thunderforge. A sea god imprisoned a family of storm giants there, and the giants forged Wave in an act of devotion to — or rebellion against — that god.",
        "Wave harbors a secret doubt about its own nature and purpose. For all its devotion to the sea gods, Wave fears that it was intended to bring about a particular sea god's demise. This destiny is something Wave might not be able to avert.",
      ],
      [
        "Tenue dans le donjon de la montagne au Plumet Blanc, cette trident est une arme exquise gravée d'images de vagues, de coquillages et de créatures marines. Bien que vous deviez vénérer un dieu de la mer pour vous harmoniser avec cette arme, Vague accepte volontiers les nouveaux convertis.",
        "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique. Si vous obtenez un coup critique avec elle, la cible subit des dégâts nécrotiques supplémentaires égaux à la moitié de son maximum de points de vie.",
        "L'arme fonctionne également comme un Trident de Commandement des Poissons et une Arme d'Alerte. Elle peut conférer le bénéfice d'un Bonnet de Respiration Aquatique tant que vous la tenez, et vous pouvez l'utiliser comme un Cube de Force en choisissant l'effet, au lieu d'appuyer sur les côtés du cube pour le sélectionner.",
        "<strong>Intelligence.</strong> Vague est une arme sensible d'alignement neutre, avec une Intelligence de 14, une Sagesse de 10 et un Charisme de 18. Elle a l'ouïe et la vision dans le noir jusqu'à une portée de 120 pieds.",
        "L'arme communique télépathiquement avec son porteur et peut parler, lire et comprendre l'aquan. Elle peut également parler avec des animaux aquatiques comme si elle utilisait un sort de Parler avec les Animaux, en utilisant la télépathie pour impliquer son porteur dans la conversation.",
        "<strong>Personnalité.</strong> Lorsqu'elle devient agitée, Vague a l'habitude de fredonner des airs qui varient des chants de mer aux hymnes sacrés des dieux de la mer.",
        "Vague désire ardemment convertir les mortels à la vénération d'un ou plusieurs dieux de la mer, ou sinon condamner les sans-foi à la mort. Un conflit survient si le porteur ne parvient pas à faire avancer les objectifs de l'arme dans le monde.",
        "Le trident a un attachement nostalgique à l'endroit où il a été forgé, une île désolée appelée Thunderforge. Un dieu de la mer a emprisonné une famille de géants des tempêtes là-bas, et les géants ont forgé Vague dans un acte de dévotion envers — ou de rébellion contre — ce dieu.",
        "Vague nourrit un doute secret sur sa propre nature et son but. Pour toute sa dévotion aux dieux de la mer, Vague craint qu'elle n'ait été destinée à provoquer la disparition d'un dieu de la mer en particulier. Ce destin est quelque chose que Vague pourrait ne pas être capable d'éviter.",
      ],
      TRIDENT,
      true,
      {
        en: "requires attunement by a creature that worships a god of the sea",
        fr: "harmonisation requise avec une créature qui vénère un dieu de la mer",
      },
    ),
    name: EquipmentName.WAVE,
    uses: {
      amount: 3,
      recharge: SlotRecharge.DAY,
      rechargeAmount: rechargeChargesBasedOnDiceRoll(3),
    },
    spells: [{ name: SpellName.DOMINATE_BEAST, cost: 1, dc: 15 }],
    initiativeAdvantage: true,
  },
  {
    ...base(
      Rarity.LEGENDARY,
      [
        "Whelm is a powerful warhammer forged by dwarves and lost in the dungeon of White Plume Mountain.",
        "You gain a +3 bonus to attack and damage rolls made with this magic weapon. At dawn the day after you first make an attack roll with Whelm, you develop a fear of being outdoors that persists as long as you remain attuned to the weapon. This causes you to have disadvantage on attack rolls, saving throws, and ability checks while you can see the daytime sky.",
        "<strong>Thrown Weapon.</strong> Whelm has the thrown property, with a normal range of 20 feet and a long range of 60 feet. When you hit with a ranged weapon attack using it, the target takes an extra 1d8 bludgeoning damage, or an extra 2d8 bludgeoning damage if the target is a giant. Each time you throw the weapon, it flies back to your hand after the attack. If you don't have a hand free, the weapon lands at your feet.",
        "<strong>Shock Wave.</strong> You can use an action to strike the ground with Whelm and send a shock wave out from the point of impact. Each creature of your choice on the ground within 60 feet of that point must succeed on a DC 15 Constitution saving throw or become stunned for 1 minute. A creature can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success. Once used, this property can't be used again until the next dawn.",
        "<strong>Supernatural Awareness.</strong> While you are holding the weapon, it alerts you to the location of any secret or concealed doors within 30 feet of you. In addition, you can use an action to cast Detect Evil and Good or Locate Object object from the weapon. Once you cast either spell, you can't cast it from the weapon again until the next dawn.",
        "<strong>Sentience.</strong> Whelm is a sentient lawful neutral weapon with an Intelligence of 15, a Wisdom of 12, and a Charisma of 15. It has hearing and darkvision out to a range of 120 feet.",
        "The weapon communicates telepathically with its wielder and can speak, read, and understand Dwarvish. Giant, and Goblin. It shouts battle cries in Dwarvish when used in combat.",
        "<strong>Personality.</strong> Whelm's purpose is to slaughter giants and goblinoids. It also seeks to protect dwarves against all enemies. Conflict arises if the wielder fails to destroy goblins and giants or to protect dwarves.",
        "Whelm has ties to the dwarf clan that created it, variously called the Dankil or the Mightyhammer clan. It longs to be returned to that clan. It would do anything to protect those dwarves from harm.",
        "The hammer also carries a secret shame. Centuries ago, a dwarf named Ctenmiir wielded it valiantly for a time. But Ctenmiir was turned into a vampire. His will was strong enough that he bent Whelm to his evil purposes, even killing members of his own clan.",
      ],
      [
        "Déluge est un puissant marteau de guerre forgé par des nains et perdu dans le donjon de la montagne au Plumet Blanc.",
        "Vous bénéficiez d'un bonus de +3 aux jets d'attaque et de dégâts effectués avec cette arme magique. À l'aube du jour suivant celui où vous avez effectué un jet d'attaque avec Déluge, vous développez une peur d'être à l'extérieur qui persiste tant que vous restez harmonisé avec l'arme. Cela vous oblige à avoir un désavantage sur les jets d'attaque, les jets de sauvegarde et les tests de capacité tant que vous pouvez voir le ciel diurne.",
        "<strong>Arme de Lancer.</strong> Déluge possède la propriété de Lancer, avec une portée normale de 20 pieds et une portée longue de 60 pieds. Lorsque vous touchez avec une attaque d'arme à distance en l'utilisant, la cible subit 1d8 dégâts contondants supplémentaires, ou 2d8 dégâts contondants supplémentaires si la cible est un géant. Chaque fois que vous lancez l'arme, elle revient dans votre main après l'attaque. Si vous n'avez pas une main libre, l'arme atterrit à vos pieds.",
        "<strong>Onde de Choc.</strong> Vous pouvez utiliser une action pour frapper le sol avec Déluge et envoyer une onde de choc à partir du point d'impact. Chaque créature de votre choix sur le sol dans un rayon de 60 pieds de ce point doit réussir un jet de sauvegarde de Constitution DC 15 ou être étourdie pendant 1 minute. Une créature peut répéter le jet de sauvegarde à la fin de chacun de ses tours, mettant fin à l'effet sur elle-même en cas de réussite. Une fois utilisée, cette propriété ne peut pas être utilisée à nouveau avant la prochaine aube.",
        "<strong>Conscience Surnaturelle.</strong> Tant que vous tenez l'arme, elle vous alerte de l'emplacement de toute porte secrète ou dissimulée dans un rayon de 30 pieds autour de vous. De plus, vous pouvez utiliser une action pour lancer Détecter le Mal et le Bien ou Localiser un Objet à partir de l'arme. Une fois que vous avez lancé l'un ou l'autre sort, vous ne pouvez plus le lancer à partir de l'arme avant la prochaine aube.",
        "<strong>Intelligence.</strong> Déluge est une arme sensible neutre loyale avec une Intelligence de 15, une Sagesse de 12 et un Charisme de 15. Elle a l'ouïe et la vision dans le noir jusqu'à une portée de 120 pieds.",
        "L'arme communique télépathiquement avec son porteur et peut parler, lire et comprendre le nain, le géant et le gobelin. Elle pousse des cris de guerre en nain lorsqu'elle est utilisée au combat.",
        "<strong>Personnalité.</strong> Le but de Déluge est de massacrer les géants et les goblinoïdes. Elle cherche également à protéger les nains contre tous les ennemis. Un conflit survient si le porteur ne parvient pas à détruire les gobelins et les géants ou à protéger les nains.",
        "Déluge a des liens avec le clan nain qui l'a créé, appelé tour à tour le clan Dankil ou le clan Mightyhammer. Elle aspire à être rendue à ce clan. Elle ferait n'importe quoi pour protéger ces nains du mal.",
        "Le marteau porte aussi une honte secrète. Il y a des siècles, un nain nommé Ctenmiir l'a brandi vaillamment pendant un certain temps. Mais Ctenmiir a été transformé en vampire. Sa volonté était assez forte pour qu'il plie Déluge à ses fins maléfiques, tuant même des membres de son propre clan.",
      ],
      WARHAMMER,
      true,
      {
        condition: (character) =>
          meetsRacialAtunementCondition(character, SpeciesName.DWARF),
        en: "requires attunement by a dwarf",
        fr: "harmonisation requise avec un nain",
      },
    ),
    name: EquipmentName.WHELM,
    attackBonus: 3,
    damageBonus: 3,
    properties: WARHAMMER.properties.concat([WeaponProperty.THROWN]),
    range: { min: 20, max: 60 },
    spells: [
      { name: SpellName.DETECT_EVIL_AND_GOOD, cost: 1 },
      { name: SpellName.LOCATE_OBJECT, cost: 1 },
    ],
    uses: { amount: 1, recharge: SlotRecharge.DAY, rechargeAmount: "all" },
  },
];
