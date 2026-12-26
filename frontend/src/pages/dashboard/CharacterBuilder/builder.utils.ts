import i18next from "i18next";
import { BACKGROUNDS } from "~dtos/constants/background/background";
import { THIEVES_TOOLS } from "~dtos/constants/equipment/tool";
import { ALL_FIGHTING_STYLES } from "~dtos/constants/fighting-style";
import { Skill } from "~dtos/constants/skills";
import { getTotalAbilityScore } from "~dtos/constants/utils/abilities-utils";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import Money from "~dtos/dto/money";
import { Ability } from "~dtos/enums/ability";
import { ArmorType } from "~dtos/enums/armor-type";
import { BackgroundName } from "~dtos/enums/background/background-name";
import {
  WeaponCategory,
  WeaponGroupName,
} from "~dtos/enums/equipment/weapon-classification";
import { FightingStyleName } from "~dtos/enums/fighting-style-name";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { CHOOSABLE_LANGUAGES, Language } from "~dtos/enums/languages/languages";
import { SourceCategory } from "~dtos/enums/source-category";
import {
  DescribedOption,
  Option,
  OptionGroup,
  SectionedOptions,
} from "~dtos/types/options.type";
import { Tool } from "~dtos/types/tool.type";
import { getAbilityMaxScore } from "~dtos/utils/optionEffectsUtils";
import { equalsSpell } from "~dtos/utils/spellsUtils";
import { mapSourceToSourceCategory } from "../Characters/utils/sourceUtils";

export function getSelectedChoices(character: Character): Set<string> {
  const selectedOptions = character.choices;

  const selectedValues = selectedOptions
    ? [
        selectedOptions.classSelection,
        selectedOptions.background,
        selectedOptions.species,
        selectedOptions.abilityScores,
      ]
        .flat()
        .map((choice) => {
          const type = choice.id.split(".")[0];

          return `${type}:${choice.value}`;
        })
    : [];

  const entries = Object.entries(character.proficiencies) as [
    keyof Character["proficiencies"],
    readonly (
      | ArmorType
      | WeaponCategory
      | WeaponGroupName
      | Ability
      | Tool
      | Skill
      | Language
    )[],
  ][];
  const proficiencies = entries.flatMap(([type, values]) =>
    values.map((v) => `${type}:${typeof v === "string" ? v : v.name}`),
  );
  return new Set([...selectedValues, ...proficiencies]);
}

export function translateOptionText(
  type: string,
  option: string,
  section: string,
) {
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

  const text = i18next.t(`characterBuilder:${section}.${type}`, {
    returnObjects: true,
  }) as Record<string, string>;

  return text[option] ?? option;
}

const keepCurrent = (option: Option, currentValue: string) =>
  option.value === currentValue;

function getAvailableAbilityScores(
  character: Character,
  optionGroup: OptionGroup,
  currentValue: string,
  equippedItems: Inventory["items"],
) {
  return optionGroup.options.filter(
    (option) =>
      keepCurrent(option, currentValue) ||
      getTotalAbilityScore(
        option.value as Ability,
        equippedItems,
        character?.abilityScores,
      ) < getAbilityMaxScore(character, option.value as Ability),
  );
}

function getAvailableExpertise(
  character: Character,
  optionGroup: OptionGroup,
  currentValue: string,
) {
  const allSelectedValues = getSelectedChoices(character);

  const skillsProficiencies = character?.proficiencies.skills;

  const skillOptions = optionGroup.options
    .filter(
      (option) =>
        keepCurrent(option, currentValue) ||
        (skillsProficiencies?.some((skill) => skill.name === option.value) &&
          !character.choices?.classSelection.some(
            (choice) =>
              choice.id.includes("expertise.") && choice.value === option.value,
          )),
    )
    .map((option) => ({
      value: option.value,
      text: translateOptionText("skills", option.value, "className"),
    }));

  const thievesToolOption = optionGroup.options.find(
    (option) => option.value === THIEVES_TOOLS.name,
  );

  const canSelectThievesTools =
    thievesToolOption &&
    !allSelectedValues.has(`expertise:${THIEVES_TOOLS.name}`);

  return canSelectThievesTools
    ? [
        ...skillOptions,
        {
          ...thievesToolOption,
          text: translateOptionText(
            "tools",
            thievesToolOption.value,
            "className",
          ),
        },
      ]
    : skillOptions;
}

function getAvailableSpells(
  character: Character,
  optionGroup: OptionGroup,
  currentValue: string,
) {
  const spells = character?.spells ?? [];

  const isCharacterSpell = (option: Option) =>
    spells.some(({ spell: characterSpell }) =>
      equalsSpell(characterSpell, { name: option.value }),
    );

  return optionGroup.options.filter(
    (option) =>
      (isNotSelectedOrIsCurrent(
        character,
        option,
        optionGroup.type,
        currentValue,
      ) &&
        !isCharacterSpell(option)) ||
      (keepCurrent(option, currentValue) && isCharacterSpell(option)),
  );
}

function getAvailableSavingThrows(
  character: Character,
  optionGroup: OptionGroup,
  currentValue: string,
) {
  return optionGroup.options.filter(
    (option) =>
      keepCurrent(option, currentValue) ||
      !character.proficiencies.savingThrows.includes(option.value as Ability),
  );
}

function getAvailableStandardArrayAbilities(
  character: Character,
  optionGroup: OptionGroup,
  currentValue: string,
) {
  const allSelectedValues = getSelectedChoices(character);

  return optionGroup.options.filter(
    (option) =>
      keepCurrent(option, currentValue) ||
      !allSelectedValues.has(`abilityScores:${option.value}`),
  );
}

function getAvailableRollAbilities(
  character: Character,
  optionGroup: OptionGroup,
  fieldId: string,
  currentValue: string,
) {
  const allSelectedValues = getSelectedChoices(character);

  const diceGroupId = fieldId.split(".")[2] ?? "";

  return optionGroup.options.filter(
    (option) =>
      keepCurrent(option, currentValue) ||
      !character.choices.abilityScores
        .filter((choice) => choice.id.includes(diceGroupId))
        .some((choice) => choice.value === option.value) ||
      allSelectedValues.has(`abilities:${currentValue}`),
  );
}

function filterPossibleChoices(
  character: Character,
  optionGroup: OptionGroup,
  currentValue: string,
) {
  return optionGroup.options.filter((option) =>
    isNotSelectedOrIsCurrent(character, option, optionGroup.type, currentValue),
  );
}

const isNotSelectedOrIsCurrent = (
  character: Character,
  option: Option,
  groupType: string,
  currentValue: string,
) => {
  const allSelectedValues = getSelectedChoices(character);

  return (
    keepCurrent(option, currentValue) ||
    !allSelectedValues.has(`${groupType}:${option.value}`)
  );
};

function mapToSectionedOptions(
  groupType: string,
  availableOptions: (Option | DescribedOption)[],
): Option[] | SectionedOptions[] {
  if (groupType === "languages") {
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

  if (groupType === "background") {
    return Object.values(SourceCategory).map((source) => ({
      section: source,
      options: availableOptions.filter((option) =>
        BACKGROUNDS.some(
          (background) =>
            background.name === (option.value as BackgroundName) &&
            source ===
              mapSourceToSourceCategory(background.source, background.edition),
        ),
      ),
    }));
  }
  return availableOptions;
}

export function getAvailableOptions(
  optionGroup: OptionGroup,
  character: Character,
  fieldId: string,
  equippedItems: Inventory["items"],
  currentValue = "",
) {
  if (optionGroup.type === "abilityScores") {
    return getAvailableAbilityScores(
      character,
      optionGroup,
      currentValue,
      equippedItems,
    );
  }

  if (optionGroup.isInfinite) {
    return optionGroup.options;
  }

  if (optionGroup.type === "expertise") {
    return getAvailableExpertise(character, optionGroup, currentValue);
  }

  if (optionGroup.type === "spell") {
    return getAvailableSpells(character, optionGroup, currentValue);
  }

  if (optionGroup.type === "savingThrows" || optionGroup.type === "Resilient") {
    return getAvailableSavingThrows(character, optionGroup, currentValue);
  }

  if (optionGroup.type === "baseScore") {
    return getAvailableStandardArrayAbilities(
      character,
      optionGroup,
      currentValue,
    );
  }

  if (optionGroup.type === "abilities") {
    return getAvailableRollAbilities(
      character,
      optionGroup,
      fieldId,
      currentValue,
    );
  }

  return mapToSectionedOptions(
    optionGroup.type,
    filterPossibleChoices(character, optionGroup, currentValue),
  );
}

export function filterWithLanguageQueryText(name: string, query: string) {
  if (!query) {
    return true;
  }
  const localSpellName = name.toLocaleLowerCase();
  const formattedQuery = query.toLowerCase();
  if (localSpellName.includes(formattedQuery)) {
    return true;
  }
  const splittedSpellName = localSpellName.split(" ");
  const splittedChars = formattedQuery.split("");

  if (splittedSpellName.length >= splittedChars.length) {
    return splittedChars.length === 1
      ? splittedSpellName.some((word) =>
          word.startsWith(splittedChars[0] ?? ""),
        )
      : splittedSpellName.every((word, index) =>
          word.startsWith(splittedChars[index] ?? ""),
        );
  }

  return false;
}
interface Choice {
  id: string;
  value?: unknown;
}

interface Params {
  readonly optionsGroup: OptionGroup[];
  readonly selectedChoices: Choice[] | undefined;
  readonly buildId: (
    optionGroup: OptionGroup,
    groupIndex: number,
    choiceIndex: number,
  ) => string;
  readonly isGroupActive?: (optionGroup: OptionGroup) => boolean;
}

export function getIsMissingValue({
  optionsGroup,
  selectedChoices,
  buildId,
  isGroupActive = () => true,
}: Params): boolean {
  return optionsGroup.some((optionGroup, groupIndex) => {
    if (!isGroupActive(optionGroup)) {
      return false;
    }
    return Array.from({ length: optionGroup.upgrades.times }).some((_, i) => {
      const id = buildId(optionGroup, groupIndex, i);
      return !selectedChoices?.find((choice) => choice.id === id)?.value;
    });
  });
}

export function formatCurrency(cost: Money) {
  if (cost.value === 0) {
    return "";
  }

  const moreValue = cost.value >= 10 ? "minimum" : "";
  return `(${cost.value} ${cost.currency} ${moreValue})`;
}
