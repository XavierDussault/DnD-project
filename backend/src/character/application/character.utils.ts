import { ClassName } from '~dtos/enums/class-name';
import { Character, ClassLevel } from '../domain/character';
import { CharacterClass, Class } from '~dtos/constants/classes/character-class';
import {
  findReferenceClass,
  findReferenceSubClass,
} from '~dtos/utils/classNameUtils';
import { SubClassName } from '~dtos/enums/subclass-name';

export function addOrUpdateItem<T>(
  array: T[],
  predicate: (item: T) => boolean,
  newItem: T,
): T[] {
  const index = array.findIndex(predicate);

  if (index !== -1) {
    array[index] = newItem;
    return array;
  }
  return [...array, newItem];
}

export function removeItem<T>(
  array: T[],
  predicate: (item: T) => boolean,
): T[] {
  return array.filter((item) => !predicate(item));
}

export function getReferenceClass(
  character: Character,
  className: ClassName,
  edition?: number,
): { matchingClass: ClassLevel; referenceClass: CharacterClass } {
  let referenceClass = findReferenceClass(className, edition);
  if (!referenceClass) {
    const matchingClass = character.classes.find(
      (classLevel) => classLevel.name === className,
    );

    referenceClass = findReferenceClass(
      matchingClass?.name,
      matchingClass?.edition,
    );
    return { matchingClass, referenceClass };
  }

  return { matchingClass: null, referenceClass };
}

export function getClassesAndSubclasses(character: Character) {
  const characterClasses: {
    characterClass: CharacterClass;
    level: number;
  }[] = character.classes.map((characterClass) => ({
    characterClass: findReferenceClass(
      characterClass.name,
      characterClass.edition,
    ),
    level: characterClass.level,
  }));

  const subClasses: {
    characterClass: Class;
    level: number;
  }[] = character.choices.classSelection
    .filter((choice) => choice.id.includes('subclass.'))
    .map((choice) => {
      const parentCharacterClass = characterClasses.find((characterClass) =>
        characterClass.characterClass.subclasses.some(
          (subclass) => subclass.name === choice.value,
        ),
      );

      return {
        characterClass: findReferenceSubClass(
          choice.value as SubClassName,
          parentCharacterClass.characterClass.edition,
        ),
        level: parentCharacterClass.level,
      };
    });

  return { characterClasses, subClasses };
}
