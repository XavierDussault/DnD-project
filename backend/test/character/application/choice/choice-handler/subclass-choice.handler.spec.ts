import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { SubClassName } from '~dtos/enums/subclass-name';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character } from 'src/character/domain/character';
import { findReferenceSubClass } from '~dtos/utils/classNameUtils';
import { SubclassChoiceHandler } from 'src/character/application/choice/choice-handlers/subclass-choice.handler';
import { Test } from '@nestjs/testing';
import { createSublassFixture } from 'test/character/domain/characterClass-fixture';
import { ArmorType } from '~dtos/enums/armor-type';
import { CARPENTER_TOOLS } from '~dtos/constants/equipment/tool';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { createCharacterFixture } from 'test/character/domain/character-fixture';

jest.mock('~dtos/utils/classNameUtils', () => ({
  findReferenceSubClass: jest.fn(),
}));

describe('SubclassChoiceHandler', () => {
  let handler: SubclassChoiceHandler;
  const proficiencyService = {
    addSubclassProficiencies: jest.fn(),
    removeSubclassProficiencies: jest.fn(),
    findProficiencyKey: jest.fn(),
    updateProficiencies: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        SubclassChoiceHandler,
        {
          provide: CharacterProficiencyService,
          useValue: proficiencyService,
        },
      ],
    }).compile();

    handler = moduleRef.get(SubclassChoiceHandler);
  });

  describe('supports', () => {
    it('should return true if id contains "subclass."', () => {
      const request: UpdateChoiceRequest = {
        id: 'subclass.mychoice',
        level: 0,
        value: 'value',
        type: 'test',
        section: 'classSelection',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('should return false if id does not contain "subclass."', () => {
      const request: UpdateChoiceRequest = {
        id: 'background.language',
        level: 0,
        value: 'value',
        type: 'test',
        section: 'classSelection',
      };
      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    let character: Character;
    const previousSubclass = createSublassFixture({
      name: SubClassName.LIFE_DOMAIN,
      proficienciesUpgrades: {
        armor: [ArmorType.HEAVY],
        savingThrows: [],
        skills: { types: [], maxOptions: 0 },
        tools: [CARPENTER_TOOLS],
        weapons: [],
      },
      features: [
        {
          name: ClassFeatureName.EXPERTISE,
          descriptionFr: { paragraphs: [{ content: [] }] },
          descriptionEn: { paragraphs: [{ content: [] }] },
          levels: [0],
        },
      ],
    });
    const newSubclass = createSublassFixture({
      name: SubClassName.ASSASSIN,
    });

    beforeEach(() => {
      character = createCharacterFixture({
        choices: {
          classSelection: [],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      (findReferenceSubClass as jest.Mock).mockImplementation(
        (name: SubClassName) => {
          return name === SubClassName.LIFE_DOMAIN
            ? previousSubclass
            : newSubclass;
        },
      );
    });

    it('should remove previous subclass proficiencies and related choices', () => {
      const newChoice = {
        id: 'subclass.mychoice',
        level: 0,
        value: '',
      };

      const existingChoice = {
        id: 'subclass.mychoice',
        level: 0,
        value: SubClassName.LIFE_DOMAIN,
      };

      character.choices.classSelection = [
        {
          id: `cls.${ClassFeatureName.EXPERTISE}`,
          level: 2,
          value: 'something',
        },
        { id: 'cls.otherFeature', level: 3, value: 'other' },
      ];

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(
        proficiencyService.removeSubclassProficiencies,
      ).toHaveBeenCalledWith(character, previousSubclass);
      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.tools).toEqual([]);
      expect(character.choices.classSelection).toContainEqual({
        id: 'cls.otherFeature',
        level: 3,
        value: 'other',
      });
    });

    it('should remove the proficiencies granted by the previous subclass choices', () => {
      const skillChoice = {
        id: `skills.cls.${ClassFeatureName.EXPERTISE}`,
        level: 6,
        value: 'Athletics',
      };
      character.choices.classSelection = [skillChoice];
      proficiencyService.findProficiencyKey.mockReturnValue('skills');

      handler.handle(
        character,
        'classSelection',
        { id: 'subclass.mychoice', level: 0, value: '' },
        { id: 'subclass.mychoice', level: 0, value: SubClassName.LIFE_DOMAIN },
      );

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'skills',
        'Athletics',
      );
    });

    it('should add new subclass proficiencies', () => {
      const newChoice = {
        id: 'subclass.mychoice',
        level: 0,
        value: SubClassName.ASSASSIN,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(proficiencyService.addSubclassProficiencies).toHaveBeenCalledWith(
        character,
        newSubclass,
      );
    });
  });
});
