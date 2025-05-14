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
