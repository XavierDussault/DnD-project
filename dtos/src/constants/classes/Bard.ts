import { TOOLS_2014 } from "~dtos/constants/equipment/tool";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { ArmorCategoryName } from "~dtos/enums/equipment/armor-category-name";
import { EquipmentName } from "~dtos/enums/equipment/equipment-name";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import { ToolName } from "~dtos/enums/equipment/tools/tool-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import { SKILLS } from "../skills";
import { BARD_SUBCLASSES } from "../subClasses/Bard/bard-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getBardicInspirationDie,
  getChargesFromModifier,
  getClassLevel,
  getExpertiseChoices,
} from "../utils/classes-utils";
import { FULLCASTER_SPELL_SLOTS } from "./spellSlots";
export const BARD_2014: CharacterClass = {
  type: ClassName.BARD,
  descriptionEn:
    "An inspiring magician whose power echoes the music of creation",
  descriptionFr:
    "Un magicien inspirant dont la puissance reflète la musique de la création",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/1/636336416923635770.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 8,
  primaryAbility: Ability.CHARISMA,
  proficiencies: {
    savingThrows: [Ability.DEXTERITY, Ability.CHARISMA],
    armor: [ArmorType.LIGHT],
    weapons: [
      WeaponCategory.SIMPLE,
      WeaponGroupName.HAND_CROSSBOW,
      WeaponGroupName.LONGSWORD,
      WeaponGroupName.RAPIER,
      WeaponGroupName.SHORTBOW,
    ],
    tools: {
      types: TOOLS_2014.filter(
        (tool) => tool.category === ToolCategory.INSTRUMENTS,
      ),
      maxOptions: 3,
    },
    skills: {
      types: SKILLS,
      maxOptions: 3,
    },
    languages: [],
  },
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  multiclassRequirements: Ability.CHARISMA,
  spellCastingMethod: "learned",
  subclasses: BARD_SUBCLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: WeaponGroupName.RAPIER,
            quantity: 1,
            requireProficiency: false,
            en: "a rapier",
            fr: "un rapière",
          },
          {
            name: WeaponGroupName.LONGSWORD,
            quantity: 1,
            requireProficiency: false,
            en: "a longsword",
            fr: "une épée longue",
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
            name: EquipmentName.DIPLOMATS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a diplomat's pack",
            fr: "un paquetage de diplomate",
          },
          {
            name: EquipmentName.ENTERTAINERS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "an entertainer's pack",
            fr: "un paquetage d'artiste",
          },
        ],
        [
          {
            name: ToolName.LUTE,
            quantity: 1,
            requireProficiency: false,
            en: "a lute",
            fr: "un luth",
          },
          {
            quantity: 1,
            requireProficiency: false,
            en: "any other musical instrument",
            fr: "n'importe quel autre instrument de musique",
            choices: {
              type: "tools",
              isInfinite: false,
              section: "equipment",
              options: TOOLS_2014.filter(
                (tool) => tool.category === ToolCategory.INSTRUMENTS,
              ).map((tool) => ({
                text: tool.name,
                value: tool.name,
              })),
              upgrades: { times: 1 },
            },
          },
        ],
        [
          {
            quantity: 1,
            requireProficiency: false,
            en: "a leather armor and a dagger",
            fr: "une armure de cuir et une dague",
            bundleItems: [
              { name: ArmorCategoryName.LEATHER, quantity: 1 },
              { name: WeaponGroupName.DAGGER, quantity: 1 },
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
        key: "cantrips",
        title: {
          fr: "Tours de magie",
          en: "Cantrips Known",
        },
        values: [2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
      },
      {
        key: "spells",
        title: {
          fr: "Sorts connus",
          en: "Spells Known",
        },
        values: [
          4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 15, 16, 18, 19, 19, 20, 22, 22,
          22,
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
              "You have learned to untangle and reshape the fabric of reality in harmony with your wishes and music. Your spells are part of your vast repertoire, magic that you can tune to different situations.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "At 1st level, you know two cantrips of your choice from the bard spell list. You learn additional bard cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Bard table.",
            ],
          },
          {
            title: "Spell Slots",
            content: [
              "The Bard table shows how many spell slots you have to cast your bard spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell's level or higher. You regain all expended spell slots when you finish a long rest.",
            ],
          },
          {
            title: "Spells Known of 1st Level and Higher",
            content: [
              "You know four 1st-level spells of your choice from the bard spell list.",
              "The Spells Known column of the Bard table shows when you learn more bard spells of your choice. Each of these spells must be of a level for which you have spell slots. For instance, when you reach 3rd level in this class, you can learn one new spell of 1st or 2nd level.",
              "Additionally, when you gain a level in this class, you can choose one of the bard spells you know and replace it with another spell from the bard spell list, which also must be of a level for which you have spell slots.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Charisma is your spellcasting ability for your bard spells. Your magic comes from the heart and soul you pour into the performance of your music or oration. You use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a bard spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Charisma modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Charisma modifier",
            ],
          },
          {
            title: "Ritual Casting",
            content: [
              "You can cast any bard spell you know as a ritual if that spell has the ritual tag.",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use a musical instrument as a spellcasting focus for your bard spells.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous avez appris à démêler et remodeler le tissu de la réalité en harmonie avec vos désirs et votre musique. Vos sorts font partie de votre vaste répertoire, une magie que vous pouvez adapter à différentes situations.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Au niveau 1, vous connaissez deux tours de magie de votre choix dans la liste des sorts de barde. Vous apprenez des tours de magie supplémentaires aux niveaux supérieurs, comme indiqué dans la colonne Tours de magie connus du tableau du barde.",
            ],
          },
          {
            title: "Emplacements de sorts",
            content: [
              "Le tableau du barde montre combien d'emplacements de sorts vous avez pour lancer des sorts de barde de niveau 1 ou plus. Pour lancer un de ces sorts, vous devez dépenser un emplacement du niveau du sort ou plus. Vous récupérez tous vos emplacements de sorts dépensés après un long repos.",
            ],
          },
          {
            title: "Sorts connus de niveau 1 ou plus",
            content: [
              "Vous connaissez quatre sorts de niveau 1 de votre choix dans la liste des sorts de barde.",
              "La colonne Sorts connus du tableau du barde montre quand vous apprenez des sorts de barde supplémentaires de votre choix. Chacun de ces sorts doit être d'un niveau pour lequel vous avez des emplacements de sorts. Par exemple, lorsque vous atteignez le niveau 3 dans cette classe, vous pouvez apprendre un nouveau sort de niveau 1 ou 2.",
              "De plus, lorsque vous gagnez un niveau dans cette classe, vous pouvez choisir l'un des sorts de barde que vous connaissez et le remplacer par un autre sort de la liste des sorts de barde, qui doit également être d'un niveau pour lequel vous disposez d'emplacements de sorts.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "Le Charisme est votre capacité de lancement de sorts pour vos sorts de barde. Votre magie vient du cœur et de l’âme que vous consacrez à l’interprétation de votre musique ou de votre discours. Vous utilisez votre Charisme chaque fois qu'un sort fait référence à votre capacité de lancer des sorts. De plus, vous utilisez votre modificateur de Charisme lorsque vous définissez le DC du jet de sauvegarde d'un sort de barde que vous lancez et lorsque vous effectuez un jet d'attaque avec celui-ci.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Charisme",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Charisme",
            ],
          },
          {
            title: "Lancement de rituel",
            content: [
              "Vous pouvez lancer n'importe quel sort de barde que vous connaissez comme rituel si ce sort porte l'étiquette rituel.",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un instrument de musique comme focus de lancement de sorts pour vos sorts de barde.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.BARDIC_INSPIRATION,
      levels: [1, 5, 10, 12, 15],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Bardic Inspiration",
          nameFr: "Inspiration bardique",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn: (character) => {
            const die = getBardicInspirationDie(
              getClassLevel(character, ClassName.BARD),
            );
            return `As a bonus action, a creature (other than yourself) within 60 ft. that can hear you gains an inspiration die (${die}). For 10 minutes, the creature can add it to one ability check, attack roll, or saving throw. This can be added after seeing the roll, but before knowing the outcome.`;
          },
          shortDescriptionFr: (character) => {
            const die = getBardicInspirationDie(
              getClassLevel(character, ClassName.BARD),
            );
            return `En tant qu'action bonus, une créature (autre que vous-même) située à moins de 60 pieds et pouvant vous entendre gagne un dé d'inspiration (${die}). Pendant 10 minutes, la créature peut l'ajouter à un test d'attribut, un jet d'attaque ou un jet de sauvegarde. Cela peut être ajouté après avoir vu le jet, mais avant de connaître le résultat.`;
          },
          range: 60,
          isGranted: true,
          sharedResourceId: SharedResourceId.BARD_BARDIC_INSPIRATION,
        },
      ],
      uses: {
        amount: (character, equippedItems) =>
          getChargesFromModifier(character, Ability.CHARISMA, equippedItems),
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },

      descriptionEn: {
        paragraphs: [
          {
            content: [
              "You can inspire others through stirring words or music. To do so, you use a bonus action on your turn to choose one creature other than yourself within 60 feet of you who can hear you. That creature gains one Bardic Inspiration die, a d6.",
              "Once within the next 10 minutes, the creature can roll the die and add the number rolled to one ability check, attack roll, or saving throw it makes. The creature can wait until after it rolls the d20 before deciding to use the Bardic Inspiration die, but must decide before the DM says whether the roll succeeds or fails. Once the Bardic Inspiration die is rolled, it is lost. A creature can have only one Bardic Inspiration die at a time.",
              "You can use this feature a number of times equal to your Charisma modifier (a minimum of once). You regain any expended uses when you finish a long rest.",
              "Your Bardic Inspiration die changes when you reach certain levels in this class. The die becomes a d8 at 5th level, a d10 at 10th level, and a d12 at 15th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous pouvez inspirer les autres par des paroles ou une musique envoûtante. Pour ce faire, vous utilisez une action bonus pendant votre tour pour choisir une créature autre que vous-même, située à moins de 60 pieds et pouvant vous entendre. Cette créature reçoit un dé d'Inspiration Bardique, un d6.",
              "Pendant les 10 minutes qui suivent, la créature peut lancer ce dé et ajouter le résultat à un lancer d'attribut, un jet d'attaque ou un jet de sauvegarde qu'elle effectue. La créature peut attendre d'avoir lancé son d20 avant de décider d'utiliser le dé d'Inspiration Bardique, mais doit le faire avant que le DM ne dise si le jet est réussi ou échoué. Une fois le dé lancé, il est perdu. Une créature ne peut avoir qu'un seul dé d'Inspiration Bardique à la fois.",
              "Vous pouvez utiliser cette capacité un nombre de fois égal à votre modificateur de Charisme (au moins une fois). Vous regagnez toutes vos utilisations dépensées après un long repos.",
              "Votre dé d'Inspiration Bardique évolue avec certains niveaux de cette classe. Il devient un d8 au niveau 5, un d10 au niveau 10, et un d12 au niveau 15.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.JACK_OF_ALL_TRADES,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can add half your proficiency bonus, rounded down, to any ability check you make that doesn't already include your proficiency bonus.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez ajouter la moitié de votre bonus de maîtrise, arrondi à la baisse, à tout lancer d'attribut que vous effectuez et qui n'inclut pas déjà votre bonus de maîtrise.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SONG_OF_REST,
      levels: [2, 9, 13, 17],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "You can use soothing music or oration to help revitalize your wounded allies during a short rest. If you or any friendly creatures who can hear your performance regain hit points at the end of the short rest, each of those creatures regains an extra 1d6 hit points.",
              "This extra healing increases when you reach certain levels: to 1d8 at 9th level, to 1d10 at 13th level, and to 1d12 at 17th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Vous pouvez utiliser de la musique apaisante ou une oration pour aider à revitaliser vos alliés blessés pendant un court repos. Si vous ou toute créature amicale capable d'entendre votre performance regagne des points de vie à la fin du court repos, chacune de ces créatures regagne des points de vie supplémentaires équivalents à 1d6.",
              "Cette guérison supplémentaire augmente lorsque vous atteignez certains niveaux, à 1d8 au niveau 9, à1d10 au niveau 13 et à 1d12 au niveau 17.",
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
              "At 3rd level, you delve into the advanced techniques of a bardic college of your choice.",
              "Your choice grants you features at 3rd level and again at 6th and 14th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous approfondissez les techniques avancées d'un collège bardique de votre choix : le Collège du Savoir ou le Collège de la Valeur, tous deux détaillés à la fin de la description de la classe.",
              "Votre choix vous octroie des capacités supplémentaires aux niveaux 3, 6 et 14.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.EXPERTISE,
      levels: [3, 10],
      options: getExpertiseChoices(ClassName.BARD),
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, choose two of your skill proficiencies. Your proficiency bonus is doubled for any ability check you make that uses either of the chosen proficiencies.",
              "At 10th level, you can choose another two skill proficiencies to gain this benefit.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, choisissez deux de vos habiletés maîtrisées. Votre bonus de maîtrise est doublé pour tout test d'attribut utilisant l'une des habiletés choisies.",
              "Au niveau 10, vous pouvez choisir deux autres habiletés pour bénéficier de cet avantage.",
            ],
          },
        ],
      },
    },
    {
      ...getAbilityScoresImprovementBaseOptions(),
      levels: [4, 8, 12, 16, 19],
    },
    // TODO implement this during short rest
    {
      name: ClassFeatureName.FONT_OF_INSPIRATION,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you reach 6th level, you regain all of your expended uses of Bardic Inspiration when you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous récupérez toutes vos utilisations de l'Inspiration bardique lorsque vous terminez un court ou long repos.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.COUNTERCHARM,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Countercharm",
          nameFr: "Contre-charme",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can start a performance that lasts until the end of your next turn.",
          shortDescriptionFr:
            "En tant qu'action, vous pouvez commencer une performance qui dure jusqu'à la fin de votre prochain tour.",
          isGranted: true,
          range: 30,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you gain the ability to use musical notes or words of power to disrupt mind-influencing effects. As an action, you can start a performance that lasts until the end of your next turn. During that time, you and any friendly creatures within 30 feet of you have advantage on saving throws against being frightened or charmed. A creature must be able to hear you to gain this benefit. The performance ends early if you are incapacitated or silenced or if you voluntarily end it (no action required).",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous gagnez la capacité d'utiliser des notes musicales ou des paroles de pouvoir pour perturber les effets influençant l'esprit. En tant qu'action, vous pouvez commencer une performance qui dure jusqu'à la fin de votre prochain tour. Pendant ce temps, vous et toutes les créatures amies dans un rayon de 30 pieds bénéficiez d'un avantage aux jets de sauvegarde contre la peur ou le charme. Une créature doit pouvoir vous entendre pour bénéficier de cet avantage. La performance prend fin prématurément si vous êtes incapacité ou réduit au silence, ou si vous choisissez d'y mettre fin (aucune action requise).",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.MAGICAL_SECRETS,
      levels: [10, 14, 18],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: [],
          upgrades: { level: 0, times: 2 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 10th level, you have plundered magical knowledge from a wide spectrum of disciplines. Choose two spells from any class, including this one. A spell you choose must be of a level you can cast, as shown on the Bard table, or a cantrip.",
              "The chosen spells count as bard spells for you and are included in the number of spells known, but they don't have to be from the bard spell list.",
              "You learn two additional spells from any class at 14th level and again at 18th level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vous avez pillé des connaissances magiques issues d'une large gamme de disciplines. Choisissez deux sorts de n'importe quelle classe, y compris celle-ci. Un sort que vous choisissez doit être d'un niveau que vous pouvez lancer, tel qu'indiqué dans la table des bardes, ou un tour.",
              "Les sorts choisis comptent comme des sorts de barde pour vous et sont inclus dans le nombre de sorts connus, mais ils n'ont pas besoin d'être issus de la liste des sorts de barde.",
              "Vous apprenez deux sorts supplémentaires de n'importe quelle classe au niveau 14 et à nouveau au niveau 18.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.SUPERIOR_INSPIRATION,
      levels: [20],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, when you roll initiative and have no uses of Bardic Inspiration left, you regain one use.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, lorsque vous lancez l'initiative et que vous n'avez plus d'utilisations d'Inspiration bardique, vous en récupérez une.",
            ],
          },
        ],
      },
    },
  ],
};
