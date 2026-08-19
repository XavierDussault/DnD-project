import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ArmorType } from "~dtos/enums/armor-type";
import { DamageType } from "~dtos/enums/damage-type";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";
import { getDivineStrikeFeature } from "./clericHelper";

export const LIFE_DOMAIN: SubClass = {
  name: SubClassName.LIFE_DOMAIN,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 1,
      action: "learn",
      spells: [SpellName.BLESS, SpellName.CURE_WOUNDS],
    },
    {
      level: 3,
      action: "learn",
      spells: [SpellName.LESSER_RESTORATION, SpellName.SPIRITUAL_WEAPON],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.BEACON_OF_HOPE, SpellName.REVIVIFY],
    },
    {
      level: 7,
      action: "learn",
      spells: [SpellName.DEATH_WARD, SpellName.GUARDIAN_OF_FAITH],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.MASS_CURE_WOUNDS, SpellName.RAISE_DEAD],
    },
  ],
  proficienciesUpgrades: { armor: [ArmorType.HEAVY] },
  features: [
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
      name: SubClassFeatureName.DISCIPLE_OF_LIFE,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Also starting at 1st level, your healing spells are more effective. Whenever you use a spell of 1st level or higher to restore hit points to a creature, the creature regains additional hit points equal to 2 + the spell's level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Dès le niveau 1, vos sorts de soins sont plus efficaces. Chaque fois que vous utilisez un sort de niveau 1 ou supérieur pour restaurer des points de vie à une créature, celle-ci récupère des points de vie supplémentaires égaux à 2 + le niveau du sort.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.PRESERVE_LIFE,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Preserve Life",
          nameFr: "Canalisation d'énergie divine: Préserver la vie",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can use your Channel Divinity to heal the badly injured. As an action, you present your holy symbol and evoke healing energy that can restore a number of hit points equal to five times your cleric level. Choose any creatures within 30 feet of you, and divide those hit points among them. This feature can restore a creature to no more than half of its hit point maximum. You can't use this feature on an undead or a construct.",
          shortDescriptionFr:
            "Comme action, vous pouvez utiliser votre Canalisation d'énergie divine pour soigner les blessés graves. Comme action, vous présentez votre symbole sacré et invoquez une énergie curative qui peut restaurer un nombre de points de vie égal à cinq fois votre niveau de prêtre. Choisissez des créatures situées à moins de 30 pieds de vous, et répartissez ces points de vie entre elles. Cette capacité ne peut restaurer une créature qu'à la moitié de son maximum de points de vie. Vous ne pouvez pas l'utiliser sur un mort-vivant ou une créature artificielle.",
          isGranted: true,
          sharedResourceId: SharedResourceId.CLERIC_CHANNEL_DIVINITY,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 2nd level, you can use your Channel Divinity to heal the badly injured.",
              "As an action, you present your holy symbol and evoke healing energy that can restore a number of hit points equal to five times your cleric level. Choose any creatures within 30 feet of you, and divide those hit points among them. This feature can restore a creature to no more than half of its hit point maximum. You can't use this feature on an undead or a construct.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 2, vous pouvez utiliser votre Canalisation d'énergie divine pour soigner les blessés graves.",
              "Comme action, vous présentez votre symbole sacré et invoquez une énergie curative capable de restaurer un nombre de points de vie égal à cinq fois votre niveau de prêtre. Choisissez des créatures situées à moins de 30 pieds de vous et répartissez ces points de vie entre elles. Cette ap ne peut restaurer une créature qu'à la moitié de son maximum de points de vie. Vous ne pouvez pas l'utiliser sur un mort-vivant ou une créature artificielle.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BLESSED_HEALER,
      levels: [6],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 6th level, the healing spells you cast on others heal you as well. When you cast a spell of 1st level or higher that restores hit points to a creature other than you, you regain hit points equal to 2 + the spell's level.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, les sorts de soins que vous lancez sur les autres vous soignent également. Lorsque vous lancez un sort de niveau 1 ou supérieur qui restaure des points de vie à une créature autre que vous, vous récupérez un nombre de points de vie égal à 2 + le niveau du sort.",
            ],
          },
        ],
      },
    },
    getDivineStrikeFeature(
      DamageType.RADIANT,
      "radiant damage",
      "radiant supplémentaires",
    ),
    {
      name: SubClassFeatureName.SUPREME_HEALING,
      levels: [17],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 17th level, when you would normally roll one or more dice to restore hit points with a spell, you instead use the highest number possible for each die. For example, instead of restoring 2d6 hit points to a creature, you restore 12.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 17, alors que vous lanceriez normalement un ou plusieurs dés pour restaurer des points de vie avec un sort, vous utilisez le nombre le plus élevé possible pour chaque dé. Par exemple, au lieu de restaurer 2d6 points de vie à une créature, vous en restaurez 12.",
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
          "The Life domain focuses on the vibrant positive energy – one of the fundamental forces of the universe – that sustains all life. The gods of life promote vitality and health through healing the sick and wounded, caring for those in need, and driving away the forces of death and undeath. Almost any non-evil deity can claim influence over this domain, particularly agricultural deities (such as Chauntea, Arawai, and Demeter), sun gods (such as Lathander, Pelor, and Re-Horakhty), gods of healing or endurance (such as Ilmater, Mishakal, Apollo, and Diancecht), and gods of home and community (such as Hestia, Hathor, and Boldrci).",
        ],
      },
      {
        title: "Life Domain Spells",
        content: [
          createDescriptionTable(
            ["Cleric Level", "Spells"],
            [
              ["1st", "Bless, Cure Wounds"],
              ["3rd", "Lesser Restoration, Spiritual Weapon"],
              ["5th", "Beacon of Hope, Revivify"],
              ["7th", "Death Ward, Guardian of Faith"],
              ["9th", "Mass Cure Wounds, Raise Dead"],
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
          "Le domaine de la Vie se concentre sur l'énergie positive et vibrante – l'une des forces fondamentales de l'univers – qui soutient toute vie. Les dieux de la vie favorisent la vitalité et la santé en guérissant les malades et les blessés, en prenant soin des nécessiteux et en chassant les forces de la mort et de la non-mort. Presque toutes les divinités non maléfiques peuvent revendiquer une influence sur ce domaine, notamment les divinités agricoles (comme Chauntéa, Arawaï et Déméter), les dieux du soleil (comme Lathandre, Pélor et Rê-Horakhty), les dieux de la guérison ou de l'endurance (comme Ilmater, Mishakal, Apollon et Diancecht), et les dieux du foyer et de la communauté (comme Hestia, Hathor et Boldrci).",
        ],
      },
      {
        title: "Sorts du Domaine de la Vie",
        content: [
          createDescriptionTable(
            ["Niveau Clerc", "Sorts"],
            [
              ["1", "Bénédiction, Soin des blessures"],
              ["3", "Restauration inférieure, Arme spirituelle"],
              ["5", "Lueur d'espoir, Revigorer"],
              ["7", "Protection contre la mort, Guardien de la foi"],
              ["9", "Soin des blessures de groupe, Relever les morts"],
            ],
          ),
        ],
      },
    ],
  },
};
