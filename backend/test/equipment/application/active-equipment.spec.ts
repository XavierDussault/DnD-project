import { getAbilityScoreModifier } from '~dtos/constants/utils/abilities-utils';
import { AbilityScores } from '~dtos/dto/character-dto';
import { EquipmentItem } from '~dtos/dto/inventory';
import { Ability } from '~dtos/enums/ability';
import { BuffName } from '~dtos/enums/buff-name';
import { ArmorCategoryName } from '~dtos/enums/equipment/armor-category-name';
import { EquipmentName } from '~dtos/enums/equipment/equipment-name';
import {
  getActiveEquipment,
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
