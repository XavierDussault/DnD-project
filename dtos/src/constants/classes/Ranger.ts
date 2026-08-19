import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { SkillName } from "~dtos/enums/skill-name";
import { Source } from "~dtos/enums/source";
import { Terrain } from "~dtos/enums/terrains";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";
import { ENEMY_CATEGORIES } from "../../enums/enemies/enemy-category";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import {
  ANIMAL_HANDLING,
  ATHLETICS,
  INSIGHT,
  INVESTIGATION,
  NATURE,
  PERCEPTION,
  STEALTH,
  SURVIVAL,
} from "../skills";
import { RANGER_SUBCLASSES } from "../subClasses/Ranger/ranger-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getFightingStyleInformations,
} from "../utils/classes-utils";
import { getLanguagesChoices } from "../utils/common-choice-utils";
import { HALFCASTER_SPELL_SLOTS } from "./spellSlots";

export const RANGER_2014: CharacterClass = {
  type: ClassName.RANGER,
  descriptionEn:
    "A warrior who uses martial prowess and nature magic to combat threats on the edges of civilization",
  descriptionFr:
    "Un guerrier qui utilise ses prouesses martiales et la magie de la nature pour combattre les menaces aux confins de la civilisation.",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/7/636336417569697438.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 10,
  primaryAbility: [Ability.DEXTERITY, Ability.WISDOM],
  proficiencies: {
    savingThrows: [Ability.STRENGTH, Ability.DEXTERITY],
    armor: [ArmorType.LIGHT, ArmorType.MEDIUM, ArmorType.SHIELDS],
    weapons: [WeaponCategory.SIMPLE, WeaponCategory.MARTIAL],
    tools: [],
    skills: {
      types: [
        ANIMAL_HANDLING,
        ATHLETICS,
        INSIGHT,
        INVESTIGATION,
        NATURE,
        PERCEPTION,
        STEALTH,
        SURVIVAL,
      ],
      maxOptions: 3,
    },
    languages: [],
  },
  multiclassRequirements: [Ability.DEXTERITY, Ability.WISDOM],
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "learned",
  subclasses: RANGER_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: ArmorCategoryName.SCALE_MAIL,
            quantity: 1,
            requireProficiency: false,
            en: "a scale mail",
            fr: "une armure d'écailles",
          },
          {
            name: ArmorCategoryName.LEATHER,
            quantity: 1,
            requireProficiency: false,
            en: "a leather armor",
            fr: "une armure de cuir",
          },
        ],
        [
          {
            name: WeaponGroupName.SHORTSWORD,
            quantity: 2,
            requireProficiency: false,
            en: "a shortsword",
            fr: "une épée courte",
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
              upgrades: { times: 2 },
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
            quantity: 1,
            requireProficiency: false,
            en: "a longbow and a quiver of 20 arrows",
            fr: "un arc long et un carquois de 20 flèches",
            bundleItems: [
              { name: WeaponGroupName.LONGBOW, quantity: 1 },
              { name: EquipmentName.ARROWS, quantity: 20 },
            ],
          },
        ],
      ],
    },
    gold: { diceAmount: 5, multiplied: true },
  },
  table: {
    columns: [
      {
        key: "spells",
        title: {
          fr: "Sorts connus",
          en: "Spells Known",
        },
        values: [
          0, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11,
        ],
      },
    ],
    spellsSlotsColumns: HALFCASTER_SPELL_SLOTS,
  },
  features: [
    {
      name: ClassFeatureName.FAVORED_ENEMY,
      levels: [1, 6, 14],
      options: [
        {
          section: "classSelection",
          type: "favoredEnemy",
          isInfinite: false,
          options: ENEMY_CATEGORIES.map((ennemyCategory) => ({
            ...ennemyCategory,
            text: ennemyCategory.name,
            value: ennemyCategory.name,
          })),
          upgrades: { level: 0, times: 1 },
        },
        getLanguagesChoices("classSelection", 1),
      ],
      skillAdvantage: [
        {
          name: SkillName.SURVIVAL,
          en: "checks to track your favored enemies",
          fr: "pour suivre vos ennemis préférés",
        },
        {
          name: SkillName.ARCANA,
          en: "checks to recall information about your favored enemies",
          fr: "pour se rappeler des informations à propos de vos ennemis préférés",
        },
        {
          name: SkillName.HISTORY,
          en: "checks to recall information about your favored enemies",
          fr: "pour se rappeler des informations à propos de vos ennemis préférés",
        },
        {
          name: SkillName.INVESTIGATION,
          en: "checks to recall information about your favored enemies",
          fr: "pour se rappeler des informations à propos de vos ennemis préférés",
        },
        {
          name: SkillName.NATURE,
          en: "checks to recall information about your favored enemies",
          fr: "pour se rappeler des informations à propos de vos ennemis préférés",
        },
        {
          name: SkillName.RELIGION,
          en: "checks to recall information about your favored enemies",
          fr: "pour se rappeler des informations à propos de vos ennemis préférés",
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 1st level, you have significant experience studying, tracking, hunting, and even talking to a certain type of enemy.",
              "Choose a type of favored enemy: aberrations, beasts, celestials, constructs, dragons, elementals, fey, fiends, giants, monstrosities, oozes, plants, or undead. Alternatively, you can select two races of humanoid (such as gnolls and orcs) as favored enemies.",
              "You have advantage on Wisdom (Survival) checks to track your favored enemies, as well as on Intelligence checks to recall information about them.",
              "When you gain this feature, you also learn one language of your choice that is spoken by your favored enemies, if they speak one at all.",
              "You choose one additional favored enemy, as well as an associated language, at 6th and 14th level. As you gain levels, your choices should reflect the types of monsters you have encountered on your adventures.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 1, vous avez une expérience significative dans l'étude, le traçage, la chasse et même la conversation avec un certain type d'ennemi.",
              "Choisissez un type d'ennemi préféré : aberrations, bêtes, célestes, constructions, dragons, élémentaires, fées, démons, géants, monstruosités, limons, plantes ou morts-vivants. Alternativement, vous pouvez sélectionner deux races d'humanoïdes (comme les gnolls et les orcs) comme ennemis privilégiés.",
              "Vous avez un avantage aux tests de Sagesse (Survie) pour suivre vos ennemis préférés, ainsi qu'aux tests d'Intelligence pour rappeler des informations à leur sujet.",
              "Lorsque vous obtenez cette fonctionnalité, vous apprenez également une langue de votre choix qui est parlée par vos ennemis préférés, s'ils en parlent une.",
              "Vous choisissez un ennemi favori supplémentaire, ainsi qu'une langue associée, aux niveaux 6 et 14. Au fur et à mesure que vous gagnez des niveaux, vos choix doivent refléter les types de monstres que vous avez rencontrés au cours de vos aventures.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.NATURAL_EXPLORER,
      levels: [1, 6, 10],
      options: [
        {
          section: "classSelection",
          type: "favoredTerrain",
          isInfinite: false,
          upgrades: { level: 0, times: 1 },
          options: Object.values(Terrain).map((terrain) => ({
            value: terrain,
            text: terrain,
          })),
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "You are particularly familiar with one type of natural environment and are adept at traveling and surviving in such regions. Choose one type of favored terrain: arctic, coast, desert, forest, grassland, mountain, swamp, or the Underdark. When you make an Intelligence or Wisdom check related to your favored terrain, your proficiency bonus is doubled if you are using a skill that you’re proficient in.",
              "While traveling for an hour or more in your favored terrain, you gain the following benefits:",
              createUnorderedListDescription([
                "Difficult terrain doesn’t slow your group’s travel.",
                "Your group can’t become lost except by magical means.",
                "Even when you are engaged in another activity while traveling (such as foraging, navigating, or tracking), you remain alert to danger.",
                "If you are traveling alone, you can move stealthily at a normal pace.",
                "When you forage, you find twice as much food as you normally would.",
                "While tracking other creatures, you also learn their exact number, their sizes, and how long ago they passed through the area.",
              ]),
              "You choose additional favored terrain types at 6th and 10th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous êtes particulièrement familier avec un type d'environnement naturel et êtes adepte des voyages et de la survie dans de telles régions. Choisissez un type de terrain privilégié : arctique, côte, désert, forêt, prairie, montagne, marécage ou outreterre. Lorsque vous réalisez un test d'Intelligence ou de Sagesse lié à votre terrain de prédilection, votre bonus de maîtrise est doublé si vous utilisez une habileté que vous maîtrisez.",
              "En voyageant pendant une heure ou plus sur votre terrain préféré, vous bénéficiez des avantages suivants :",
              createUnorderedListDescription([
                "Le terrain difficile ne ralentit pas le voyage de votre groupe.",
                "Votre groupe ne peut pas se perdre sauf par des moyens magiques.",
                "Même lorsque vous participez à une autre activité pendant votre voyage (comme la recherche de nourriture, la navigation ou le suivi), vous restez attentif au danger.",
                "Si vous voyagez seul, vous pouvez vous déplacer furtivement à un rythme normal.",
                "Lorsque vous recherchez de la nourriture, vous trouvez deux fois plus de nourriture que vous ne le feriez normalement.",
                "En traquant d'autres créatures, vous apprenez également leur nombre exact, leur taille et depuis combien de temps elles ont traversé la région.",
              ]),
              "Vous choisissez des types de terrains privilégiés supplémentaires aux niveaux 6 et 10.",
            ],
          },
        ],
      },
    },
    {
      ...getFightingStyleInformations(ClassName.RANGER),
      levels: [2],
    },
    {
      name: ClassFeatureName.SPELLCASTING,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By the time you reach 2nd level, you have learned to use the magical essence of nature to cast spells, much as a druid does",
            ],
          },
          {
            title: "Spells Slots",
            content: [
              "The Ranger table shows how many spell slots you have to cast your ranger spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.",
              "For example, if you know the 1st-level spell animal friendship and have a 1st-level and a 2nd-level spell slot available, you can cast animal friendship using either slot.",
            ],
          },
          {
            title: "Spells Known of 1st Level and Higher",
            content: [
              "You know two 1st-level spells of your choice from the ranger spell list.",
              "The Spells Known column of the Ranger table shows when you learn more ranger spells of your choice. Each of these spells must be of a level for which you have spell slots. For instance, when you reach 5th level in this class, you can learn one new spell of 1st or 2nd level.",
              "Additionally, when you gain a level in this class, you can choose one of the ranger spells you know and replace it with another spell from the ranger spell list, which also must be of a level for which you have spell slots.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Wisdom is your spellcasting ability for your ranger spells, since your magic draws on your attunement to nature. You use your Wisdom whenever a spell refers to your spellcasting ability. In addition, you use your Wisdom modifier when setting the saving throw DC for a ranger spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Wisdom modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Wisdom modifier",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "By the time you reach 2nd level, you have learned to use the magical essence of nature to cast spells, much as a druid does",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le tableau des Rôdeurs indique le nombre d'emplacements de sorts dont vous disposez pour lancer vos sorts de Rôdeur de niveau 1 et supérieur. Pour lancer l'un de ces sorts, vous devez dépenser un emplacement du niveau du sort ou supérieur. Vous récupérez tous les emplacements de sorts dépensés lorsque vous avez terminé. un long repos.",
              "Par exemple, si vous connaissez le sort amitié animale de niveau 1 et que vous disposez d'un emplacement de sort de niveau 1 et d'un emplacement de niveau 2, vous pouvez lancer amitié animale en utilisant l'un ou l'autre emplacement.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Vous connaissez deux sorts de niveau 1 de votre choix dans la liste des sorts du rôdeur.",
              "La colonne Sorts connus du tableau des Rôdeurs indique à quel moment vous apprenez davantage de sorts de Rôdeur de votre choix. Chacun de ces sorts doit être d'un niveau pour lequel vous disposez d'emplacements de sorts. Par exemple, lorsque vous atteignez le niveau 5 dans cette classe, vous pouvez apprenez un nouveau sort de niveau 1 ou 2.",
              "De plus, lorsque vous gagnez un niveau dans cette classe, vous pouvez choisir l'un des sorts de rôdeur que vous connaissez et le remplacer par un autre sort de la liste des sorts de rôdeur, qui doit également être d'un niveau pour lequel vous disposez d'emplacements de sorts.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "La Sagesse est votre capacité de lancement de sorts pour vos sorts de rôdeur, puisque votre magie s'appuie sur votre harmonisation avec la nature. Vous utilisez votre Sagesse chaque fois qu'un sort fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur de Sagesse lorsque vous définissez le DC du jet de sauvegarde pour un sort de rôdeur que vous lancez et lorsque vous effectuez un jet d'attaque avec un.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Sagesse",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Sagesse",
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
              "At 3rd level, you choose an archetype that you strive to emulate. Your choice grants you features at 3rd level and again at 7th, 11th, and 15th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous choisissez un archétype que vous vous efforcez d'imiter. Votre choix vous confère des fonctionnalités au niveau 3, puis aux niveaux 7, 11 et 15.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.PRIMEVAL_AWARENESS,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Primeval Awareness",
          nameFr: "Vigilence primitive",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use your action to sense the presence of certain types of creatures within a certain range.",
          shortDescriptionFr:
            "Vous pouvez utiliser votre action pour sentir la présence de certains types de créatures dans une certaine portée.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 3rd level, you can use your action and expend one ranger spell slot to focus your awareness on the region around you. For 1 minute per level of the spell slot you expend, you can sense whether the following types of creatures are present within 1 mile of you (or within up to 6 miles if you are in your favored terrain): aberrations, celestials, dragons, elementals, fey, fiends, and undead. This feature doesn’t reveal the creatures’ location or number.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 3, vous pouvez utiliser votre action et dépenser un emplacement de sort de rôdeur pour concentrer votre attention sur la région qui vous entoure. Pendant 1 minute par niveau d'emplacement de sort que vous dépensez, vous pouvez sentir si les types de créatures suivants sont présents. à moins de 1 mile de vous (ou jusqu'à 6 miles si vous êtes dans votre terrain préféré) : aberrations, célestes, dragons, élémentaires, fées, démons et morts-vivants. Cette fonctionnalité ne révèle pas l'emplacement ni le nombre des créatures.",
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
      name: ClassFeatureName.LAND_STRIDE,
      levels: [8],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 8th level, moving through nonmagical difficult terrain costs you no extra movement. You can also pass through nonmagical plants without being slowed by them and without taking damage from them if they have thorns, spines, or a similar hazard.",
              "In addition, you have advantage on saving throws against plants that are magically created or manipulated to impede movement, such those created by the entangle spell.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 8, se déplacer sur un terrain difficile non magique ne vous coûte aucun mouvement supplémentaire. Vous pouvez également traverser des plantes non magiques sans être ralenti par elles et sans subir de dégâts si elles ont des épines, des épines ou un danger similaire. ",
              "De plus, vous avez un avantage aux jets de sauvegarde contre les plantes créées ou manipulées magiquement pour gêner le mouvement, comme celles créées par le sort d'enchevêtrement.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.HIDE_IN_PLAIN_SIGHT,
      levels: [10],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Hide in Plain Sight",
          nameFr: "Camouflage naturel",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can spend 1 minute creating camouflage for yourself.",
          shortDescriptionFr:
            "Vous pouvez passer 1 minute à créer votre camouflage.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 10th level, you can spend 1 minute creating camouflage for yourself. You must have access to fresh mud, dirt, plants, soot, and other naturally occurring materials with which to create your camouflage.",
              "Once you are camouflaged in this way, you can try to hide by pressing yourself up against a solid surface, such as a tree or wall, that is at least as tall and wide as you are. You gain a +10 bonus to Dexterity (Stealth) checks as long as you remain there without moving or taking actions. Once you move or take an action or a reaction, you must camouflage yourself again to gain this benefit.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez passer 1 minute à créer votre camouflage. Vous devez avoir accès à de la boue fraîche, de la terre, des plantes, de la suie et d'autres matériaux naturels avec lesquels créer votre camouflage.",
              "Une fois ainsi camouflé, vous pouvez essayer de vous cacher en vous appuyant contre une surface solide, comme un arbre ou un mur, au moins aussi haute et large que vous. Vous gagnez un bonus de +10 en Dextérité. (Furticité) teste tant que vous restez là sans bouger ni entreprendre d'actions. Une fois que vous vous déplacez ou effectuez une action ou une réaction, vous devez vous camoufler à nouveau pour bénéficier de cet avantage.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.VANISH,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Vanish",
          nameFr: "Disparition",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "You can use the Hide action as a bonus action on your turn.",
          shortDescriptionFr:
            "Vous pouvez utiliser l'action Cacher comme action bonus pendant votre tour.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, you can use the Hide action as a bonus action on your turn. Also, you can’t be tracked by nonmagical means, unless you choose to leave a trail.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous pouvez utiliser l'action Cacher comme action bonus pendant votre tour. De plus, vous ne pouvez pas être suivi par des moyens non magiques, à moins que vous ne choisissiez de laisser une trace.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.FERAL_SENSES,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 18th level, you gain preternatural senses that help you fight creatures you can’t see. When you attack a creature you can’t see, your inability to see it doesn’t impose disadvantage on your attack rolls against it.",
              "You are also aware of the location of any invisible creature within 30 feet of you, provided that the creature isn’t hidden from you and you aren’t blinded or deafened.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 18, vous acquérez des sens surnaturels qui vous aident à combattre des créatures que vous ne pouvez pas voir. Lorsque vous attaquez une créature que vous ne pouvez pas voir, votre incapacité à la voir n'impose pas de désavantage à vos jets d'attaque contre elle.",
              "Vous êtes également conscient de l'emplacement de toute créature invisible dans un rayon de 30 pieds autour de vous, à condition que la créature ne vous soit pas cachée et que vous ne soyez pas aveuglé ou assourdi.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.FOE_SLAYER,
      levels: [20],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, you become an unparalleled hunter of your enemies. Once on each of your turns, you can add your Wisdom modifier to the attack roll or the damage roll of an attack you make against one of your favored enemies. You can choose to use this feature before or after the roll, but before any effects of the roll are applied.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous devenez un chasseur d'ennemis hors pair. Une fois à chacun de vos tours, vous pouvez ajouter votre modificateur de Sagesse au jet d'attaque ou au jet de dégâts d'une attaque que vous effectuez contre l'un de vos ennemis favoris. Vous pouvez choisir d'utiliser cette fonctionnalité avant ou après le jet, mais avant que les effets du jet ne soient appliqués.",
            ],
          },
        ],
      },
    },
  ],
};
