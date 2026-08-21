import { THIEVES_TOOLS } from "~dtos/constants/equipment/tool";
import {
  ALL_FIGHTING_STYLES,
  FightingStyle,
} from "~dtos/constants/fighting-style";
import { SKILLS } from "~dtos/constants/skills";
import { Character } from "~dtos/dto/character-dto";
import { Damage } from "~dtos/dto/damage";
import { Inventory } from "~dtos/dto/inventory";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { DamageType } from "~dtos/enums/damage-type";
import { ELDRITCH_INVOCATIONS } from "~dtos/enums/eldritch-invocation/eldritch-invocation";
import { Metamagic } from "~dtos/enums/metamagic";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { ActionGrant } from "~dtos/types/action-grant";
import { ClassFeature } from "~dtos/types/character-class.type";
import { Option, OptionGroup } from "~dtos/types/options.type";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import {
  getActionGrantsForChosenOptions,
  getChosenOptions,
} from "~dtos/utils/commonUtils";
import { getAbilityScoreModifier } from "./abilities-utils";

export function getAbilityScoresImprovementBaseOptions(): ClassFeature {
  return {
    name: ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
    levels: [],
    isRepeatableChoice: true,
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

export const getFightingStyleActionGrants = (
  availbleStyles: FightingStyle[],
  choiceKey: string,
): ActionGrant[] => getActionGrantsForChosenOptions(availbleStyles, choiceKey);

export const getEldritchInvocationsActionGrants = (): ActionGrant[] =>
  getActionGrantsForChosenOptions(ELDRITCH_INVOCATIONS, "eldritchInvocation");

export function getFightingStyleInformations(
  className: ClassName,
): ClassFeature {
  const { availbleStyles, optionGroups } =
    getFightingStyleOptionGroups(className);
  return {
    name: ClassFeatureName.FIGHTING_STYLE,
    levels: [],
    options: optionGroups,
    actionGrants: getFightingStyleActionGrants(
      availbleStyles,
      ClassFeatureName.FIGHTING_STYLE,
    ),
    uses: (character: Character) => {
      const chosenStyleNames = getChosenOptions(
        character,
        ClassFeatureName.FIGHTING_STYLE,
      );
      const chosenStyle = availbleStyles.find((style) =>
        chosenStyleNames.has(style.name),
      );
      return chosenStyle?.uses;
    },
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

export const getClassLevel = (
  character: Character,
  className: ClassName,
): number => character.classes.find((c) => c.name === className)?.level ?? 0;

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
  equippedItems: Inventory["items"],
  base = 0,
): number => {
  const modifier = getAbilityScoreModifier(
    ability,
    character.abilityScores,
    equippedItems,
  );
  return Math.max(1, modifier + base);
};

export const getRageCharges = (character: Character) => {
  const level = getClassLevel(character, ClassName.BARBARIAN);
  if (level === 0) {
    return 0;
  }

  const barbarian = findReferenceClass(ClassName.BARBARIAN);
  const rageCharges = barbarian?.table?.columns?.find(
    (col) => col.key === "rages",
  )?.values;

  return (rageCharges?.at(level - 1) as number) ?? 0;
};

export const getBardicInspirationDie = (level: number) => {
  if (level >= 15) {
    return "1d12";
  }
  if (level >= 10) {
    return "1d10";
  }
  if (level >= 5) {
    return "1d8";
  }
  return "1d6";
};

export const getChannelDivinityCharges = (character: Character) =>
  getChargesByLevel(getClassLevel(character, ClassName.CLERIC), [
    { minLevel: 18, charges: 3 },
    { minLevel: 7, charges: 2 },
    { minLevel: 1, charges: 1 },
  ]);

export const getActionSurgeCharges = (character: Character) =>
  getChargesByLevel(getClassLevel(character, ClassName.FIGHTER), [
    { minLevel: 18, charges: 2 },
    { minLevel: 1, charges: 1 },
  ]);

export const getSuperiorityDice = (character: Character) =>
  getChargesByLevel(getClassLevel(character, ClassName.FIGHTER), [
    { minLevel: 15, charges: 6 },
    { minLevel: 7, charges: 5 },
    { minLevel: 3, charges: 4 },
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

  const monk = findReferenceClass(ClassName.MONK);
  const kiPoints = monk?.table?.columns?.find((col) => col.key === "kiPoints")
    ?.values;

  return (kiPoints?.at(level - 1) as number) ?? 0;
};

export const getMartialArtsDie = (level: number): Damage => {
  const monk = findReferenceClass(ClassName.MONK);
  const damageDie = monk?.table?.columns?.find(
    (col) => col.key === "martialArts",
  )?.values;

  const [amount, dieValue] = (damageDie?.at(level - 1) as string)?.split(
    "d",
  ) || ["0", "0"];
  return {
    type: DamageType.BLUDGEONING,
    value: {
      amount: Number.parseInt(amount, 10),
      dieValue: Number.parseInt(dieValue, 10),
    },
  };
};

export const getLayOnHandPool = (character: Character) => {
  const level = getClassLevel(character, ClassName.PALADIN);

  return level * 5;
};

export const getSneakAttackDice = (level: number) => {
  const rogue = findReferenceClass(ClassName.ROGUE);
  const damageDie = rogue?.table?.columns?.find(
    (col) => col.key === "sneakAttack",
  )?.values;

  const [amount, dieValue] = (damageDie?.at(level - 1) as string).split("d");
  return {
    type: DamageType.NONE,
    value: {
      amount: Number.parseInt(amount, 10),
      dieValue: Number.parseInt(dieValue, 10),
    },
  };
};

export const getSorceryPointsAmount = (character: Character) => {
  const sorcererLevel = getClassLevel(character, ClassName.SORCERER);
  const sorcerer = findReferenceClass(
    ClassName.SORCERER,
    character.classes.find((c) => c.name === ClassName.SORCERER)?.edition,
  );

  const sorceryPoints = sorcerer?.table?.columns?.find(
    (col) => col.key === "sorceryPoints",
  )?.values;

  return sorceryPoints?.at(sorcererLevel - 1) as number;
};
