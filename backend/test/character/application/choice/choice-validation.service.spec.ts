import { Test } from '@nestjs/testing';
import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { FeatChoiceHandler } from 'src/character/application/choice/choice-handlers/feats-choice.handler';
import { ChoiceValidationService } from 'src/character/application/choice/choice-validation.service';
import { Character, Choice } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ClassName } from '~dtos/enums/class-name';
import { EldritchInvocationName } from '~dtos/enums/eldritch-invocation/eldritch-invocation-name';
import { FeatName } from '~dtos/enums/feat-name';
import { PactBoon } from '~dtos/enums/pact-boon';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';

describe('ChoiceValidationService', () => {
  let service: ChoiceValidationService;
  const featChoiceHandler = { handle: jest.fn() };
  const statsService = { calculateAbilityScores: jest.fn() };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        ChoiceValidationService,
        { provide: FeatChoiceHandler, useValue: featChoiceHandler },
        { provide: CharacterStatsService, useValue: statsService },
      ],
    }).compile();

    service = moduleRef.get(ChoiceValidationService);

    statsService.calculateAbilityScores.mockImplementation(
      (_choices, abilityScores) => abilityScores,
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  function characterWith(
    classSelection: Choice[],
    species: Choice[] = [],
  ): Character {
    return createCharacterFixture({
      classes: [{ name: ClassName.MONK, level: 5, edition: 2014 }],
      choices: {
        classSelection,
        species,
        background: [],
        abilityScores: [],
        equipment: [],
      },
    });
  }

  it('should build the validation ability scores from the current choices and pass class MONK to getReferenceClass', () => {
    const character = characterWith([]);

    service.removeInvalidChoices(character);

    expect(statsService.calculateAbilityScores).toHaveBeenCalledWith(
      character.choices,
      character.abilityScores,
    );
  });

  it('should keep a choice unrelated to feats, invocations or disciplines', () => {
    const unrelatedChoice = { id: 'skills.0', value: 'Stealth', level: 1 };
    const character = characterWith([unrelatedChoice]);

    service.removeInvalidChoices(character);

    expect(character.choices.classSelection).toEqual([unrelatedChoice]);
  });

  describe('Book of Ancient Secrets rituals', () => {
    const bookChoice = {
      id: `eldritchInvocation.Warlock.${ClassFeatureName.ELDRITCH_INVOCATIONS}.lv2.0.0`,
      value: EldritchInvocationName.BOOK_OF_ANCIENT_SECRETS,
      level: 2,
    };
    const pactChoice = { id: 'pactBoon.0', value: PactBoon.TOME, level: 3 };
    const ritualChoice = {
      id: `ritualSpells.Warlock.${ClassFeatureName.ELDRITCH_INVOCATIONS}.lv2.7.0`,
      value: SpellName.FIND_FAMILIAR,
      level: 2,
    };

    it('should keep the rituals while the invocation is valid', () => {
      const choices = [pactChoice, bookChoice, ritualChoice];
      const character = characterWith(choices);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual(choices);
    });

    it('should remove the rituals when the invocation is no longer valid', () => {
      const character = characterWith([bookChoice, ritualChoice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([]);
    });
  });

  describe('eldritch invocations', () => {
    it('should keep an invocation choice with no prerequisite', () => {
      const choice = {
        id: `subclass.${ClassFeatureName.ELDRITCH_INVOCATIONS}.0`,
        value: EldritchInvocationName.ARMOR_OF_SHADOWS,
        level: 2,
      };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([choice]);
    });

    it('should keep an invocation choice whose prerequisite is met', () => {
      const choice = {
        id: `subclass.${ClassFeatureName.ELDRITCH_INVOCATIONS}.0`,
        value: EldritchInvocationName.BEWITCHING_WHISPERS,
        level: 2,
      };
      const character = characterWith([choice]);
      character.classes = [
        { name: ClassName.WARLOCK, level: 7, edition: 2014 },
      ];

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([choice]);
    });

    it('should filter out an invocation choice whose prerequisite is not met', () => {
      const choice = {
        id: `subclass.${ClassFeatureName.ELDRITCH_INVOCATIONS}.0`,
        value: EldritchInvocationName.BEWITCHING_WHISPERS,
        level: 2,
      };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([]);
    });
  });

  describe('elemental disciplines', () => {
    it('should keep a discipline choice when the class level meets its requirement', () => {
      const choice = {
        id: `subclass.${SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS}.0`,
        value: 'Fangs of the Fire Snake',
        level: 3,
      };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([choice]);
    });

    it('should filter out a discipline choice when the class level is below its requirement', () => {
      const choice = {
        id: `subclass.${SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS}.0`,
        value: 'Ride the Wind',
        level: 6,
      };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([]);
    });

    it('should keep a discipline choice when there is no matching class (matchingClass undefined)', () => {
      const choice = {
        id: `subclass.${SubClassFeatureName.DISCIPLE_OF_THE_ELEMENTS}.0`,
        value: 'Ride the Wind',
        level: 6,
      };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([]);
    });
  });

  describe('feat choices', () => {
    it('should keep a feat choice with no prerequisite', () => {
      const choice = { id: 'feats.classSelection.0', value: 'Alert', level: 4 };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([choice]);
      expect(featChoiceHandler.handle).not.toHaveBeenCalled();
    });

    it('should keep a feat choice whose prerequisite condition is met', () => {
      const choice = {
        id: 'feats.classSelection.0',
        value: FeatName.DEFENSIVE_DUELIST,
        level: 4,
      };
      const character = characterWith([choice]);
      character.abilityScores.Dexterity.baseScore = 13;

      service.removeInvalidChoices(character);

      expect(character.choices.classSelection).toEqual([choice]);
      expect(featChoiceHandler.handle).not.toHaveBeenCalled();
    });

    it('should clear and filter out a classSelection feat choice whose prerequisite is not met', () => {
      const choice = {
        id: 'feats.classSelection.0',
        value: FeatName.HEAVILY_ARMORED,
        level: 4,
      };
      const character = characterWith([choice]);

      service.removeInvalidChoices(character);

      expect(featChoiceHandler.handle).toHaveBeenCalledWith(
        character,
        'classSelection',
        { ...choice, value: '' },
        choice,
      );
      expect(character.choices.classSelection).toEqual([]);
    });

    it('should clear and filter out a species feat choice whose prerequisite is not met', () => {
      const choice = {
        id: 'feats.species.0',
        value: FeatName.HEAVILY_ARMORED,
        level: 1,
      };
      const character = characterWith([], [choice]);

      service.removeInvalidChoices(character);

      expect(featChoiceHandler.handle).toHaveBeenCalledWith(
        character,
        'species',
        { ...choice, value: '' },
        choice,
      );
      expect(character.choices.species).toEqual([]);
    });
  });
});
