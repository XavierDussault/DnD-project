import { Test } from '@nestjs/testing';
import { GeneralChoiceHandler } from 'src/character/application/choice/choice-handlers/general-choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { DamageType } from '~dtos/enums/damage-type';
import { ChoiceValidationService } from 'src/character/application/choice/choice-validation.service';

describe('GeneralChoiceHandler', () => {
  let handler: GeneralChoiceHandler;

  const validationService = { removeInvalidChoices: jest.fn() };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        GeneralChoiceHandler,
        { provide: ChoiceValidationService, useValue: validationService },
      ],
    }).compile();

    handler = moduleRef.get(GeneralChoiceHandler);
  });

  describe('supports', () => {
    it('returns true for dragonColor choice', () => {
      const request: UpdateChoiceRequest = {
        id: 'species.0.dragonColor',
        value: 'Red',
        type: 'dragonColor',
        section: 'species',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('returns false for non-dragonColor choice', () => {
      const request: UpdateChoiceRequest = {
        id: 'species.0.Darkvision',
        value: 'something',
        type: 'species',
        section: 'species',
      };
      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    it('adds resistance for new ancestry', () => {
      const character = createCharacterFixture();
      handler.handle(character, 'species', {
        id: 'species.0.dragonColor',
        value: 'Red',
        level: 0,
      });

      expect(character.damageResistance).toContain('Fire');
    });

    it('replaces resistance if ancestry is changed', () => {
      const character = createCharacterFixture({
        damageResistance: [DamageType.FIRE],
      });

      const existingChoice = {
        id: 'species.0.dragonColor',
        value: 'Red',
        level: 0,
      };

      handler.handle(
        character,
        'species',
        {
          id: 'species.1.dragonColor',
          value: 'Silver',
          level: 0,
        },
        existingChoice,
      );

      expect(character.damageResistance).not.toContain('Fire');
      expect(character.damageResistance).toContain('Cold');
    });
  });
});
