import { Weapon } from '~dtos/constants/equipment/equipment';
import {
  getAbilityScoreModifier,
  getTotalAbilityScore,
} from '~dtos/constants/utils/abilities-utils';
import { AbilityScores } from '~dtos/dto/character-dto';
import { EquipmentItem } from '~dtos/dto/inventory';
import { Ability } from '~dtos/enums/ability';
import { BuffName } from '~dtos/enums/buff-name';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import { WeaponGroupName } from '~dtos/enums/equipment/weapon-classification';
import {
  getActiveEquipment,
  getEquipmentWeaponDamageBonus,
  getEquipmentWeaponProficiencies,
  getReferenceEquipment,
  getTotalEquipmentBonus,
} from '~dtos/utils/equipmentUtils';

const createItem = (
  name: string,
  isAttuned: boolean,
  buff?: BuffName,
): EquipmentItem => ({
  id: name,
  name,
  buff,
  quantity: 1,
  isEquipped: true,
  isAttuned,
  isContainer: false,
});

describe('getActiveEquipment', () => {
  it('should keep every effect of an attuned item', () => {
    const item = createItem(EquipmentName.CLOAK_OF_PROTECTION, true);

    expect(getActiveEquipment(item)).toBe(getReferenceEquipment(item));
  });

  it('should keep the effects of an item that needs no attunement', () => {
    const item = createItem(
      ArmorCategoryName.BREASTPLATE,
      false,
      BuffName.PLUS_1,
    );

    expect(getActiveEquipment(item)?.armorClassBonus).toBe(1);
  });

  it('should remove the effects of an item that is not attuned', () => {
    const item = createItem(EquipmentName.CLOAK_OF_PROTECTION, false);

    expect(getReferenceEquipment(item)).toMatchObject({
      armorClassBonus: 1,
      savingThrowBonus: 1,
    });
    expect(getActiveEquipment(item)).toMatchObject({
      name: EquipmentName.CLOAK_OF_PROTECTION,
      armorClassBonus: undefined,
      savingThrowBonus: undefined,
    });
  });

  it('should keep the base armor of an armor that is not attuned', () => {
    const item = createItem(
      ArmorCategoryName.BREASTPLATE,
      false,
      BuffName.VULNERABILITY,
    );

    expect(getActiveEquipment(item)).toMatchObject({
      armorCategory: { armorClass: 14 },
      damageResistance: undefined,
      damageVulnerability: undefined,
    });
  });

  it('should keep only the effects that work without attunement', () => {
    const item = createItem(EquipmentName.HAMMER_OF_THUNDERBOLTS, false);

    expect(getActiveEquipment(item)).toMatchObject({
      attackBonus: 1,
      damageBonus: 1,
      stackingBonus: undefined,
    });
  });
});

describe('equipment bonuses', () => {
  const abilityScores = {
    [Ability.STRENGTH]: { baseScore: 10, bonus: 0 },
  } as AbilityScores;

  it.each([
    { isAttuned: true, expected: 5 },
    { isAttuned: false, expected: 0 },
  ])(
    'should return a strength modifier of $expected when isAttuned is $isAttuned',
    ({ isAttuned, expected }) => {
      const belt = createItem(
        EquipmentName.BELT_OF_HILL_GIANT_STRENGTH,
        isAttuned,
      );

      expect(
        getAbilityScoreModifier(Ability.STRENGTH, abilityScores, [belt]),
      ).toBe(expected);
    },
  );

  it.each([
    { score: { baseScore: 18, bonus: 4 }, items: [], expected: 20 },
    {
      score: { baseScore: 18, bonus: 8, maxScore: 24 },
      items: [],
      expected: 24,
    },
    {
      score: { baseScore: 18, bonus: 4, scoreModifier: 2 },
      items: [],
      expected: 22,
    },
    {
      score: { baseScore: 18, bonus: 4 },
      items: [EquipmentName.HAMMER_OF_THUNDERBOLTS],
      expected: 24,
    },
    {
      score: { baseScore: 18, bonus: 2 },
      items: [EquipmentName.BELT_OF_HILL_GIANT_STRENGTH],
      expected: 21,
    },
    {
      score: { baseScore: 18, bonus: 8, maxScore: 24 },
      items: [EquipmentName.BELT_OF_HILL_GIANT_STRENGTH],
      expected: 24,
    },
    {
      score: { baseScore: 18, bonus: 2, scoreModifier: 1 },
      items: [EquipmentName.BELT_OF_HILL_GIANT_STRENGTH],
      expected: 22,
    },
    {
      score: { baseScore: 18, bonus: 2 },
      items: [
        EquipmentName.BELT_OF_HILL_GIANT_STRENGTH,
        EquipmentName.HAMMER_OF_THUNDERBOLTS,
      ],
      expected: 25,
    },
    {
      score: { bonus: 2 },
      items: [EquipmentName.BELT_OF_HILL_GIANT_STRENGTH],
      expected: 21,
    },
    { score: { bonus: 2 }, items: [], expected: 0 },
  ])(
    'should return a strength of $expected with $score and $items',
    ({ score, items, expected }) => {
      const equippedItems = items.map((name) => createItem(name, true));

      expect(
        getTotalAbilityScore(Ability.STRENGTH, equippedItems, {
          ...abilityScores,
          [Ability.STRENGTH]: score,
        }),
      ).toBe(expected);
    },
  );

  it('should add up the bonuses of the attuned items', () => {
    const items = [
      createItem(EquipmentName.CLOAK_OF_PROTECTION, true),
      createItem(EquipmentName.STAFF_OF_POWER, true),
      createItem(EquipmentName.RING_OF_PROTECTION, false),
    ];

    expect(getTotalEquipmentBonus(items, 'savingThrowBonus')).toBe(3);
    expect(getTotalEquipmentBonus(items, 'spellAttackBonus')).toBe(2);
  });

  it('should return the proficiency bonus of an attuned ioun stone', () => {
    const item = createItem(EquipmentName.IOUN_STONE_OF_MASTERY, true);

    expect(getTotalEquipmentBonus([item], 'proficiencyBonus')).toBe(1);
  });
});

describe('Bracers of Archery', () => {
  it.each([
    { weapon: WeaponGroupName.LONGBOW, isAttuned: true, expected: 2 },
    { weapon: WeaponGroupName.SHORTBOW, isAttuned: true, expected: 2 },
    { weapon: WeaponGroupName.LIGHT_CROSSBOW, isAttuned: true, expected: 0 },
    { weapon: WeaponGroupName.LONGBOW, isAttuned: false, expected: 0 },
  ])(
    'should add $expected damage to the $weapon when isAttuned is $isAttuned',
    ({ weapon, isAttuned, expected }) => {
      const bracers = createItem(EquipmentName.BRACERS_OF_ARCHERY, isAttuned);
      const equipment = getReferenceEquipment(createItem(weapon, false));

      expect(
        getEquipmentWeaponDamageBonus(equipment as Weapon, [bracers]),
      ).toBe(expected);
    },
  );

  it.each([
    {
      isAttuned: true,
      expected: [WeaponGroupName.LONGBOW, WeaponGroupName.SHORTBOW],
    },
    { isAttuned: false, expected: [] },
  ])(
    'should grant $expected.length weapon proficiencies when isAttuned is $isAttuned',
    ({ isAttuned, expected }) => {
      const bracers = createItem(EquipmentName.BRACERS_OF_ARCHERY, isAttuned);

      expect(getEquipmentWeaponProficiencies([bracers])).toEqual(expected);
    },
  );
});

describe('Bracers of Defense', () => {
  it.each([
    { isAttuned: true, expected: 2 },
    { isAttuned: false, expected: undefined },
  ])(
    'should give an armor class bonus of $expected without armor or shield when isAttuned is $isAttuned',
    ({ isAttuned, expected }) => {
      const bracers = createItem(EquipmentName.BRACERS_OF_DEFENSE, isAttuned);

      expect(getActiveEquipment(bracers)).toMatchObject({
        armorClassBonusWithoutArmorOrShield: expected,
      });
    },
  );
});
