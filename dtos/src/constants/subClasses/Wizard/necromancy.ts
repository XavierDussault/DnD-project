import { DamageType } from "~dtos/enums/damage-type";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createUnorderedListDescription } from "~dtos/utils/descriptionsUtils";

export const SCHOOL_OF_NECROMANCY: SubClass = {
  name: SubClassName.SCHOOL_OF_NECROMANCY,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  damageResistance: [
    {
      level: 10,
      types: [{ type: DamageType.NECROTIC }],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.NECROMANCY_SAVANT,
      levels: [2],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you select this school at 2nd level, the gold and time you must spend to copy a Necromancy spell into your spellbook is halved.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous sélectionnez cette école au niveau 2, l'or et le temps que vous devez dépenser pour copier un sort de Nécromancie dans votre grimoire sont réduits de moitié.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.GRIM_HARVEST,
      levels: [2],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Grim Harvest",
          nameFr: "Moisson sinistre",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you kill a creature with a spell of 1st level or higher, you can regain hit points equal to twice the spell's level, or three times its level if the spell belongs to the School of Necromancy.",
          shortDescriptionFr:
            "Lorsque vous tuez une créature avec un sort de niveau 1 ou supérieur, vous pouvez récupérer un nombre de points de vie égal à deux fois le niveau du sort, ou à trois fois son niveau s'il appartient à l'École de Nécromancie.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 2nd level, you gain the ability to reap life energy from creatures you kill with your spells. Once per turn when you kill one or more creatures with a spell of 1st level or higher, you regain hit points equal to twice the spell's level, or three times its level if the spell belongs to the School of Necromancy. You don't gain this benefit for killing constructs or undead.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 2, vous obtenez la capacité de récolter l'énergie vitale des créatures tuées avec vos sorts. Une fois par tour, lorsque vous tuez une ou plusieurs créatures avec un sort de niveau 1 ou supérieur, vous récupérez un nombre de points de vie égal à deux fois le niveau du sort, ou à trois fois son niveau s'il appartient à l'École de Nécromancie. Vous ne bénéficiez pas de cet avantage en tuant des créatures artificielles ou des morts-vivants.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.UNDEAD_THRALLS,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Undead Thralls",
          nameFr: "Serviteurs morts-vivants",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "When you cast Animate Dead, you can target one additional corpse or pile of bones, creating another zombie or skeleton, as appropriate. Whenever you create an undead using a necromancy spell, the creature's hit point maximum is increased by an amount equal to your wizard level and your proficiency bonus.",
          shortDescriptionFr:
            "Lorsque vous lancez Animer les morts, vous pouvez cibler un cadavre ou un tas d'ossements supplémentaire, créant ainsi un autre zombie ou squelette, selon le cas. Chaque fois que vous créez un mort-vivant à l'aide d'un sort de nécromancie, cela augmente son maximum de points de vie d'un montant égal à votre niveau de magicien et à votre bonus de maîtrise.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 6th level, you add the Animate Dead spell to your spellbook if it is not there already. When you cast Animate Dead, you can target one additional corpse or pile of bones, creating another zombie or skeleton, as appropriate.",
              "Whenever you create an undead using a necromancy spell, it has additional benefits:",
              createUnorderedListDescription([
                "The creature's hit point maximum is increased by an amount equal to your wizard level.",
                "The creature adds your proficiency bonus to its weapon damage rolls.",
              ]),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 6, vous ajoutez le sort Animer les morts à votre grimoire s'il n'y est pas déjà. Lorsque vous lancez Animer les morts, vous pouvez cibler un cadavre ou un tas d'ossements supplémentaire, créant ainsi un autre zombie ou squelette, selon le cas.",
              "Chaque fois que vous créez un mort-vivant à l'aide d'un sort de nécromancie, cela présente des avantages supplémentaires :",
              createUnorderedListDescription([
                "Le maximum de points de vie de la créature est augmenté d'un montant égal à votre niveau de magicien.",
                "La créature ajoute votre bonus de maîtrise à ses jets de dégâts d'arme.",
              ]),
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.INURED_TO_UNDEAD,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 10th level, you have resistance to necrotic damage, and your hit point maximum can't be reduced. You have spent so much time dealing with undead and the forces that animate them that you have become inured to some of their worst effects.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous bénéficiez d'une résistance aux dégâts nécrotiques et votre maximum de points de vie ne peut être réduit. Vous avez passé tellement de temps à affronter les morts-vivants et les forces qui les animent que vous êtes devenu insensible à certains de leurs pires effets.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.COMMAND_UNDEAD,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Command Undead",
          nameFr: "Commander les morts-vivants",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "You can use magic to bring undead under your control, even those created by other wizards. As an action, you can choose one undead that you can see within 60 feet of you. That creature must make a Charisma saving throw against your wizard spell save DC. If it succeeds, you can't use this feature on it again. If it fails, it becomes friendly to you and obeys your commands until you use this feature again.",
          shortDescriptionFr:
            "Vous pouvez utiliser la magie pour contrôler les morts-vivants, même ceux créés par d'autres magiciens. Comme action, vous pouvez choisir un mort-vivant visible à 60 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Charisme contre le DC de sauvegarde de vos sorts de magicien. En cas de réussite, vous ne pouvez plus utiliser cette capacité sur elle. En cas d'échec, elle devient amicale et obéit à vos ordres jusqu'à ce que vous utilisiez à nouveau cette capacité.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 14th level, you can use magic to bring undead under your control, even those created by other wizards. As an action, you can choose one undead that you can see within 60 feet of you. That creature must make a Charisma saving throw against your wizard spell save DC. If it succeeds, you can't use this feature on it again. If it fails, it becomes friendly to you and obeys your commands until you use this feature again.",
              "Intelligent undead are harder to control in this way. If the target has an Intelligence of 8 or higher, it has advantage on the saving throw. If it fails the saving throw and has an Intelligence of 12 or higher, it can repeat the saving throw at the end of every hour until it succeeds and breaks free.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, vous pouvez utiliser la magie pour contrôler les morts-vivants, même ceux créés par d'autres magiciens. Comme action, vous pouvez choisir un mort-vivant visible à 60 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Charisme contre le DC de sauvegarde de vos sorts de magicien. En cas de réussite, vous ne pouvez plus utiliser cette capacité sur elle. En cas d'échec, elle devient amicale et obéit à vos ordres jusqu'à ce que vous utilisiez à nouveau cette capacité.",
              "Les morts-vivants intelligents sont plus difficiles à contrôler de cette manière. Si la cible possède une Intelligence de 8 ou plus, elle bénéficie d'un avantage au jet de sauvegarde. Si elle rate son jet de sauvegarde et possède une Intelligence de 12 ou plus, elle peut refaire le jet de sauvegarde à la fin de chaque heure jusqu'à ce qu'elle réussisse et se libère.",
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
          "The School of Necromancy explores the cosmic forces of life, death, and undeath. As you focus your studies in this tradition, you learn to manipulate the energy that animates all living things. As you progress, you learn to sap the life force from a creature as your magic destroys its body, transforming that vital energy into magical power you can manipulate.",
          "Most people see necromancers as menacing, or even villainous, due to the close association with death. Not all necromancers are evil, but the forces they manipulate are considered taboo by many societies.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'École de Nécromancie explore les forces cosmiques de la vie, de la mort et de la non-mort. En vous concentrant sur cette tradition, vous apprendrez à manipuler l'énergie qui anime tous les êtres vivants. À mesure que vous progresserez, vous apprendrez à saper la force vitale d'une créature tandis que votre magie détruit son corps, transformant cette énergie vitale en pouvoir magique que vous pouvez manipuler.",
          "La plupart des gens perçoivent les nécromanciens comme menaçants, voire malveillants, en raison de leur étroite association avec la mort. Tous les nécromanciens ne sont pas mauvais, mais les forces qu'ils manipulent sont considérées comme taboues par de nombreuses sociétés.",
        ],
      },
    ],
  },
};
