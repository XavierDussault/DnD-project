import { OptionGroup, CLASSES } from "~dtos/constants/classes/character-class";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import Spell, { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { Choices, Proficiencies, Character } from "~dtos/dto/character-dto";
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
} from "~dtos/utils/spellsUtils";
import { translateOptionText } from "./utils";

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

function recalculateFavoredEnemyOptions(
  character: Character,
  options?: OptionGroup[],
) {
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
  return [];
}

function recalculateMagicalSecretsOptions(
  character: Character,
  options?: OptionGroup[],
) {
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
  return [];
}

function recalculateSpellOptions(
  character: Character,
  options: OptionGroup[] = [],
  filterLevels?: number[],
): OptionGroup[] {
  // TODO also check if the spell is already selected in the spell list (character.spells)
  const chosenSpells = character.choices.classSelection.filter((choice) =>
    choice.id.includes("spell."),
  );

  const matchingSpells = chosenSpells
    .map((spell) =>
      ALL_SPELLS.find(
        (refSpell) => refSpell.name === (spell.value as SpellName),
      ),
    )
    .filter(Boolean) as Spell[];

  return options.map((optionGroup, index) => ({
    ...optionGroup,
    options: matchingSpells
      .filter((spell) =>
        filterPreciseLevelsSpells(spell, filterLevels ?? [index + 1]),
      )
      .map((spell) => ({
        text: translateOptionText("spell", spell.name),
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

export function recalculateOptions(
  character: Character,
  featureName: ClassFeatureName,
  options?: OptionGroup[],
) {
  switch (featureName) {
    case ClassFeatureName.FAVORED_ENEMY:
      return recalculateFavoredEnemyOptions(character, options);
    case ClassFeatureName.ELDRITCH_INVOCATIONS:
      return recalculateEldritchInvocationsOptions(character);
    case ClassFeatureName.MAGICAL_SECRETS:
      return recalculateMagicalSecretsOptions(character, options);
    case ClassFeatureName.SPELL_MASTERY:
      return recalculateSpellMasteryOptions(character, options);
    case ClassFeatureName.SIGNATURE_SPELLS:
      return recalculateSignatureSpellsOptions(character, options);
    default:
      return options;
  }
}
