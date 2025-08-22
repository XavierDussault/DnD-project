import { Test } from '@nestjs/testing';
import { CharacteristicsChoiceHandler } from 'src/character/application/choice/choice-handlers/characteristics-choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { Alignment } from '~dtos/enums/alignment';

describe('CharacteristicsChoiceHandler', () => {
  let handler: CharacteristicsChoiceHandler;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [CharacteristicsChoiceHandler],
    }).compile();

    handler = moduleRef.get(CharacteristicsChoiceHandler);
  });

  describe('supports', () => {
    it('should return true if request.id includes "characteristics."', () => {
      const request: UpdateChoiceRequest = {
        id: 'characteristics.trait',
        value: 'Brave',
        section: 'background',
        type: 'choice',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('should return false if request.id does not include "characteristics."', () => {
      const request: UpdateChoiceRequest = {
        id: 'not.characteristics',
        value: 'Shy',
        section: 'background',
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

    it('should assign the value to the corresponding characteristic', () => {
      const newChoice = {
        id: 'characteristics.alignment',
        value: 'Loyal Good',
        level: 1,
      };

      handler.handle(character, 'background', newChoice);

      expect(character.characteristics.alignment).toBe(newChoice.value);
    });

    it('should overwrite an existing characteristic', () => {
      character.characteristics.alignment = Alignment.CHAOTIC_EVIL;

      const newChoice = {
        id: 'characteristics.alignment',
        value: 'Loyal Good',
        level: 1,
      };

      handler.handle(character, 'background', newChoice);

      expect(character.characteristics.alignment).toBe(newChoice.value);
    });
  });
});
