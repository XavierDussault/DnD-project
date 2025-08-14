import {
  Option,
  OptionGroup,
  SectionedOptions,
} from "~dtos/constants/classes/character-class";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { Choices, Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import {
  EldritchInvocation,
  ELDRITCH_INVOCATIONS,
} from "~dtos/enums/eldritch-invocation/eldritch-invocation";
import { HumanoidRace } from "~dtos/enums/enemies/humanoid-race";
import { LanguageName } from "~dtos/enums/languages/language-name";
import { CHOOSABLE_LANGUAGES } from "~dtos/enums/languages/languages";
import { PactBoon } from "~dtos/enums/pact-boon";
import { SourceCategory } from "~dtos/enums/source-category";
import { THIEVES_TOOLS } from "~dtos/enums/tools/tool";
import {
  findMaxSpellLevel,
  filterHigherLevels,
  filterPreciseLevelsSpells,
  equalsSpell,
} from "~dtos/utils/spellsUtils";
import {
  getSelectedChoices,
  translateOptionText,
} from "../../../builder.utils";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { Ability } from "~dtos/enums/ability";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { ELEMENT_DISCIPLINES } from "~dtos/enums/four-elements-disciplines/four-elements-disciplines";
import { BACKGROUNDS } from "~dtos/constants/background/background";
import { BackgroundName } from "~dtos/enums/background/background-name";
import { mapSourceToSourceCategory } from "../../Background/utils/backgroundUtils";

export function getAvailableOptions(
  optionGroup: OptionGroup,
  character: Character,
  selectedOptions?: Choices,
  currentValue = "",
): Option[] | SectionedOptions[] {
  if (optionGroup.type === "abilityScores") {
    return optionGroup.options.filter(
      (option) =>
        option.value === currentValue ||
        character?.abilityScores[option.value as Ability] < 20,
    );
  }

  if (optionGroup.isInfinite) {
    return optionGroup.options;
  }

  const allSelectedValues = getSelectedChoices(character, selectedOptions);

  if (optionGroup.type === "expertise") {
    const skillsProficiencies = character?.proficiencies.skills;

    const skillOptions = optionGroup.options
      .filter(
        (option) =>
          (skillsProficiencies?.some((skill) => skill.name === option.value) &&
            !selectedOptions?.classSelection.some(
              (choice) =>
                choice.id.includes("expertise.") &&
                choice.value === option.value,
            )) ||
          option.value === currentValue,
      )
      .map((option) => ({
        value: option.value,
        text: translateOptionText("skills", option.value, "className"),
      }));

    const thievesToolOption = optionGroup.options.find(
      (option) => option.value === THIEVES_TOOLS.name,
    );

    return thievesToolOption && !allSelectedValues.has(THIEVES_TOOLS.name)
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

  if (optionGroup.type === "background") {
    const availableOptions = optionGroup.options.filter(
      (option) =>
        !allSelectedValues.has(option.value) || option.value === currentValue,
    );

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

  if (optionGroup.type === "spell") {
    const spells = character?.spells ?? [];

    return optionGroup.options.filter(
      (option) =>
        (!allSelectedValues.has(option.value) ||
          option.value === currentValue) &&
        !spells.some((characterSpell) =>
          equalsSpell(characterSpell, { name: option.value }),
        ),
    );
  }
  if (optionGroup.type === "savingThrows" || optionGroup.type === "Resilient") {
    return optionGroup.options.filter(
      (option) =>
        option.value === currentValue ||
        !character.proficiencies.savingThrows.some(
          (ability) => ability === option.value,
        ),
    );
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

function recalculateFavoredEnemyOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  const allSelectedValues = getSelectedChoices(character, character.choices);
  const humanoidChoice = character.choices?.classSelection.find(
    (choice) => choice.value === "Humanoid",
  );

  if (
    options &&
    allSelectedValues.has("Humanoid") &&
    options[0]?.upgrades.level === humanoidChoice?.level
  ) {
    return [
      ...options,
      {
        isInfinite: false,
        section: "classSelection",
        type: "humanoid",
        options: Object.values(HumanoidRace).map((race) => ({
          text: translateOptionText("humanoid", race, "className"),
          value: race,
        })),
        upgrades: {
          level: humanoidChoice?.level ?? 0,
          times: 2,
        },
      },
    ];
  }
  return options;
}

function recalculateEldritchInvocationsOptions(character: Character) {
  const warlockClass = character.classes.find(
    (chosenClass) => chosenClass.name === ClassName.WARLOCK,
  );
  const pactBoonChoice: PactBoon | undefined =
    character.choices?.classSelection.find((choice) =>
      choice.id.includes("pactBoon"),
    )?.value as PactBoon;

  if (warlockClass) {
    const baseChoices = (level: number, times: number): OptionGroup => ({
      isInfinite: false,
      section: "classSelection",
      type: "eldritchInvocation",
      options: ELDRITCH_INVOCATIONS.filter((invocation) =>
        filterInvocations(invocation, warlockClass.level, pactBoonChoice),
      ).map((invocation) => ({
        text: translateOptionText(
          "eldritchInvocation",
          invocation.name,
          "className",
        ),
        value: invocation.name,
        descriptionEn: invocation.descriptionEn,
        descriptionFr: invocation.descriptionFr,
      })),
      upgrades: { level, times },
    });
    return [
      baseChoices(2, 2),
      ...[5, 7, 9, 12, 15, 18]
        .filter((level) => level <= warlockClass.level)
        .map((level) => baseChoices(level, 1)),
    ];
  }
  return [];
}

function recalculateMagicalSecretsOptions(
  character: Character,
  options?: OptionGroup[],
) {
  const bardClass = character.classes.find(
    (chosenClass) => chosenClass.name === ClassName.BARD,
  );

  const referenceClass =
    bardClass && findReferenceClass(bardClass.name, bardClass.edition);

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
              text: translateOptionText("spell", spell.name, "className"),
              value: spell.name,
              descriptionEn: spell.descriptionEn,
              descriptionFr: spell.descriptionFr,
            })),
          })),
        ]
      : [];
  }
  return [];
}

function recalculateSpellOptions(
  character: Character,
  options: OptionGroup[] = [],
  filterLevels?: number[],
): OptionGroup[] {
  return options.map((optionGroup, index) => ({
    ...optionGroup,
    options: character.spells
      .filter((spell) =>
        filterPreciseLevelsSpells(spell, filterLevels ?? [index + 1]),
      )
      .map((spell) => ({
        text: translateOptionText("spell", spell.name, "className"),
        value: spell.name,
        descriptionEn: spell.descriptionEn,
        descriptionFr: spell.descriptionFr,
      })),
  }));
}

function recalculateSpellMasteryOptions(
  character: Character,
  options?: OptionGroup[],
) {
  return recalculateSpellOptions(character, options);
}

function recalculateSignatureSpellsOptions(
  character: Character,
  options?: OptionGroup[],
) {
  return recalculateSpellOptions(character, options, [3]);
}

function recalculateSubclassOptions(classLevel: ClassLevel): OptionGroup[] {
  const referenceClass = findReferenceClass(
    classLevel.name,
    classLevel.edition,
  );
  const subclassLevel = referenceClass?.features.find(
    (feature) => feature.name === ClassFeatureName.SUBCLASS,
  )?.levels[0];

  return [
    {
      isInfinite: false,
      type: "subclass",
      section: "classSelection",
      upgrades: { level: subclassLevel ?? 1, times: 1 },
      options:
        referenceClass?.subclasses.map((subclass) => ({
          text: translateOptionText("subclasses", subclass.name, "className"),
          value: subclass.name,
          descriptionFr: subclass.descriptionFr,
          descriptionEn: subclass.descriptionEn,
        })) ?? [],
    },
  ];
}

function recalculateElementDisciplineOptions(character: Character) {
  const monkClass = character.classes.find(
    (chosenClass) => chosenClass.name === ClassName.MONK,
  );

  if (monkClass) {
    const baseChoices = (level: number, times: number): OptionGroup => ({
      isInfinite: false,
      section: "classSelection",
      type: "elementDiscipline",
      options: ELEMENT_DISCIPLINES.filter(
        (discipline) =>
          discipline.level === undefined || discipline.level <= monkClass.level,
      ).map((discipline) => ({
        text: translateOptionText(
          "elementDiscipline",
          discipline.name,
          "className",
        ),
        value: discipline.name,
        descriptionEn: discipline.descriptionEn,
        descriptionFr: discipline.descriptionFr,
      })),
      upgrades: { level, times },
    });
    return [
      baseChoices(3, 2),
      ...[6, 11, 17]
        .filter((level) => level <= monkClass.level)
        .map((level) => baseChoices(level, 1)),
    ];
  }
  return [];
}

export function recalculateClassOptions(
  character: Character,
  classLevel: ClassLevel,
  featureName: ClassFeatureName | SubClassFeatureName,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  switch (featureName) {
    case ClassFeatureName.FAVORED_ENEMY:
      return recalculateFavoredEnemyOptions(character, options);
    case ClassFeatureName.ELDRITCH_INVOCATIONS:
      return recalculateEldritchInvocationsOptions(character);
    case ClassFeatureName.MAGICAL_SECRETS:
    case SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS:
      return recalculateMagicalSecretsOptions(character, options);
    case ClassFeatureName.SPELL_MASTERY:
      return recalculateSpellMasteryOptions(character, options);
    case ClassFeatureName.SIGNATURE_SPELLS:
      return recalculateSignatureSpellsOptions(character, options);
    case ClassFeatureName.SUBCLASS:
      return recalculateSubclassOptions(classLevel);
    case SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS:
      return recalculateElementDisciplineOptions(character);
    default:
      return options;
  }
}
