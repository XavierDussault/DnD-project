import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { TimeUnit } from "~dtos/enums/time-unit";
import { SubClass } from "~dtos/types/character-class.type";

export const BEAST_MASTER: SubClass = {
  name: SubClassName.BEAST_MASTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.RANGERS_COMPANION,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, you gain a beast companion that accompanies you on your adventures and is trained to fight alongside you. Choose a beast that is no larger than Medium and that has a challenge rating of 1/4 or lower (Player's Handbook Appendix D presents statistics for the hawk, mastiff, and panther as examples). Add your proficiency bonus to the beast’s AC, attack rolls, and damage rolls, as well as to any saving throws and skills it is proficient in. Its hit point maximum equals its normal maximum or four times your ranger level, whichever is higher. Like any creature, the beast can spend Hit Dice during a short rest.",
              "The beast obeys your commands as best as it can. It takes its turn on your initiative. On your turn, you can verbally command the beast where to move (no action required by you). You can use your action to verbally command it to take the Attack, Dash, Disengage, or Help action. If you don’t issue a command, the beast takes the Dodge action. Once you have the Extra Attack feature, you can make one weapon attack yourself when you command the beast to take the Attack action. While traveling through your favored terrain with only the beast, you can move stealthily at a normal pace.",
              "If you are incapacitated or absent, the beast acts on its own, focusing on protecting you and itself. The beast never requires your command to use its reaction, such as when making an opportunity attack.",
              "If the beast dies, you can obtain another one by spending 8 hours magically bonding with another beast that isn’t hostile to you, either the same type of beast as before or a different one.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous obtenez un compagnon animal qui vous accompagne dans vos aventures et est entraîné à combattre à vos côtés. Choisissez un animal de taille moyenne ou inférieure et dont le niveau de difficulté est de 1/4 ou moins (l'annexe D du Manuel du Joueur présente les statistiques du faucon, du dogue et de la panthère à titre d'exemple). Ajoutez votre bonus de maîtrise à la CA, aux jets d'attaque et de dégâts de l'animal, ainsi qu'à ses jets de sauvegarde et habiletés. Son maximum de points de vie est égal à son maximum normal ou à quatre fois votre niveau de rôdeur, selon le plus élevé des deux. Comme toute créature, l'animal peut dépenser des dés de vie lors d'un court repos.",
              "La bête obéit à vos ordres du mieux qu'elle peut. Elle prend son tour à votre initiative. À votre tour, vous pouvez lui indiquer verbalement où se déplacer (aucune action requise de votre part). Vous pouvez utiliser votre action pour lui ordonner verbalement d'effectuer l'action Attaque, Fonce, Désengagement ou Aide. Sans ordre, la bête effectue l'action Esquive. Une fois que vous avez la capacité Attaque supplémentaire, vous pouvez vous attaquer avec une arme lorsque vous lui ordonnez d'effectuer l'action Attaque. Lorsque vous parcourez votre terrain de prédilection avec la bête seule, vous pouvez vous déplacer furtivement à une allure normale.",
              "Si vous êtes incapable de réagir ou absent, la bête agit d'elle-même, se concentrant sur votre protection et sa propre protection. Elle n'a jamais besoin de votre commande pour déclencher sa réaction, comme lors d'une attaque d'opportunité.",
              "Si la bête meurt, vous pouvez en obtenir une autre en passant 8 heures à vous lier magiquement avec une autre bête qui ne vous est pas hostile, soit le même type de bête qu'avant, soit une autre.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.EXCEPTIONAL_TRAINING,
      levels: [7],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Exceptional Training",
          nameFr: "Entraînement exceptionnel",
          actionTime: TimeUnit.BONUS_ACTION,
          shortDescriptionEn:
            "On any of your turns when your beast companion doesn’t attack, you can use a bonus action to command your beast companion to take the Dash, Disengage, or Help action on its turn.",
          shortDescriptionFr:
            "À n'importe quel tour où votre compagnon animal n'attaque pas, vous pouvez utiliser une action bonus pour ordonner à votre compagnon animal d'effectuer l'action Fonce, Désengagement ou Aide à son tour.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 7th level, on any of your turns when your beast companion doesn’t attack, you can use a bonus action to command the beast to take the Dash, Disengage, or Help action on its turn. In addition, the beast’s attacks now count as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, à n'importe quel tour où votre compagnon animal n'attaque pas, vous pouvez utiliser une action bonus pour ordonner à la bête d'effectuer l'action « Flèche », « Désengagement » ou « Aide » à son tour. De plus, les attaques de la bête sont désormais considérées comme magiques pour surmonter la résistance et l'immunité aux attaques et dégâts non magiques.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.BESTIAL_FURY,
      levels: [11],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Bestial Fury",
          nameFr: "Fureur bestiale",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "Starting at 11th level, when you command your beast companion to take the Attack action, the beast can make two attacks, or it can take the Multiattack action if it has that action.",
          shortDescriptionFr:
            "À partir du niveau 11, lorsque vous ordonnez à votre compagnon bête d'effectuer l'action Attaque, la bête peut effectuer deux attaques ou effectuer l'action Multi-attaque si elle dispose de cette action.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 11th level, when you command your beast companion to take the Attack action, the beast can make two attacks, or it can take the Multiattack action if it has that action.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 11, lorsque vous ordonnez à votre compagnon bête d'effectuer l'action Attaque, la bête peut effectuer deux attaques ou effectuer l'action Multi-attaque si elle dispose de cette action.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SHARE_SPELLS,
      levels: [15],
      actionGrants: [
        {
          kind: "action",
          nameEn: "Share Spells",
          nameFr: "Partage de sorts",
          actionTime: TimeUnit.SPECIAL,
          shortDescriptionEn:
            "Beginning at 15th level, when you cast a spell targeting yourself, you can also affect your beast companion with the spell if the beast is within 30 feet of you.",
          shortDescriptionFr:
            "À partir du niveau 15, lorsque vous lancez un sort vous ciblant, vous pouvez également affecter votre compagnon bête avec le sort si la bête se trouve à moins de 30 pieds de vous.",
          isGranted: true,
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning at 15th level, when you cast a spell targeting yourself, you can also affect your beast companion with the spell if the beast is within 30 feet of you.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, lorsque vous lancez un sort vous ciblant, vous pouvez également affecter votre compagnon bête avec le sort si la bête se trouve à moins de 30 pieds de vous.",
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
          "The Beast Master archetype embodies a friendship between the civilized races and the beasts of the world. United in focus, beast and ranger work as one to fight the monstrous foes that threaten civilization and the wilderness alike. Emulating the Beast Master archetype means committing yourself to this ideal, working in partnership with an animal as its companion and friend.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "L'archétype du Maître des bêtes incarne l'amitié entre les races civilisées et les bêtes du monde. Unis dans leur concentration, la bête et le rôdeur combattent ensemble les ennemis monstrueux qui menacent la civilisation comme la nature sauvage. Adopter l'archétype du Maître des bêtes, c'est s'engager à respecter cet idéal, en collaborant avec un animal comme compagnon et ami.",
        ],
      },
    ],
  },
};
