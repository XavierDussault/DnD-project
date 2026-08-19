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
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { TimeUnit } from "~dtos/enums/time-unit";
import { CharacterClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { HOLY_SYMBOLS_2014 } from "../equipment/2014_rules/holy-symbol-2014";
import { BASE_WEAPONS_2014 } from "../equipment/2014_rules/weapons-2014";
import { HISTORY, INSIGHT, MEDICINE, PERSUASION, RELIGION } from "../skills";
import { CLERIC_SUBLASSES } from "../subClasses/Cleric/cleric-subclasses";
import {
  getAbilityScoresImprovementBaseOptions,
  getChannelDivinityCharges,
  getClassLevel,
} from "../utils/classes-utils";
import { FULLCASTER_SPELL_SLOTS } from "./spellSlots";

export const CLERIC_2014: CharacterClass = {
  type: ClassName.CLERIC,
  descriptionEn:
    "A priestly champion who wields divine magic in service of a higher power",
  descriptionFr:
    "Un champion sacerdotal qui utilise la magie divine au service d'une puissance supérieure.",
  imageUrl:
    "https://www.dndbeyond.com/avatars/10/2/636336417054144618.jpeg?width=1000&height=1000&fit=bounds&quality=95&auto=webp",
  hitDie: 8,
  primaryAbility: Ability.WISDOM,
  proficiencies: {
    savingThrows: [Ability.WISDOM, Ability.CHARISMA],
    armor: [ArmorType.LIGHT, ArmorType.MEDIUM, ArmorType.SHIELDS],
    weapons: [WeaponCategory.SIMPLE],
    tools: [],
    skills: {
      types: [HISTORY, INSIGHT, MEDICINE, PERSUASION, RELIGION],
      maxOptions: 2,
    },
    languages: [],
  },
  multiclassRequirements: Ability.WISDOM,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellCastingMethod: "prepared",
  subclasses: CLERIC_SUBLASSES,
  startingEquipment: {
    equipment: {
      groups: [
        [
          {
            name: WeaponGroupName.MACE,
            quantity: 1,
            requireProficiency: false,
            en: "a mace",
            fr: "une masse d'armes",
          },
          {
            name: WeaponGroupName.WARHAMMER,
            quantity: 1,
            requireProficiency: true,
            en: "a warhammer",
            fr: "un marteau de guerre",
          },
        ],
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
          {
            name: ArmorCategoryName.CHAIN_MAIL,
            quantity: 1,
            requireProficiency: true,
            en: "a chain mail",
            fr: "une cotte de mailles",
          },
        ],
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
            name: EquipmentName.PRIESTS_PACK,
            quantity: 1,
            requireProficiency: false,
            en: "a priest's pack",
            fr: "un paquetage d'ecclésiastique",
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
            en: "a shield and a holy symbol",
            fr: "un bouclier et un symbole sacré",
            bundleItems: [
              { name: ArmorCategoryName.SHIELD, quantity: 1 },
              {
                choices: {
                  type: "holySymbols",
                  isInfinite: false,
                  section: "equipment",
                  options: HOLY_SYMBOLS_2014.map((symbol) => ({
                    text: symbol.name,
                    value: symbol.name,
                  })),
                  upgrades: { times: 1 },
                },
              },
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
        values: [3, 3, 3, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5],
      },
    ],
    spellsSlotsColumns: FULLCASTER_SPELL_SLOTS,
  },
  features: [
    {
      name: ClassFeatureName.SPELLCASTING,
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "En tant que prêtre, vous puisez dans la magie divine à travers la prière et la méditation pour lancer des sorts. Cette magie divine provient des dieux, des forces de la nature, ou des esprits ancestraux, en fonction de vos croyances et de votre domaine.",
            ],
          },
          {
            title: "Tours de magie",
            content: [
              "Au niveau 1, vous connaissez trois tours de magie au choix de la liste de sorts de clerc. Vous en apprenez des tours supplémentaires au fur et à mesure que vous gagnez des niveaux, comme indiqué dans la colonne Tours de magie connus du tableau de clerc.",
            ],
          },
          {
            title: "Préparer et lancer des sorts",
            content: [
              "Le tableau de clerc montre combien d'emplacements de sorts vous avez pour lancer vos sorts de niveau 1 et plus. Vous devez expirer et méditer chaque jour pour regagner vos emplacements de sorts.",
            ],
          },
          {
            title: "Attribut de lancement de sorts",
            content: [
              "La Sagesse est votre capacité de lancement de sorts pour vos sorts de clerc. Le pouvoir de vos sorts vient de votre dévotion envers votre divinité. Vous utilisez votre Sagesse chaque fois qu'un sort de clerc fait référence à votre capacité de lancement de sorts. De plus, vous utilisez votre modificateur de Sagesse  chaque fois qu'un sort fait référence à votre capacité de lancer des sorts. De plus, vous utilisez votre modificateur de Charisme lorsque vous définissez le DC du jet de sauvegarde d'un sort de barde que vous lancez et lorsque vous effectuez un jet d'attaque avec celui-ci.",
              "<strong>DC sauvetage de sorts</strong> = 8 + bonus de maîtrise + modificateur de Sagesse",
              "<strong>Modificateur attaque de sorts</strong> = bonus de maîtrise + modificateur de Sagesse",
            ],
          },
          {
            title: "Lancement de rituel",
            content: [
              "Vous pouvez lancer n'importe quel sort de clerc que vous connaissez comme rituel si ce sort porte l'étiquette rituel.",
            ],
          },
          {
            title: "Concentration pour lancer des sorts",
            content: [
              "Vous pouvez utiliser un symbole sacré de musique comme focus de lancement de sorts pour vos sorts de clerc.",
            ],
          },
        ],
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "As a conduit for divine power, you can cast cleric spells.",
            ],
          },
          {
            title: "Cantrips",
            content: [
              "At 1st level, you know three cantrips of your choice from the cleric spell list. You learn additional cleric cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Cleric table.",
            ],
          },
          {
            title: "Preparing and Casting Spells",
            content: [
              "The Cleric table shows how many spell slots you have to cast your cleric spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell’s level or higher. You regain all expended spell slots when you finish a long rest.",
              "You prepare the list of cleric spells that are available for you to cast, choosing from the cleric spell list. When you do so, choose a number of cleric spells equal to your Wisdom modifier + your cleric level (minimum of one spell). The spells must be of a level for which you have spell slots.",
              "For example, if you are a 3rd-level cleric, you have four 1st-level and two 2nd-level spell slots. With a Wisdom of 16, your list of prepared spells can include six spells of 1st or 2nd level, in any combination. If you prepare the 1st-level spell cure wounds, you can cast it using a 1st-level or 2nd-level slot. Casting the spell doesn’t remove it from your list of prepared spells.",
              "You can change your list of prepared spells when you finish a long rest. Preparing a new list of cleric spells requires time spent in prayer and meditation: at least 1 minute per spell level for each spell on your list.",
            ],
          },
          {
            title: "Spellcasting Ability",
            content: [
              "Wisdom is your spellcasting ability for your cleric spells. The power of your spells comes from your devotion to your deity. You use your Wisdom whenever a cleric spell refers to your spellcasting ability. In addition, you use your Wisdom modifier when setting the saving throw DC for a cleric spell you cast and when making an attack roll with one.",
              "<strong>Spell save DC</strong> = 8 + your proficiency bonus + your Wisdom modifier",
              "<strong>Spell attack modifier</strong> = your proficiency bonus + your Wisdom modifier",
            ],
          },
          {
            title: "Ritual Casting",
            content: [
              "You can cast any cleric spell you know as a ritual if that spell has the ritual tag.",
            ],
          },
          {
            title: "Spellcasting Focus",
            content: [
              "You can use a holy symbol as a spellcasting focus for your cleric spells.",
            ],
          },
        ],
      },
      levels: [1],
    },
    {
      name: ClassFeatureName.SUBCLASS,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Choose one domain related to your deity and each one provides examples of gods associated with it. Your choice grants you domain spells and other features when you choose it at 1st level. It also grants you additional ways to use Channel Divinity when you gain that feature at 2nd level, and additional benefits at 6th, 8th, and 17th levels.",
            ],
          },
          {
            title: "Domain spells",
            content: [
              "Each domain has a list of spells — its domain spells — that you gain at the cleric levels noted in the domain description. Once you gain a domain spell, you always have it prepared, and it doesn’t count against the number of spells you can prepare each day.",
              "If you have a domain spell that doesn’t appear on the cleric spell list, the spell is nonetheless a cleric spell for you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Choisissez un domaine lié à votre divinité. Votre choix vous accorde des sorts de domaine et d'autres fonctionnalités lorsque vous le choisissez au 1er niveau. Il vous offre également des façons supplémentaires d'utiliser Canalisation d'énergie divine lorsque vous obtenez cette fonctionnalité au niveau 2, ainsi que des avantages supplémentaires aux niveaux 6, 8 et 17.",
            ],
          },
          {
            title: "Sorts de domaine",
            content: [
              "Chaque domaine possède une liste de sorts – ses sorts de domaine – que vous gagnez aux niveaux de clerc indiqués dans la description du domaine. Une fois que vous obtenez un sort de domaine, vous l’avez toujours préparé, et il ne compte pas dans le nombre de sorts que vous pouvez préparer chaque jour.",
              "Si vous possédez un sort de domaine qui n’apparaît pas dans la liste des sorts de clerc, le sort est néanmoins un sort de clerc pour vous.",
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.CHANNEL_DIVINITY,
      levels: [2, 6, 18],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Turn Undead",
          nameFr: "Canalisation d'énergie divine: Repousser les morts-vivants",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You present your holy symbol and speak a prayer censuring the undead. Each undead that can see or hear you within 30 feet of you must make a Wisdom saving throw. If the creature fails its saving throw, it is turned for 1 minute or until it takes any damage.",
          shortDescriptionFr:
            "Vous présentez votre symbole sacré et prononcez une prière dénonçant les morts-vivants. Chaque mort-vivant qui peut vous voir ou vous entendre dans un rayon de 30 pieds doit effectuer un jet de sauvegarde de Sagesse. Si la créature rate son jet de sauvegarde, elle est retournée pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.",
          isGranted: true,
          range: 30,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      uses: {
        amount: getChannelDivinityCharges,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 2nd level, you gain the ability to channel divine energy directly from your deity, using that energy to fuel magical effects. You start with two such effects: Turn Undead and an effect determined by your domain. Some domains grant you additional effects as you advance in levels, as noted in the domain description.",
              "When you use your Channel Divinity, you choose which effect to create. You must then finish a short or long rest to use your Channel Divinity again.",
              "Some Channel Divinity effects require saving throws. When you use such an effect from this class, the DC equals your cleric spell save DC.",
              "Beginning at 6th level, you can use your Channel Divinity twice between rests, and beginning at 18th level, you can use it three times between rests. When you finish a short or long rest, you regain your expended uses.",
            ],
          },
          {
            title: "Channel Divinity: Turn Undead",
            content: [
              "As an action, you present your holy symbol and speak a prayer censuring the undead. Each undead that can see or hear you within 30 feet of you must make a Wisdom saving throw. If the creature fails its saving throw, it is turned for 1 minute or until it takes any damage.",
              "A turned creature must spend its turns trying to move as far away from you as it can, and it can’t willingly move to a space within 30 feet of you. It also can’t take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If there’s nowhere to move, the creature can use the Dodge action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 2, vous gagnez la capacité de canaliser l'énergie divine directement de votre divinité, en utilisant cette énergie pour alimenter des effets magiques. Vous commencez avec deux de ces effets : Repousser les morts-vivants et un effet déterminé par votre domaine. Certains domaines vous accordent des effets supplémentaires à mesure que vous progressez dans les niveaux, comme indiqué dans la description du domaine.",
              "Lorsque vous utilisez Canalisation d'énergie divine, vous choisissez l'effet à créer. Vous devez ensuite terminer un court ou long repos pour utiliser à nouveau Canalisation d'énergie divine.",
              "Certains effets de Canalisation d'énergie divine nécessitent des jets de sauvegarde. Lorsque vous utilisez un tel effet de cette classe, le DC est égal à votre DC de sauvegarde des sorts de clerc.",
              "À partir du niveau 6, vous pouvez utiliser Canalisation d'énergie divine deux fois entre les repos, et à partir du niveau 18, vous pouvez l'utiliser trois fois entre les repos. Lorsque vous terminez un court ou long repos, vous récupérez vos utilisations dépensées.",
            ],
          },
          {
            title: "Canalisation d'énergie divine: Repousser les morts-vivants",
            content: [
              "En guise d'action, vous présentez votre symbole sacré et prononcez une prière repoussant les morts-vivants. Chaque mort-vivant qui peut vous voir ou vous entendre dans un rayon de 30 pieds autour de vous doit effectuer un jet de sauvegarde de Sagesse. Si la créature échoue à son jet de sauvegarde, elle est retournée pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.",
              "Une créature repoussée doit passer son tour à essayer de s’éloigner le plus possible de vous, et elle ne peut pas volontairement se déplacer vers un espace situé à moins de 30 pieds de vous. Il ne peut pas non plus utiliser de réactions. Pour son action, il peut utiliser uniquement l'action Dash ou tenter d'échapper à un effet qui l'empêche de bouger. S'il n'y a nulle part où se déplacer, la créature peut utiliser l'action Esquiver.",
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
      name: ClassFeatureName.DESTROY_UNDEAD,
      levels: [5],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Destroy Undead",
          nameFr: "Canalisation d'énergie divine: Détruire les morts-vivants",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "When an undead fails its saving throw against your Turn Undead feature, the creature is instantly destroyed if its challenge rating is at or below a certain threshold.",
          shortDescriptionFr:
            "Lorsqu'un mort-vivant rate son jet de sauvegarde contre votre aptitude Repousser les morts-vivants, la créature est instantanément détruite si son niveau de défi est au ou en dessous d'un certain seuil.",
          isGranted: true,
          range: 30,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 5th level, when an undead fails its saving throw against your Turn Undead feature, the creature is instantly destroyed if its challenge rating is at or below a certain threshold, as shown in the Destroy Undead table.",
              createDescriptionTable(
                ["Cleric Level", " Destroys Undead of CR..."],
                [
                  ["5th", "1/2 or lower"],
                  ["8th", "1 or lower"],
                  ["11th", "2 or lower"],
                  ["14th", "3 or lower"],
                  ["17th", "4 or lower"],
                ],
              ),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Starting at 5th level, when an undead fails its saving throw against your Turn Undead feature, the creature is instantly destroyed if its challenge rating is at or below a certain threshold, as shown in the Destroy Undead table.",
              createDescriptionTable(
                ["Niveau Clerc", "Détruire les morts-vivants de CR ..."],
                [
                  ["5", "1/2 ou moins"],
                  ["8", "1 ou moins"],
                  ["11", "2 ou moins"],
                  ["14", "3 ou moins"],
                  ["17", "4 ou moins"],
                ],
              ),
            ],
          },
        ],
      },
    },
    {
      name: ClassFeatureName.DIVINE_INTERVENTION,
      levels: [10, 20],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Divine Intervention",
          nameFr: "Intervention divine",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn: (character) => {
            const level = getClassLevel(character, ClassName.CLERIC);
            return `As an action, you can request your deity's aid and roll percentile dice. If your roll is equal to or less than ${level}, your deity intervenes (your DM chooses the nature of the intervention). If successful, you can't use this feature again for 7 days, otherwise, you can use it again after a long rest.<br/>At 20th level, your request succeeds automatically, no roll required.`;
          },
          shortDescriptionFr: (character) => {
            const level = getClassLevel(character, ClassName.CLERIC);
            return `Comme action, vous pouvez demander l'aide de votre divinité et lancer des dés percentile. Si votre jet est égal ou inférieur à ${level}, votre divinité intervient (votre DM choisit la nature de l'intervention). En cas de succès, vous ne pouvez plus utiliser cette fonctionnalité pendant 7 jours, sinon, vous pouvez l'utiliser à nouveau après un long repos.<br/>Au niveau 20, votre demande réussit automatiquement, aucun jet n'est requis.`;
          },
          isGranted: true,
          range: 0,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, you can call on your deity to intervene on your behalf when your need is great.",
              "Imploring your deity’s aid requires you to use your action. Describe the assistance you seek, and roll percentile dice. If you roll a number equal to or lower than your cleric level, your deity intervenes. The DM chooses the nature of the intervention; the effect of any cleric spell or cleric domain spell would be appropriate.",
              "If your deity intervenes, you can’t use this feature again for 7 days. Otherwise, you can use it again after you finish a long rest.",
              "At 20th level, your call for intervention succeeds automatically, no roll required.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez faire appel à votre divinité pour qu'elle intervienne en votre faveur lorsque vous en avez grand besoin.",
              "Implorer l’aide de votre divinité vous oblige à utiliser votre action. Décrivez l’aide que vous recherchez et lancez les dés percentile (d100). Si vous obtenez un nombre égal ou inférieur à votre niveau de clerc, votre divinité intervient. Le DM choisit la nature de l'intervention ; l'effet de n'importe quel sort de clerc ou de domaine de clerc serait approprié.",
              "Si votre divinité intervient, vous ne pourrez plus utiliser cette fonctionnalité pendant 7 jours. Sinon, vous pouvez l'utiliser à nouveau après un long repos.",
              "Au niveau 20, votre appel à l'intervention réussit automatiquement, aucun lancer n'est requis.",
            ],
          },
        ],
      },
    },
  ],
};
