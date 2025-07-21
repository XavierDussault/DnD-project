import { Test } from '@nestjs/testing';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { ProficiencyChoiceHandler } from 'src/character/application/choice-handlers/proficiency-choice.handler';
import { Character } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';

describe('ProficiencyChoiceHandler', () => {
  let handler: ProficiencyChoiceHandler;
  const proficiencyService = {
    findProficiencyKey: jest.fn(),
    updateProficiencies: jest.fn(),
    addProficiency: jest.fn(),
  };

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [
        ProficiencyChoiceHandler,
        { provide: CharacterProficiencyService, useValue: proficiencyService },
      ],
    });

    const module = await moduleSetup.compile();
    handler = module.get(ProficiencyChoiceHandler);
  });

  describe('supports', () => {
    it('should return true if request.id maps to a proficiency', () => {
      proficiencyService.findProficiencyKey.mockReturnValue('skills');

      const request: UpdateChoiceRequest = {
        id: 'skills.acrobatics',
        value: 'Acrobatics',
        section: 'classSelection',
        type: 'skills',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('should return false if request.id does not map to a proficiency', () => {
      proficiencyService.findProficiencyKey.mockReturnValue(undefined);

      const request: UpdateChoiceRequest = {
        id: 'non.proficiency.choice',
        value: 'Something',
        section: 'classSelection',
        type: 'choice',
      };
      expect(handler.supports(request)).toBe(false);
    });
  });
  describe('handle', () => {
    let character: Character;

    beforeEach(() => {
      character = createCharacterFixture();
    });

    it('should update proficiency if existingChoice is present', () => {
      const newChoice = {
        id: 'skills.acrobatics',
        value: 'Acrobatics',
        level: 1,
      };

      const existingChoice = {
        id: 'skills.acrobatics',
        value: 'Stealth',
        level: 1,
      };
      proficiencyService.findProficiencyKey.mockReturnValue('skills');

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'skills',
        'Stealth',
        'Acrobatics',
      );

      expect(proficiencyService.addProficiency).not.toHaveBeenCalled();
    });
    it('should add proficiency if no existingChoice is present', () => {
      const newChoice = {
        id: 'skills.acrobatics',
        value: 'Acrobatics',
        level: 1,
      };
      proficiencyService.findProficiencyKey.mockReturnValue('skills');

      handler.handle(character, 'classSelection', newChoice);

      expect(character.choices.classSelection).toContain(newChoice);

      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'skills',
        'Acrobatics',
      );

      expect(proficiencyService.updateProficiencies).not.toHaveBeenCalled();
    });

    it('should do nothing if proficiencyKey is undefined', () => {
      proficiencyService.findProficiencyKey.mockReturnValue(undefined);

      const newChoice = {
        id: 'irrelevant.id',
        value: 'Nothing',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(proficiencyService.updateProficiencies).not.toHaveBeenCalled();
      expect(proficiencyService.addProficiency).not.toHaveBeenCalled();
      expect(character.choices.classSelection).not.toContainEqual(newChoice);
    });
  });
});
