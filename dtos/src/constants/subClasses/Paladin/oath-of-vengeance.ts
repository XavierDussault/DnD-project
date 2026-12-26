import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SpeedType } from "~dtos/enums/speed-type";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";

export const OATH_OF_VENGEANCE: SubClass = {
  name: SubClassName.OATH_OF_VENGEANCE,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.BANE, SpellName.HUNTERS_MARK],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.HOLD_PERSON, SpellName.MISTY_STEP],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.HASTE, SpellName.PROTECTION_FROM_ENERGY],
    },
    {
      level: 13,
      action: "learn",
      spells: [SpellName.BANISHMENT, SpellName.DIMENSION_DOOR],
    },
    {
      level: 17,
      action: "learn",
      spells: [SpellName.HOLD_MONSTER, SpellName.SCRYING],
    },
  ],
  features: [
    {
      name: ClassFeatureName.CHANNEL_DIVINITY,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Abjure Enemy",
          nameFr: "Canalisation de Divinité : Conspuer l'ennemi",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you present your holy symbol and speak a prayer of denunciation, using your Channel Divinity. Choose one creature within 60 feet of you that you can see. That creature must make a Wisdom saving throw, unless it is immune to being frightened. Fiends and undead have disadvantage on this saving throw.",
          shortDescriptionFr:
            "Comme action, vous présentez votre symbole sacré et récitez une prière de dénonciation à l'aide de votre Canalisation de Divinité. Choisissez une créature visible à 60 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Sagesse, sauf si elle est immunisée contre la peur. Les démons et les morts-vivants subissent un désavantage sur ce jet de sauvegarde.",
          isGranted: true,
          range: 60,
          sharedResourceId: SharedResourceId.PALADIN_CHANNEL_DIVINITY,
        },
        {
          kind: "action",
          nameEn: "Channel Divinity: Vow of Enmity",
          nameFr: "Canalisation de Divinité : Vœu d'inimitié",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "As a bonus action, you can utter a vow of enmity against a creature you can see within 10 feet of you, using your Channel Divinity. You gain advantage on attack rolls against the creature for 1 minute or until it drops to 0 hit points or falls unconscious.",
          shortDescriptionFr:
            "Comme action bonus, vous pouvez prononcer un vœu d'inimitié contre une créature visible à moins de 10 pieds de vous, en utilisant votre Canalisation de Divinité. Vous bénéficiez d'un avantage sur vos jets d'attaque contre la créature pendant 1 minute ou jusqu'à ce qu'elle tombe à 0 point de vie ou perde connaissance.",
          isGranted: true,
          range: 10,
          sharedResourceId: SharedResourceId.PALADIN_CHANNEL_DIVINITY,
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
              "When you take this oath at 3rd level, you gain the following two Channel Divinity options.",
              createUnorderedListDescription([
                "<strong>Abjure Enemy.</strong> As an action, you present your holy symbol and speak a prayer of denunciation, using your Channel Divinity. Choose one creature within 60 feet of you that you can see. That creature must make a Wisdom saving throw, unless it is immune to being frightened. Fiends and undead have disadvantage on this saving throw.<br>On a failed save, the creature is frightened for 1 minute or until it takes any damage. While frightened, the creature's speed is 0, and it can't benefit from any bonus to its speed.<br>On a successful save, the creature's speed is halved for 1 minute or until the creature takes any damage.",
                "<strong>Vow of Enmity.</strong> As a bonus action, you can utter a vow of enmity against a creature you can see within 10 feet of you, using your Channel Divinity. You gain advantage on attack rolls against the creature for 1 minute or until it drops to 0 hit points or falls unconscious.",
              ]),
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Lorsque vous prêtez ce serment au niveau 3, vous obtenez les deux options de Canalisation d'énergie divine suivantes.",
              createUnorderedListDescription([
                "<strong>Conspuer l'ennemi.</strong> Comme action, vous présentez votre symbole sacré et récitez une prière de dénonciation à l'aide de votre Canalisation de Divinité. Choisissez une créature visible à 60 pieds ou moins de vous. Cette créature doit effectuer un jet de sauvegarde de Sagesse, sauf si elle est immunisée contre la peur. Les démons et les morts-vivants subissent un désavantage sur ce jet de sauvegarde.<br>En cas d'échec, la créature est effrayée pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts. Tant qu'elle est effrayée, sa vitesse est nulle et elle ne peut bénéficier d'aucun bonus de vitesse.<br>En cas de réussite, sa vitesse est divisée par deux pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.s",
                "<strong>Jurer inimitié.</strong> Comme action bonus, vous pouvez prononcer un vœu d'inimitié contre une créature visible à moins de 10 pieds de vous, en utilisant votre Canalisation de Divinité. Vous bénéficiez d'un avantage sur vos jets d'attaque contre la créature pendant 1 minute ou jusqu'à ce qu'elle tombe à 0 point de vie ou perde connaissance.",
              ]),
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.RELENTLESS_AVENGER,
      levels: [7],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "By 7th level, your supernatural focus helps you close off a foe's retreat. When you hit a creature with an opportunity attack, you can move up to half your speed immediately after the attack and as part of the same reaction. This movement doesn't provoke opportunity attacks.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 7, votre concentration surnaturelle vous aide à bloquer la retraite de l'ennemi. Lorsque vous touchez une créature avec une attaque d'opportunité, vous pouvez vous déplacer jusqu'à la moitié de votre vitesse immédiatement après l'attaque et dans le cadre de la même réaction. Ce mouvement ne provoque pas d'attaques d'opportunité.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SOUL_OF_VENGEANCE,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 15th level, the authority with which you speak your Vow of Enmity gives you greater power over your foe. When a creature under the effect of your Vow of Enmity makes an attack, you can use your reaction to make a melee weapon attack against that creature if it is within range.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, l'autorité avec laquelle vous prononcez votre Vœu d'Inimitié vous confère un pouvoir accru sur votre ennemi. Lorsqu'une créature sous l'effet de votre Jurer inimitié effectue une attaque, vous pouvez utiliser votre réaction pour effectuer une attaque au corps à corps contre cette créature si elle est à portée.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.AVENGING_ANGEL,
      levels: [20],
      mirrorWalkSpeed: SpeedType.FLYING,
      uses: {
        amount: 1,
        recharge: SlotRecharge.LONG_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 20th level, you can assume the form of an angelic avenger. Using your action, you undergo a transformation. For 1 hour, you gain the following benefits:",
              createUnorderedListDescription([
                "Wings sprout from your back and grant you a flying speed of 60 feet.",
                "You emanate an aura of menace in a 30-foot radius. The first time any enemy creature enters the aura or starts its turn there during a battle, the creature must succeed on a Wisdom saving throw or become frightened of you for 1 minute or until it takes any damage. Attack rolls against the frightened creature have advantage.",
              ]),
              "Once you use this feature, you can't use it again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, vous pouvez prendre la forme d'un vengeur angélique. Par votre action, vous subissez une transformation. Pendant 1 heure, vous bénéficiez des avantages suivants :",
              createUnorderedListDescription([
                "Des ailes poussent dans votre dos et vous confèrent une vitesse de vol de 60 pieds.",
                "Vous émettez une aura de menace dans un rayon de 30 pieds. La première fois qu'une créature ennemie pénètre dans l'aura ou y commence son tour au cours d'un combat, elle doit réussir un jet de sauvegarde de Sagesse pour ne pas avoir peur de vous pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts. Les jets d'attaque contre la créature effrayée ont l'avantage.",
              ]),
              "Une fois que vous avez utilisé cette aptitude, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un long repos.",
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
          "The Oath of Vengeance is a solemn commitment to punish those who have committed a grievous sin. When evil forces slaughter helpless villagers, when an entire people turns against the will of the gods, when a thieves' guild grows too violent and powerful, when a dragon rampages through the countryside – at times like these, paladins arise and swear an Oath of Vengeance to set right that which has gone wrong. To these paladins – sometimes called avengers or dark knights – their own purity is not as important as delivering justice.",
        ],
      },
      {
        title: "Tenets of Vengeance",
        content: [
          "The tenets of the Oath of Vengeance vary by paladin, but all the tenets revolve around punishing wrongdoers by any means necessary. Paladins who uphold these tenets are willing to sacrifice even their own righteousness to mete out justice upon those who do evil, so the paladins are often neutral or lawful neutral in alignment. The core principles of the tenets are brutally simple.",
          "<strong>Fight the Greater Evil.</strong> Faced with a choice of fighting my sworn foes or combating a lesser evil, I choose the greater evil.",
          "<strong>No Mercy for the Wicked.</strong> Ordinary foes might win my mercy, but my sworn enemies do not.",
          "<strong>By Any Means Necessary.</strong> My qualms can't get in the way of exterminating my foes.",
          "<strong>Restitution.</strong> If my foes wreak ruin on the world, it is because I failed to stop them. I must help those harmed by their misdeeds.",
        ],
      },
      {
        title: "Oath Spells",
        content: [
          "You gain oath spells at the paladin levels listed.",
          createDescriptionTable(
            ["Paladin Level", "Spells"],
            [
              ["3rd", "Bane, Hunter's Mark"],
              ["5th", "Hold Person, Misty Step"],
              ["9th", "Haste, Protection from Energy"],
              ["13th", "Banishment, Dimension Door"],
              ["17th", "Hold Monster, Scrying"],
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
          "Le Serment de Vengeance est un engagement solennel à punir ceux qui ont commis un péché grave. Lorsque des forces maléfiques massacrent des villageois sans défense, lorsqu'un peuple entier se retourne contre la volonté des dieux, lorsqu'une guilde de voleurs devient trop violente et puissante, lorsqu'un dragon ravage la campagne, dans des moments comme ceux-ci, des paladins se lèvent et prêtent le Serment de Vengeance pour réparer les torts causés. Pour ces paladins – parfois appelés vengeurs ou chevaliers noirs –, leur pureté importe moins que la justice.",
        ],
      },
      {
        title: "Préceptes de Vengeance",
        content: [
          "Les principes du Serment de Vengeance varient selon le paladin, mais tous reposent sur la nécessité de punir les malfaiteurs par tous les moyens. Les paladins qui les défendent sont prêts à sacrifier jusqu'à leur propre vertu pour rendre justice à ceux qui font le mal ; ils sont donc souvent d'alignement neutre ou loyal neutre. Les principes fondamentaux de ces principes sont d'une simplicité brutale.",
          "<strong>Combattre le Mal suprême.</strong> Face au choix entre combattre mes ennemis jurés ou un mal moindre, je choisis le Mal suprême.",
          "<strong>Aucune pitié pour les méchants.</strong> Mes ennemis ordinaires pourraient gagner ma pitié, mais pas mes ennemis jurés.",
          "<strong>Par tous les moyens nécessaires.</strong> Mes scrupules ne doivent pas m'empêcher d'exterminer mes ennemis.",
          "<strong>Restitution.</strong> Si mes ennemis sèment la ruine dans le monde, c'est parce que je n'ai pas su les arrêter. Je dois aider ceux qui ont été blessés par leurs méfaits.",
        ],
      },
      {
        title: "Sorts de serment",
        content: [
          "Vous obtenez des sorts de serment aux niveaux de paladin indiqués.",
          createDescriptionTable(
            ["Niveau de Paladin", "Sorts"],
            [
              ["3", "Fléau, Marque du chasseur"],
              ["5", "Immobiliser un humanoïde, Pas brumeux"],
              ["9", "Hâte, Protection contre l'énergie"],
              ["13", "Bannissement, Porte dimensionnelle"],
              ["17", "Immobiliser un monstre, Scrutation"],
            ],
          ),
        ],
      },
    ],
  },
};
