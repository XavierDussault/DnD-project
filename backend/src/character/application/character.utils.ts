import { ClassName } from '~dtos/enums/class-name';
import { CharacterClass } from '~dtos/types/character-class.type';
import { findReferenceClass } from '~dtos/utils/classNameUtils';
import { Character, ClassLevel } from '../domain/character';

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
  const matchingClass = character.classes.find(
    (classLevel) => classLevel.name === className,
  );
  if (!referenceClass) {
    referenceClass = findReferenceClass(
      matchingClass?.name,
      matchingClass?.edition,
    );
    return { matchingClass, referenceClass };
  }

  return { matchingClass: matchingClass ?? null, referenceClass };
}
