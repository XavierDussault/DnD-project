import { Test } from '@nestjs/testing';
import { SpellRequest } from 'src/character/api/requests/spell-request';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { CharacterClassSelectionService } from 'src/character/application/classSelection/character-classSelection.service';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { XP_TABLE } from '~dtos/constants/xp-table';
import { ClassName } from '~dtos/enums/class-name';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';
import { getAbilityBonuses } from '~dtos/utils/abilityBonusUtils';

describe('CharacterClassSelectionService', () => {
  let classService: CharacterClassSelectionService;
  const choiceService = {
    removeHigherLevelChoices: jest.fn(),
    removeClassChoices: jest.fn().mockReturnValue([]),
    removeInvalidChoices: jest.fn(),
  };
  const proficiencyService = {
    clearClassProficiencies: jest.fn(),
    addClassProficiencies: jest.fn(),
    addClassLevelProficiencies: jest.fn(),
    removeHigherLevelProficiencies: jest.fn(),
  };
  const spellService = { addSpell: jest.fn(), removeSpell: jest.fn() };

  const actionUsageService = {
    reconcileCharacterActionUsages: jest.fn(),
    reconcileResourceUsages: jest.fn(),
  };

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [
        CharacterClassSelectionService,
        {
          provide: CharacterChoiceService,
          useValue: choiceService,
        },
        { provide: CharacterProficiencyService, useValue: proficiencyService },
        { provide: CharacterActionUsageService, useValue: actionUsageService },
        { provide: CharacterSpellService, useValue: spellService },
      ],
    });

    const module = await moduleSetup.compile();

    classService = module.get<CharacterClassSelectionService>(
      CharacterClassSelectionService,
    );
  });

  describe('addCharacterClass', () => {
    it('should add a character class and proficiencies', async () => {
      const character = createCharacterFixture();
      await classService.addCharacterClass(
        character,
        ClassName.BARBARIAN,
        2014,
      );

      expect(character.classes).toHaveLength(1);
      expect(proficiencyService.addClassProficiencies).toHaveBeenCalled();
    });
  });
  describe('updateCharacterXp', () => {
    it('should update character XP', async () => {
      const character = createCharacterFixture();
      await classService.updateCharacterXp(character, 500);
      expect(character.xp).toBe(500);
    });
    it('should update maxLevel correctly for given XP', async () => {
      const character = createCharacterFixture();
      await classService.updateCharacterXp(character, 300);
      expect(character.maxLevel).toBe(2);
    });

    it('should update proficiencyBonus based on new level', async () => {
      const character = createCharacterFixture();
      expect(character.proficiencyBonus).toBe(2);

      await classService.updateCharacterXp(character, 6500);
      expect(character.proficiencyBonus).toBe(3);

      await classService.updateCharacterXp(character, 85000);
      expect(character.proficiencyBonus).toBe(4);
    });

    it('should handle level 20 max cap', async () => {
      const character = createCharacterFixture();
      await classService.updateCharacterXp(character, 355000);
      expect(character.maxLevel).toBe(20);
      expect(character.proficiencyBonus).toBe(6);
    });
  });
  describe('updateCharacterHp', () => {
    it('should update character HP fields', async () => {
      const character = createCharacterFixture();
      await classService.updateCharacterHp(character, {
        rolledHp: 20,
        hpModifier: 3,
        overrideHp: 30,
      });
      expect(character.healthPoints).toEqual({
        rolledHp: 20,
        hpModifier: 3,
        overrideHp: 30,
      });
    });
  });
  describe('updateCharacterClassLevel', () => {
    it('should update class level and remove higher level choices', async () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.BARD, level: 5, edition: 2014 }],
      });
      await classService.updateCharacterClassLevel(
        character,
        ClassName.BARD,
        3,
      );

      expect(choiceService.removeHigherLevelChoices).toHaveBeenCalled();
      expect(character.classes[0].level).toBe(3);
    });
    it('should not update XP if totalClassLevel is less than or equal to maxLevel', async () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.BARD, level: 2, edition: 2014 }],
        maxLevel: 3,
      });

      const updateXpSpy = jest.spyOn(classService, 'updateCharacterXp');

      await classService.updateCharacterClassLevel(
        character,
        ClassName.BARD,
        2,
      );

      expect(updateXpSpy).not.toHaveBeenCalled();
    });
    it('should update XP if totalClassLevel exceeds maxLevel', async () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.BARD, level: 2, edition: 2014 }],
        maxLevel: 2,
      });

      const updateXpSpy = jest
        .spyOn(classService, 'updateCharacterXp')
        .mockResolvedValue();

      await classService.updateCharacterClassLevel(
        character,
        ClassName.BARD,
        3,
      );

      expect(updateXpSpy).toHaveBeenCalledWith(character, XP_TABLE[2]);
    });
    it('should calculate totalClassLevel correctly and update XP if needed', async () => {
      const character = createCharacterFixture({
        classes: [
          { name: ClassName.BARD, level: 5, edition: 2014 },
          { name: ClassName.WIZARD, level: 5, edition: 2014 },
        ],
        maxLevel: 9,
      });

      const updateXpSpy = jest
        .spyOn(classService, 'updateCharacterXp')
        .mockResolvedValue();

      await classService.updateCharacterClassLevel(
        character,
        ClassName.BARD,
        6,
      );

      expect(updateXpSpy).toHaveBeenCalledWith(character, XP_TABLE[10]);
    });
  });
  describe('Primal Champion ability score increase', () => {
    const createBarbarian = (level: number) =>
      createCharacterFixture({
        classes: [{ name: ClassName.BARBARIAN, level, edition: 2014 }],
        maxLevel: 20,
      });

    it.each([
      { from: 19, to: 20, expectedBonus: 4 },
      { from: 20, to: 20, expectedBonus: 4 },
      { from: 20, to: 19, expectedBonus: 0 },
      { from: 10, to: 9, expectedBonus: 0 },
    ])(
      'should set the bonus to $expectedBonus from level $from to $to',
      async ({ from, to, expectedBonus }) => {
        const character = createBarbarian(from);

        await classService.updateCharacterClassLevel(
          character,
          ClassName.BARBARIAN,
          to,
        );

        expect(getAbilityBonuses(character).Strength).toBe(expectedBonus);
        expect(getAbilityBonuses(character).Constitution).toBe(expectedBonus);
      },
    );

    it.each([20, 5])(
      'should leave no bonus when removing a level %i barbarian',
      async (level) => {
        const character = createBarbarian(level);

        await classService.removeCharacterClass(character, ClassName.BARBARIAN);

        expect(getAbilityBonuses(character).Strength).toBe(0);
        expect(getAbilityBonuses(character).Constitution).toBe(0);
      },
    );
  });
  describe('removeCharacterClass', () => {
    it('should remove a class, clear proficiencies, choices and spells', async () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.CLERIC, level: 2, edition: 2014 }],
        spells: [
          {
            spell: findReferenceSpell(SpellName.CURE_WOUNDS, 2014),
            className: ClassName.CLERIC,
          },
        ],
        spellbook: [
          {
            spell: findReferenceSpell(SpellName.CURE_WOUNDS, 2014),
            className: ClassName.CLERIC,
          },
        ],
      });

      await classService.removeCharacterClass(character, ClassName.CLERIC);

      expect(character.classes).toHaveLength(0);
      expect(proficiencyService.clearClassProficiencies).toHaveBeenCalled();
      expect(choiceService.removeClassChoices).toHaveBeenCalledWith(
        character,
        ClassName.CLERIC,
      );
      expect(character.spells).toEqual([]);
      expect(character.spellbook).toEqual([]);
    });
  });
  describe('multiclass removal', () => {
    it('should keep the spells of the remaining class and grant it the first class proficiencies', async () => {
      const wizardSpell = {
        spell: findReferenceSpell(SpellName.FIREBALL, 2014),
        className: ClassName.WIZARD,
      };
      const clericSpell = {
        spell: findReferenceSpell(SpellName.CURE_WOUNDS, 2014),
        className: ClassName.CLERIC,
      };
      const character = createCharacterFixture({
        classes: [
          { name: ClassName.CLERIC, level: 2, edition: 2014 },
          { name: ClassName.WIZARD, level: 5, edition: 2014 },
        ],
        spells: [clericSpell, wizardSpell],
        spellbook: [wizardSpell],
      });

      await classService.removeCharacterClass(character, ClassName.CLERIC);

      expect(character.spells).toEqual([wizardSpell]);
      expect(character.spellbook).toEqual([wizardSpell]);
      expect(character.maxLevel).toBe(5);
      expect(proficiencyService.addClassProficiencies).toHaveBeenCalledWith(
        character,
        expect.objectContaining({ type: ClassName.WIZARD }),
      );
    });
  });
  describe('level decrease', () => {
    it.each([
      { maxLevel: 5, expectedLevel: 4, scenario: 'reached by its classes' },
      { maxLevel: 8, expectedLevel: 8, scenario: 'above its classes' },
    ])(
      'should set the level to $expectedLevel when it was $scenario',
      async ({ maxLevel, expectedLevel }) => {
        const character = createCharacterFixture({
          classes: [{ name: ClassName.FIGHTER, level: 5, edition: 2014 }],
          maxLevel,
        });

        await classService.updateCharacterClassLevel(
          character,
          ClassName.FIGHTER,
          4,
        );

        expect(character.maxLevel).toBe(expectedLevel);
      },
    );
  });
  describe('learnSpell', () => {
    it('should learn a spell and add it twice if cantrip', async () => {
      const character = createCharacterFixture();
      const request: SpellRequest = {
        name: SpellName.FIRE_BOLT,
        edition: 2014,
        spellbook: false,
        className: ClassName.WIZARD,
      };

      await classService.learnSpell(character, request);
      expect(spellService.addSpell).toHaveBeenCalledTimes(2);
    });

    it('should add a spell once to spells if not cantrip', async () => {
      const character = createCharacterFixture();
      const request: SpellRequest = {
        name: SpellName.FIREBALL,
        edition: 2014,
        spellbook: false,
        className: ClassName.WIZARD,
      };

      await classService.learnSpell(character, request);
      expect(spellService.addSpell).toHaveBeenCalledTimes(1);
    });

    it('should add a spell once to spellBook if not cantrip and Spellbook in request', async () => {
      const character = createCharacterFixture();
      const request: SpellRequest = {
        name: SpellName.FIREBALL,
        edition: 2014,
        spellbook: true,
        className: ClassName.WIZARD,
      };

      await classService.learnSpell(character, request);
      expect(spellService.addSpell).toHaveBeenCalledTimes(1);
    });
  });
  describe('removeSpell', () => {
    it('should remove a spell only from known spells if request is not for SpellBook', async () => {
      const character = createCharacterFixture({
        choices: {
          classSelection: [{ id: 'some', level: 0, value: 'Fireball' }],
          species: [],
          background: [],
          abilityScores: [],
          equipment: [],
        },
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
      });

      const request: SpellRequest = {
        name: SpellName.FIREBALL,
        edition: 2014,
        spellbook: false,
        className: ClassName.WIZARD,
      };

      await classService.removeSpell(character, request);

      expect(character.choices.classSelection).toHaveLength(0);
      expect(spellService.removeSpell).toHaveBeenCalledTimes(1);
    });

    it('should remove a spell from spellbook and known spells if request is for SpellBook', async () => {
      const character = createCharacterFixture({
        choices: {
          classSelection: [{ id: 'some', level: 0, value: 'Fireball' }],
          species: [],
          background: [],
          abilityScores: [],
          equipment: [],
        },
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
      });

      const request: SpellRequest = {
        name: SpellName.FIREBALL,
        edition: 2014,
        spellbook: true,
        className: ClassName.WIZARD,
      };

      await classService.removeSpell(character, request);

      expect(character.choices.classSelection).toHaveLength(0);
      expect(spellService.removeSpell).toHaveBeenCalledTimes(2);
    });
  });
});
