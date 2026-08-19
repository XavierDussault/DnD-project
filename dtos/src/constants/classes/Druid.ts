import { HERBALISM_KIT } from "~dtos/constants/equipment/tool";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import {
  WeaponCategory,
  WeaponGroupName,
  WeaponType,
} from "~dtos/enums/equipment/weapon-classification";
import { DRUIDIC } from "~dtos/enums/languages/languages";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";
import { DRUIDIC_FOCUSES_2014 } from "../equipment/2014_rules/druidic-focus-2014";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ANIMAL_HANDLING,
  ARCANA,
  INSIGHT,
  MEDICINE,
  NATURE,
  PERCEPTION,
  RELIGION,
  SURVIVAL,
} from "../skills";
import { DRUID_SUBCLASSES } from "../subClasses/Druid/druid-subclasses";
import { getAbilityScoresImprovementBaseOptions } from "../utils/classes-utils";
import { FULLCASTER_SPELL_SLOTS } from "./spellSlots";

export const DRUID_2014: CharacterClass = {
  type: ClassName.DRUID,
  descriptionEn:
    "A priest of the Old Faith, wielding the powers of nature and adopting animal forms",
  descriptionFr:
    "Un prêtre de l'Ancienne Foi, exerçant les pouvoirs de la nature et adoptant des formes animales",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/3/636336417152216156.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 8,
  primaryAbility: Ability.WISDOM,
  proficiencies: {
    savingThrows: [Ability.INTELLIGENCE, Ability.WISDOM],
    armor: [ArmorType.LIGHT, ArmorType.MEDIUM, ArmorType.SHIELDS],
    weapons: [
      WeaponGroupName.CLUB,
      WeaponGroupName.DAGGER,
      WeaponGroupName.DART,
      WeaponGroupName.JAVELIN,
      WeaponGroupName.MACE,
      WeaponGroupName.QUARTERSTAFF,
      WeaponGroupName.SCIMITAR,
      WeaponGroupName.SICKLE,
      WeaponGroupName.SLING,
      WeaponGroupName.SPEAR,
    ],
    tools: [HERBALISM_KIT],
    skills: {
      types: [
        ARCANA,
        ANIMAL_HANDLING,
        INSIGHT,
        MEDICINE,
        NATURE,
        PERCEPTION,
        RELIGION,
        SURVIVAL,
      ],
      maxOptions: 2,
    },
    languages: [DRUIDIC],
  },
  multiclassRequirements: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "prepared",
  subclasses: DRUID_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: ArmorCategoryName.SHIELD,
            quantity: 1,
            requireProficiency: false,
            en: "a wooden shield",
            fr: "un bouclier en bois",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any simple weapon",
            fr: "n'importe quelle arme courante",
            choices: {
              type: "weapons",
              isInfinite: false,
              section: "equipment",
              options: BASE_WEAPONS_2014.filter(
                (weapon) =>
                  weapon.weaponGroup.category === WeaponCategory.SIMPLE,
              ).map((weapon) => ({
                text: weapon.name,
                value: weapon.name,
              })),
              upgrades: { times: 1 },
            },
          },
        ],
        [
          {
            name: WeaponGroupName.SCIMITAR,
            quantity: 1,
            requireProficiency: false,
            en: "a scimitar",
            fr: "une cimeterre",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any simple melee weapon",
            fr: "n'importe quelle arme courante de corps à corps",
            choices: {
              type: "weapons",
              isInfinite: false,
              section: "equipment",
              options: BASE_WEAPONS_2014.filter(
                (weapon) =>
                  weapon.weaponGroup.category === WeaponCategory.SIMPLE &&
                  weapon.weaponGroup.type === WeaponType.MELEE,
              ).map((weapon) => ({
                text: weapon.name,
                value: weapon.name,
              })),
              upgrades: { times: 1 },
            },
          },
        ],
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a leather armor, an explorer's pack and a druidic focus",
            fr: "une armure de cuir, un paquetage d'explorateur et un focalisateur druidique",
            bundleItems: [
              { name: ArmorCategoryName.LEATHER, quantity: 1 },
              { name: EquipmentName.EXPLORERS_PACK, quantity: 1 },
              {
                choices: {
                  type: "druidicFocus",
                  isInfinite: false,
                  section: "equipment",
                  options: DRUIDIC_FOCUSES_2014.map((focus) => ({
                    text: focus.name,
                    value: focus.name,
                  })),
                  upgrades: { times: 1 },
                },
              },
            ],
          },
        ],
      ],
    },
    gold: { diceAmount: 2, multiplied: true },
  },
  table: {
    columns: [
      {
        key: "cantrips",
        title: {
          fr: "Tours de magie",
          en: "Cantrips Known",
        },
        values: [
          2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4,
        ],
      },
    ],
    spellsSlotsColumns: FULLCASTER_SPELL_SLOTS,
  },
  features: [
    {
      name: ClassFeatureName.DRUIDIC,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "You know Druidic, the secret language of druids. You can speak the language and use it to leave hidden messages. You and others who know this language automatically spot such a message. Others spot the message’s presence with a successful DC 15 Wisdom (Perception) check but can’t decipher it without magic.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous connaissez le Druidique, le langage secret des druides. Vous pouvez parler la langue et l'utiliser pour laisser des messages cachés. Vous et d’autres personnes connaissant cette langue repérez automatiquement un tel message. D’autres détectent la présence du message en réussissant un test de Sagesse (Perception) DC 15, mais ne peuvent pas le déchiffrer sans magie.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SPELLCASTING,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Drawing on the divine essence of nature itself, you can cast spells to shape that essence to your will.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "At 1st level, you know two cantrips of your choice from the druid spell list. You learn additional druid cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Druid table.",
            ],
          },
          {
            title: "Preparing and Casting Spells",
            content: [
              "The Druid table shows how many spell slots you have to cast your spells of 1st level and higher. To cast one of these druid spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.",
              "You prepare the list of druid spells that are available for you to cast, choosing from the druid spell list. When you do so, choose a number of druid spells equal to your Wisdom modifier + your druid level (minimum of one spell). The spells must be of a level for which you have spell slots.",
              "For example, if you are a 3rd-level druid, you have four 1st-level and two 2nd-level spell slots. With a Wisdom of 16, your list of prepared spells can include six spells of 1st or 2nd level, in any combination. If you prepare the 1st-level spell cure wounds, you can cast it using a 1st-level or 2nd-level slot. Casting the spell doesn’t remove it from your list of prepared spells.",
              "You can change your list of prepared spells when you finish a long rest. Preparing a new list of druid spells requires time spent in prayer and meditation: at least 1 minute per spell level for each spell on your list.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Wisdom is your spellcasting ability for your druid spells, since your magic draws upon your devotion and attunement to nature. You use your Wisdom whenever a druid spell refers to your spellcasting ability. In addition, you use your Wisdom modifier when setting the saving throw DC for a druid spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Wisdom modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Wisdom modifier",
            ],
          },
          {
            title: "Ritual Casting",
            content: [
              "You can cast any druid spell you know as a ritual if that spell has the ritual tag.",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use a druidic focus as a spellcasting focus for your druid spells.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "En vous inspirant de l’essence divine de la nature elle-même, vous pouvez lancer des sorts pour façonner cette essence selon votre volonté.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Au niveau 1, vous connaissez deux tours de magie au choix de la liste de sorts de druide. Vous en apprenez des tours supplémentaires au fur et à mesure que vous gagnez des niveaux, comme indiqué dans la colonne Tours de magie connus du tableau de druide.",
            ],
          },
          {
            title: "Préparer et lancer des sorts",
            content: [
              "Le tableau de druide montre combien d'emplacements de sorts vous avez pour lancer vos sorts de niveau 1 et plus. Vous devez expirer et méditer chaque jour pour regagner vos emplacements de sorts.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "La Sagesse est votre capacité à lancer des sorts pour vos sorts de druide, puisque votre magie s'appuie sur votre dévotion et votre harmonisation avec la nature. Vous utilisez votre Sagesse chaque fois qu'un sort de druide fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur de Sagesse  chaque fois qu'un sort fait référence à votre capacité de lancer des sorts. De plus, vous utilisez votre modificateur de Charisme lorsque vous définissez le DC du jet de sauvegarde d'un sort de barde que vous lancez et lorsque vous effectuez un jet d'attaque avec celui-ci.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Sagesse",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Sagesse",
            ],
          },
          {
            title: "Lancement de rituel",
            content: [
              "Vous pouvez lancer n'importe quel sort de druide que vous connaissez comme rituel si ce sort porte l'étiquette rituel.",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un focus druidique comme focus de lancement de sorts pour vos sorts de barde.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.WILD_SHAPE,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Wild Shape",
          nameFr: "Forme sauvage",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Starting at 2nd level, you can use your action to magically assume the shape of a beast that you have seen before.",
          shortDescriptionFr:
            "À partir du niveau 2, vous pouvez utiliser votre action pour prendre comme par magie la forme d'une bête que vous avez déjà vue.",
          isGranted: true,
          sharedResourceId: SharedResourceId.DRUID_WILD_SHAPE,
        },
      ],
      uses: {
        amount: 2,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your action to magically assume the shape of a beast that you have seen before. You can use this feature twice. You regain expended uses when you finish a short or long rest.",
              "Your druid level determines the beasts you can transform into, as shown in the Beast Shapes table. At 2nd level, for example, you can transform into any beast that has a challenge rating of 1/4 or lower that doesn’t have a flying or swimming speed.",
            ],
          },
          {
            title: "Beast Shapes",
            content: [
              createDescriptionTable(
                ["Level", "Max CR", "Limitations", "Example"],
                [
                  ["2nd", "1/4", "No flying or swimming speed", "Wolf"],
                  ["4th", "1/2", "No flying speed", "Crocodile"],
                  ["8th", "1", "—", "Giant eagle"],
                ],
              ),
              "You can stay in a beast shape for a number of hours equal to half your druid level (rounded down). You then revert to your normal form unless you expend another use of this feature. You can revert to your normal form earlier by using a bonus action on your turn. You automatically revert if you fall unconscious, drop to 0 hit points, or die.",
              "While you are transformed, the following rules apply:",
              createUnorderedListDescription([
                "Your game statistics are replaced by the statistics of the beast, but you retain your alignment, personality, and Intelligence, Wisdom, and Charisma scores. You also retain all of your skill and saving throw proficiencies, in addition to gaining those of the creature. If the creature has the same proficiency as you and the bonus in its stat block is higher than yours, use the creature’s bonus instead of yours. If the creature has any legendary or lair actions, you can’t use them.",
                "When you transform, you assume the beast’s hit points and Hit Dice. When you revert to your normal form, you return to the number of hit points you had before you transformed. However, if you revert as a result of dropping to 0 hit points, any excess damage carries over to your normal form. For example, if you take 10 damage in animal form and have only 1 hit point left, you revert and take 9 damage. As long as the excess damage doesn’t reduce your normal form to 0 hit points, you aren’t knocked unconscious.",
                "You can’t cast spells, and your ability to speak or take any action that requires hands is limited to the capabilities of your beast form. Transforming doesn’t break your concentration on a spell you’ve already cast, however, or prevent you from taking actions that are part of a spell, such as call lightning, that you’ve already cast.",
                "You retain the benefit of any features from your class, race, or other source and can use them if the new form is physically capable of doing so. However, you can’t use any of your special senses, such as darkvision, unless your new form also has that sense.",
                "You choose whether your equipment falls to the ground in your space, merges into your new form, or is worn by it. Worn equipment functions as normal, but the DM decides whether it is practical for the new form to wear a piece of equipment, based on the creature’s shape and size. Your equipment doesn’t change size or shape to match the new form, and any equipment that the new form can’t wear must either fall to the ground or merge with it. Equipment that merges with the form has no effect until you leave the form.",
              ]),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre action pour prendre comme par magie la forme d'une bête que vous avez déjà vue. Vous pouvez utiliser cette fonctionnalité deux fois. Vous récupérez les utilisations dépensées lorsque vous terminez un court ou long repos.",
              "Votre niveau de druide détermine les bêtes en lesquelles vous pouvez vous transformer, comme indiqué dans le tableau des formes de bêtes. Au niveau 2, par exemple, vous pouvez vous transformer en n’importe quelle bête ayant un indice de défi de 1/4 ou moins et qui n’a pas de vitesse de vol ou de nage.",
            ],
          },
          {
            title: "Formes sauvages",
            content: [
              createDescriptionTable(
                ["Niveau", "CR max", "Limitations", "Exemple"],
                [
                  ["2", "1/4", "Pas de vitesse de vol ou de nage", "Loup"],
                  ["4", "1/2", "Pas de vitesse de vol", "Crocodile"],
                  ["8", "1", "—", "Aigle géant"],
                ],
              ),
              "Vous pouvez rester sous forme de bête pendant un nombre d'heures égal à la moitié de votre niveau de druide (arrondi à la baisse). Vous revenez ensuite à votre forme normale, sauf si vous utilisez à nouveau cette fonctionnalité. Vous pouvez revenir à votre forme normale plus tôt en utilisant une action bonus pendant votre tour. Vous revenez automatiquement si vous tombez inconscient, tombez à 0 point de vie ou mourez.",
              "Pendant que vous êtes transformé, les règles suivantes s'appliquent :",
              createUnorderedListDescription([
                "Vos statistiques de jeu sont remplacées par celles de la bête, mais vous conservez vos scores d'alignement, de personnalité et d'Intelligence, de Sagesse et de Charisme. Vous conservez également toutes vos habiletés et maîtrises en matière de jet de sauvegarde, en plus de gagner celles de la créature. Si la créature a la même maîtrise que vous et que le bonus de son bloc de statistiques est supérieur au vôtre, utilisez le bonus de la créature au lieu du vôtre. Si la créature possède des actions légendaires ou de repaire, vous ne pouvez pas les utiliser.",
                "Lorsque vous vous transformez, vous obtenez les points de vie et les dés de vie de la bête. Lorsque vous revenez à votre forme normale, vous retrouvez le nombre de points de vie que vous aviez avant votre transformation. Cependant, si vous revenez à la suite d'une chute à 0 point de vie, tout excès de dégâts sera répercuté sur votre forme normale. Par exemple, si vous subissez 10 dégâts sous forme animale et qu'il ne vous reste plus qu'un point de vie, vous revenez en arrière et subissez 9 dégâts. Tant que les dégâts excessifs ne réduisent pas votre forme normale à 0 point de vie, vous ne perdez pas connaissance.",
                "Vous ne pouvez pas lancer de sorts et votre capacité à parler ou à entreprendre toute action nécessitant des mains est limitée aux capacités de votre forme de bête. Cependant, la transformation ne brise pas votre concentration sur un sort que vous avez déjà lancé et ne vous empêche pas d'effectuer des actions qui font partie d'un sort, comme appeler la foudre, que vous avez déjà lancé.",
                "Vous conservez le bénéfice de toutes les fonctionnalités de votre classe, race ou autre source et pouvez les utiliser si la nouvelle forme est physiquement capable de le faire. Cependant, vous ne pouvez utiliser aucun de vos sens spéciaux, comme la vision dans le noir, à moins que votre nouvelle forme n’ait également ce sens.",
                "Vous choisissez si votre équipement tombe au sol dans votre espace, se fond dans votre nouvelle forme ou est porté par celui-ci. L'équipement usé fonctionne normalement, mais le DM décide s'il est pratique pour la nouvelle forme de porter une pièce d'équipement, en fonction de la forme et de la taille de la créature. Votre équipement ne change pas de taille ou de forme pour correspondre à la nouvelle forme, et tout équipement que la nouvelle forme ne peut pas porter doit soit tomber au sol, soit fusionner avec lui. L'équipement qui fusionne avec le formulaire n'a aucun effet jusqu'à ce que vous quittiez le formulaire.",
              ]),
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 2nd level, you choose to identify with a circle of druids. Your choice grants you features at 2nd level and again at 6th, 10th, and 14th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 2, vous choisissez de vous identifier à un cercle de druides. Votre choix vous accorde des fonctionnalités au niveau 2, puis aux niveaux 6, 10 et 14.",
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
      name: ClassFeatureName.TIMELESS_BODY,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 18th level, the primal magic that you wield causes you to age more slowly. For every 10 years that pass, your body ages only 1 year.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, la magie primitive que vous exercez vous fait vieillir plus lentement. Tous les 10 ans qui passent, votre corps ne vieillit que d’un an.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.BEAST_SPELLS,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 18th level, you can cast many of your druid spells in any shape you assume using Wild Shape. You can perform the somatic and verbal components of a druid spell while in a beast shape, but you aren’t able to provide material components.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 18, vous pouvez lancer plusieurs de vos sorts de druide sous n'importe quelle forme que vous prenez en utilisant Forme sauvage. Vous pouvez exécuter les composantes somatiques et verbales d’un sort de druide sous forme de bête, mais vous n’êtes pas en mesure de fournir des composantes matérielles.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.ARCHDRUID,
      levels: [20],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous pouvez utiliser votre Forme sauvage un nombre illimité de fois.",
              "Additionally, you can ignore the verbal and somatic components of your druid spells, as well as any material components that lack a cost and aren’t consumed by a spell. You gain this benefit in both your normal shape and your beast shape from Wild Shape.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous pouvez utiliser votre Forme sauvage un nombre illimité de fois.",
              "De plus, vous pouvez ignorer les composantes verbales et somatiques de vos sorts de druide, ainsi que toutes les composantes matérielles qui n’ont pas de coût et ne sont pas consommées par un sort. Vous bénéficiez de cet avantage à la fois dans votre forme normale et dans votre forme de bête grâce à Forme sauvage.",
            ],
          },
        ],
      },
    },
  ],
};
