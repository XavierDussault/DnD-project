import AbilityText from "@/locales/interfaces/Character/AbilityText";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import SkillNameText from "@/locales/interfaces/Character/SkillNameText";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import ArmorText from "@/locales/interfaces/CharacterBuilder/Equipment/ArmorText";
import ToolsText from "@/locales/interfaces/CharacterBuilder/Equipment/ToolsText";
import WeaponsText from "@/locales/interfaces/CharacterBuilder/Equipment/WeaponsText";
import { getAverageHitDieValue } from "@/pages/dashboard/Characters/utils/utils";
import { TOOLS_2014 } from "~dtos/constants/equipment/tool";
import { Skill, SKILLS } from "~dtos/constants/skills";
import { XP_TABLE } from "~dtos/constants/xp-table";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ToolCategory } from "~dtos/enums/equipment/tools/tool-category";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import {
  CharacterClass,
  ClassFeature,
  Feature,
} from "~dtos/types/character-class.type";
import { OptionGroup } from "~dtos/types/options.type";
import { Tool } from "~dtos/types/tool.type";
import { translateOptionText } from "../../../builder.utils";

export function getCurrentLevel(currentXp: number) {
  return XP_TABLE.reduce(
    (level, requiredXP, i) => (currentXp >= requiredXP ? i + 1 : level),
    20,
  );
}

export function getLevelProgression(currentXp: number) {
  const level = getCurrentLevel(currentXp);
  const previousLevelXp = XP_TABLE[level - 1] ?? 0;
  const currentLevelXp = XP_TABLE[level] ?? 0;

  const progression = currentLevelXp
    ? ((previousLevelXp - currentXp) / (previousLevelXp - currentLevelXp)) * 100
    : 0;

  const currentLevel = level === 20 ? 19 : level;

  return {
    currentLevel,
    progression,
    nextLevel: level + 1,
    previousLevelXp: previousLevelXp ?? 0,
    nextLevelXp: XP_TABLE[currentLevel] ?? 0,
  };
}

function mapClassFeatures(
  allFeatures: ClassFeature[],
  subclassFeatures: ClassFeature[] = [],
): Feature[] {
  return allFeatures
    ? allFeatures.flatMap((cf) =>
        cf.levels.map((level) => ({
          ...cf,
          level,
          name: cf.name,
          descriptionFr: cf.descriptionFr,
          descriptionEn: cf.descriptionEn,
          options: cf.options?.map((choice) => ({
            ...choice,
            options: choice.options.map((option) => ({
              ...option,
              value: option.value,
              text: translateOptionText(choice.type, option.text, "className"),
            })),
            upgrades: {
              level:
                choice.upgrades.level === 0 ? level : choice.upgrades.level,
              times: choice.upgrades.times,
            },
          })),
          isSubclassFeature: subclassFeatures.includes(cf),
        })),
      )
    : [];
}

function sortClassFeatures(allFeatures: Feature[]): Feature[] {
  return allFeatures.sort((a, b) => {
    if (a.level !== b.level) {
      return a.level - b.level;
    }

    if (a.isSubclassFeature && !b.isSubclassFeature) {
      return 1;
    }
    if (!a.isSubclassFeature && b.isSubclassFeature) {
      return -1;
    }

    return a.name.localeCompare(b.name);
  });
}

export function mapAndSortClassFeatures(
  allFeatures: ClassFeature[],
  subclassFeatures: ClassFeature[] = [],
): Feature[] {
  const features = mapClassFeatures(allFeatures, subclassFeatures);

  return sortClassFeatures(features);
}

export function getDistinctFeatures(features: Feature[]): Feature[] {
  return [
    ...new Map(features.map((feature) => [feature.name, feature])).values(),
  ];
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

  return {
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
            `<strong>Points de vie à plus hauts niveaux:</strong> 1d${hitDie} (ou ${averageRoll}) + votre modificateur de Constitution par niveau de ${className} après le niveau 1`,
          ],
        },
      ],
    },
    isSubclassFeature: false,
  };
}

function allSameOrFullCategories(tools: Tool[]) {
  const toolsByCategory = tools.reduce<Record<string, Tool[]>>((acc, tool) => {
    (acc[tool.category] ??= []).push(tool);
    return acc;
  }, {});

  const completeCategories: ToolCategory[] = [];

  for (const [category, selectedTools] of Object.entries(toolsByCategory)) {
    const allToolsInCategory = TOOLS_2014.filter(
      (t) => t.category === category,
    );
    if (selectedTools.length === allToolsInCategory.length) {
      completeCategories.push(category as ToolCategory);
    }
  }

  return completeCategories;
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

export function formatArmor(text: ArmorText, lang: string, armor: ArmorType[]) {
  if (armor.length === 1 && armor.includes(ArmorType.SHIELDS)) {
    return text[ArmorType.SHIELDS];
  }
  const armors = armor.filter((armorType) => armorType !== ArmorType.SHIELDS);
  const armorString = formatItem(text, lang, armors, " armor", "Armure ");

  return armor.includes(ArmorType.SHIELDS)
    ? `${armorString}, ${text[ArmorType.SHIELDS]}`
    : armorString;
}

export function formatWeapons(
  text: WeaponsText,
  lang: string,
  weapons: (WeaponCategory | WeaponGroupName)[],
) {
  const categories = weapons.filter((w) =>
    Object.values(WeaponCategory).includes(w as WeaponCategory),
  );
  const groups = weapons.filter((w) => !categories.includes(w));

  const categoryString = formatItem(
    text,
    lang,
    categories,
    " weapons",
    "Armes ",
  );
  const groupsString = groups.map((w) => text[w]).join(", ");

  return [categoryString, groupsString].filter(Boolean).join(", ");
}

export function formatTools(
  text: ToolsText,
  lang: string,
  tools: Tool[] | { types: Tool[]; maxOptions: number },
) {
  if (Array.isArray(tools)) {
    return tools.map((tool) => text[tool.name as keyof ToolsText]).join(", ");
  }

  const toolsOptions = tools.types;
  const completeCategories = allSameOrFullCategories(toolsOptions);
  if (completeCategories.length) {
    const firstOption = toolsOptions[0];
    if (firstOption) {
      return `${tools.maxOptions} ${completeCategories
        .map((cat) => text[cat])
        .join(", ")} ${lang === "en" ? "of your choice" : "de votre choix"}`;
    }
  }

  if (toolsOptions.length === TOOLS_2014.length) {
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
  text: SkillNameText,
  lang: string,
  skills: { types: Skill[]; maxOptions: number },
) {
  const skillNames = skills.types.map((skill) => text[skill.name]).join(", ");

  if (skills.types.length === SKILLS.length) {
    return lang === "en"
      ? `Choose any ${skills.maxOptions}`
      : `Choisissez-en ${skills.maxOptions}`;
  }
  return `${skills.maxOptions} ${
    lang === "en" ? "from: " : "parmi: "
  } ${skillNames}`;
}

export const formatOrNone = (formattedText: string, notProficient: string) =>
  formattedText.length ? formattedText : notProficient;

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
      upgrades: {
        level: 1,
        times: characterClass.proficiencies.tools.maxOptions,
      },
    };
    toolsOptions = [choice];
  }

  const savingThrows = formatOrNone(
    formatSavingThrows(
      proficienciesText.ability,
      characterClass.proficiencies.savingThrows,
    ),
    notProficient,
  );
  const hasSkillChoices = characterClass.proficiencies.skills.maxOptions > 0;
  const skills = hasSkillChoices
    ? formatSkills(
        proficienciesText.skills,
        lang,
        characterClass.proficiencies.skills,
      )
    : notProficient;
  const skillsOptions: OptionGroup[] = hasSkillChoices
    ? [
        {
          section: "classSelection",
          type: "skills",
          isInfinite: false,
          options: characterClass.proficiencies.skills.types.map((option) => ({
            text: proficienciesText.skills[option.name],
            value: option.name,
          })),
          upgrades: {
            level: 1,
            times: characterClass.proficiencies.skills.maxOptions,
          },
        },
      ]
    : [];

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
              notProficient,
            )}`,
            `<strong>Weapons:</strong> ${formatOrNone(
              formatWeapons(
                proficienciesText.weapons,
                lang,
                characterClass.proficiencies.weapons,
              ),
              notProficient,
            )}`,
            `<strong>Tools:</strong> ${formatOrNone(
              formatTools(
                proficienciesText.tools,
                lang,
                characterClass.proficiencies.tools,
              ),
              notProficient,
            )}`,
            `<strong>Saving Throws:</strong> ${savingThrows}`,
            `<strong>Skills:</strong> ${skills}`,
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
              notProficient,
            )}`,
            `<strong>Armes:</strong> ${formatOrNone(
              formatWeapons(
                proficienciesText.weapons,
                lang,
                characterClass.proficiencies.weapons,
              ),
              notProficient,
            )}`,
            `<strong>Outils:</strong> ${formatOrNone(
              formatTools(
                proficienciesText.tools,
                lang,
                characterClass.proficiencies.tools,
              ),
              notProficient,
            )}`,
            `<strong>Jets de sauvegarde:</strong> ${savingThrows}`,
            `<strong>Habiletés:</strong> ${skills}`,
          ],
        },
      ],
    },
    options: [...toolsOptions, ...skillsOptions],
    isSubclassFeature: false,
  };

  return feature;
}

export function formatManualProficiencyEntries<T extends string>(
  items: { name: T | string; notes?: string }[],
  text: Partial<Record<T, string>>,
  enumValues: readonly T[],
): string[] {
  return items.map((item) => {
    const isKnown = (enumValues as readonly string[]).includes(item.name);
    const label = isKnown ? text[item.name as T] ?? item.name : item.name;
    return item.notes ? `${label} (${item.notes})` : label;
  });
}

export function mergeAndSortProficiencies(
  lists: string[][],
  lang: string,
): string {
  const seen = new Set<string>();
  const merged: string[] = [];

  for (const list of lists) {
    for (const label of list) {
      const key = label.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        merged.push(label);
      }
    }
  }

  return merged.sort((a, b) => a.localeCompare(b, lang)).join(", ");
}
