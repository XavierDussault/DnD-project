import { SUPERIOR_TECHNIQUE } from "~dtos/constants/fighting-style";
import {
  ACROBATICS,
  ATHLETICS,
  STEALTH,
  SURVIVAL,
} from "~dtos/constants/skills";
import { SpellName } from "~dtos/constants/spells/basic-rules-2014/spell-name";
import { ALL_SPELLS } from "~dtos/constants/spells/spell";
import { getFeatOptions } from "~dtos/constants/utils/common-choice-utils";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { ELDRITCH_INVOCATIONS } from "~dtos/enums/eldritch-invocation/eldritch-invocation";
import { HumanoidRace } from "~dtos/enums/enemies/humanoid-race";
import { ELEMENT_DISCIPLINES } from "~dtos/enums/four-elements-disciplines/four-elements-disciplines";
import { FourElementsDisciplineName } from "~dtos/enums/four-elements-disciplines/four-elements-disciplines-name";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SubClassFeatureName } from "~dtos/enums/subclass-feature-name";
import { OptionGroup } from "~dtos/types/options.type";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import {
  filterHigherLevels,
  filterPreciseLevelsSpells,
  filterSpellClass,
  findMaxSpellLevel,
} from "~dtos/utils/spellsUtils";
import {
  getSelectedChoices,
  translateOptionText,
} from "../../../builder.utils";
import { recalculateFeatOptions } from "../../Species/utils/speciesOptionsUtils";

export function buildClassOptionId(
  optionGroup: OptionGroup,
  characterClassName: ClassName | undefined,
  featurePath: string,
  groupIndex: number,
  choiceIndex: number,
) {
  const upgradeLevel = optionGroup.upgrades.level ?? 0;
  return `${optionGroup.type}.${characterClassName}.${featurePath}.lv${upgradeLevel}.${groupIndex}.${choiceIndex}`;
}

export function isClassGroupActive(
  optionGroup: OptionGroup,
  classLevel?: number,
) {
  return (optionGroup.upgrades.level ?? 0) <= (classLevel ?? 0);
}

function recalculateFightingStyleOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  const allSelectedValues = getSelectedChoices(character);
  const superiorTechniqueChoice = character.choices?.classSelection.find(
    (choice) => choice.value === "Superior Technique",
  );

  if (
    options &&
    allSelectedValues.has("fightingStyle:Superior Technique") &&
    options[0]?.upgrades.level === superiorTechniqueChoice?.level
  ) {
    return [...options].concat(...(SUPERIOR_TECHNIQUE.options ?? []));
  }
  return options;
}

function recalculateFavoredEnemyOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  const allSelectedValues = getSelectedChoices(character);
  const humanoidChoice = character.choices?.classSelection.find(
    (choice) => choice.value === "Humanoid",
  );

  if (
    options &&
    allSelectedValues.has("favoredEnemy:Humanoid") &&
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
  if (warlockClass) {
    const baseChoices = (level: number, times: number): OptionGroup => ({
      isInfinite: false,
      section: "classSelection",
      type: "eldritchInvocation",
      options: ELDRITCH_INVOCATIONS.filter(
        (invocation) =>
          !invocation.prerequisities || invocation.prerequisities(character),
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
              className: ClassName.BARD,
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
      .filter(({ spell }) =>
        filterPreciseLevelsSpells(spell, filterLevels ?? [index + 1]),
      )
      .map(({ spell }) => ({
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

function recalculateAspectOfTheBeastOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  const totemAspectChoice = character.choices?.classSelection.find(
    (choice) =>
      choice.id.includes(SubClassFeatureName.ASPECT_OF_THE_BEAST) &&
      choice.value === "Tiger",
  );

  if (options && totemAspectChoice) {
    return [
      ...options,
      {
        isInfinite: false,
        section: "classSelection",
        type: "skills",
        options: [ATHLETICS, ACROBATICS, STEALTH, SURVIVAL].map((skill) => ({
          text: translateOptionText("skills", skill.name, "className"),
          value: skill.name,
        })),
        upgrades: {
          level: totemAspectChoice?.level ?? 0,
          times: 2,
        },
      },
    ];
  }

  return options;
}

function recalculateImprovedMinorIllusionOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  if (
    character.spellbook.some(
      ({ spell }) => spell.name === SpellName.MINOR_ILLUSION,
    )
  ) {
    return [
      ...(options ?? []),
      {
        isInfinite: false,
        section: "classSelection",
        type: "spell",
        options: ALL_SPELLS.filter(
          (spell) =>
            filterPreciseLevelsSpells(spell, [0]) &&
            filterSpellClass(spell, ClassName.WIZARD),
        ).map((spell) => ({
          text: translateOptionText("spell", spell.name, "className"),
          value: spell.name,
          className: ClassName.WIZARD,
          descriptionEn: spell.descriptionEn,
          descriptionFr: spell.descriptionFr,
        })),
        upgrades: { level: 2, times: 1 },
      },
    ];
  }
  return options;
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
          (discipline.level === undefined ||
            discipline.level <= monkClass.level) &&
          discipline.name !== FourElementsDisciplineName.ELEMENTAL_ATTUNEMENT,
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
      baseChoices(3, 1),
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
  options: OptionGroup[] = [],
): OptionGroup[] | undefined {
  switch (featureName) {
    case ClassFeatureName.ABILITY_SCORE_IMPROVEMENT:
      return recalculateAbilityScoreImprovementOptions(
        character,
        classLevel,
        featureName,
        options,
      );
    case ClassFeatureName.FIGHTING_STYLE:
      return recalculateFightingStyleOptions(character, options);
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
    case SubClassFeatureName.ASPECT_OF_THE_BEAST:
      return recalculateAspectOfTheBeastOptions(character, options);
    case SubClassFeatureName.IMPROVED_MINOR_ILLUSION:
      return recalculateImprovedMinorIllusionOptions(character, options);
    case SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS:
      return recalculateElementDisciplineOptions(character);
    default:
      return options;
  }
}
function recalculateAbilityScoreImprovementOptions(
  character: Character,
  classLevel: ClassLevel,
  featureName: ClassFeatureName | SubClassFeatureName,
  options: OptionGroup[],
): OptionGroup[] | undefined {
  const currentlevel = options[0]?.upgrades?.level;

  const currentLevelAbilityImprovementChoice =
    character.choices.classSelection.find(
      (choice) =>
        choice.id.includes(`${featureName}.${classLevel.name}`) &&
        choice.id.includes(currentlevel?.toString() ?? ""),
    );

  if (
    currentLevelAbilityImprovementChoice?.value ===
    ClassFeatureName.ABILITY_SCORE_IMPROVEMENT
  ) {
    return [
      ...options,
      {
        section: "classSelection",
        type: "abilityScores",
        isInfinite: true,
        upgrades: { level: currentlevel, times: 2 },
        options: Object.values(Ability).map((ability) => ({
          value: ability,
          text: translateOptionText("abilityScores", ability, "className"),
        })),
      },
    ];
  }
  if (currentLevelAbilityImprovementChoice?.value === SpeciesFeatureName.FEAT) {
    const featOptions = getFeatOptions("classSelection", currentlevel);

    return [
      ...options,
      ...recalculateFeatOptions(
        character,
        [featOptions],
        "classSelection",
        currentlevel,
      ),
    ];
  }

  return options;
}
