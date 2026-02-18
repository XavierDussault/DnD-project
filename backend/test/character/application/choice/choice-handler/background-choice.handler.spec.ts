import { BackgroundName } from '~dtos/enums/background/background-name';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import * as BackgroundUtils from '~dtos/utils/backgroundUtils';
import { BACKGROUNDS } from '~dtos/constants/background/background';
import { Test } from '@nestjs/testing';
import { BackgroundChoiceHandler } from 'src/character/application/choice/choice-handlers/background-choice.handler';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { createCharacterFixture } from 'test/character/domain/character-fixture';

describe('BackgroundChoiceHandler', () => {
  let handler: BackgroundChoiceHandler;
  const proficiencyService = {
    addBackgroundProficiencies: jest.fn(),
    removeBackgroundProficiencies: jest.fn(),
  };
  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        BackgroundChoiceHandler,
        { provide: CharacterProficiencyService, useValue: proficiencyService },
      ],
    }).compile();

    handler = moduleRef.get(BackgroundChoiceHandler);
    jest
      .spyOn(BackgroundUtils, 'findReferenceBackground')
      .mockImplementation((name: BackgroundName) => {
        if (!name) {
          return;
        }
        return name === BackgroundName.ACOLYTE ? ACOLYTE : CHARLATAN;
      });
  });

  const ACOLYTE = BACKGROUNDS.find((b) => b.name === BackgroundName.ACOLYTE);
  const CHARLATAN = BACKGROUNDS.find(
    (b) => b.name === BackgroundName.CHARLATAN,
  );

  describe('supports', () => {
    it('should return true when type is background', () => {
      const request = {
        type: 'background',
        id: 'background.1',
        value: '...',
      } as UpdateChoiceRequest;
      expect(handler.supports(request)).toBe(true);
    });

    it('should return false for non-background type', () => {
      const request = {
        type: 'class',
        id: 'class.1',
        value: '...',
      } as UpdateChoiceRequest;
      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    it('should adds new background proficiencies and sets feature/characteristics', () => {
      const character = createCharacterFixture();
      const newChoice = {
        id: 'background.1',
        level: 0,
        value: BackgroundName.ACOLYTE,
      };

      handler.handle(character, 'background', newChoice);

      expect(
        proficiencyService.addBackgroundProficiencies,
      ).toHaveBeenCalledWith(character, ACOLYTE);
      expect(character.background.feature).toBe(BackgroundName.ACOLYTE);
      expect(character.background.characteristics).toBe(BackgroundName.ACOLYTE);
    });

    it('should removes old proficiencies and updates background', () => {
      const character = createCharacterFixture({
        choices: {
          classSelection: [],
          background: [
            { id: 'background.0', level: 0, value: BackgroundName.CHARLATAN },
            { id: 'characteristics.bond', level: 0, value: 'someBond' },
          ],
          species: [],
          abilityScores: [],
          equipment:[],
        },
      });

      const newChoice = {
        id: 'background.1',
        level: 0,
        value: BackgroundName.ACOLYTE,
      };
      const existingChoice = {
        id: 'background.0',
        level: 0,
        value: BackgroundName.CHARLATAN,
      };

      handler.handle(character, 'background', newChoice, existingChoice);

      expect(
        proficiencyService.removeBackgroundProficiencies,
      ).toHaveBeenCalledWith(character, CHARLATAN);
      expect(
        proficiencyService.addBackgroundProficiencies,
      ).toHaveBeenCalledWith(character, ACOLYTE);

      expect(character.choices.background).toContainEqual({
        id: 'characteristics.bond',
        level: 0,
        value: 'someBond',
      });

      expect(character.background.feature).toBe(BackgroundName.ACOLYTE);
      expect(character.background.characteristics).toBe(BackgroundName.ACOLYTE);
    });

    it('should unset feature/characteristics', () => {
      const character = createCharacterFixture();
      const newChoice = {
        id: 'background.1',
        level: 0,
        value: '',
      };

      handler.handle(character, 'background', newChoice);

      expect(character.background.feature).toBeNull();
      expect(character.background.characteristics).toBeNull();
    });
  });
});
