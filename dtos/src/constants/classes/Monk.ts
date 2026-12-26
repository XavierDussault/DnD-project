import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { getWeaponsChoices } from "../equipment/2014_rules/weapons.options";
import { getToolsByCategory } from "../equipment/tool";
import {
  ACROBATICS,
  ATHLETICS,
  HISTORY,
  INSIGHT,
  RELIGION,
  STEALTH,
} from "../skills";
import { MONK_SUBCLASSES } from "../subClasses/Monk/monk-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getChargesByTable,
  getClassLevel,
  getDamageDiceByTable,
} from "../utils/classes-utils";

export const MONK_2014: CharacterClass = {
  type: ClassName.MONK,
  descriptionEn:
    "A master of martial arts, harnessing the power of the body in pursuit of physical and spiritual perfection",
  descriptionFr:
    "Un maître des arts martiaux, exploitant la puissance du corps à la recherche de la perfection physique et spirituelle",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/5/636336417372349522.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 8,
  primaryAbility: [Ability.DEXTERITY, Ability.WISDOM],
  proficiencies: {
    savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
    armor: [],
    weapons: [WeaponCategory.SIMPLE, WeaponGroupName.SHORTSWORD],
    tools: {
      types: getToolsByCategory([
        ToolCategory.INSTRUMENTS,
        ToolCategory.ARTISAN,
      ]),

      maxOptions: 1,
    },
    skills: {
      types: [ACROBATICS, ATHLETICS, HISTORY, INSIGHT, RELIGION, STEALTH],
      maxOptions: 2,
    },
    languages: [],
  },
  proficienciesUpgrades: [
    {
      level: 14,
      upgrades: { savingThrows: Object.values(Ability) },
    },
  ],
  damageImmunity: [{ level: 10, types: [{ type: DamageType.POISON }] }],
  multiclassRequirements: [Ability.DEXTERITY, Ability.WISDOM],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  subclasses: MONK_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: WeaponGroupName.SHORTSWORD,
            quantity: 1,
            requireProficiency: false,
            en: "a shortsword",
            fr: "une épée courte",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any simple weapon",
            fr: "n'importe quelle arme courante",
            choices: getWeaponsChoices("equipment", 1, {
              categories: [WeaponCategory.SIMPLE],
            }),
          },
        ],
        [
          {
            name: EquipmentName.DUNGEONEERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a dungeoneer's pack",
            fr: "un paquetage d'exploration souterraine",
          },
          {
            name: EquipmentName.EXPLORERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "an explorer's pack",
            fr: "un paquetage d'explorateur",
          },
        ],
        [
          {
            name: WeaponGroupName.DART,
            quantity: 10,
            requireProficiency: false,
            en: "10 darts",
            fr: "dix fléchettes",
          },
        ],
      ],
    },
    gold: { diceAmount: 5, multiplied: false },
  },
  table: {
    columns: [
      {
        key: "martialArts",
        title: { fr: "Arts martiaux", en: "Martial Arts" },
        values: [
          "1d4",
          "1d4",
          "1d4",
          "1d4",
          "1d6",
          "1d6",
          "1d6",
          "1d6",
          "1d6",
          "1d6",
          "1d8",
          "1d8",
          "1d8",
          "1d8",
          "1d8",
          "1d8",
          "1d10",
          "1d10",
          "1d10",
          "1d10",
        ],
      },
      {
        key: "kiPoints",
        title: { fr: "Points de Ki", en: "Ki Points" },
        values: [
          0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        ],
      },
      {
        key: "movement",
        title: { fr: "Déplacement sans armure", en: "Unarmored Movement" },
        values: [
          0,
          "+10",
          "+10",
          "+10",
          "+10",
          "+15",
          "+15",
          "+15",
          "+15",
          "+20",
          "+20",
          "+20",
          "+20",
          "+25",
          "+25",
          "+25",
          "+25",
          "+30",
          "+30",
          "+30",
        ],
      },
    ],
  },
  features: [
    {
      name: ClassFeatureName.UNARMORED_DEFENSE,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 1st level, while you are wearing no armor and not wielding a shield, your AC equals 10 + your Dexterity modifier + your Wisdom modifier.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 1, tant que vous ne portez aucune armure et ne brandissez pas de bouclier, votre CA est égale à 10 + votre modificateur de Dextérité + votre modificateur de Sagesse.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.MARTIAL_ARTS,
      actionGrants: [
        {
          kind: "attack",
          nameEn: "Unarmed Strike (bonus action)",
          nameFr: "Frappe à mains nues (action bonus)",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "An extra unarmed strike after attacking unarmed or with a monk weapon.",
          shortDescriptionFr:
            "Une frappe à mains nues supplémentaire après une attaque à mains nues ou avec une arme de moine.",
          attack: {
            attackAbility: Ability.DEXTERITY,
            damageDice: (character: Character) =>
              getDamageDiceByTable(
                getClassLevel(character, ClassName.MONK),
                "martialArts",
                DamageType.BLUDGEONING,
                MONK_2014.table,
              ),
            reach: 5,
          },
          isGranted: () => true,
        },
      ],
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 1st level, your practice of martial arts gives you mastery of combat styles that use unarmed strikes and monk weapons, which are shortswords and any simple melee weapons that don’t have the two-handed or heavy property.",
              "You gain the following benefits while you are unarmed or wielding only monk weapons and you aren’t wearing armor or wielding a shield:",
              createUnorderedListDescription([
                "You can use Dexterity instead of Strength for the attack and damage rolls of your unarmed strikes and monk weapons.",
                "You can roll a d4 in place of the normal damage of your unarmed strike or monk weapon. This die changes as you gain monk levels, as shown in the Martial Arts column of the Monk table.",
                "When you use the Attack action with an unarmed strike or a monk weapon on your turn, you can make one unarmed strike as a bonus action. For example, if you take the Attack action and attack with a quarterstaff, you can also make an unarmed strike as a bonus action, assuming you haven’t already taken a bonus action this turn.",
              ]),
              "Certain monasteries use specialized forms of the monk weapons. For example, you might use a club that is two lengths of wood connected by a short chain (called a nunchaku) or a sickle with a shorter, straighter blade (called a kama).",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, votre pratique des arts martiaux vous permet de maîtriser les styles de combat qui utilisent des frappes à mains nues et des armes de moine, qui sont des épées courtes et toutes les armes de mêlée simples qui n'ont pas la propriété à deux mains ou lourdes.",
              "Vous bénéficiez des avantages suivants lorsque vous n’êtes pas armé ou que vous n’utilisez que des armes de moine et que vous ne portez pas d’armure ni de bouclier :",
              createUnorderedListDescription([
                "Vous pouvez utiliser la Dextérité au lieu de la force pour les jets d'attaque et de dég^ts de vos frappesà mains nues et de vos armes de moine.",
                "Vous pouvez lancer un d4 à la place des dégâts normaux de votre frappe à mains nues ou de votre arme de moine. Ce dé change à mesure que vous gagnez des niveaux de moine, comme indiqué dans la colonne Arts martiaux du tableau des moines.",
                "Vous pouvez utiliser l'action Attaque avec une frappe à mains nues ou une arme de moine pendant votre tour, vous pouvez effectuer une frappe à mains nues comme action bonus. Par exemple, si vous effectuez l’action Attaque et attaquez avec un bâton, vous pouvez également effectuer une frappe à mains nues comme action bonus, en supposant que vous n’avez pas déjà effectué d’action bonus ce tour-ci.",
              ]),
              "Certains monastères utilisent des formes spécialisées d'armes de moine. Par exemple, vous pouvez utiliser un club composé de deux longueurs de bois reliées par une chaîne courte (appelée nunchaku) ou une faucille avec une lame plus courte et plus droite (appelée kama).",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.KI,
      levels: [2],
      actionGrants: [
        {
          kind: "attack",
          nameEn: "Flurry of Blows",
          nameFr: "Déluge de coups",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "After you take the Attack action on your turn, you can spend 1 ki point to make two unarmed strikes as a bonus action.",
          shortDescriptionFr:
            "Après avoir effectué l'action Attaque à votre tour, vous pouvez dépenser 1 point de ki pour effectuer deux frappes à mains nues en guise d'action bonus.",
          attack: {
            attackAbility: Ability.DEXTERITY,
            damageDice: (character: Character) =>
              getDamageDiceByTable(
                getClassLevel(character, ClassName.MONK),
                "martialArts",
                DamageType.BLUDGEONING,
                MONK_2014.table,
              ),
            reach: 5,
          },
          isGranted: true,
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
        {
          kind: "action",
          nameEn: "Patient Defense",
          nameFr: "Défense passive",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can spend 1 ki point to take the Dodge action as a bonus action on your turn.",
          shortDescriptionFr:
            "Vous pouvez dépenser 1 point ki pour effectuer l’action Esquiver comme action bonus pendant votre tour.",
          isGranted: true,
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
        {
          kind: "action",
          nameEn: "Step of the Wind",
          nameFr: "Déplacement aérien",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can spend 1 ki point to take the Disengage or Dash action as a bonus action on your turn, and your jump distance is doubled for the turn.",
          shortDescriptionFr:
            "Vous pouvez dépenser 1 point de ki pour effectuer l’action Se désengager ou Accélérer comme action bonus pendant votre tour, et la distance de votre saut est doublée pour le tour.",
          isGranted: true,
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
      ],
      uses: {
        amount: (character) =>
          getChargesByTable(
            character,
            ClassName.MONK,
            "kiPoints",
            MONK_2014.table,
          ),
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, your training allows you to harness the mystic energy of ki. Your access to this energy is represented by a number of ki points. Your monk level determines the number of points you have, as shown in the Ki Points column of the Monk table.",
              "You can spend these points to fuel various ki features. You start knowing three such features: Flurry of Blows, Patient Defense, and Step of the Wind. You learn more ki features as you gain levels in this class.",
              "When you spend a ki point, it is unavailable until you finish a short or long rest, at the end of which you draw all of your expended ki back into yourself. You must spend at least 30 minutes of the rest meditating to regain your ki points.",
              "Some of your ki features require your target to make a saving throw to resist the feature’s effects. The saving throw DC is calculated as follows:",
              "<strong>Ki save DC</strong> = 8 + your proficiency bonus + your Wisdom modifier",
            ],
          },
          {
            title: "Flurry of Blows",
            content: [
              "Immediately after you take the Attack action on your turn, you can spend 1 ki point to make two unarmed strikes as a bonus action.",
            ],
          },
          {
            title: "Patient Defense",
            content: [
              "You can spend 1 ki point to take the Dodge action as a bonus action on your turn.",
            ],
          },
          {
            title: "Step of the Wind",
            content: [
              "You can spend 1 ki point to take the Disengage or Dash action as a bonus action on your turn, and your jump distance is doubled for the turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès le niveau 2, votre entraînement vous permet d’exploiter l’énergie mystique du ki. Votre accès à cette énergie est représenté par un certain nombre de points ki. Votre niveau de moine détermine le nombre de points dont vous disposez, comme indiqué dans la colonne Points Ki du tableau Moine.",
              "Vous pouvez dépenser ces points pour alimenter diverses fonctionnalités du ki. Vous commencez à connaître trois de ces fonctionnalités : Rafale de coups, Défense passive et Pas du vent. Vous apprenez davantage de fonctionnalités du ki à mesure que vous gagnez des niveaux dans cette classe.",
              "Lorsque vous dépensez un point de ki, il n'est pas disponible jusqu'à ce que vous ayez terminé un court ou long repos, à la fin duquel vous récupérez tout votre ki dépensé en vous. Vous devez passer au moins 30 minutes de repos à méditer pour retrouver vos points ki.",
              "Certaines de vos fonctionnalités ki nécessitent que votre cible effectue un jet de sauvegarde pour résister aux effets de la fonctionnalité. Le DC du jet de sauvegarde est calculé comme suit :",
              "<strong>DC sauvetage de Ki</strong> = bonus de maîtrise + modificateur de Sagesse",
            ],
          },
          {
            title: "Déluge de coups",
            content: [
              "Immédiatement après avoir effectué l'action d'Attaque à votre tour, vous pouvez dépenser 1 point de ki pour effectuer deux frappes à mains nues en guise d'action bonus.",
            ],
          },
          {
            title: "Défense passive",
            content: [
              "Vous pouvez dépenser 1 point ki pour effectuer l’action Esquiver comme action bonus pendant votre tour.",
            ],
          },
          {
            title: "Déplacement aérien",
            content: [
              "Vous pouvez dépenser 1 point ki pour effectuer l'action Désengagement ou Dash comme action bonus pendant votre tour, et votre distance de saut est doublée pour le tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.UNARMORED_MOVEMENT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, your speed increases by 10 feet while you are not wearing armor or wielding a shield. This bonus increases when you reach certain monk levels, as shown in the Monk table.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, votre vitesse augmente de 10 pieds tant que vous ne portez pas d'armure ou de bouclier. Ce bonus augmente lorsque vous atteignez certains niveaux de moine, comme indiqué dans le tableau des moines.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you reach 3rd level, you commit yourself to a monastic tradition. Your tradition grants you features at 3rd level and again at 6th, 11th, and 17th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous atteignez le niveau 3, vous vous engagez dans une tradition monastique. Votre tradition vous accorde des fonctionnalités au niveau 3, puis aux niveaux 6, 11 et 17.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.DEFLECT_MISSILES,
      levels: [3],
      actionGrants: [
        {
          kind: "attack",
          nameEn: "Deflect Missiles",
          nameFr: "Parade de projectiles",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn: (character) =>
            `You can use your reaction to deflect or catch the missile when you are hit by a ranged weapon attack.  When you do so, the damage you take from the attack is reduced by 1d10 + your Dexterity modifier + ${getClassLevel(
              character,
              ClassName.MONK,
            )}.<br/>If you reduce the damage to 0, you can catch the missile if it is small enough for you to hold in one hand and you have at least one hand free. If you catch a missile in this way, you can spend 1 ki point to make a ranged attack with the weapon or piece of ammunition you just caught, as part of the same reaction. You make this attack with proficiency, regardless of your weapon proficiencies, and the missile counts as a monk weapon for the attack, which has a normal range of 20 feet and a long range of 60 feet.`,
          shortDescriptionFr: (character) =>
            `Vous pouvez utiliser votre réaction pour dévier ou attraper le projectile lorsque vous êtes touché par une attaque à distance. Lorsque vous faites cela, les dégâts que vous subissez de l'attaque sont réduits de 1d10 + votre modificateur de Dextérité + ${getClassLevel(
              character,
              ClassName.MONK,
            )}.<br/>Si vous réduisez les dégâts à 0, vous pouvez attraper le projectile s'il est suffisamment petit pour que vous puissiez le tenir dans une main et que vous ayez au moins une main libre. Si vous attrapez un projectile de cette manière, vous pouvez dépenser 1 point de ki pour effectuer une attaque à distance avec l'arme ou la munition que vous venez d'attraper, dans le cadre de la même réaction. Vous effectuez cette attaque avec maîtrise, quelle que soit votre maîtrise des armes, et le projectile compte comme une arme de moine pour l'attaque, qui a une portée normale de 20 pieds et une longue portée de 60 pieds.`,
          isGranted: true,
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
          attack: {
            range: { normal: 20, long: 60 },
            attackAbility: Ability.DEXTERITY,
            damageDice: (character: Character) =>
              getDamageDiceByTable(
                getClassLevel(character, ClassName.MONK),
                "martialArts",
                DamageType.BLUDGEONING,
                MONK_2014.table,
              ),
          },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 3rd level, you can use your reaction to deflect or catch the missile when you are hit by a ranged weapon attack. When you do so, the damage you take from the attack is reduced by 1d10 + your Dexterity modifier + your monk level.",
              "If you reduce the damage to 0, you can catch the missile if it is small enough for you to hold in one hand and you have at least one hand free. If you catch a missile in this way, you can spend 1 ki point to make a ranged attack with the weapon or piece of ammunition you just caught, as part of the same reaction. You make this attack with proficiency, regardless of your weapon proficiencies, and the missile counts as a monk weapon for the attack, which has a normal range of 20 feet and a long range of 60 feet.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 3, vous pouvez utiliser votre réaction pour dévier ou attraper le missile lorsque vous êtes touché par une attaque avec une arme à distance. Lorsque vous faites cela, les dégâts que vous subissez de l'attaque sont réduits de 1d10 + votre modificateur de Dextérité + votre niveau de moine.",
              "Si vous réduisez les dégâts à 0, vous pouvez attraper le missile s'il est suffisamment petit pour que vous puissiez le tenir dans une main et que vous avez au moins une main libre. Si vous attrapez un missile de cette manière, vous pouvez dépenser 1 point ki pour effectuer une attaque à distance avec l'arme ou la munition que vous venez d'attraper, dans le cadre de la même réaction. Vous effectuez cette attaque avec maîtrise, quelle que soit votre maîtrise des armes, et le missile compte comme une arme de moine pour l'attaque, qui a une portée normale de 20 pieds et une longue portée de 60 pieds.",
            ],
          },
        ],
      },
    },
    {
      ...getAbilityScoresImprovementBaseOptions(),
      levels: [4, 8, 12, 16, 19],
    },
    {
      name: ClassFeatureName.SLOW_FALL,
      levels: [4],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Slow Fall",
          nameFr: "Chute ralentie",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "You can use your reaction when you fall to reduce any falling damage you take by an amount equal to five times your monk level.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre réaction lorsque vous tombez pour réduire les dégâts de chute que vous subissez d'un montant égal à cinq fois votre niveau de moine.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 4th level, you can use your reaction when you fall to reduce any falling damage you take by an amount equal to five times your monk level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 4, vous pouvez utiliser votre réaction lorsque vous tombez pour réduire les dégâts de chute que vous subissez d'un montant égal à cinq fois votre niveau de moine.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.EXTRA_ATTACK,
      levels: [5],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 5th level, you can attack twice, instead of once, whenever you take the Attack action on your turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, vous pouvez attaquer deux fois, au lieu d'une, chaque fois que vous effectuez l'action Attaque pendant votre tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.STUNNING_STRIKE,
      levels: [5],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Stunning Strike",
          nameFr: "Frappe étourdissante",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you hit a creature with a melee weapon attack, you can spend 1 ki point to attempt a stunning strike. The target must succeed on a Constitution saving throw or be stunned until the end of your next turn.",
          shortDescriptionFr:
            "Lorsque vous touchez une créature avec une attaque au corps à corps avec une arme, vous pouvez dépenser 1 point de ki pour tenter une frappe étourdissante. La cible doit réussir un jet de sauvegarde de Constitution ou être étourdie jusqu'à la fin de votre prochain tour.",
          isGranted: true,
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 5th level, you can interfere with the flow of ki in an opponent’s body. When you hit another creature with a melee weapon attack, you can spend 1 ki point to attempt a stunning strike. The target must succeed on a Constitution saving throw or be stunned until the end of your next turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 5, vous pouvez interférer avec la circulation du ki dans le corps d’un adversaire. Lorsque vous touchez une autre créature avec une attaque au corps à corps avec une arme, vous pouvez dépenser 1 point de ki pour tenter une frappe étourdissante. La cible doit réussir un jet de sauvegarde de Constitution ou être étourdie jusqu'à la fin de votre prochain tour.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.KI_EMPOWERED_STRIKES,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, your unarmed strikes count as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vos frappes à mains nues sont considérées comme magiques dans le but de vaincre la résistance et l'immunité aux attaques et dégâts non magiques.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.EVASION,
      levels: [7],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 7th level, your instinctive agility lets you dodge out of the way of certain area effects, such as a blue dragon’s lightning breath or a fireball spell. When you are subjected to an effect that allows you to make a Dexterity saving throw to take only half damage, you instead take no damage if you succeed on the saving throw, and only half damage if you fail.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 7, votre agilité instinctive vous permet d’esquiver certains effets de zone, comme le souffle éclair d’un dragon bleu ou un sort de boule de feu. Lorsque vous êtes soumis à un effet qui vous permet d'effectuer un jet de sauvegarde de Dextérité pour ne subir que la moitié des dégâts, vous ne subissez aucun dégât si vous réussissez le jet de sauvegarde, et seulement la moitié des dégâts en cas d'échec.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.STILLNESS_OF_MIND,
      levels: [7],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Stillness of Mind",
          nameFr: "Tranquilité d'esprit",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to end one effect on yourself that is causing you to be charmed or frightened.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour mettre fin à un effet sur vous-même qui vous charme ou vous effraie.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 7th level, you can use your action to end one effect on yourself that is causing you to be charmed or frightened.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, vous pouvez utiliser votre action pour mettre fin à un effet sur vous-même qui vous charme ou vous effraie.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PURITY_OF_BODY,
      levels: [10],
      diseaseImmunity: true,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, your mastery of the ki flowing through you makes you immune to disease and poison.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, votre maîtrise du ki qui vous traverse vous rend immunisé contre les maladies et les poisons.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.TONGUE_OF_THE_SUN_AND_MOON,
      levels: [13],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 13th level, you learn to touch the ki of other minds so that you understand all spoken languages. Moreover, any creature that can understand a language can understand what you say.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 13, vous apprenez à toucher le ki des autres esprits afin de comprendre toutes les langues parlées. De plus, toute créature capable de comprendre une langue peut comprendre ce que vous dites.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.DIAMOND_SOUL,
      levels: [14],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 14th level, your mastery of ki grants you proficiency in all saving throws.",
              "Additionally, whenever you make a saving throw and fail, you can spend 1 ki point to reroll it and take the second result.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, votre maîtrise du ki vous permet de maîtriser tous les jets de sauvegarde.",
              "De plus, chaque fois que vous effectuez un jet de sauvegarde et échouez, vous pouvez dépenser 1 point ki pour le relancer et prendre le deuxième résultat.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.TIMELESS_BODY,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 15th level, your ki sustains you so that you suffer none of the frailty of old age, and you can’t be aged magically. You can still die of old age, however. In addition, you no longer need food or water.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 15, votre ki vous soutient afin que vous ne souffriez pas de la fragilité de la vieillesse et que vous ne puissiez pas vieillir comme par magie. Mais on peut quand même mourir de vieillesse. De plus, vous n’avez plus besoin de nourriture ni d’eau.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.EMPTY_BODY,
      levels: [18],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Empty Body",
          nameFr: "Corps vide",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to spend 4 ki points to become invisible for 1 minute. During that time, you also have resistance to all damage but force damage. Additionally, you can spend 8 ki points to cast the astral projection spell, without needing material components. When you do so, you can’t take any other creatures with you.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour dépenser 4 points de ki afin de devenir invisible pendant 1 minute. Pendant ce temps, vous bénéficiez également d'une résistance à tous les dégâts, à l'exception des dégâts de force. De plus, vous pouvez dépenser 8 points de ki pour lancer le sort de projection astrale, sans avoir besoin de composants matériels. Lorsque vous faites cela, vous ne pouvez emmener aucune autre créature avec vous.",
          isGranted: true,
          sharedResourceId: SharedResourceId.MONK_KI_POINTS,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 18th level, you can use your action to spend 4 ki points to become invisible for 1 minute. During that time, you also have resistance to all damage but force damage.",
              "Additionally, you can spend 8 ki points to cast the astral projection spell, without needing material components. When you do so, you can’t take any other creatures with you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, vous pouvez utiliser votre action pour dépenser 4 points de ki afin de devenir invisible pendant 1 minute. Pendant ce temps, vous bénéficiez également d'une résistance à tous les dégâts, à l'exception des dégâts de force.",
              "De plus, vous pouvez dépenser 8 points de ki pour lancer le sort de projection astrale, sans avoir besoin de composants matériels. Lorsque vous faites cela, vous ne pouvez emmener aucune autre créature avec vous.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PERFECT_SELF,
      levels: [20],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, when you roll for initiative and have no ki points remaining, you regain 4 ki points.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, lorsque vous lancez un jet d'initiative et qu'il ne vous reste plus de points de ki, vous récupérez 4 points de ki.",
            ],
          },
        ],
      },
    },
  ],
};
