import { ANIMAL_HANDLING, NATURE, SURVIVAL } from "~dtos/constants/skills";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import {
  filterPreciseLevelsSpells,
  filterSpellClass,
} from "~dtos/utils/spellsUtils";
import { getDivineStrikeFeature } from "./clericHelper";

export const NATURE_DOMAIN: SubClass = {
  name: SubClassName.NATURE_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.ANIMAL_FRIENDSHIP, SpellName.SPEAK_WITH_ANIMALS],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.BARKSKIN, SpellName.SPIKE_GROWTH],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.PLANT_GROWTH, SpellName.WIND_WALL],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.DOMINATE_BEAST, SpellName.GRASPING_VINE],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.INSECT_PLAGUE, SpellName.TREE_STRIDE],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.ACOLYTE_OF_NATURE,
      levels: [1],
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "spell",
          options: ALL_SPELLS.filter(
            (spell) =>
              filterPreciseLevelsSpells(spell, [0]) &&
              filterSpellClass(spell, ClassName.DRUID),
          ).map((spell) => ({
            text: spell.name,
            value: spell.name,
            className: ClassName.CLERIC,
            descriptionEn: spell.descriptionEn,
            descriptionFr: spell.descriptionFr,
          })),
          upgrades: { level: 0, times: 1 },
        },
        {
          isInfinite: false,
          section: "classSelection",
          type: "skills",
          options: [ANIMAL_HANDLING, NATURE, SURVIVAL].map((skill) => ({
            text: skill.name,
            value: skill.name,
          })),
          upgrades: { level: 0, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 1st level, you learn one cantrip of your choice from the druid spell list. This cantrip counts as a cleric cantrip for you, but it doesn’t count against the number of cleric cantrips you know. You also gain proficiency in one of the following skills of your choice: Animal Handling, Nature, or Survival.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 1, vous apprenez un sort de votre choix parmi la liste de sorts de druide. Ce sort compte comme un sort de clerc pour vous, mais il n'est pas comptabilisé dans le nombre de sorts de clerc que vous connaissez. Vous maîtrisez également l'une des habiletés suivantes: Dressage, Nature ou Survie.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BONUS_PROFICIENCIES,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "When you choose this domain at 1st level, you gain proficiency with heavy armor.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous choisissez ce domaine au niveau 1, vous gagnez la maîtrise des armures lourdes.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.CHARM_ANIMALS_AND_PLANTS,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Charm Animals and Plants",
          nameFr:
            "Canalisation d'énergie divine: Charmer les animaux et les plantes",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "Starting at 2nd level, you can use your Channel Divinity to charm animals and plants.",
          shortDescriptionFr:
            "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour charmer les animaux et les plantes.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to charm animals and plants.",
              "As an action, you present your holy symbol and invoke the name of your deity. Each beast or plant creature that can see you within 30 feet of you must make a Wisdom saving throw. If the creature fails its saving throw, it is charmed by you for 1 minute or until it takes damage. While it is charmed by you, it is friendly to you and other creatures you designate.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour charmer les animaux et les plantes.",
              "Comme action, vous présentez votre symbole sacré et invoquez le nom de votre divinité. Chaque créature animale ou végétale qui vous voit à moins de 30 pieds de vous doit effectuer un jet de sauvegarde de Sagesse. Si la créature rate son jet de sauvegarde, vous la charmez pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts. Tant qu'elle est charmée, elle est amicale envers vous et les autres créatures que vous désignez.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DAMPEN_ELEMENTS,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Dampen Elements",
          nameFr: "Atténuer les éléments",
          actionTime: TimeUnit.REACTION,
          shortDescriptionEn:
            "Starting at 6th level, when you or a creature within 30 feet of you takes acid, cold, fire, lightning, or thunder damage, you can use your reaction to grant resistance to the creature against that instance of the damage.",
          shortDescriptionFr:
            "À partir du niveau 6, lorsque vous ou une créature à moins de 30 pieds de vous subissez des dégâts d'acide, de froid, de feu, de foudre ou de tonnerre, vous pouvez utiliser votre réaction pour accorder une résistance à la créature contre ce type de dégâts.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, when you or a creature within 30 feet of you takes acid, cold, fire, lightning, or thunder damage, you can use your reaction to grant resistance to the creature against that instance of the damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, lorsque vous ou une créature à moins de 30 pieds de vous subissez des dégâts d'acide, de froid, de feu, de foudre ou de tonnerre, vous pouvez utiliser votre réaction pour accorder une résistance à la créature contre ce type de dégâts.",
            ],
          },
        ],
      },
    },
    getDivineStrikeFeature(
      DamageType.NONE,
      "cold, fire, or lightning damage (your choice)",
      "de froid, de feu ou de foudre supplémentaires (au choix)",
    ),
    {
      name: SubClassFeatureName.MASTER_OF_NATURE,
      levels: [17],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Master of Nature",
          nameFr: "Maître de la nature",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "While creatures are charmed by your Charm Animals and Plants feature, you can take a bonus action on your turn to verbally command what each of those creatures will do on its next turn.",
          shortDescriptionFr:
            "Tant que les créatures sont charmées par votre capacité Charmer les animaux et les plantes, vous pouvez effectuer une action bonus à votre tour pour commander verbalement ce que chacune de ces créatures fera lors de son prochain tour.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 17th level, you gain the ability to command animals and plant creatures. While creatures are charmed by your Charm Animals and Plants feature, you can take a bonus action on your turn to verbally command what each of those creatures will do on its next turn.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 17, vous obtenez la capacité de commander les animaux et les plantes. Tant que les créatures sont charmées par votre capacité Charmer les animaux et les plantes, vous pouvez effectuer une action bonus à votre tour pour commander verbalement ce que chacune de ces créatures fera lors de son prochain tour.",
            ],
          },
        ],
      },
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Gods of nature are as varied as the natural world itself; from inscrutable gods of the deep forests (such as Silvanus, Obad-Hai, Chislev, Balinor, and Pan) to friendly deities associated with particular springs and groves (such as Eldath). Druids revere nature as a whole and might serve one of these deities, practicing mysterious rites and reciting all-but-forgotten prayers in their own secret tongue. But many of these gods have clerics as well, champions who take a more active role in advancing the interests of a particular nature god. These clerics might hunt the evil monstrosities that despoil the woodlands, bless the harvest of the faithful, or wither the crops of those who anger their gods.",
        ],
      },
      {
        title: "Nature Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Animal Friendship, Speak with Animals"],
              ["3rd", "Barkskin, Spike Growth"],
              ["5th", "Plant Growth, Wind Wall"],
              ["7th", "Dominate Beast, Grasping Vine"],
              ["9th", "Insect Plague, Tree Stride"],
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
          "Les dieux de la nature sont aussi variés que le monde naturel lui-même, des mystérieux dieux des profondes forêts (comme Silvanus, Obad-Hai, Chislev, Balinor et Pan) aux divinités amicales associées à des sources particulières ou des bosquets précis (comme Eldath). Les druides révèrent la nature dans son ensemble et servent parfois l'une de ces divinités, célébrant des rites mystérieux et psalmodiant des prières presque oubliées dans une langue secrète. Mais bon nombre de ces dieux possèdent aussi des clercs, des champions qui assument un rôle plus actif dans la défense des intérêts d'une divinité particulière. Ces clercs chassent parfois les ignobles monstruosités qui souillent les bois, bénissent les récoltes des fidèles ou flétrissent celles des malotrus qui offensent leurs dieux.",
        ],
      },
      {
        title: "Sorts du Domaine de la Nature",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Amitié avec les animaux, Parler aux animaux"],
              ["3", "Peau d'écorce, Croissance d'épines"],
              ["5", "Croissance végétale, Mur de vent"],
              ["7", "Dominer une bête, Liane agrippante"],
              ["9", "Fléau d'insectes, Passage par les arbres"],
            ],
          ),
        ],
      },
    ],
  },
};
