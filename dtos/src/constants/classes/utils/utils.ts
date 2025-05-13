import {
  ALL_FIGHTING_STYLES,
  FightingStyle,
} from "~dtos/constants/fighting-style";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { OptionGroup, Option, CLASSES, ClassFeature } from "../character-class";
import { SKILLS } from "~dtos/constants/skills";
import { THIEVES_TOOLS } from "~dtos/enums/tools/tool";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { Metamagic } from "~dtos/enums/metamagic";
import { AbilityScores } from "~dtos/dto/character-dto";
import { SubClassName } from "~dtos/enums/subclass-name";
import { SUBCLASSES } from "~dtos/constants/subClasses/subclasses";

const getAbilityOptions: Option[] = Object.values(Ability).map((ability) => ({
  value: ability,
  text: ability,
}));

export function getAbilityScoresImprovementInformations(): ClassFeature {
  return {
    name: ClassFeatureName.ABILITY_SCORE_IMPROVEMENT,
    levels: [],
    options: [
      {
        section: "classSelection",
        type: "abilityScores",
        isInfinite: true,
        updgrades: { level: 0, times: 2 },
        options: getAbilityOptions,
      },
    ],
    descriptionEn: {
      paragraphs: [
        {
          content: [
            "Increase one ability score of your choice by 2, or increase two ability scores of your choice by 1. This feat can’t increase an ability score above 20.",
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            "Augmente un score d'aptitude de votre choix de 2 points, ou augmente deux scores d'aptitude de 1 point chacun. Cette abilité ne peux augmenter un aptitude au-dessus de 20.",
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
        updgrades: { level: 0, times: 1 },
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
      updgrades: { level: 0, times: 2 },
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

export function getLanguagesChoices(): OptionGroup {
  return {
    section: "classSelection",
    type: "languages",
    isInfinite: false,
    updgrades: { level: 0, times: 1 },
    options: [
      ...CHOOSABLE_LANGUAGES.map((language) => ({
        value: language.name,
        text: language.name,
      })),
    ],
  };
}

export function findReferenceClass(className: ClassName, edition: number) {
  return CLASSES.find(
    (characterClass) =>
      characterClass.type === className && characterClass.edition === edition,
  );
}

export function findReferenceSubClass(
  subclassName: SubClassName,
  edition = 2014,
) {
  return SUBCLASSES.find(
    (subclass) =>
      subclass.name === subclassName && subclass.edition === edition,
  );
}

export function getAbilityScoreModifier(
  ability: Ability,
  abilityScores: AbilityScores,
) {
  return Math.floor(
    ((abilityScores as Record<Ability, number>)[ability] - 10) / 2,
  );
}
