import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import {
  createDescriptionTable,
  createUnorderedListDescription,
} from "~dtos/utils/descriptionsUtils";

export const OATH_OF_DEVOTION: SubClass = {
  name: SubClassName.OATH_OF_DEVOTION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      level: 3,
      action: "learn",
      spells: [SpellName.PROTECTION_FROM_EVIL_AND_GOOD, SpellName.SANCTUARY],
    },
    {
      level: 5,
      action: "learn",
      spells: [SpellName.LESSER_RESTORATION, SpellName.ZONE_OF_THRUTH],
    },
    {
      level: 9,
      action: "learn",
      spells: [SpellName.BEACON_OF_HOPE, SpellName.DISPEL_MAGIC],
    },
    {
      level: 13,
      action: "learn",
      spells: [SpellName.FREEDOM_OF_MOVEMENT, SpellName.GUARDIAN_OF_FAITH],
    },
    {
      level: 17,
      action: "learn",
      spells: [SpellName.COMMUNE, SpellName.FLAME_STRIKE],
    },
  ],
  features: [
    {
      name: ClassFeatureName.CHANNEL_DIVINITY,
      levels: [3],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Channel Divinity: Sacred Weapon",
          nameFr: "Canalisation d'énergie divine : Arme sacrée",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can imbue one weapon that you are holding with positive energy, using your Channel Divinity. For 1 minute, you add your Charisma modifier to attack rolls made with that weapon (with a minimum bonus of +1). The weapon also emits bright light in a 20-foot radius and dim light 20 feet beyond that. If the weapon is not already magical, it becomes magical for the duration.",
          shortDescriptionFr:
            "Comme action, vous pouvez imprégner d'énergie positive une arme que vous tenez grâce à votre Canalisation divine. Pendant 1 minute, vous ajoutez votre modificateur de Charisme aux jets d'attaque effectués avec cette arme (avec un bonus minimum de +1). L'arme émet également une lumière vive dans un rayon de 20 pieds et une faible lumière au-delà. Si l'arme n'est pas déjà magique, elle le devient pour la durée de l'effet.",
          isGranted: true,
          sharedResourceId: SharedResourceId.PALADIN_CHANNEL_DIVINITY,
        },
        {
          kind: "action",
          nameEn: "Channel Divinity: Turn the Unholy",
          nameFr: "Canalisation d'énergie divine : Repousser les impies",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you present your holy symbol and speak a prayer censuring fiends and undead, using your Channel Divinity. Each fiend or undead that can see or hear you within 30 feet of you must make a Wisdom saving throw. If the creature fails its saving throw, it is turned for 1 minute or until it takes damage.",
          shortDescriptionFr:
            "Vous pouvez dépenser une action pour utiliser l'aptitude Canalisation d'énergie divine et, en brandissant votre symbole sacré, prononcer une prière contre les fiélons et les morts-vivants. Dans un rayon de 30 pieds, chaque fiélon et mort-vivant qui peut vous voir ou vous entendre doit faire un jet de sauvegarde de Sagesse. Si une créature échoue à son jet de sauvegarde, elle est sous l'effet du renvoi pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts",
          isGranted: true,
          range: 30,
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
                "<strong>Sacred Weapon.</strong> As an action, you can imbue one weapon that you are holding with positive energy, using your Channel Divinity. For 1 minute, you add your Charisma modifier to attack rolls made with that weapon (with a minimum bonus of +1). The weapon also emits bright light in a 20-foot radius and dim light 20 feet beyond that. If the weapon is not already magical, it becomes magical for the duration.<br>You can end this effect on your turn as part of any other action. If you are no longer holding or carrying this weapon, or if you fall unconscious, this effect ends.",
                "<strong>Turn the Unholy.</strong> As an action, you present your holy symbol and speak a prayer censuring fiends and undead, using your Channel Divinity. Each fiend or undead that can see or hear you within 30 feet of you must make a Wisdom saving throw. If the creature fails its saving throw, it is turned for 1 minute or until it takes damage.",
              ]),
              "A turned creature must spend its turns trying to move as far away from you as it can, and it can't willingly move to a space within 30 feet of you. It also can't take reactions. For its action, it can use only the Dash action or try to escape from an effect that prevents it from moving. If there's nowhere to move, the creature can use the Dodge action.",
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
                "<strong>Arme Sacrée.</strong> Comme action, vous pouvez imprégner d'énergie positive une arme que vous tenez grâce à votre Canalisation divine. Pendant 1 minute, vous ajoutez votre modificateur de Charisme aux jets d'attaque effectués avec cette arme (avec un bonus minimum de +1). L'arme émet également une lumière vive dans un rayon de 20 pieds et une faible lumière au-delà. Si l'arme n'est pas déjà magique, elle le devient pour la durée de l'effet.<br>Vous pouvez mettre fin à cet effet pendant votre tour, par le biais d'une autre action. Si vous ne tenez plus ou ne portez plus cette arme, ou si vous perdez connaissance, cet effet prend fin.",
                "<strong>Repousser les Impies.</strong> Vous pouvez dépenser une action pour utiliser l'aptitude Canalisation d'énergie divine et, en brandissant votre symbole sacré, prononcer une prière contre les fiélons et les morts-vivants. Dans un rayon de 30 pieds, chaque fiélon et mort-vivant qui peut vous voir ou vous entendre doit faire un jet de sauvegarde de Sagesse. Si une créature échoue à son jet de sauvegarde, elle est sous l'effet du renvoi pendant 1 minute ou jusqu'à ce qu'elle subisse des dégâts.",
              ]),
              "Une créature retournée doit passer ses tours à essayer de s'éloigner le plus possible de vous, et elle ne peut pas se déplacer volontairement vers une case à moins de 30 pieds de vous. Elle ne peut pas non plus effectuer de réactions. Pour son action, elle ne peut utiliser que l'action Flèche ou tenter d'échapper à un effet qui l'empêche de se déplacer. Si elle n'a nulle part où aller, la créature peut utiliser l'action Esquive.",
              "Si sa véritable forme est dissimulée par une illusion, une métamorphose ou un autre effet, cette forme est révélée pendant la rotation.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.AURA_OF_DEVOTION,
      levels: [7],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 7th level, you and friendly creatures within 10 feet of you can't be charmed while you are conscious.",
              "At 18th level, the range of this aura increases to 30 feet.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, vous et les créatures alliées à moins de 10 pieds de vous ne pouvez pas être charmés lorsque vous êtes conscient.",
              "Au niveau 18, la portée de cette aura augmente à 30 pieds.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.PURITY_OF_SPIRIT,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 15th level, you are always under the effects of a Protection from Evil and Good spell.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, vous êtes toujours sous l'effet d'un sort de Protection contre le mal et le bien.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.HOLY_NIMBUS,
      levels: [20],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Holy Nimbus",
          nameFr: "Halo sacré",
          actionTime: TimeUnit.ACTION,
          shortDescriptionEn:
            "As an action, you can emanate an aura of sunlight. For 1 minute, bright light shines from you in a 30-foot radius, and dim light shines 30 feet beyond that. Whenever an enemy creature starts its turn in the bright light, the creature takes 10 radiant damage.",
          shortDescriptionFr:
            "Comme action, vous pouvez émettre une aura de soleil. Pendant 1 minute, une lumière vive rayonne de vous dans un rayon de 30 pieds, et une faible lumière brille à 30 pieds au-delà. À chaque fois qu'une créature ennemie commence son tour dans la lumière vive, la créature subit 10 dégâts radiants.",
          isGranted: true,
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
              "At 20th level, as an action, you can emanate an aura of sunlight. For 1 minute, bright light shines from you in a 30-foot radius, and dim light shines 30 feet beyond that.",
              "Whenever an enemy creature starts its turn in the bright light, the creature takes 10 radiant damage.",
              "In addition, for the duration, you have advantage on saving throws against spells cast by fiends or undead.",
              "Once you use this feature, you can't use it again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 20, comme action, vous pouvez émettre une aura de soleil. Pendant 1 minute, une lumière vive rayonne de vous dans un rayon de 30 pieds, et une faible lumière brille à 30 pieds au-delà.",
              "À chaque fois qu'une créature ennemie commence son tour dans la lumière vive, la créature subit 10 dégâts radiants.",
              "De plus, pendant toute la durée, vous bénéficiez d'un avantage sur les jets de sauvegarde contre les sorts lancés par les démons ou les morts-vivants.",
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
          "The Oath of Devotion binds a paladin to the loftiest ideals of justice, virtue, and order. Sometimes called cavaliers, white knights, or holy warriors, these paladins meet the ideal of the knight in shining armor, acting with honor in pursuit of justice and the greater good. They hold themselves to the highest standards of conduct, and some, for better or worse, hold the rest of the world to the same standards. Many who swear this oath are devoted to gods of law and good and use their gods' tenets as the measure of their devotion. They hold angels – the perfect servants of good – as their ideals, and incorporate images of angelic wings into their helmets or coats of arms.",
        ],
      },
      {
        title: "Tenets of Devotion",
        content: [
          "Though the exact words and strictures of the Oath of Devotion vary, paladins of this oath share these tenets.",
          "<strong>Honesty.</strong> Don't lie or cheat. Let your word be your promise.",
          "<strong>Courage.</strong> Never fear to act, though caution is wise.",
          "<strong>Compassion.</strong> Aid others, protect the weak, and punish those who threaten them. Show mercy to your foes, but temper it with wisdom.",
          "<strong>Honor.</strong> Treat others with fairness, and let your honorable deeds be an example to them. Do as much good as possible while causing the least amount of harm.",
          "<strong>Duty.</strong> Be responsible for your actions and their consequences, protect those entrusted to your care, and obey those who have just authority over you.",
        ],
      },
      {
        title: "Oath Spells",
        content: [
          "You gain oath spells at the paladin levels listed.",
          createDescriptionTable(
            ["Paladin Level", "Spells"],
            [
              ["3rd", "Protection from Evil and Good, Sanctuary"],
              ["5th", "Lesser Restoration, Zone of Truth"],
              ["9th", "Beacon of Hope, Dispel Magic"],
              ["13th", "Freedom of Movement, Guardian of Faith"],
              ["17th", "Commune, Flame Strike"],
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
          "Le Serment de Dévotion lie un paladin aux plus nobles idéaux de justice, de vertu et d'ordre. Parfois appelés cavaliers, chevaliers blancs ou guerriers saints, ces paladins incarnent l'idéal du chevalier en armure brillante, agissant avec honneur au service de la justice et du bien commun. Ils se conforment aux normes de conduite les plus élevées, et certains, pour le meilleur ou pour le pire, imposent les mêmes normes au reste du monde. Nombre de ceux qui prêtent ce serment sont dévoués aux dieux de la loi et du bien et utilisent les préceptes de leurs dieux comme mesure de leur dévotion. Ils considèrent les anges – parfaits serviteurs du bien – comme leurs idéaux et intègrent des images d'ailes angéliques à leurs casques ou à leurs armoiries.",
        ],
      },
      {
        title: "Préceptes de Dévotion",
        content: [
          "Bien que les mots exacts et les restrictions du serment de dévotion varient, les paladins de ce serment partagent ces principes.",
          "<strong>Honnêteté.</strong> Ne mentez pas et ne trichez pas. Que votre parole soit votre promesse.",
          "<strong>Courage.</strong> N'ayez jamais peur d'agir, même si la prudence est de mise.",
          "<strong>Compassion.</strong> Aidez les autres, protégez les faibles et punissez ceux qui les menacent. Faites preuve de miséricorde envers vos ennemis, mais tempérez-la par la sagesse.",
          "<strong>Honneur.</strong> Traitez les autres avec équité et que vos actes honorables soient un exemple pour eux. Faites le plus de bien possible en causant le moins de tort possible.",
          "<strong>Devoir.</strong> Soyez responsable de vos actes et de leurs conséquences, protégez ceux qui vous sont confiés et obéissez à ceux qui ont autorité sur vous.",
        ],
      },
      {
        title: "Sorts de serment",
        content: [
          "Vous obtenez des sorts de serment aux niveaux de paladin indiqués.",
          createDescriptionTable(
            ["Niveau de Paladin", "Sorts"],
            [
              ["3", "Protection contre le mal et le bien, Sanctuaire"],
              ["5", "Restauration inférieure, Zone de vérité"],
              ["9", "Lueur d'espoir, Dissipation de la magie"],
              ["13", "Liberté de mouvement, Guardien de la foi"],
              ["17", "Communion, Colonne de flamme"],
            ],
          ),
        ],
      },
    ],
  },
};
