import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { SlotRecharge } from "~dtos/enums/slot-recharge";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";
import { createDescriptionTable } from "~dtos/utils/descriptionsUtils";

export const THE_FIEND: SubClass = {
  name: SubClassName.THE_FIEND,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  spellsUpgrades: [
    {
      action: "expend",
      level: 0,
      spells: [
        SpellName.BURNING_HANDS,
        SpellName.COMMAND,
        SpellName.BLIDNESS_DEAFNESS,
        SpellName.SCORCHING_RAY,
        SpellName.FIREBALL,
        SpellName.STINKING_CLOUD,
        SpellName.FIRE_SHIELD,
        SpellName.WALL_OF_FIRE,
        SpellName.FLAME_STRIKE,
        SpellName.HALLOW,
      ],
    },
  ],
  features: [
    {
      name: SubClassFeatureName.DARK_ONES_BLESSING,
      levels: [1],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 1st level, when you reduce a hostile creature to 0 hit points, you gain temporary hit points equal to your Charisma modifier + your warlock level (minimum of 1).",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 1, lorsque vous réduisez une créature hostile à 0 point de vie, vous gagnez des points de vie temporaires égaux à votre modificateur de Charisme + votre niveau de démoniste (minimum de 1).",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DARK_ONES_OWN_LUCK,
      levels: [6],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Dark One's Own Luck",
          nameFr: "Chance du ténébreux",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can call on your patron to alter fate in your favor. When you make an ability check or a saving throw, you can use this feature to add a d10 to your roll. You can do so after seeing the initial roll but before any of the roll's effects occur.",
          shortDescriptionFr:
            "Vous pouvez invoquer votre protecteur pour influencer votre destin en votre faveur. Lors d'un test de caractéristique ou d'un jet de sauvegarde, vous pouvez utiliser cette capacité pour ajouter un d10 à votre jet. Vous pouvez le faire après avoir vu le jet initial, mais avant que ses effets ne se produisent.",
          isGranted: true,
        },
      ],
      uses: {
        amount: 1,
        recharge: SlotRecharge.SHORT_REST,
        rechargeAmount: "all",
      },
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 6th level, you can call on your patron to alter fate in your favor. When you make an ability check or a saving throw, you can use this feature to add a d10 to your roll. You can do so after seeing the initial roll but before any of the roll's effects occur.",
              "Once you use this feature, you can't use it again until you finish a short or long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 6, vous pouvez invoquer votre protecteur pour influencer votre destin en votre faveur. Lors d'un test de caractéristique ou d'un jet de sauvegarde, vous pouvez utiliser cette capacité pour ajouter un d10 à votre jet. Vous pouvez le faire après avoir vu le jet initial, mais avant que ses effets ne se produisent.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un court ou long repos.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.FIENDISH_RESILIENCE,
      levels: [10],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 10th level, you can choose one damage type when you finish a short or long rest. You gain resistance to that damage type until you choose a different one with this feature. Damage from magical weapons or silver weapons ignores this resistance.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 10, vous pouvez choisir un type de dégâts à la fin d'un court ou long repos. Vous gagnez une résistance à ce type de dégâts jusqu'à ce que vous en choisissiez un autre avec cette capacité. Les dégâts des armes magiques ou d'argent ignorent cette résistance.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.HURL_THROUGH_HELL,
      levels: [14],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Hurl Through Hell",
          nameFr: "Traversée des enfers",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "You can use this feature to instantly transport a creature you hit with an attack through the lower planes. The creature disappears and hurtles through a nightmare landscape. At the end of your next turn, the target returns to the space it previously occupied, or the nearest unoccupied space. If the target is not a fiend, it takes 10d10 psychic damage as it reels from its horrific experience.",
          shortDescriptionFr:
            "Vous pouvez utiliser cette capacité pour transporter instantanément une créature que vous touchez avec une attaque à travers les plans inférieurs. La créature disparaît et fonce à travers un paysage cauchemardesque. À la fin de votre prochain tour, la cible retourne à l'emplacement qu'elle occupait précédemment, ou à l'emplacement libre le plus proche. Si la cible n'est pas un démon, elle subit 10d10 dégâts psychiques tandis qu'elle se remet de son horrible expérience.",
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
              "Starting at 14th level, when you hit a creature with an attack, you can use this feature to instantly transport the target through the lower planes. The creature disappears and hurtles through a nightmare landscape.",
              "At the end of your next turn, the target returns to the space it previously occupied, or the nearest unoccupied space. If the target is not a fiend, it takes 10d10 psychic damage as it reels from its horrific experience.",
              "Once you use this feature, you can't use it again until you finish a long rest.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 14, lorsque vous touchez une créature avec une attaque, vous pouvez utiliser cette capacité pour transporter instantanément la cible à travers les plans inférieurs. La créature disparaît et fonce à travers un paysage cauchemardesque.",
              "À la fin de votre prochain tour, la cible retourne à l'emplacement qu'elle occupait précédemment, ou à l'emplacement libre le plus proche. Si la cible n'est pas un démon, elle subit 10d10 dégâts psychiques tandis qu'elle se remet de son horrible expérience.",
              "Une fois que vous avez utilisé cette fonctionnalité, vous ne pouvez plus l'utiliser tant que vous n'avez pas terminé un long repos.",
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
          "You have made a pact with a fiend from the lower planes of existence, a being whose aims are evil, even if you strive against those aims. Such beings desire the corruption or destruction of all things, ultimately including you. Fiends powerful enough to forge a pact include demon lords such as Demogorgon, Orcus, Fraz'Urb-luu, and Baphomet; archdevils such as Asmodeus, Dispater, Mephistopheles, and Belial; pit fiends and balors that are especially mighty; and ultroloths and other lords of the yugoloths.",
        ],
      },
      {
        title: "Expanded Spell List",
        content: [
          "The Fiend lets you choose from an expanded list of spells when you learn a warlock spell. The following spells are added to the warlock spell list for you.",
          createDescriptionTable(
            ["Spell Level", "Spells"],
            [
              ["1st", "Burning Hands, Command"],
              ["2nd", "Blindness/Deafness, Scorching Ray"],
              ["3rd", "Fireball, Stinking Cloud"],
              ["4rd", "Fire Shield, Wall of Fire"],
              ["5rd", "Flame Strike, Hallow"],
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
          "Vous avez conclu un pacte avec un démon des plans inférieurs, un être aux visées maléfiques, même si vous luttez contre elles. Ces êtres désirent la corruption ou la destruction de toute chose, y compris vous-même. Parmi les démons suffisamment puissants pour conclure un pacte, on trouve des seigneurs démons tels que Démogorgon, Orcus, Fraz'Urb-luu et Baphomet ; des archidiables comme Asmodée, Dispater, Méphistophélès et Bélial ; des damnés des fosses et des balors particulièrement puissants ; ainsi que des ultroloths et autres seigneurs des yugoloths.",
        ],
      },
      {
        title: "Liste de sorts étendue",
        content: [
          "Le Fiélon vous permet de choisir parmi une liste étendue de sorts lorsque vous apprenez un sort de démoniste. Les sorts suivants sont ajoutés automatiquement à la liste de sorts de démoniste.",
          createDescriptionTable(
            ["Spell Level", "Spells"],
            [
              ["1", "Mains brûlantes , Commande"],
              ["2", "Cécité/Surdité, Rayon ardent"],
              ["3", "Boule de feu , Nuage puant"],
              ["4", "Bouclier de feu, Mur de feu"],
              ["5", "Colonne de flamme, Sanctification"],
            ],
          ),
        ],
      },
    ],
  },
};
