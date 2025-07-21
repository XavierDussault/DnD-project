import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { CharacterChoiceService } from 'src/character/application/character-choices.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { Character } from 'src/character/domain/character';
import { UnhandledChoiceException } from 'src/character/domain/exceptions/unhandled-choice-exception';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { createCharacterFixture } from '../domain/character-fixture';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

describe('CharacterChoiceService', () => {
  const proficiencyService = {
    findProficiencyKey: jest.fn(),
    updateProficiencies: jest.fn(),
  } as unknown as jest.Mocked<CharacterProficiencyService>;

  const mockHandler = {
    supports: jest.fn(),
    handle: jest.fn(),
  };

  const choiceService = new CharacterChoiceService(
    [mockHandler],
    proficiencyService,
  );

  describe('updateCharacterChoice', () => {
    it('should call handler and update choices if new', () => {
      const character: Character = createCharacterFixture();

      const request: UpdateChoiceRequest = {
        id: 'choice-1',
        value: 'SomeValue',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(mockHandler.handle).toHaveBeenCalled();
      expect(character.choices.classSelection).toHaveLength(1);
      expect(character.choices.classSelection[0].value).toBe('SomeValue');
    });

    it('should throw UnhandledChoiceException if no handler found', () => {
      const character: Character = createCharacterFixture();
      const request = {
        id: 'test',
        value: 'val',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      (mockHandler.supports as jest.Mock).mockReturnValue(false);

      expect(() =>
        choiceService.updateCharacterChoice(character, request),
      ).toThrow(UnhandledChoiceException);
    });

    it('should update an existing choice if it exists (non-Humanoid)', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [
            { id: 'choice-1', value: 'OldValue', level: 1 },
            { id: 'choice-2', value: 'value2', level: 1 },
          ],
          background: [],
          species: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'choice-1',
        value: 'NewValue',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.classSelection).toHaveLength(2);
      expect(character.choices.classSelection).toEqual([
        { id: 'choice-1', value: 'NewValue', level: 1 },
        { id: 'choice-2', value: 'value2', level: 1 },
      ]);
    });

    it('should update an existing choice if it exists (non-Humanoid)', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [{ id: 'choice-1', value: 'OldValue', level: 1 }],
          background: [],
          species: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'choice-1',
        value: 'NewValue',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.classSelection).toHaveLength(1);
      expect(character.choices.classSelection[0].value).toBe('NewValue');
    });

    it('should filter out "Humanoid" related choices when oldValue is "Humanoid"', () => {
      const character: Character = createCharacterFixture({
        choices: {
          species: [
            { id: 'species.humanoid.subtype', value: 'SomeValue', level: 1 },
            { id: 'species.humanoid', value: 'Humanoid', level: 1 },
          ],
          classSelection: [],
          background: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'species.humanoid',
        value: 'Montrosity',
        section: 'species',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.species).toHaveLength(1);
      expect(character.choices.species[0].id).toBe('species.humanoid');
      expect(character.choices.species[0].value).toBe('Montrosity');
    });

    it('should remove a choice when value is falsy (e.g. undefined)', () => {
      const character: Character = createCharacterFixture({
        choices: {
          background: [
            { id: 'bg1', value: 'Val', level: 0 },
            { id: 'bg2', value: 'Val2', level: 0 },
          ],
          classSelection: [],
          species: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'bg1',
        value: undefined,
        section: 'background',
        level: 0,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.background).toHaveLength(1);
      expect(character.choices.background[0].id).toBe('bg2');
    });
  });
  describe('removeHigherLevelChoices', () => {
    it('should remove choices above level and update proficiencies', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [
            { id: 'proficiency.test', value: 'val1', level: 5 },
            { id: 'spell.Fireball', value: SpellName.FIREBALL, level: 5 },
            { id: 'simple', value: 'val2', level: 2 },
          ],
          background: [],
          species: [],
        },
        spells: [findReferenceSpell(SpellName.FIREBALL, 2014)],
      });

      proficiencyService.findProficiencyKey.mockReturnValue('skills');
      proficiencyService.updateProficiencies.mockImplementation();

      choiceService.removeHigherLevelChoices(
        character,
        {} as CharacterClass,
        3,
      );

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'skills',
        'val1',
      );
      expect(character.choices.classSelection).toHaveLength(1);
      expect(character.spells).toHaveLength(0);
    });
  });
  describe('clearAllSectionChoices', () => {
    it('should remove all choices from section', () => {
      const character: Character = createCharacterFixture({
        choices: {
          background: [{ id: 'bg1', level: 0, value: 'val' }],
          classSelection: [{ id: 'cls', level: 0, value: 'X' }],
          species: [],
        },
        spells: [findReferenceSpell(SpellName.FIREBALL, 2014)],
      });

      choiceService.clearAllSectionChoices(character, 'background');

      expect(character.choices.background).toEqual([]);
      expect(character.choices.classSelection).toHaveLength(1);
    });
  });
});
