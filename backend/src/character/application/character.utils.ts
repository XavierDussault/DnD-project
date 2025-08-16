import { ClassName } from '~dtos/enums/class-name';
import { Character, ClassLevel } from '../domain/character';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { findReferenceClass } from '~dtos/utils/classNameUtils';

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
