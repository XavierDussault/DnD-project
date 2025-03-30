import i18next from "i18next";
import AbilityText from "@/locales/interfaces/Character/AbilityText";
import ArmorText from "@/locales/interfaces/Character/ArmorText";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import SkillsText from "@/locales/interfaces/Character/SkillsText";
import ToolsText from "@/locales/interfaces/Character/ToolsText";
import WeaponsText from "@/locales/interfaces/Character/WeaponsText";
import BuilderClassNameText from "@/locales/interfaces/CharacterBuilder/ClassName/BuilderClassNameText";
import { getAverageHitDieValue } from "@/pages/dashboard/Characters/utils/utils";
import {
  CharacterClass,
  OptionGroup,
  ClassFeature,
  Feature,
  CLASSES,
} from "~dtos/constants/classes/character-class";
import { ALL_FIGHTING_STYLES } from "~dtos/constants/fighting-style";
import { Skill, SKILLS } from "~dtos/constants/skills";
import { xpTable } from "~dtos/constants/xp-table";
import { Character, Choices, Proficiencies } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { SourceCategory } from "~dtos/enums/source-category";
import { ALL_TOOLS, THIEVES_TOOLS, Tool } from "~dtos/enums/tools/tool";
import {
  WeaponCategory,
  WeaponGroup,
} from "~dtos/enums/weapons/weapon-classification";
import { HumanoidRace } from "~dtos/enums/enemies/humanoid-race";
import { ClassName } from "~dtos/enums/class-name";
import {
  ELDRITCH_INVOCATIONS,
  EldritchInvocation,
} from "~dtos/enums/eldritch-invocation/eldritch-invocation";
import { PactBoon } from "~dtos/enums/pact-boon";
import { FightingStyleName } from "~dtos/enums/fighting-style-name";
import {
  filterHigherLevels,
  filterPreciseLevelsSpells,
  findMaxSpellLevel,
} from "~dtos/utils/spellsUtils";
import Spell, { ALL_SPELLS } from "~dtos/constants/spells/spell";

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
  return xpTable.reduce(
    (level, requiredXP, i) => (currentXp >= requiredXP ? i + 1 : level),
    20,
  );
}

export function getLevelProgression(currentXp: number) {
  const level = getCurrentLevel(currentXp);
  const previousLevelXp = xpTable[level - 1] ?? 0;
  const currentLevelXp = xpTable[level] ?? 0;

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

  const text: Record<string, string> = i18next.t(
    `characterBuilder:className.${type}`,
    {
      returnObjects: true,
    },
  );

  return (text[option] as string) ?? option;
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
  };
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
  optionGroup: OptionGroup,
  selectedOptions?: Choices,
  currentValue = "",
  proficiencies?: Proficiencies,
) {
  if (optionGroup.isInfinite) {
    return optionGroup.options;
  }
  // TODO ajouter une condition sur AbilityScoreImprovement

  const allSelectedValues = getSelectedChoices(selectedOptions);

  if (optionGroup.type === "expertise") {
    const skillOptions = optionGroup.options.filter(
      (option) =>
        proficiencies?.skills.find((skill) => skill.name === option.value) ??
        option.value === currentValue,
    );

    const thievesToolOption = optionGroup.options.find(
      (option) => option.value === THIEVES_TOOLS.name,
    );

    return thievesToolOption && !allSelectedValues.has(THIEVES_TOOLS.name)
      ? [...skillOptions, thievesToolOption]
      : skillOptions;
  }

  if (optionGroup.type === "languages") {
    const availableOptions = optionGroup.options.filter(
      (option) =>
        !allSelectedValues.has(option.value) || option.value === currentValue,
    );

    return Object.values(SourceCategory).map((source) => ({
      section: source,
      options: availableOptions.filter((option) =>
        CHOOSABLE_LANGUAGES.some(
          (language) =>
            language.name === (option.value as LanguageName) &&
            source === language.source,
        ),
      ),
    }));
  }

  return optionGroup.options.filter(
    (option) =>
      !allSelectedValues.has(option.value) || option.value === currentValue,
  );
}

function filterInvocations(
  invocation: EldritchInvocation,
  warlockLevel: number,
  pactBoon?: PactBoon,
) {
  const prereqs = invocation.prerequisities;

  if (!prereqs) {
    return true;
  }

  const levelValid =
    prereqs.level === undefined || prereqs.level <= warlockLevel;
  const pactValid =
    prereqs.pact === undefined || (pactBoon && prereqs.pact === pactBoon);

  return levelValid && pactValid;
}

export function recalculateOptions(
  character: Character,
  featureName: ClassFeatureName,
  options?: OptionGroup[],
) {
  switch (featureName) {
    case ClassFeatureName.FAVORED_ENEMY: {
      const allSelectedValues = getSelectedChoices(character.choices);
      const humanoidChoice = character.choices?.classSelection.find(
        (choice) => choice.value === "Humanoid",
      );

      if (
        options &&
        allSelectedValues.has("Humanoid") &&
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
        ];
      }
      break;
    }

    case ClassFeatureName.ELDRITCH_INVOCATIONS: {
      const warlockClass = character.classes.find(
        (chosenClass) => chosenClass.name === ClassName.WARLOCK,
      );
      const pactBoonChoice: PactBoon | undefined =
        character.choices?.classSelection.find((choice) =>
          choice.id.includes("pactBoon"),
        )?.value as PactBoon;

      if (warlockClass) {
        const baseChoices = (level: number, times: number) => ({
          isInfinite: false,
          section: "classSelection",
          type: "eldritchInvocation",
          options: ELDRITCH_INVOCATIONS.filter((invocation) =>
            filterInvocations(invocation, warlockClass.level, pactBoonChoice),
          ).map((invocation) => ({
            text: translateOptionText("eldritchInvocation", invocation.name),
            value: invocation.name,
            descriptionEn: invocation.descriptionEn,
            descriptionFr: invocation.descriptionFr,
          })),
          updgrades: { level, times },
        });
        return [
          baseChoices(2, 2),
          ...[5, 7, 9, 12, 15, 18]
            .filter((level) => level <= warlockClass.level)
            .map((level) => baseChoices(level, 1)),
        ];
      }
      break;
    }
    case ClassFeatureName.MAGICAL_SECRETS:
      {
        const bardClass = character.classes.find(
          (chosenClass) => chosenClass.name === ClassName.BARD,
        );

        const referenceClass = CLASSES.find(
          (characterClasse) =>
            characterClasse.type === bardClass?.name &&
            characterClasse.edition === bardClass?.edition,
        );
        if (referenceClass) {
          const maxSpellLevelAvailable = findMaxSpellLevel(
            referenceClass,
            bardClass?.level ?? 1,
          );

          const filteredSpells = ALL_SPELLS.filter((spell) =>
            filterHigherLevels(spell, maxSpellLevelAvailable),
          );

          return options
            ? [
                ...options.map((optionGroup) => ({
                  ...optionGroup,
                  options: filteredSpells.map((spell) => ({
                    text: translateOptionText("spell", spell.name),
                    value: spell.name,
                    descriptionEn: spell.descriptionEn,
                    descriptionFr: spell.descriptionFr,
                  })),
                })),
              ]
            : [];
        }
      }
      break;
    case ClassFeatureName.SPELL_MASTERY: {
      // TODO also check if the spell is already selected in the spell list (character.spells)

      const chosenSpells = [
        ...character.choices.classSelection.filter((choice) =>
          choice.id.includes("spell."),
        ),
      ];

      const matchingSpells = chosenSpells.map((spell) =>
        ALL_SPELLS.find(
          (referenceSpell) => referenceSpell.name === spell.value,
        ),
      );

      return options
        ? [
            ...options.map((optionGroup, index) => ({
              ...optionGroup,
              options: (
                matchingSpells.filter(
                  (spell) =>
                    spell && filterPreciseLevelsSpells(spell, [index + 1]),
                ) as Spell[]
              ).map((spell) => ({
                text: translateOptionText("spell", spell.name),
                value: spell.name,
                descriptionEn: spell.descriptionEn,
                descriptionFr: spell.descriptionFr,
              })),
            })),
          ]
        : [];
    }

    case ClassFeatureName.SIGNATURE_SPELLS: {
      // TODO also check if the spell is already selected in the spell list (character.spells)

      const chosenSpells = [
        ...character.choices.classSelection.filter((choice) =>
          choice.id.includes("spell."),
        ),
      ];

      const matchingSpells = chosenSpells.map((spell) =>
        ALL_SPELLS.find(
          (referenceSpell) => referenceSpell.name === spell.value,
        ),
      );

      return options
        ? [
            ...options.map((optionGroup) => ({
              ...optionGroup,
              options: (
                matchingSpells.filter(
                  (spell) => spell && filterPreciseLevelsSpells(spell, [3]),
                ) as Spell[]
              ).map((spell) => ({
                text: translateOptionText("spell", spell.name),
                value: spell.name,
                descriptionEn: spell.descriptionEn,
                descriptionFr: spell.descriptionFr,
              })),
            })),
          ]
        : [];
    }
    default:
      break;
  }
  return options;
}
