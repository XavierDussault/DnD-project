import {
  BaseCharacterRepository,
  CharacterBaseData,
} from 'src/character/domain/base-character-repository';
import { Character } from 'src/character/domain/character';
import { CharacterNotFoundException } from 'src/character/domain/exceptions/character-not-found-exception';
import { THIEVES_TOOLS } from '~dtos/constants/equipment/tool';
import { STEALTH } from '~dtos/constants/skills';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { Ability } from '~dtos/enums/ability';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { ArmorType } from '~dtos/enums/armor-type';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { ClassName } from '~dtos/enums/class-name';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { ToolName } from '~dtos/enums/equipment/tools/tool-name';
import { WeaponCategory } from '~dtos/enums/equipment/weapon-classification';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { LanguageName } from '~dtos/enums/languages/language-name';
import { COMMON } from '~dtos/enums/languages/languages';
import { Size } from '~dtos/enums/size';
import { SkillName } from '~dtos/enums/skill-name';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

class TestCharacterRepository extends BaseCharacterRepository<CharacterBaseData> {
  saveToDb = jest.fn();
  findManyFromDbByAccountId = jest.fn();
  findOneFromDbById = jest.fn();
  deleteFromDbById = jest.fn();
}

describe('BaseCharacterRepository', () => {
  let repository: TestCharacterRepository;

  // Représente une ligne brute telle qu'elle reviendrait de la base de données
  const rawDbCharacter = {
    id: 'char-1',
    name: 'Aragorn',
    size: Size.MEDIUM,
    proficiencies: {
      armor: [ArmorType.LIGHT],
      weapons: [WeaponCategory.SIMPLE],
      tools: [ToolName.THIEVES_TOOLS],
      savingThrows: [Ability.STRENGTH],
      skills: [SkillName.STEALTH],
      languages: [LanguageName.COMMON],
    },
    spells: [
      { name: SpellName.FIREBALL, edition: 2014, className: ClassName.WIZARD },
    ],
    spellbook: [
      { name: SpellName.FIREBALL, edition: 2014, className: ClassName.WIZARD },
    ],
    conditionAdvantage: [Condition.BLINDED],
    conditionImmunity: [Condition.POISONED],
    damageResistance: [DamageType.FIRE],
    damageImmunity: [DamageType.COLD],
    choices: {
      classSelection: [{ id: '1', value: 'feat', level: 4 }],
      background: [],
      species: [],
      abilityScores: [],
      equipment: [],
    },
    classes: [{ name: ClassName.FIGHTER, level: 5, edition: 2014 }],
    species: { name: SpeciesName.HUMAN, edition: 2014 },
    preferences: {
      advancementType: AdvancementType.XP,
      hitPointType: HitPointsManagement.FIXED,
      encumbranceType: EncumbraceType.USE,
      coinWeight: true,
    },
    abilityGenerationMethod: AbilityGenerationMethod.STANDARD_ARRAY,
    background: {
      feature: BackgroundName.SOLDIER,
      characteristics: BackgroundName.SOLDIER,
    },
    characteristics: { personality: 'brave' },
    appearance: 'Silver hair and bright green eyes',
    notes: { backstory: 'A long story' },
    accountId: 'acc-1',
    inventoryId: 'inv-1',
    characterSheetId: 'sheet-1',
    maxLevel: 5,
    proficiencyBonus: 3,
    xp: 6500,
    healthPoints: { rolledHp: 44 },
    speed: { Burrowing: 0, Climbing: 0, Flying: 0, Swimming: 0, Walking: 30 },
    abilityScores: {
      Charisma: { baseScore: 10, bonus: 0 },
      Constitution: { baseScore: 11, bonus: 0 },
      Dexterity: { baseScore: 12, bonus: 1 },
      Intelligence: { baseScore: 13, bonus: 0 },
      Strength: { baseScore: 14, bonus: 2 },
      Wisdom: { baseScore: 15, bonus: 0 },
    },
    sight: { Darkvision: 60, Blindsight: 0, Tremorsense: 0, Truesight: 0 },
    diceGroups: [
      { id: 'default', rolls: [{ dice: [10, 11, 12, 13, 14, 15] }] },
    ],
    actionUsages: [
      { trackingId: 'default', recharge: SlotRecharge.NONE, chargeUsed: 2 },
    ],
    spellSlotUsages: [
      {
        poolType: SpellSlotPoolType.SPELLCASTING,
        recharge: SlotRecharge.LONG_REST,
        slotsUsed: 2,
        spellLevel: 1,
      },
    ],
  };

  const expectedCharacter: Character = {
    ...rawDbCharacter,
    additionalFeats: [],
    hitDiceUsed: [],
    proficiencies: {
      armor: [ArmorType.LIGHT],
      weapons: [WeaponCategory.SIMPLE],
      tools: [THIEVES_TOOLS],
      savingThrows: [Ability.STRENGTH],
      skills: [STEALTH],
      languages: [COMMON],
    },
    abilityGenerationMethod: AbilityGenerationMethod.STANDARD_ARRAY,
    spells: [
      {
        spell: findReferenceSpell(SpellName.FIREBALL, 2014),
        className: ClassName.WIZARD,
      },
    ],
    spellbook: [
      {
        spell: findReferenceSpell(SpellName.FIREBALL, 2014),
        className: ClassName.WIZARD,
      },
    ],
    background: {
      feature: BackgroundName.SOLDIER,
      characteristics: BackgroundName.SOLDIER,
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    repository = new TestCharacterRepository();
  });

  describe('save', () => {
    it('should map the character to db data, persist it, then return the mapped saved character', async () => {
      repository.saveToDb.mockResolvedValue(rawDbCharacter);

      const result = await repository.save(expectedCharacter);

      expect(repository.saveToDb).toHaveBeenCalledWith(
        expectedCharacter,
        expect.objectContaining<Partial<CharacterBaseData>>({
          name: 'Aragorn',
          maxLevel: 5,
          proficiencyBonus: 3,
          xp: 6500,
          inventoryId: 'inv-1',
          characterSheetId: 'sheet-1',
          appearance: 'Silver hair and bright green eyes',
          proficiencies: expect.objectContaining({
            tools: [THIEVES_TOOLS.name],
            skills: [STEALTH.name],
            languages: [COMMON.name],
          }),
          spells: [
            {
              name: SpellName.FIREBALL,
              edition: 2014,
              className: ClassName.WIZARD,
            },
          ],
          spellbook: [
            {
              name: SpellName.FIREBALL,
              edition: 2014,
              className: ClassName.WIZARD,
            },
          ],
        }),
      );
      expect(result).toEqual(expectedCharacter);
    });

    it('should filter out tools that are not part of the ToolName enum when mapping to db data', async () => {
      const characterWithInvalidTool = {
        ...expectedCharacter,
        proficiencies: {
          ...expectedCharacter.proficiencies,
          tools: [{ name: 'invalid-tool', category: 'artisan' }],
        },
      } as unknown as Character;
      repository.saveToDb.mockResolvedValue(rawDbCharacter);

      await repository.save(characterWithInvalidTool);

      expect(repository.saveToDb).toHaveBeenCalledWith(
        characterWithInvalidTool,
        expect.objectContaining({
          proficiencies: expect.objectContaining({
            tools: [],
          }),
        }),
      );
    });
  });

  describe('findByAccountId', () => {
    it('should return the mapped characters for an account', async () => {
      repository.findManyFromDbByAccountId.mockResolvedValue([rawDbCharacter]);

      const result = await repository.findByAccountId('account-1');

      expect(repository.findManyFromDbByAccountId).toHaveBeenCalledWith(
        'account-1',
      );
      expect(result).toEqual([expectedCharacter]);
    });

    it('should return an empty array when the account has no characters', async () => {
      repository.findManyFromDbByAccountId.mockResolvedValue([]);

      const result = await repository.findByAccountId('account-1');

      expect(result).toEqual([]);
    });
  });

  describe('findById', () => {
    it('should return the mapped character when found', async () => {
      repository.findOneFromDbById.mockResolvedValue(rawDbCharacter);

      const result = await repository.findById('char-1');

      expect(repository.findOneFromDbById).toHaveBeenCalledWith('char-1');
      expect(result).toEqual(expectedCharacter);
    });

    it('should throw CharacterNotFoundException when no character is found', async () => {
      repository.findOneFromDbById.mockResolvedValue(null);

      await expect(repository.findById('unknown-id')).rejects.toThrow(
        CharacterNotFoundException,
      );
    });

    it('should map species to null when the character has no species', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbCharacter,
        species: null,
      });

      const result = await repository.findById('char-1');

      expect(result.species).toBeNull();
    });

    it('should default choices to empty arrays when the raw data has no choices', async () => {
      repository.findOneFromDbById.mockResolvedValue({
        ...rawDbCharacter,
        choices: undefined,
      });

      const result = await repository.findById('char-1');

      expect(result.choices).toEqual({
        classSelection: [],
        background: [],
        species: [],
        abilityScores: [],
        equipment: [],
      });
    });
  });

  describe('deleteById', () => {
    it('should delegate deletion to deleteFromDbById', async () => {
      await repository.deleteById('char-1');

      expect(repository.deleteFromDbById).toHaveBeenCalledWith('char-1');
    });
  });
});
