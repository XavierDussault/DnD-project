import {
  addOrUpdateItem,
  removeItem,
} from 'src/character/application/character.utils';

describe('addOrUpdateItem', () => {
  it('should update an existing item when predicate matches', () => {
    const array = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ];
    const updated = addOrUpdateItem(array, (item) => item.id === 2, {
      id: 2,
      name: 'Bobby',
    });

    expect(updated).toEqual([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bobby' },
    ]);
  });

  it('should add the new item if predicate does not match any item', () => {
    const array = [{ id: 1, name: 'Alice' }];
    const updated = addOrUpdateItem(array, (item) => item.id === 2, {
      id: 2,
      name: 'Bob',
    });

    expect(updated).toEqual([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ]);
  });

  it('should work with primitive types', () => {
    const array = [1, 2, 3];
    const updated = addOrUpdateItem(array, (n) => n === 2, 42);

    expect(updated).toEqual([1, 42, 3]);
  });

  it('should add new primitive if not found', () => {
    const array = [1, 2];
    const updated = addOrUpdateItem(array, (n) => n === 3, 3);

    expect(updated).toEqual([1, 2, 3]);
  });
});

describe('removeItem', () => {
  it('should remove item matching predicate', () => {
    const array = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ];
    const result = removeItem(array, (item) => item.id === 2);

    expect(result).toEqual([{ id: 1, name: 'Alice' }]);
  });

  it('should return the same array if no match is found', () => {
    const array = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ];
    const result = removeItem(array, (item) => item.id === 3);

    expect(result).toEqual(array);
  });

  it('should work with primitive types', () => {
    const array = [1, 2, 3];
    const result = removeItem(array, (n) => n === 2);

    expect(result).toEqual([1, 3]);
  });

  it('should remove all matching items if multiple match', () => {
    const array = [1, 2, 2, 3];
    const result = removeItem(array, (n) => n === 2);

    expect(result).toEqual([1, 3]);
  });
});
