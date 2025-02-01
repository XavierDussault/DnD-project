import AbilityText from "@/locales/interfaces/Character/AbilityText";
import ArmorText from "@/locales/interfaces/Character/ArmorText";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import EnemyTypeText from "@/locales/interfaces/Enemy/EnemyTypeText";
import LanguageText from "@/locales/interfaces/Character/LanguageText";
import SkillsText from "@/locales/interfaces/Character/SkillsText";
import TerrainText from "@/locales/interfaces/Character/TerrainText";
import ToolsText from "@/locales/interfaces/Character/ToolsText";
import WeaponsText from "@/locales/interfaces/Character/WeaponsText";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { getAverageHitDieValue } from "@/pages/dashboard/Characters/utils/utils";
import i18next from "i18next";
import {
  CharacterClass,
  OptionGroup,
  ClassFeature,
  Feature,
  Option,
} from "~dtos/constants/classes/character-class";
import { ALL_FIGHTING_STYLES } from "~dtos/constants/fighting-style";
import { Skill, SKILLS } from "~dtos/constants/skills";
import { xpTable } from "~dtos/constants/xp-table";
import { Choices, Proficiencies } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { FightingStyleName } from "~dtos/enums/fighting-style-name";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { SourceCategory } from "~dtos/enums/source-category";
import { ALL_TOOLS, THIEVES_TOOLS, Tool } from "~dtos/enums/tools/tool";
import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/weapons/weapon-classification";
import { HumanoidRace } from "~dtos/enums/enemies/humanoid-race";
import HumanoidRaceText from "@/locales/interfaces/Enemy/HumanoidRaceText";
import MetamagicText from "@/locales/interfaces/Character/MetamagicText";
import PactBoonText from "@/locales/interfaces/Character/PactBoonText";

function getSelectedChoices(selectedOptions?: Choices) {
  return new Set(
    selectedOptions
      ? [
          ...selectedOptions.classSelection,
          ...selectedOptions.background,
          ...selectedOptions.species,
        ].map((selectedOption) => selectedOption.value)
      : [],
  );
}

export function getCurrentLevel(currentXp: number) {
  let level = 20;

  for (let i = 0; i < xpTable.length; i += 1) {
    const requiredXP = xpTable[i];
    if (requiredXP && currentXp >= requiredXP) {
      level = i + 1;
    }
  }
  return level;
}

export function getLevelProgression(currentXp: number) {
  const level = getCurrentLevel(currentXp);

  const previousLevelXp = xpTable[level - 1];
  const currentLevelXp = xpTable[level];

  const progression =
    previousLevelXp && currentLevelXp
      ? ((previousLevelXp - currentXp) / (previousLevelXp - currentLevelXp)) *
        100
      : 0;

  const currentLevel = level === 20 ? 19 : level;

  return {
    currentLevel,
    nextLevel: level + 1,
    progression,
    previousLevelXp: previousLevelXp ?? 0,
    nextLevelXp: xpTable[currentLevel] ?? 0,
  };
}

function translateOptionText(type: string, option: string) {
  if (type === "abilityScores") {
    const text: AbilityText = i18next.t(
      "characterBuilder:className.proficiencies.ability",
      {
        returnObjects: true,
      },
    );

    return text[option as keyof AbilityText];
  }

  if (type === "fightingStyle") {
    const matchingStyle = ALL_FIGHTING_STYLES.find(
      (style) => style.name === (option as FightingStyleName),
    );
    if (matchingStyle) {
      return i18next.language === "en"
        ? matchingStyle.descriptionEn.title
        : matchingStyle.descriptionFr.title;
    }
  }

  if (type === "favoredTerrain") {
    const text: TerrainText = i18next.t("characterBuilder:className.terrains", {
      returnObjects: true,
    });
    return text[option as keyof TerrainText];
  }

  if (type === "favoredEnemy") {
    const text: EnemyTypeText = i18next.t(
      "characterBuilder:className.favoredEnemy",
      {
        returnObjects: true,
      },
    );
    return text[option as keyof EnemyTypeText];
  }

  if (type === "languages") {
    const text: LanguageText = i18next.t(
      "characterBuilder:className.languages",
      {
        returnObjects: true,
      },
    );
    return text[option as keyof LanguageText];
  }

  if (type === "humanoid") {
    const text: HumanoidRaceText = i18next.t(
      "characterBuilder:className.humanoid",
      {
        returnObjects: true,
      },
    );
    return text[option as keyof HumanoidRaceText];
  }

  if (type === "metamagic") {
    const text: MetamagicText = i18next.t(
      "characterBuilder:className.metamagic",
      {
        returnObjects: true,
      },
    );
    return text[option as keyof MetamagicText];
  }

  if (type === "pactBoon") {
    const text: PactBoonText = i18next.t(
      "characterBuilder:className.pactBoon",
      {
        returnObjects: true,
      },
    );
    return text[option as keyof PactBoonText];
  }

  if (type === "expertise" || type === "skills") {
    const skillText: SkillsText = i18next.t(
      "characterBuilder:className.proficiencies.skills",
      {
        returnObjects: true,
      },
    );
    const toolText: ToolsText = i18next.t(
      "characterBuilder:className.proficiencies.tools",
      {
        returnObjects: true,
      },
    );
    const skillTranslation = skillText[option as keyof SkillsText];
    const toolTranslation = toolText[option as keyof ToolsText];

    return skillTranslation ?? toolTranslation;
  }

  return option;
}

export function mapAndSortClassFeatures(
  featuresList: ClassFeature[],
): Feature[] {
  const features: Feature[] = featuresList
    ? featuresList.flatMap((cf) =>
        cf.levels.map((level) => ({
          name: cf.name,
          descriptionFr: cf.descriptionFr,
          descriptionEn: cf.descriptionEn,
          level,
          options: cf.options?.map((choice) => ({
            ...choice,
            options: choice.options.map((option) => ({
              ...option,
              value: option.value,
              text: translateOptionText(choice.type, option.text),
            })),
            updgrades: {
              level:
                choice.updgrades.level !== 0 ? choice.updgrades.level : level,
              times: choice.updgrades.times,
            },
          })),
        })),
      )
    : [];

  features.sort((a, b) =>
    a.level === b.level ? a.name.localeCompare(b.name) : a.level - b.level,
  );

  return features;
}

export function buildHpFeature(
  classNames: CharacterClassText,
  characterClass?: CharacterClass,
): Feature | undefined {
  if (!characterClass) {
    return undefined;
  }

  const className = classNames[characterClass.type].toLowerCase();
  const { hitDie } = characterClass;
  const averageRoll = Math.ceil(getAverageHitDieValue(hitDie));

  const feature: Feature = {
    name: ClassFeatureName.HIT_POINTS,
    level: 1,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            `<strong>Hit Dice:</strong> 1d${hitDie} per ${className} level`,
            `<strong>Hit Points at 1st Level:</strong> ${hitDie} + your Constitution modifier`,
            `<strong>Hit Points at Higher Levels:</strong> 1d${hitDie} (or ${averageRoll}) + your Constitution modifier per ${className} level after 1st level`,
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            `<strong>Dés de vie:</strong> 1d${hitDie} par niveau de ${className}`,
            `<strong>Points de vie au niveau 1:</strong> ${hitDie} + votre modificateur de Constitution`,
            `<strong>Points de vie à plus hauts niveaux:</strong> 1d${hitDie} (ou ${averageRoll}) + votre modificateur de Constitution par niveau  de ${className} après le niveau 1`,
          ],
        },
      ],
    },
  };

  return feature;
}

function allSameCategory(tools: Tool[]): boolean {
  return (
    tools.length === 0 ||
    tools.every((tool) => tool.category === tools[0]?.category)
  );
}

function formatItem<T extends ArmorText | WeaponsText>(
  text: T,
  lang: string,
  items: (keyof T)[],
  nameSuffixEn: string,
  namePrefixFr: string,
) {
  return items
    .map((item) => {
      const translation = text[item] as string;
      return lang === "en"
        ? `${translation} ${nameSuffixEn}`
        : `${namePrefixFr} ${translation}`;
    })
    .join(", ");
}

function formatArmor(text: ArmorText, lang: string, armor: ArmorType[]) {
  const armors = armor.filter((armorType) => armorType !== ArmorType.SHIELDS);
  const armorString = formatItem(text, lang, armors, " armor", "Armure ");

  return armor.includes(ArmorType.SHIELDS)
    ? `${armorString}, ${text[ArmorType.SHIELDS]}`
    : armorString;
}

function formatWeapons(
  text: WeaponsText,
  lang: string,
  weapons: (WeaponCategory | WeaponGroup)[],
) {
  const categories = weapons.filter((w) =>
    Object.values(WeaponCategory).includes(w as WeaponCategory),
  );
  const groups = weapons.filter((w) => !categories.includes(w));

  const categoryString = formatItem(
    text,
    lang,
    categories as (keyof WeaponsText)[],
    " weapons",
    "Armes ",
  );
  const groupsString = groups.map((w) => text[w]).join(", ");

  return [categoryString, groupsString].filter(Boolean).join(", ");
}

function formatTools(
  text: ToolsText,
  lang: string,
  tools: Tool[] | { types: Tool[]; maxOptions: number },
) {
  if (Array.isArray(tools)) {
    return tools.map((tool) => text[tool.name as keyof ToolsText]).join(", ");
  }

  const toolsOptions = tools.types;
  if (allSameCategory(toolsOptions)) {
    const firstOption = toolsOptions[0];
    if (firstOption) {
      const categoryText = text[firstOption.category];
      return `${tools.maxOptions} ${categoryText} ${
        lang === "en" ? "of your choice" : "de votre choix"
      }`;
    }
  }

  if (toolsOptions.length === ALL_TOOLS.length) {
    return lang === "en"
      ? `Choose any ${tools.maxOptions}`
      : `Choisissez-en ${tools.maxOptions}`;
  }

  const toolNames = toolsOptions
    .map((tool) => text[tool.name as keyof ToolsText])
    .join(", ");
  return `${tools.maxOptions} ${lang === "en" ? "from" : "parmi"} ${toolNames}`;
}

function formatSavingThrows(text: AbilityText, savingThrows: Ability[]) {
  return savingThrows.map((save) => text[save]).join(", ");
}

function formatSkills(
  text: SkillsText,
  lang: string,
  skills: { types: Skill[]; maxOptions: number },
) {
  const skillNames = skills.types
    .map((skill) => text[skill.name as keyof SkillsText])
    .join(", ");

  if (skills.types.length === SKILLS.length) {
    return lang === "en"
      ? `Choose any ${skills.maxOptions}`
      : `Choisissez-en ${skills.maxOptions}`;
  }
  return `${skills.maxOptions} ${
    lang === "en" ? "from: " : "parmi: "
  } ${skillNames}`;
}

export function buildProficiencyFeature(
  proficienciesText: BuilderClassNameText["proficiencies"],
  lang: string,
  characterClass?: CharacterClass,
): Feature | undefined {
  if (!characterClass) {
    return characterClass;
  }

  const notProficient = lang === "en" ? "None" : "Aucun";

  let toolsOptions: OptionGroup[] = [];
  if (!Array.isArray(characterClass.proficiencies.tools)) {
    const choice: OptionGroup = {
      section: "classSelection",
      type: "tools",
      isInfinite: false,
      options: characterClass.proficiencies.tools.types.map((option) => ({
        text: proficienciesText.tools[option.name as keyof ToolsText],
        value: option.name,
      })),
      updgrades: {
        level: 1,
        times: characterClass.proficiencies.tools.maxOptions,
      },
    };
    toolsOptions = [choice];
  }

  const formatOrNone = (formattedText: string) =>
    formattedText.length ? formattedText : notProficient;

  const feature: Feature = {
    name: ClassFeatureName.PROFICIENCIES,
    level: 1,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            `<strong>Armor:</strong> ${formatOrNone(
              formatArmor(
                proficienciesText.armor,
                lang,
                characterClass.proficiencies.armor,
              ),
            )}`,
            `<strong>Weapons:</strong> ${formatOrNone(
              formatWeapons(
                proficienciesText.weapons,
                lang,
                characterClass.proficiencies.weapons,
              ),
            )}`,
            `<strong>Tools:</strong> ${formatOrNone(
              formatTools(
                proficienciesText.tools,
                lang,
                characterClass.proficiencies.tools,
              ),
            )}`,
            `<strong>Saving Throws:</strong> ${formatSavingThrows(
              proficienciesText.ability,
              characterClass.proficiencies.saves,
            )}`,
            `<strong>Skills:</strong> ${formatSkills(
              proficienciesText.skills,
              lang,
              characterClass.proficiencies.skillsOptions,
            )}`,
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            `<strong>Armure:</strong> ${formatOrNone(
              formatArmor(
                proficienciesText.armor,
                lang,
                characterClass.proficiencies.armor,
              ),
            )}`,
            `<strong>Armes:</strong> ${formatOrNone(
              formatWeapons(
                proficienciesText.weapons,
                lang,
                characterClass.proficiencies.weapons,
              ),
            )}`,
            `<strong>Outils:</strong> ${formatOrNone(
              formatTools(
                proficienciesText.tools,
                lang,
                characterClass.proficiencies.tools,
              ),
            )}`,
            `<strong>Jets de sauvegarde:</strong> ${formatSavingThrows(
              proficienciesText.ability,
              characterClass.proficiencies.saves,
            )}`,
            `<strong>Habiletés:</strong> ${formatSkills(
              proficienciesText.skills,
              lang,
              characterClass.proficiencies.skillsOptions,
            )}`,
          ],
        },
      ],
    },
    options: [
      ...toolsOptions,
      {
        section: "classSelection",
        type: "skills",
        isInfinite: false,
        options: characterClass.proficiencies.skillsOptions.types.map(
          (option) => ({
            text: proficienciesText.skills[option.name as keyof SkillsText],
            value: option.name,
          }),
        ),
        updgrades: {
          level: 1,
          times: characterClass.proficiencies.skillsOptions.maxOptions,
        },
      },
    ],
  };

  return feature;
}

export function getAvailableOptions(
  optionGroup?: OptionGroup,
  selectedOptions?: Choices,
  currentValue = "",
  proficiencies?: Proficiencies,
) {
  if (optionGroup?.isInfinite) {
    return optionGroup.options;
  }
  // TODO ajouter une condition sur AbilityScoreImprovement

  const allSelectedValues = getSelectedChoices(selectedOptions);

  if (optionGroup?.type === "expertise") {
    const skillOptions = optionGroup.options.filter(
      (option) =>
        proficiencies?.skills.find((skill) => skill.name === option.value) ??
        option.value === currentValue,
    );

    const thievesToolOption = optionGroup.options.find(
      (option) => option.value === THIEVES_TOOLS.name,
    );
    if (thievesToolOption) {
      return [
        ...skillOptions,
        ...(allSelectedValues.has(THIEVES_TOOLS.name)
          ? []
          : [thievesToolOption]),
      ];
    }
    return skillOptions;
  }

  if (optionGroup?.type === "languages") {
    const availableOptions = optionGroup?.options.filter(
      (option) =>
        !allSelectedValues.has(option.value) || option.value === currentValue,
    );

    return Object.values(SourceCategory).map((source) => {
      const sectionOptions: Option[] = [];
      availableOptions.forEach((option) => {
        const matchingLanguage = CHOOSABLE_LANGUAGES.find(
          (language) => language.name === (option.value as LanguageName),
        );
        if (matchingLanguage && source === matchingLanguage.source) {
          sectionOptions.push(option);
        }
      });
      return { section: source, options: sectionOptions };
    });
  }

  return (
    optionGroup?.options.filter(
      (option) =>
        !allSelectedValues.has(option.value) || option.value === currentValue,
    ) ?? []
  );
}

export function recalculateOptions(
  featureName: ClassFeatureName,
  options?: OptionGroup[],
  selectedChoices?: Choices,
) {
  const allSelectedValues = getSelectedChoices(selectedChoices);
  const humanoidChoice = selectedChoices?.classSelection.find(
    (choice) => choice.value === "Humanoid",
  );

  if (
    options &&
    allSelectedValues.has("Humanoid") &&
    featureName === ClassFeatureName.FAVORED_ENEMY &&
    options[0]?.updgrades.level === humanoidChoice?.level
  ) {
    return [
      ...options,
      {
        isInfinite: false,
        section: "classSelection",
        type: "humanoid",
        options: Object.values(HumanoidRace).map((race) => ({
          text: translateOptionText("humanoid", race),
          value: race,
        })),
        updgrades: {
          level: humanoidChoice?.level ?? 0,
          times: 2,
        },
      },
    ] satisfies OptionGroup[];
  }

  return options;
}
