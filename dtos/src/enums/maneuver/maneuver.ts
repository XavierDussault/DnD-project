import { ActionGrant } from "~dtos/types/action-grant";
import DescriptionText from "~dtos/utils/DescriptionText";
import { TimeUnit } from "../time-unit";
import { ManeuverName } from "./maneuver-name";

export interface Maneuver extends DescriptionText {
  name: ManeuverName;
  actionGrants?: ActionGrant[];
}

export const AMBUSH: Maneuver = {
  name: ManeuverName.AMBUSH,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Ambush",
      nameFr: "Embuscade",
      shortDescriptionEn:
        "When you make a Dexterity (Stealth) check or an initiative roll, you can expend one superiority die and add the die to the roll, provided you aren't incapacitated.",
      shortDescriptionFr:
        "Lorsque vous effectuez un test de Dextérité (Discrétion) ou un jet d'initiative, vous pouvez dépenser un dé de supériorité et ajouter le dé au jet, à condition que vous ne soyez pas neutralisé.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you make a Dexterity (Stealth) check or an initiative roll, you can expend one superiority die and add the die to the roll, provided you aren't incapacitated.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous effectuez un test de Dextérité (Discrétion) ou un jet d'initiative, vous pouvez dépenser un dé de supériorité et ajouter le dé au jet, à condition que vous ne soyez pas neutralisé.",
        ],
      },
    ],
  },
};

export const BAIT_AND_SWITCH: Maneuver = {
  name: ManeuverName.BAIT_AND_SWITCH,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Bait and Switch",
      nameFr: "Chassé-croisé",
      shortDescriptionEn:
        "When you're within 5 feet of a creature on your turn, you can expend one superiority die and switch places with that creature, provided you spend at least 5 feet of movement and the creature is willing and isn't incapacitated. This movement doesn't provoke opportunity attacks. Roll the superiority die. Until the start of your next turn, you or the other creature (your choice) gains a bonus to AC equal to the number rolled.",
      shortDescriptionFr:
        "Lorsque vous êtes à moins de 5 pieds d'une créature lors de votre tour, vous pouvez dépenser un dé de supériorité et échanger votre place avec cette créature, à condition de vous déplacer d'au moins 5 pieds et que la créature soit consentante et non neutralisée. Ce mouvement ne provoque pas d'attaques d'opportunité. Lancez le dé de supériorité. Jusqu'au début de votre prochain tour, vous ou l'autre créature (à votre choix) bénéficiez d'un bonus à la CA égal au résultat obtenu.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you're within 5 feet of a creature on your turn, you can expend one superiority die and switch places with that creature, provided you spend at least 5 feet of movement and the creature is willing and isn't incapacitated. This movement doesn't provoke opportunity attacks.",
          "Roll the superiority die. Until the start of your next turn, you or the other creature (your choice) gains a bonus to AC equal to the number rolled.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous êtes à moins de 5 pieds d'une créature lors de votre tour, vous pouvez dépenser un dé de supériorité et échanger votre place avec elle, à condition de vous déplacer d'au moins 5 pieds et que la créature soit consentante et non neutralisée. Ce mouvement ne provoque pas d'attaques d'opportunité.",
          "Lancez le dé de supériorité. Jusqu'au début de votre prochain tour, vous ou l'autre créature (à votre choix) bénéficiez d'un bonus à la CA égal au résultat obtenu.",
        ],
      },
    ],
  },
};

export const BRACE: Maneuver = {
  name: ManeuverName.BRACE,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.REACTION,
      isGranted: true,
      nameEn: "Brace",
      nameFr: "Anticipation",
      shortDescriptionEn:
        "When a creature you can see moves into the reach you have with the melee weapon you're wielding, you can use your reaction to expend one superiority die and make one attack against the creature, using that weapon. If the attack hits, add the superiority die to the weapon's damage roll.",
      shortDescriptionFr:
        "Lorsqu'une créature visible se déplace à portée de votre arme de mêlée, vous pouvez utiliser votre réaction pour dépenser un dé de supériorité et effectuer une attaque contre la créature avec cette arme. Si l'attaque touche, ajoutez le dé de supériorité au jet de dégâts de l'arme.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When a creature you can see moves into the reach you have with the melee weapon you're wielding, you can use your reaction to expend one superiority die and make one attack against the creature, using that weapon. If the attack hits, add the superiority die to the weapon's damage roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsqu'une créature visible se déplace à portée de votre arme de mêlée, vous pouvez utiliser votre réaction pour dépenser un dé de supériorité et effectuer une attaque contre la créature avec cette arme. Si l'attaque touche, ajoutez le dé de supériorité au jet de dégâts de l'arme.",
        ],
      },
    ],
  },
};

export const COMMANDERS_STRIKE: Maneuver = {
  name: ManeuverName.COMMANDERS_STRIKE,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.BONUS_ACTION,
      isGranted: true,
      nameEn: "Commander's Strike",
      nameFr: "Frappe du commandant",
      shortDescriptionEn:
        "When you take the Attack action on your turn, you can forgo one of your attacks and use a bonus action to direct one of your companions to strike.",
      shortDescriptionFr:
        "Lorsque vous effectuez l'action Attaquer à votre tour, vous pouvez renoncer à l'une de vos attaques et utiliser une action bonus pour ordonner à l'un de vos compagnons de frapper.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you take the Attack action on your turn, you can forgo one of your attacks and use a bonus action to direct one of your companions to strike. When you do so, choose a friendly creature who can see or hear you and expend one superiority die. That creature can immediately use its reaction to make one weapon attack, adding the superiority die to the attack's damage roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous effectuez l'action Attaquer à votre tour, vous pouvez renoncer à l'une de vos attaques et utiliser une action bonus pour ordonner à l'un de vos compagnons de frapper. Pour ce faire, choisissez une créature alliée qui peut vous voir ou vous entendre et dépensez un dé de supériorité. Cette créature peut immédiatement utiliser sa réaction pour effectuer une attaque d'arme, ajoutant le dé de supériorité au jet de dégâts de l'attaque.",
        ],
      },
    ],
  },
};

export const COMMANDING_PRESENCE: Maneuver = {
  name: ManeuverName.COMMANDING_PRESENCE,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Commanding Presence",
      nameFr: "Autorité naturelle",
      shortDescriptionEn:
        "When you make a Charisma (Intimidation), a Charisma (Performance), or a Charisma (Persuasion) check, you can expend one superiority die and add the superiority die to the ability check.",
      shortDescriptionFr:
        "Lorsque vous effectuez un test de Charisme (Intimidation), de Charisme (Performance) ou de Charisme (Persuasion), vous pouvez dépenser un dé de supériorité et ajouter le dé de supériorité au test de caractéristique.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you make a Charisma (Intimidation), a Charisma (Performance), or a Charisma (Persuasion) check, you can expend one superiority die and add the superiority die to the ability check.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous effectuez un test de Charisme (Intimidation), de Charisme (Performance) ou de Charisme (Persuasion), vous pouvez dépenser un dé de supériorité et ajouter le dé de supériorité au test de caractéristique.",
        ],
      },
    ],
  },
};

export const DISARMING_ATTACK: Maneuver = {
  name: ManeuverName.DISARMING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Disarming Attack",
      nameFr: "Désarmement",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to disarm the target, forcing it to drop one item of your choice that it's holding.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque armée, vous pouvez dépenser un dé de supériorité pour tenter de la désarmer, la forçant à lâcher un objet de votre choix qu'elle tient.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to disarm the target, forcing it to drop one item of your choice that it's holding. You add the superiority die to the attack's damage roll, and the target must make a Strength saving throw. On a failed save, it drops the object you choose. The object lands at its feet.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque armée, vous pouvez dépenser un dé de supériorité pour tenter de la désarmer, la forçant à lâcher un objet de votre choix qu'elle tient. Vous ajoutez le dé de supériorité au jet de dégâts de l'attaque, et la cible doit effectuer un jet de sauvegarde de Force. En cas d'échec, elle lâche l'objet de votre choix. L'objet atterrit à ses pieds.",
        ],
      },
    ],
  },
};

export const DISTRACTING_STRIKE: Maneuver = {
  name: ManeuverName.DISTRACTING_STRIKE,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Distracting Strike",
      nameFr: "Détourner l'attention",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to distract the creature, giving your allies an opening.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour la distraire et offrir une ouverture à vos alliés.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to distract the creature, giving your allies an opening. You add the superiority die to the attack's damage roll. The next attack roll against the target by an attacker other than you has advantage if the attack is made before the start of your next turn.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour la distraire et offrir une ouverture à vos alliés. Vous ajoutez le dé de supériorité au jet de dégâts de l'attaque. Le prochain jet d'attaque contre la cible effectué par un attaquant autre que vous bénéficie d'un avantage si l'attaque est effectuée avant le début de votre prochain tour.",
        ],
      },
    ],
  },
};

export const EVASIVE_FOOTWORK: Maneuver = {
  name: ManeuverName.EVASIVE_FOOTWORK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Evasive Footwork",
      nameFr: "Jeu de jambe défensif",
      shortDescriptionEn:
        "When you move, you can expend one superiority die, rolling the die and adding the number rolled to your AC until you stop moving.",
      shortDescriptionFr:
        "Lorsque vous vous déplacez, vous pouvez dépenser un dé de supériorité, en lançant le dé et en ajoutant le nombre obtenu à votre CA jusqu'à ce que vous arrêtiez de bouger.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you move, you can expend one superiority die, rolling the die and adding the number rolled to your AC until you stop moving.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous vous déplacez, vous pouvez dépenser un dé de supériorité, en lançant le dé et en ajoutant le nombre obtenu à votre CA jusqu'à ce que vous arrêtiez de bouger.",
        ],
      },
    ],
  },
};

export const FEINTING_ATTACK: Maneuver = {
  name: ManeuverName.FEINTING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.BONUS_ACTION,
      isGranted: true,
      nameEn: "Feinting Attack",
      nameFr: "Feinte",
      shortDescriptionEn:
        "You can expend one superiority die and use a bonus action on your turn to feint, choosing one creature within 5 feet of you as your target.",
      shortDescriptionFr:
        "Vous pouvez dépenser un dé de supériorité et utiliser une action bonus à votre tour pour feinter, en choisissant comme cible une créature à 5 pieds ou moins de vous.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "You can expend one superiority die and use a bonus action on your turn to feint, choosing one creature within 5 feet of you as your target. You have advantage on your next attack roll against that creature this turn. If that attack hits, add the superiority die to the attack's damage roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Vous pouvez dépenser un dé de supériorité et utiliser une action bonus à votre tour pour feinter, en choisissant comme cible une créature à 5 pieds ou moins de vous. Vous bénéficiez de l'avantage sur votre prochain jet d'attaque contre cette créature ce tour-ci. Si cette attaque touche, ajoutez le dé de supériorité à son jet de dégâts.",
        ],
      },
    ],
  },
};

export const GOADING_ATTACK: Maneuver = {
  name: ManeuverName.GOADING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Goading Attack",
      nameFr: "Provocation",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to goad the target into attacking you.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter de la pousser à vous attaquer.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to goad the target into attacking you. You add the superiority die to the attack's damage roll, and the target must make a Wisdom saving throw. On a failed save, the target has disadvantage on all attack rolls against targets other than you until the end of your next turn.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter de la pousser à vous attaquer. Vous ajoutez le dé de supériorité au jet de dégâts de l'attaque, et la cible doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, la cible subit un désavantage sur tous ses jets d'attaque contre d'autres cibles que vous jusqu'à la fin de votre prochain tour.",
        ],
      },
    ],
  },
};

export const GRAPPLING_STRIKE: Maneuver = {
  name: ManeuverName.GRAPPLING_STRIKE,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.BONUS_ACTION,
      isGranted: true,
      nameEn: "Grappling Strike",
      nameFr: "Lancer agrippant",
      shortDescriptionEn:
        "Immediately after you hit a creature with a melee attack on your turn, you can expend one superiority die and then try to grapple the target as a bonus action.",
      shortDescriptionFr:
        "Juste après avoir touché une créature avec une attaque de corps à corps à votre tour, vous pouvez dépenser un dé de supériorité pour tenter d'agripper la cible comme action bonus.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "Immediately after you hit a creature with a melee attack on your turn, you can expend one superiority die and then try to grapple the target as a bonus action (see the Player's Handbook for rules on grappling). Add the superiority die to your Strength (Athletics) check.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Juste après avoir touché une créature avec une attaque de corps à corps à votre tour, vous pouvez dépenser un dé de supériorité pour tenter d'agripper la cible comme action bonus (consultez le Player's Handbook pour les règles de la lutte). Ajoutez le dé de supériorité à votre test de Force (Athlétisme).",
        ],
      },
    ],
  },
};

export const LUNGING_ATTACK: Maneuver = {
  name: ManeuverName.LUNGING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Lunging Attack",
      nameFr: "Fente",
      shortDescriptionEn:
        "When you make a melee weapon attack on your turn, you can expend one superiority die to increase your reach for that attack by 5 feet.",
      shortDescriptionFr:
        "Lorsque vous effectuez une attaque au corps à corps pendant votre tour, vous pouvez dépenser un dé de supériorité pour augmenter votre portée de 5 pieds.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you make a melee weapon attack on your turn, you can expend one superiority die to increase your reach for that attack by 5 feet. If you hit, you add the superiority die to the attack's damage roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous effectuez une attaque au corps à corps pendant votre tour, vous pouvez dépenser un dé de supériorité pour augmenter votre portée de 5 pieds. Si vous touchez, vous ajoutez le dé de supériorité au jet de dégâts de l'attaque.",
        ],
      },
    ],
  },
};

export const MANEUVERING_ATTACK: Maneuver = {
  name: ManeuverName.MANEUVERING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Maneuvering Attack",
      nameFr: "Attaquer et manoeuvrer",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to maneuver one of your comrades into a more advantageous position.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour placer l'un de vos camarades dans une position plus avantageuse.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to maneuver one of your comrades into a more advantageous position. You add the superiority die to the attack's damage roll, and you choose a friendly creature who can see or hear you. That creature can use its reaction to move up to half its speed without provoking opportunity attacks from the target of your attack.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour placer l'un de vos camarades dans une position plus avantageuse. Vous ajoutez le dé de supériorité au jet de dégâts de l'attaque et vous choisissez une créature alliée qui peut vous voir ou vous entendre. Cette créature peut utiliser sa réaction pour se déplacer jusqu'à la moitié de sa vitesse sans provoquer d'attaques d'opportunité de la part de la cible de votre attaque.",
        ],
      },
    ],
  },
};

export const MENACING_ATTACK: Maneuver = {
  name: ManeuverName.MENACING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Menacing Attack",
      nameFr: "Attaque menaçante",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to frighten the target.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter d'effrayer la cible.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to frighten the target. You add the superiority die to the attack's damage roll, and the target must make a Wisdom saving throw. On a failed save, it is frightened of you until the end of your next turn.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter d'effrayer la cible. Vous ajoutez le dé de supériorité au jet de dégâts de l'attaque, et la cible doit effectuer un jet de sauvegarde de Sagesse. En cas d'échec, elle est effrayée par vous jusqu'à la fin de votre prochain tour.",
        ],
      },
    ],
  },
};

export const PARRY: Maneuver = {
  name: ManeuverName.PARRY,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.REACTION,
      isGranted: true,
      nameEn: "Parry",
      nameFr: "Parade",
      shortDescriptionEn:
        "When another creature damages you with a melee attack, you can use your reaction and expend one superiority die to reduce the damage by the number you roll on your superiority die + your Dexterity modifier.",
      shortDescriptionFr:
        "Lorsqu'une autre créature vous inflige des dégâts avec une attaque au corps à corps, vous pouvez utiliser votre réaction et dépenser un dé de supériorité pour réduire les dégâts du nombre que vous obtenez sur votre dé de supériorité + votre modificateur de Dextérité.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When another creature damages you with a melee attack, you can use your reaction and expend one superiority die to reduce the damage by the number you roll on your superiority die + your Dexterity modifier.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsqu'une autre créature vous inflige des dégâts avec une attaque au corps à corps, vous pouvez utiliser votre réaction et dépenser un dé de supériorité pour réduire les dégâts du nombre que vous obtenez sur votre dé de supériorité + votre modificateur de Dextérité.",
        ],
      },
    ],
  },
};

export const PRECISION_ATTACK: Maneuver = {
  name: ManeuverName.PRECISION_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Precision Attack",
      nameFr: "Attaque précise",
      shortDescriptionEn:
        "When you make a weapon attack roll against a creature, you can expend one superiority die to add it to the roll.",
      shortDescriptionFr:
        "Lorsque vous effectuez un jet d'attaque avec une arme contre une créature, vous pouvez dépenser un dé de supériorité pour l'ajouter au jet.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you make a weapon attack roll against a creature, you can expend one superiority die to add it to the roll. You can use this maneuver before or after making the attack roll, but before any effects of the attack are applied.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous effectuez un jet d'attaque avec une arme contre une créature, vous pouvez dépenser un dé de supériorité pour l'ajouter au jet. Vous pouvez utiliser cette manœuvre avant ou après le jet d'attaque, mais avant l'application des effets de l'attaque.",
        ],
      },
    ],
  },
};

export const PUSHING_ATTACK: Maneuver = {
  name: ManeuverName.PUSHING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Pushing Attack",
      nameFr: "Attaquer et repousser",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to drive the target back.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter de la repousser.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to drive the target back. You add the superiority die to the attack's damage roll, and if the target is Large or smaller, it must make a Strength saving throw. On a failed save, you push the target up to 15 feet away from you.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter de la repousser. Vous ajoutez ce dé au jet de dégâts de l'attaque, et si la cible est de taille G ou inférieure, elle doit effectuer un jet de sauvegarde de Force. En cas d'échec, vous repoussez la cible jusqu'à 15 pieds de vous.",
        ],
      },
    ],
  },
};

export const QUICK_TOSS: Maneuver = {
  name: ManeuverName.QUICK_TOSS,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.BONUS_ACTION,
      isGranted: true,
      nameEn: "Quick Toss",
      nameFr: "Lancer preste",
      shortDescriptionEn:
        "As a bonus action, you can expend one superiority die and make a ranged attack with a weapon that has the thrown property.",
      shortDescriptionFr:
        "En tant qu'action bonus, vous pouvez dépenser un dé de supériorité et effectuer une attaque à distance avec une arme dotée de la propriété de lancer.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "As a bonus action, you can expend one superiority die and make a ranged attack with a weapon that has the thrown property. You can draw the weapon as part of making this attack. If you hit, add the superiority die to the weapon's damage roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "En tant qu'action bonus, vous pouvez dépenser un dé de supériorité et effectuer une attaque à distance avec une arme dotée de la propriété de lancer. Vous pouvez dégainer l'arme pour effectuer cette attaque. Si vous touchez, ajoutez le dé de supériorité au jet de dégâts de l'arme.",
        ],
      },
    ],
  },
};

export const RALLY: Maneuver = {
  name: ManeuverName.RALLY,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.BONUS_ACTION,
      isGranted: true,
      nameEn: "Rally",
      nameFr: "Mobilisation",
      shortDescriptionEn:
        "On your turn, you can use a bonus action and expend one superiority die to bolster the resolve of one of your companions.",
      shortDescriptionFr:
        "À votre tour, vous pouvez utiliser une action bonus et dépenser un dé de supériorité pour renforcer la détermination d'un de vos compagnons.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "On your turn, you can use a bonus action and expend one superiority die to bolster the resolve of one of your companions. When you do so, choose a friendly creature who can see or hear you. That creature gains temporary hit points equal to the superiority die roll + your Charisma modifier.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "À votre tour, vous pouvez utiliser une action bonus et dépenser un dé de supériorité pour renforcer la détermination d'un de vos compagnons. Pour ce faire, choisissez une créature alliée qui peut vous voir ou vous entendre. Cette créature gagne un nombre de points de vie temporaire égal au résultat du dé de supériorité + votre modificateur de Charisme.",
        ],
      },
    ],
  },
};

export const RIPOSTE: Maneuver = {
  name: ManeuverName.RIPOSTE,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.REACTION,
      isGranted: true,
      nameEn: "Riposte",
      nameFr: "Riposte",
      shortDescriptionEn:
        "When a creature misses you with a melee attack, you can use your reaction and expend one superiority die to make a melee weapon attack against the creature.",
      shortDescriptionFr:
        "Lorsqu'une créature vous rate lors d'une attaque au corps à corps, vous pouvez utiliser votre réaction et dépenser un dé de supériorité pour effectuer une attaque au corps à corps contre la créature.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When a creature misses you with a melee attack, you can use your reaction and expend one superiority die to make a melee weapon attack against the creature. If you hit, you add the superiority die to the attack's damage roll.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsqu'une créature vous rate lors d'une attaque au corps à corps, vous pouvez utiliser votre réaction et dépenser un dé de supériorité pour effectuer une attaque au corps à corps contre la créature. Si vous touchez, vous ajoutez le dé de supériorité au jet de dégâts de l'attaque.",
        ],
      },
    ],
  },
};

export const SWEEPING_ATTACK: Maneuver = {
  name: ManeuverName.SWEEPING_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Sweeping Attack",
      nameFr: "Grande amplitude d'attaque",
      shortDescriptionEn:
        "When you hit a creature with a melee weapon attack, you can expend one superiority die to attempt to damage another creature with the same attack.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque au corps à corps, vous pouvez dépenser un dé de supériorité pour tenter d'infliger des dégâts à une autre créature avec la même attaque.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a melee weapon attack, you can expend one superiority die to attempt to damage another creature with the same attack. Choose another creature within 5 feet of the original target and within your reach. If the original attack roll would hit the second creature, it takes damage equal to the number you roll on your superiority die. The damage is of the same type dealt by the original attack.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque au corps à corps, vous pouvez dépenser un dé de supériorité pour tenter d'infliger des dégâts à une autre créature avec la même attaque. Choisissez une autre créature à 5 pieds ou moins de la cible initiale et à votre portée. Si le jet d'attaque initial devait toucher la deuxième créature, celle-ci subit des dégâts égaux au résultat de votre dé de supériorité. Les dégâts sont du même type que ceux infligés par l'attaque initiale.",
        ],
      },
    ],
  },
};

export const TACTICAL_ASSESSMENT: Maneuver = {
  name: ManeuverName.TACTICAL_ASSESSMENT,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Tactical Assessment",
      nameFr: "Évaluation tactique",
      shortDescriptionEn:
        "When you make an Intelligence (Investigation), an Intelligence (History), or a Wisdom (Insight) check, you can expend one superiority die and add the superiority die to the ability check.",
      shortDescriptionFr:
        "Lorsque vous effectuez un test d'Intelligence (Investigation), d'Intelligence (Histoire) ou de Sagesse (Intuition), vous pouvez dépenser un dé de supériorité et ajouter le dé de supériorité au test de caractéristique.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you make an Intelligence (Investigation), an Intelligence (History), or a Wisdom (Insight) check, you can expend one superiority die and add the superiority die to the ability check.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous effectuez un test d'Intelligence (Investigation), d'Intelligence (Histoire) ou de Sagesse (Intuition), vous pouvez dépenser un dé de supériorité et ajouter le dé de supériorité au test de caractéristique.",
        ],
      },
    ],
  },
};

export const TRIP_ATTACK: Maneuver = {
  name: ManeuverName.TRIP_ATTACK,
  actionGrants: [
    {
      kind: "action",
      actionTime: TimeUnit.SPECIAL,
      isGranted: true,
      nameEn: "Trip Attack",
      nameFr: "Croche-pied",
      shortDescriptionEn:
        "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to knock the target down.",
      shortDescriptionFr:
        "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter de la mettre à terre.",
    },
  ],
  descriptionEn: {
    paragraphs: [
      {
        content: [
          "When you hit a creature with a weapon attack, you can expend one superiority die to attempt to knock the target down. You add the superiority die to the attack's damage roll, and if the target is Large or smaller, it must make a Strength saving throw. On a failed save, you knock the target prone.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Lorsque vous touchez une créature avec une attaque d'arme, vous pouvez dépenser un dé de supériorité pour tenter de la mettre à terre. Vous ajoutez ce dé au jet de dégâts de l'attaque, et si la cible est de taille G ou inférieure, elle doit effectuer un jet de sauvegarde de Force. En cas d'échec, vous la mettez à terre.",
        ],
      },
    ],
  },
};

export const MANEUVERS: Maneuver[] = [
  AMBUSH,
  BAIT_AND_SWITCH,
  BRACE,
  COMMANDERS_STRIKE,
  COMMANDING_PRESENCE,
  DISARMING_ATTACK,
  DISTRACTING_STRIKE,
  EVASIVE_FOOTWORK,
  FEINTING_ATTACK,
  GOADING_ATTACK,
  GRAPPLING_STRIKE,
  LUNGING_ATTACK,
  MANEUVERING_ATTACK,
  MENACING_ATTACK,
  PARRY,
  PRECISION_ATTACK,
  PUSHING_ATTACK,
  QUICK_TOSS,
  RALLY,
  RIPOSTE,
  SWEEPING_ATTACK,
  TACTICAL_ASSESSMENT,
  TRIP_ATTACK,
];
