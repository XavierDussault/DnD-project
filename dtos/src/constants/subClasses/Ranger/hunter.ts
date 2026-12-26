import { DEFENSE_TACTICS } from "~dtos/enums/defensive-tactics";
import { HUNTERS_PREY } from "~dtos/enums/hunters-prey";
import { MULTIATTACKS } from "~dtos/enums/multiattack";
import { Source } from "~dtos/enums/source";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SUPERIOR_HUNTER_DEFENSES } from "~dtos/enums/superior-hunter-defense";
import { SubClass } from "~dtos/types/character-class.type";
import { getActionGrantsForChosenOptions } from "~dtos/utils/commonUtils";

export const HUNTER: SubClass = {
  name: SubClassName.HUNTER,
  source: Source.PLAYER_HANDBOOK,
  edition: 2014,
  features: [
    {
      name: SubClassFeatureName.HUNTERS_PREY,
      levels: [3],
      actionGrants: getActionGrantsForChosenOptions(
        HUNTERS_PREY,
        SubClassFeatureName.HUNTERS_PREY,
      ),
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "hunterFeats",
          options: HUNTERS_PREY.map((prey) => ({
            ...prey,
            text: prey.name,
            value: prey.name,
          })),
          upgrades: { level: 3, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 3rd level, you gain one of the following features of your choice.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 3, vous obtenez l'une des fonctionnalités suivantes de votre choix.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.DEFENSIVE_TACTICS,
      levels: [7],
      optionEffects: DEFENSE_TACTICS,
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "hunterFeats",
          options: DEFENSE_TACTICS.map((tactic) => ({
            ...tactic,
            text: tactic.name,
            value: tactic.name,
          })),
          upgrades: { level: 7, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 7th level, you gain one of the following features of your choice.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 7, vous obtenez l'une des fonctionnalités suivantes de votre choix.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.MULTIATTACK,
      levels: [11],
      actionGrants: getActionGrantsForChosenOptions(
        MULTIATTACKS,
        SubClassFeatureName.MULTIATTACK,
      ),
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "hunterFeats",
          options: MULTIATTACKS.map((multiattack) => ({
            ...multiattack,
            text: multiattack.name,
            value: multiattack.name,
          })),
          upgrades: { level: 11, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 11th level, you gain one of the following features of your choice.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 11, vous obtenez l'une des fonctionnalités suivantes de votre choix.",
            ],
          },
        ],
      },
    },
    {
      name: SubClassFeatureName.SUPERIOR_HUNTERS_DEFENSE,
      levels: [15],
      actionGrants: getActionGrantsForChosenOptions(
        SUPERIOR_HUNTER_DEFENSES,
        SubClassFeatureName.SUPERIOR_HUNTERS_DEFENSE,
      ),
      options: [
        {
          isInfinite: false,
          section: "classSelection",
          type: "hunterFeats",
          options: SUPERIOR_HUNTER_DEFENSES.map((defense) => ({
            ...defense,
            text: defense.name,
            value: defense.name,
          })),
          upgrades: { level: 15, times: 1 },
        },
      ],
      descriptionEn: {
        paragraphs: [
          {
            content: [
              "At 15th level, you gain one of the following features of your choice.",
            ],
          },
        ],
      },
      descriptionFr: {
        paragraphs: [
          {
            content: [
              "Au niveau 15, vous obtenez l'une des fonctionnalités suivantes de votre choix.",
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
          "Some rangers seek to master weapons to better protect civilization from the terrors of the wilderness. Members of the Hunter Conclave learn specialized fighting techniques for use against the most dire threats, from rampaging ogres and hordes of orcs to towering giants and terrifying dragons.",
        ],
      },
    ],
  },
  descriptionFr: {
    paragraphs: [
      {
        content: [
          "Certains rôdeurs cherchent à maîtriser les armes pour mieux protéger la civilisation des terreurs de la nature sauvage. Les membres du Conclave des Chasseurs apprennent des techniques de combat spécialisées pour affronter les menaces les plus redoutables, des ogres déchaînés aux hordes d'orques, en passant par les géants imposants et les dragons terrifiants.",
        ],
      },
    ],
  },
};
