import { CLASSES } from "~dtos/constants/classes/character-class";
import { SUBCLASSES } from "~dtos/constants/subClasses/subclasses";
import { Character, Choices, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { SubClassName } from "~dtos/enums/subclass-name";
import {
  CharacterClass,
  ClassFeature,
  SubClass,
} from "~dtos/types/character-class.type";

export function findReferenceClass(className: ClassName, edition = 2014) {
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

export function findChosenSubclass(
  { classSelection }: Choices,
  { subclasses }: CharacterClass,
): SubClass | undefined {
  return subclasses.find(({ name }) =>
    classSelection.some(
      ({ id, value }) => id.includes("subclass") && value === name,
    ),
  );
}

export function getReferenceClass(
  character: Character,
  className: ClassName,
  edition?: number,
): { matchingClass: ClassLevel | null; referenceClass: CharacterClass | null } {
  let referenceClass = findReferenceClass(className, edition);
  const matchingClass = character.classes.find(
    (classLevel) => classLevel.name === className,
  );
  if (!referenceClass && matchingClass) {
    referenceClass = findReferenceClass(
      matchingClass?.name,
      matchingClass?.edition,
    );
    return { matchingClass, referenceClass: referenceClass ?? null };
  }

  return {
    matchingClass: matchingClass ?? null,
    referenceClass: referenceClass ?? null,
  };
}

export function getClassesAndSubclasses({
  classes,
  choices,
}: {
  classes: ClassLevel[];
  choices: Choices;
}) {
  const characterClasses: { characterClass: CharacterClass; level: number }[] =
    classes
      .map((characterClass) => ({
        characterClass: findReferenceClass(
          characterClass.name,
          characterClass.edition,
        ),
        level: characterClass.level,
      }))
      .filter(
        (entry): entry is { characterClass: CharacterClass; level: number } =>
          entry.characterClass !== undefined,
      );

  const subClasses: { characterClass: SubClass; level: number }[] =
    choices.classSelection
      .filter((choice) => choice.id.includes("subclass."))
      .map((choice) => {
        const parentCharacterClass = characterClasses.find(
          ({ characterClass }) =>
            characterClass.subclasses.some(
              (subclass) => subclass.name === choice.value,
            ),
        );

        return {
          characterClass: findReferenceSubClass(
            choice.value as SubClassName,
            parentCharacterClass?.characterClass?.edition,
          ),
          level: parentCharacterClass?.level,
        };
      })
      .filter(
        (entry): entry is { characterClass: SubClass; level: number } =>
          entry.characterClass !== undefined && entry.level !== undefined,
      );

  return { characterClasses, subClasses };
}

export function expandFeatureByLevel(
  feature: ClassFeature,
  applicableLevel: number,
): ClassFeature {
  return {
    ...feature,
    options: feature.options?.map((choice) => ({
      ...choice,
      upgrades: {
        level:
          choice.upgrades.level === 0 ? applicableLevel : choice.upgrades.level,
        times: choice.upgrades.times,
      },
    })),
  };
}
