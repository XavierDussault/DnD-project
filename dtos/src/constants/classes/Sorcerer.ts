import { Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { Metamagic } from "~dtos/enums/metamagic";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { ActionGrant } from "~dtos/types/action-grant";
import { CharacterClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { ARCANE_FOCUSES_2014 } from "../equipment/2014_rules/arcane-focus-2014";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ARCANA,
  DECEPTION,
  INSIGHT,
  INTIMIDATION,
  PERSUASION,
  RELIGION,
} from "../skills";
import { SORCERER_SUBCLASSES } from "../subClasses/Sorcerer/sorcerer-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getSorceryPointsAmount,
  mapMetamagic,
} from "../utils/classes-utils";
import { FULLCASTER_SPELL_SLOTS } from "./spellSlots";

const getChosenMetamagics = (character: Character) =>
  new Set(
    character.choices.classSelection
      .filter((choice) => choice.id.includes("metamagic."))
      .map((choice) => choice.value),
  );

const getMetamagicActionGrants = (): ActionGrant[] => [
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Careful Spell",
    nameFr: "Sort prudent",
    shortDescriptionEn:
      "When you cast a spell that forces other creatures to make a saving throw, you can protect some of those creatures from the spell's full force.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort qui force d'autres créatures à effectuer un jet de sauvegarde, vous pouvez protéger certaines de ces créatures de toute la force du sort.",
    isGranted: (character: Character) => {
      return getChosenMetamagics(character).has(Metamagic.CAREFUL);
    },
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Distant Spell",
    nameFr: "Sort distant",
    shortDescriptionEn:
      "When you cast a spell that has a range of 5 feet or greater, you can spend 1 sorcery point to double the range of the spell.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort qui a une portée de 5 pieds ou plus, vous pouvez dépenser 1 point de sorcellerie pour doubler la portée du sort.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.DISTANT),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Empowered Spell",
    nameFr: "Sort puissant",
    shortDescriptionEn:
      "When you roll damage for a spell, you can spend 1 sorcery point to reroll a number of the damage dice up to your Charisma modifier.",
    shortDescriptionFr:
      "Lorsque vous lancez des dégâts pour un sort, vous pouvez dépenser 1 point de sorcellerie pour relancer un nombre de dés de dégâts jusqu'à concurrence de votre modificateur de Charisme.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.EMPOWERED),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Extended Spell",
    nameFr: "Sort étendu",
    shortDescriptionEn:
      "When you cast a spell that has a duration of 1 minute or longer, you can spend 1 sorcery point to double its duration.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort d'une durée de 1 minute ou plus, vous pouvez dépenser 1 point de sorcellerie pour doubler sa durée.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.EXTENDED),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Heightened Spell",
    nameFr: "Sort augmenté",
    shortDescriptionEn:
      "When you cast a spell that forces a creature to make a saving throw to resist its effects, you can spend 3 sorcery points to give one target disadvantage on its first saving throw against the spell.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort qui oblige une créature à effectuer un jet de sauvegarde pour résister à ses effets, vous pouvez dépenser 3 points de sorcellerie pour donner un désavantage à une cible du sort lors de son premier jet de sauvegarde.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.HEIGHTENED),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Quickened Spell",
    nameFr: "Sort accéléré",
    shortDescriptionEn:
      "When you cast a spell that has a casting time of 1 action, you can spend 2 sorcery points to change the casting time to 1 bonus action for this casting.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort qui a un temps d'incantation de 1 action, vous pouvez dépenser 2 points de sorcellerie pour changer le temps d'incantation en 1 action bonus pour ce lancement.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.QUICKENED),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Subtle Spell",
    nameFr: "Sort subtil",
    shortDescriptionEn:
      "When you cast a spell, you can spend 1 sorcery point to cast it without any somatic or verbal components.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort, vous pouvez dépenser 1 point de sorcellerie pour le lancer sans aucune composante somatique ou verbale.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.SUBTLE),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
  {
    kind: "action",
    actionTime: TimeUnit.SPECIAL,
    nameEn: "Twinned Spell",
    nameFr: "Sort jumelé",
    shortDescriptionEn:
      "When you cast a spell that targets only one creature and doesn't have a range of self, you can spend sorcery points equal to the spell's level to target a second creature.",
    shortDescriptionFr:
      "Lorsque vous lancez un sort qui cible une seule créature et n'a pas de portée personnelle, vous pouvez dépenser des points de sorcellerie égaux au niveau du sort pour cibler une deuxième créature.",
    isGranted: (character: Character) =>
      getChosenMetamagics(character).has(Metamagic.TWINNED),
    sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
  },
];

export const SORCERER_2014: CharacterClass = {
  type: ClassName.SORCERER,
  descriptionEn:
    "A spellcaster who draws on inherent magic from a gift or bloodline",
  descriptionFr:
    "Un lanceur de sorts qui s'appuie sur la magie inhérente à un don ou à une lignée",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/9/636336417773983369.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 6,
  primaryAbility: Ability.CHARISMA,
  proficiencies: {
    savingThrows: [Ability.CONSTITUTION, Ability.CHARISMA],
    armor: [],
    weapons: [
      WeaponGroupName.DAGGER,
      WeaponGroupName.DART,
      WeaponGroupName.SLING,
      WeaponGroupName.QUARTERSTAFF,
      WeaponGroupName.LIGHT_CROSSBOW,
    ],
    tools: [],
    skills: {
      types: [ARCANA, DECEPTION, INSIGHT, INTIMIDATION, PERSUASION, RELIGION],
      maxOptions: 2,
    },
    languages: [],
  },
  multiclassRequirements: Ability.STRENGTH,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "learned",
  subclasses: SORCERER_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a light crossbow and 20 bolts",
            fr: "une arbalète légère et 20 carreaux",
            bundleItems: [
              { name: WeaponGroupName.LIGHT_CROSSBOW, quantity: 1 },
              { name: EquipmentName.CROSSBOW_BOLTS, quantity: 20 },
            ],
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
            name: EquipmentName.COMPONENT_POUCH,
            quantity: 1,
            requireProficiency: false,
            en: "a component pouch",
            fr: "une sacoche à composantes",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "an arcane focus",
            fr: "un focus arcanique",
            choices: {
              type: "arcaneFocuses",
              isInfinite: false,
              section: "equipment",
              options: ARCANE_FOCUSES_2014.map((focus) => ({
                text: focus.name,
                value: focus.name,
              })),
              upgrades: { times: 1 },
            },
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
            name: WeaponGroupName.DAGGER,
            quantity: 2,
            en: "two daggers",
            fr: "deux dagues",
            requireProficiency: false,
          },
        ],
      ],
    },
    gold: { diceAmount: 3, multiplied: true },
  },
  table: {
    columns: [
      {
        key: "sorceryPoints",
        title: {
          fr: "Points de sorcellerie",
          en: "Sorcery Points",
        },
        values: [
          0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
        ],
      },
      {
        key: "cantrips",
        title: {
          fr: "Tours de magie",
          en: "Cantrips Known",
        },
        values: [4, 4, 4, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
      },
      {
        key: "spells",
        title: {
          fr: "Sorts connus",
          en: "Spells Known",
        },
        values: [
          2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 12, 13, 13, 14, 14, 15, 15, 15,
          15,
        ],
      },
    ],
    spellsSlotsColumns: FULLCASTER_SPELL_SLOTS,
  },
  features: [
    {
      name: ClassFeatureName.SPELLCASTING,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "An event in your past, or in the life of a parent or ancestor, left an indelible mark on you, infusing you with arcane magic. This font of magic, whatever its origin, fuels your spells.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "At 1st level, you know four cantrips of your choice from the sorcerer spell list. You learn additional sorcerer cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Sorcerer table.",
            ],
          },
          {
            title: "Spells Slots",
            content: [
              "The Sorcerer table shows how many spell slots you have to cast your sorcerer spells of 1st level and higher. To cast one of these sorcerer spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.",
              "For example, if you know the 1st-level spell burning hands and have a 1st-level and a 2nd-level spell slot available, you can cast burning hands using either slot.",
            ],
          },
          {
            title: "Spells Known of 1st Level and Higher",
            content: [
              "You know two 1st-level spells of your choice from the sorcerer spell list.",
              "The Spells Known column of the Sorcerer table shows when you learn more sorcerer spells of your choice. Each of these spells must be of a level for which you have spell slots. For instance, when you reach 3rd level in this class, you can learn one new spell of 1st or 2nd level.",
              "Additionally, when you gain a level in this class, you can choose one of the sorcerer spells you know and replace it with another spell from the sorcerer spell list, which also must be of a level for which you have spell slots.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Charisma is your spellcasting ability for your sorcerer spells, since the power of your magic relies on your ability to project your will into the world. You use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a sorcerer spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Charisma modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Charisma modifier",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use an arcane focus as a spellcasting focus for your sorcerer spells.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Un événement de votre passé, ou de la vie d'un parent ou d'un ancêtre, a laissé sur vous une marque indélébile, vous imprégnant d'une magie arcanique. Cette source de magie, quelle que soit son origine, alimente vos sortilèges.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Au niveau 1, vous connaissez quatre tours de magie de sorcier de votre choix dans la liste des sorts de sorcier. Vous apprenez des petits sorts de sorcier supplémentaires de votre choix aux niveaux supérieurs, comme indiqué dans la colonne Cantrips connus du tableau des sorciers.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le tableau du Sorcier indique de combien d'emplacements de sorts vous disposez pour lancer vos sorts de sorcier de niveau 1 et supérieur. Pour lancer un de ces sorts de sorcier, vous devez dépenser un emplacement du niveau du sort ou supérieur. Vous récupérez tous les emplacements de sorts dépensés lorsque vous terminer un long repos.",
              "Par exemple, si vous connaissez le sort Mains brûlantes de niveau 1 et que vous disposez d'un emplacement de sort de niveau 1 et d'un niveau 2, vous pouvez lancer des mains brûlantes en utilisant l'un ou l'autre emplacement.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Vous connaissez deux sorts de niveau 1 de votre choix dans la liste des sorts de sorcier.",
              "La colonne Sorts connus du tableau Sorcier indique quand vous apprenez davantage de sorts de sorcier de votre choix. Chacun de ces sorts doit être d'un niveau pour lequel vous disposez d'emplacements de sorts. Par exemple, lorsque vous atteignez le niveau 3 dans cette classe, vous pouvez apprenez un nouveau sort de niveau 1 ou 2.",
              "De plus, lorsque vous gagnez un niveau dans cette classe, vous pouvez choisir un des sorts de sorcier que vous connaissez et le remplacer par un autre sort de la liste des sorts de sorcier, qui doit également être d'un niveau pour lequel vous disposez d'emplacements de sorts.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le Charisme est votre capacité de lancement de sorts pour vos sorts de sorcier, puisque la puissance de votre magie repose sur votre capacité à projeter votre volonté dans le monde. Vous utilisez votre Charisme chaque fois qu'un sort fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur de Charisme. lorsque vous définissez le DC du jet de sauvegarde d'un sort de sorcier que vous lancez et lorsque vous effectuez un jet d'attaque avec un sort.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Charisme",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Charisme",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un Focus arcanique comme focus de lancement de sorts pour vos sorts de sorcier.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Choose a sorcerous origin, which describes the source of your innate magical power.",
              "Your choice grants you features when you choose it at 1st level and again at 6th, 14th, and 18th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Choisissez une origine sorcière, qui décrit la source de votre pouvoir magique inné.",
              "Votre choix vous accorde des fonctionnalités lorsque vous le choisissez au niveau 1 et de nouveau aux niveaux 6, 14 et 18.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.FONT_OF_MAGIC,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Convert Sorcery Points",
          nameFr: "Convertir des points de sorcellerie",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can use your sorcery points to gain additional spell slots or sacrifice spell slots to gain additional sorcery points as a bonus action.",
          shortDescriptionFr:
            "Vous pouvez utiliser vos points de sorcellerie pour obtenir des emplacements de sorts supplémentaires ou sacrifier des emplacements de sorts pour obtenir des points de sorcellerie supplémentaires en tant qu'action bonus.",
          range: 0,
          isGranted: true,
          sharedResourceId: SharedResourceId.SORCERER_SORCERY_POINTS,
        },
      ],
      uses: {
        amount: getSorceryPointsAmount,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 2nd level, you tap into a deep wellspring of magic within yourself. This wellspring is represented by sorcery points, which allow you to create a variety of magical effects.",
            ],
          },
          {
            title: "Sorcery Points",
            content: [
              "You have 2 sorcery points, and you gain more as you reach higher levels, as shown in the Sorcery Points column of the Sorcerer table. You can never have more sorcery points than shown on the table for your level. You regain all spent sorcery points when you finish a long rest.",
            ],
          },
          {
            title: "Flexible Casting",
            content: [
              "You can use your sorcery points to gain additional spell slots, or sacrifice spell slots to gain additional sorcery points. You learn other ways to use your sorcery points as you reach higher levels.",
              "<strong>Creating Spell Slots.</strong> You can transform unexpended sorcery points into one spell slot as a bonus action on your turn. The Creating Spell Slots table shows the cost of creating a spell slot of a given level. You can create spell slots no higher in level than 5th.",
              "Any spell slot you create with this feature vanishes when you finish a long rest.",
            ],
          },
          {
            title: "Creating Spell Slots",
            content: [
              createDescriptionTable(
                ["Spell Slot Level", "Sorcery Point Cost"],
                [
                  ["1st", 2],
                  ["2nd", 3],
                  ["3rd", 5],
                  ["4th", 6],
                  ["5th", 7],
                ],
              ),
              "<strong>Converting a Spell Slot to Sorcery Points.</strong> As a bonus action on your turn, you can expend one spell slot and gain a number of sorcery points equal to the slot’s level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 2, vous puisez dans une profonde source de magie en vous. Cette source est représentée par des points de sorcellerie, qui vous permettent de créer une variété d'effets magiques.",
            ],
          },
          {
            title: "Points de sorcellerie",
            content: [
              "Vous avez 2 points de sorcellerie, et vous en gagnez davantage à mesure que vous atteignez des niveaux plus élevés, comme indiqué dans la colonne Points de sorcellerie du tableau du Sorcier. Vous ne pouvez jamais avoir plus de points de sorcellerie que ce qui est indiqué sur le tableau pour votre niveau. Vous récupérez toute la sorcellerie dépensée. points lorsque vous terminez un long repos.",
            ],
          },
          {
            title: "Lancer flexible",
            content: [
              "Vous pouvez utiliser vos points de sorcellerie pour gagner des emplacements de sorts supplémentaires, ou sacrifier des emplacements de sorts pour gagner des points de sorcellerie supplémentaires. Vous apprenez d'autres façons d'utiliser vos points de sorcellerie à mesure que vous atteignez des niveaux plus élevés.",
              "<strong>Création d'emplacements de sorts.</strong> Vous pouvez transformer les points de sorcellerie non dépensés en un emplacement de sort en tant qu'action bonus pendant votre tour. Le tableau de création d'emplacements de sorts indique le coût de création d'un emplacement de sort d'un niveau donné. Vous pouvez créer des emplacements de sorts dont le niveau ne dépasse pas 5.",
              "Tout emplacement de sort que vous créez avec cette fonctionnalité disparaît lorsque vous terminez un long repos.",
            ],
          },
          {
            title: "Creating Spell Slots",
            content: [
              createDescriptionTable(
                [
                  "Niveau d'emplacement de sort",
                  "Coût en points de sorcellerie",
                ],
                [
                  [1, 2],
                  [2, 3],
                  [3, 5],
                  [4, 6],
                  [5, 7],
                ],
              ),
              "<strong>Convertir un emplacement de sort en points de sorcellerie.</strong> En tant qu'action bonus à votre tour, vous pouvez dépenser un emplacement de sort et gagner un nombre de points de sorcellerie égal au niveau de l'emplacement.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.METAMAGIC,
      levels: [3],
      actionGrants: getMetamagicActionGrants(),
      options: [
        {
          section: "classSelection",
          type: "metamagic",
          isInfinite: false,
          upgrades: { level: 3, times: 2 },
          options: mapMetamagic(),
        },
        {
          section: "classSelection",
          type: "metamagic",
          isInfinite: false,
          upgrades: { level: 10, times: 1 },
          options: mapMetamagic(),
        },
        {
          section: "classSelection",
          type: "metamagic",
          isInfinite: false,
          upgrades: { level: 17, times: 1 },
          options: mapMetamagic(),
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, you gain the ability to twist your spells to suit your needs. You gain two of the following Metamagic options of your choice. You gain another one at 10th and 17th level.",
              "You can use only one Metamagic option on a spell when you cast it, unless otherwise noted.",
            ],
          },
          {
            title: "Careful Spell",
            content: [
              "When you cast a spell that forces other creatures to make a saving throw, you can protect some of those creatures from the spell’s full force. To do so, you spend 1 sorcery point and choose a number of those creatures up to your Charisma modifier (minimum of one creature). A chosen creature automatically succeeds on its saving throw against the spell.",
            ],
          },
          {
            title: "Distant Spell",
            content: [
              "When you cast a spell that has a range of 5 feet or greater, you can spend 1 sorcery point to double the range of the spell.",
              "When you cast a spell that has a range of touch, you can spend 1 sorcery point to make the range of the spell 30 feet.",
            ],
          },
          {
            title: "Empowered Spell",
            content: [
              "When you roll damage for a spell, you can spend 1 sorcery point to reroll a number of the damage dice up to your Charisma modifier (minimum of one). You must use the new rolls.",
              "You can use Empowered Spell even if you have already used a different Metamagic option during the casting of the spell.",
            ],
          },
          {
            title: "Extended Spell",
            content: [
              "When you cast a spell that has a duration of 1 minute or longer, you can spend 1 sorcery point to double its duration, to a maximum duration of 24 hours.",
            ],
          },
          {
            title: "Heightened Spell",
            content: [
              "When you cast a spell that forces a creature to make a saving throw to resist its effects, you can spend 3 sorcery points to give one target of the spell disadvantage on its first saving throw made against the spell.",
            ],
          },
          {
            title: "Quickened Spell",
            content: [
              "When you cast a spell that has a casting time of 1 action, you can spend 2 sorcery points to change the casting time to 1 bonus action for this casting.",
            ],
          },
          {
            title: "Subtle Spell",
            content: [
              "When you cast a spell, you can spend 1 sorcery point to cast it without any somatic or verbal components.",
            ],
          },
          {
            title: "Twinned Spell",
            content: [
              "When you cast a spell that targets only one creature and doesn’t have a range of self, you can spend a number of sorcery points equal to the spell’s level to target a second creature in range with the same spell (1 sorcery point if the spell is a cantrip).",
              "To be eligible, a spell must be incapable of targeting more than one creature at the spell’s current level. For example, magic missile and scorching ray aren’t eligible, but ray of frost and chromatic orb are.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous gagnez la capacité de modifier vos sorts en fonction de vos besoins. Vous gagnez deux des options métamagiques suivantes de votre choix. Vous en gagnez une autre aux niveaux 10 et 17.",
              "Vous ne pouvez utiliser qu'une seule option métamagique sur un sort lorsque vous le lancez, sauf indication contraire.",
            ],
          },
          {
            title: "Sort prudent",
            content: [
              "Lorsque vous lancez un sort qui force d'autres créatures à effectuer un jet de sauvegarde, vous pouvez protéger certaines de ces créatures de toute la force du sort. Pour ce faire, vous dépensez 1 point de rituel et choisissez un nombre de ces créatures jusqu'à concurrence de votre modificateur de Charisme. (minimum d'une créature). Une créature choisie réussit automatiquement son jet de sauvegarde contre le sort.",
            ],
          },
          {
            title: "Sort distant",
            content: [
              "Lorsque vous lancez un sort qui a une portée de 5 pieds ou plus, vous pouvez dépenser 1 point de sorcellerie pour doubler la portée du sort.",
              "Lorsque vous lancez un sort qui a une portée de toucher, vous pouvez dépenser 1 point de sorcellerie pour porter la portée du sort à 30 pieds.",
            ],
          },
          {
            title: "Sort puissant",
            content: [
              "Lorsque vous lancez des dégâts pour un sort, vous pouvez dépenser 1 point de sorcellerie pour relancer un nombre de dés de dégâts jusqu'à concurrence de votre modificateur de Charisme (au minimum un). Vous devez utiliser les nouveaux jets.",
              "Vous pouvez utiliser le sort surpuissant même si vous avez déjà utilisé une option métamagique différente lors du lancement du sort.",
            ],
          },
          {
            title: "Sort étendu",
            content: [
              "Lorsque vous lancez un sort d'une durée de 1 minute ou plus, vous pouvez dépenser 1 point de sorcellerie pour doubler sa durée, jusqu'à une durée maximale de 24 heures.",
            ],
          },
          {
            title: "Sort augmenté",
            content: [
              "Lorsque vous lancez un sort qui oblige une créature à effectuer un jet de sauvegarde pour résister à ses effets, vous pouvez dépenser 3 points de sorcellerie pour donner un désavantage à une cible du sort lors de son premier jet de sauvegarde effectué contre le sort.",
            ],
          },
          {
            title: "Sort accéléré",
            content: [
              "Lorsque vous lancez un sort qui a un temps d'incantation de 1 action, vous pouvez dépenser 2 points de sorcellerie pour changer le temps d'incantation en 1 action bonus pour ce lancement.",
            ],
          },
          {
            title: "Sort subtile",
            content: [
              "Lorsque vous lancez un sort, vous pouvez dépenser 1 point de sorcellerie pour le lancer sans aucune composante somatique ou verbale.",
            ],
          },
          {
            title: "Sort jumelé",
            content: [
              "Lorsque vous lancez un sort qui cible une seule créature et n'a pas de portée, vous pouvez dépenser un nombre de points de sorcellerie égal au niveau du sort pour cibler une deuxième créature à portée avec le même sort (1 point de sorcellerie si le sort est un cantrip).",
              "Pour être éligible, un sort doit être incapable de cibler plus d'une créature au niveau actuel du sort. Par exemple, le missile magique et le rayon brûlant ne sont pas éligibles, mais le rayon de givre et l'orbe chromatique le sont.",
            ],
          },
        ],
      },
    },
    {
      ...getAbilityScoresImprovementBaseOptions(),
      levels: [4, 8, 12, 16, 19],
    },
    // TODO implement on short rest
    {
      name: ClassFeatureName.SORCEROUS_RESTORATION,
      levels: [20],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, you regain 4 expended sorcery points whenever you finish a short rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous récupérez 4 points de sorcellerie dépensés chaque fois que vous terminez un court repos.",
            ],
          },
        ],
      },
    },
  ],
};
