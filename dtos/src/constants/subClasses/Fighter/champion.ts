import { SubClass } from "~dtos/constants/classes/character-class";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { ClassName } from "~dtos/enums/class-name";
import { getFightingStyleOptionGroups } from "~dtos/constants/utils/classes-utils";

export const CHAMPION: SubClass = {
  name: SubClassName.CHAMPION,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.IMPROVED_CRITICAL,
      levels: [3],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Beginning when you choose this archetype at 3rd level, your weapon attacks score a critical hit on a roll of 19 or 20.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du moment où vous choisissez cet archétype au niveau 3, vos attaques d'armes infligent un coup critique sur un jet de 19 ou 20.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.REMARKABLE_ATHLETE,
      levels: [7],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 7th level, you can add half your proficiency bonus (rounded up) to any Strength, Dexterity, or Constitution check you make that doesn't already use your proficiency bonus.",
              "In addition, when you make a running long jump, the distance you can cover increases by a number of feet equal to your Strength modifier.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 7, vous pouvez ajouter la moitié de votre bonus de maîtrise (arrondi au supérieur) à tout test de Force, de Dextérité ou de Constitution que vous effectuez et qui n'utilise pas déjà votre bonus de maîtrise.",
              "De plus, lorsque vous effectuez un saut en longueur avec accélération, la distance que vous pouvez parcourir augmente d'un nombre de pieds égal à votre modificateur de Force.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.ADDITIONAL_FIGHTING_STYLE,
      levels: [10],
      options: getFightingStyleOptionGroups(ClassName.FIGHTER).optionGroups,
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 10th level, you can choose a second option from the Fighting Style class feature.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 10, vous pouvez choisir une deuxième option dans la fonction de classe Style de combat.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SUPERIOR_CRITICAL,
      levels: [15],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "Starting at 15th level, your weapon attacks score a critical hit on a roll of 18-20.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "À partir du niveau 15, vos attaques d'armes infligent un coup critique sur un jet de 18 à 20.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SURVIVOR,
      levels: [18],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 18th level, you attain the pinnacle of resilience in battle. At the start of each of your turns, you regain hit points equal to 5 + your Constitution modifier if you have no more than half of your hit points left. You don't gain this benefit if you have 0 hit points.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 18, vous atteignez le summum de la résilience au combat. Au début de chacun de vos tours, vous regagnez un nombre de points de vie égal à 5 ​​+ votre modificateur de Constitution s'il ne vous reste plus que la moitié de vos points de vie. Vous ne bénéficiez pas de cet avantage si vous n'avez aucun point de vie.",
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
          "The archetypal Champion focuses on the development of raw physical power honed to deadly perfection. Those who model themselves on this archetype combine rigorous training with physical excellence to deal devastating blows.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Le Champion archétypal se concentre sur le développement d'une puissance physique brute, affinée jusqu'à la perfection. Ceux qui s'inspirent de cet archétype allient entraînement rigoureux et excellence physique pour porter des coups dévastateurs.",
        ],
      },
    ],
  },
};
