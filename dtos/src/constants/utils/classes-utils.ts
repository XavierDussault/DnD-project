import { THIEVES_TOOLS } from "~dtos/constants/equipment/tool";
import {
  ALL_FIGHTING_STYLES,
  FightingStyle,
} from "~dtos/constants/fighting-style";
import { SKILLS } from "~dtos/constants/skills";
import { AbilityScores, Character } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { Metamagic } from "~dtos/enums/metamagic";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { Option, OptionGroup } from "~dtos/types/options";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { ClassFeature } from "../classes/character-class";

export function getAbilityScoresImprovementBaseOptions(): ClassFeature {
  return {
    name: ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
    levels: [],
    options: [
      {
        section: "classSelection",
        type: ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
        isInfinite: true,
        upgrades: { level: 0, times: 1 },
        options: [
          ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
          SpeciesFeatureName.FEAT,
        ].map((option) => ({
          value: option,
          text: option,
        })),
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Increase one ability score of your choice by 2, or increase two ability scores of your choice by 1. This feat can’t increase an ability score above 20.",
            "You can forgo taking this feature to take a feat of your choice instead.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Augmente un score d'attribut de votre choix de 2 points, ou augmente deux scores d'attribut de 1 point chacun. Cette aptitude ne peux augmenter un attribut au-dessus de 20.",
            "Vous pouvez renoncer à cette aptitude pour choisir un don de votre choix à la place.",
          ],
        },
      ],
    },
  };
}

export function getFightingStyleOptionGroups(className: ClassName): {
  availbleStyles: FightingStyle[];
  optionGroups: OptionGroup[];
} {
  const availbleStyles = ALL_FIGHTING_STYLES.filter((style) =>
    style.classes.includes(className),
  );
  const availableOptions: Option[] = availbleStyles.map((style) => ({
    value: style.name,
    text: style.name,
  }));

  return {
    availbleStyles,
    optionGroups: [
      {
        section: "classSelection",
        type: "fightingStyle",
        isInfinite: false,
        upgrades: { level: 0, times: 1 },
        options: availableOptions,
      },
    ] as OptionGroup[],
  };
}

export function getFightingStyleInformations(
  className: ClassName,
): ClassFeature {
  const { availbleStyles, optionGroups } =
    getFightingStyleOptionGroups(className);
  return {
    name: ClassFeatureName.FIGHTING_STYLE,
    levels: [],
    options: optionGroups,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "You adopt a particular style of fighting as your specialty. Choose one of the following options. You can’t take a Fighting Style option more than once, even if you later get to choose again.",
          ],
        },
        ...availbleStyles.map((style) => style.descriptionEn),
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Vous adoptez un style de combat particulier comme spécialité. Choisissez l'une des options suivantes. Vous ne pouvez pas choisir une option de style de combat plus d’une fois, même si vous devez ensuite choisir à nouveau.",
          ],
        },
        ...availbleStyles.map((style) => style.descriptionFr),
      ],
    },
  };
}

export function getExpertiseChoices(className: ClassName): OptionGroup[] {
  const thievesToolsChoice: Option[] =
    className === ClassName.ROGUE
      ? [
          {
            value: THIEVES_TOOLS.name,
            text: THIEVES_TOOLS.name,
          },
        ]
      : [];

  return [
    {
      section: "classSelection",
      type: "expertise",
      isInfinite: false,
      upgrades: { level: 0, times: 2 },
      options: [
        ...SKILLS.map((skill) => ({
          value: skill.name,
          text: skill.name,
        })),
        ...thievesToolsChoice,
      ],
    },
  ];
}

export function mapMetamagic() {
  return Object.values(Metamagic).map((magic) => ({
    text: magic,
    value: magic,
  }));
}

export function getTotalAbilityScore(
  ability: Ability,
  abilityScores?: AbilityScores,
) {
  if (!abilityScores) {
    return 0;
  }

  const { baseScore, bonus, overrideScore, scoreModifier } =
    abilityScores[ability];

  if (overrideScore) {
    return Math.min(overrideScore + bonus, 30);
  }

  return Math.min(
    baseScore ? Math.max(baseScore + bonus + (scoreModifier ?? 0), 1) : 0,
    30,
  );
}

export function getAbilityScoreModifier(
  ability: Ability,
  abilityScores: AbilityScores,
) {
  const totalScore = getTotalAbilityScore(ability, abilityScores);

  return Math.floor((totalScore - 10) / 2);
}

const getClassLevel = (character: Character, className: ClassName): number =>
  character.classes.find((c) => c.name === className)?.level ?? 0;

const getChargesByLevel = (
  level: number,
  thresholds: { minLevel: number; charges: number }[],
): number => {
  for (const { minLevel, charges } of thresholds) {
    if (level >= minLevel) {
      return charges;
    }
  }
  return 0;
};

export const getChargesFromModifier = (
  character: Character,
  ability: Ability,
  base = 0,
): number => {
  const modifier = getAbilityScoreModifier(ability, character.abilityScores);
  return Math.max(1, modifier + base);
};

export const getRageCharges = (character: Character) => {
  const level = getClassLevel(character, ClassName.BARBARIAN);
  if (level === 0) {
    return 0;
  }

  const barbarian = findReferenceClass(ClassName.BARBARIAN, level);
  const rageCharges = barbarian?.table?.columns?.find(
    (col) => col.key === "rages",
  )?.values;

  return (rageCharges?.at(level - 1) as number) ?? 0;
};

export const getChannelDivinityCharges = (character: Character) =>
  getChargesByLevel(getClassLevel(character, ClassName.CLERIC), [
    { minLevel: 19, charges: 3 },
    { minLevel: 7, charges: 2 },
    { minLevel: 1, charges: 1 },
  ]);

export const getActionSurgeCharges = (character: Character) =>
  getChargesByLevel(getClassLevel(character, ClassName.FIGHTER), [
    { minLevel: 18, charges: 2 },
    { minLevel: 1, charges: 1 },
  ]);

export const getIndomitaleCharges = (character: Character) =>
  getChargesByLevel(getClassLevel(character, ClassName.FIGHTER), [
    { minLevel: 18, charges: 3 },
    { minLevel: 14, charges: 2 },
    { minLevel: 1, charges: 1 },
  ]);

export const getKiPointsCharges = (character: Character) => {
  const level = getClassLevel(character, ClassName.MONK);
  if (level === 0) {
    return 0;
  }

  const monk = findReferenceClass(ClassName.MONK, level);
  const kiPoints = monk?.table?.columns?.find((col) => col.key === "kiPoints")
    ?.values;

  return (kiPoints?.at(level - 1) as number) ?? 0;
};

export const getLayOnHandPool = (character: Character) => {
  const level = getClassLevel(character, ClassName.PALADIN);

  return level * 5;
};
