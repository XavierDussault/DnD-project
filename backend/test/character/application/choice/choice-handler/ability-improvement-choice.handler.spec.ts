import { Test } from '@nestjs/testing';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { AbilityImprovementChoiceHandler } from 'src/character/application/choice/choice-handlers/ability-improvement-handler';
import { FeatChoiceHandler } from 'src/character/application/choice/choice-handlers/feats-choice.handler';
import { ChoiceValidationService } from 'src/character/application/choice/choice-validation.service';
import { Character } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';

describe('AbilityImprovementChoiceHandler', () => {
  let handler: AbilityImprovementChoiceHandler;
  const choiceValidationService = {
    removeInvalidChoices: jest.fn(),
  };
  const featChoiceHandler = {
    handle: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        AbilityImprovementChoiceHandler,
        {
          provide: ChoiceValidationService,
          useValue: choiceValidationService,
        },
        { provide: FeatChoiceHandler, useValue: featChoiceHandler },
      ],
    }).compile();

    handler = moduleRef.get(AbilityImprovementChoiceHandler);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('supports', () => {
    it('should return true when the request type contains ABILITY_SCORE_IMPROVEMENT', () => {
      const request: UpdateChoiceRequest = {
        id: 'ability.Fighter.4.0',
        value: 'twoAbilityScores',
        section: 'classSelection',
        type: `feature.${ClassFeatureName.ABILITY_SCORE_IMPROVEMENT}`,
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('should return false when the request type does not contain ABILITY_SCORE_IMPROVEMENT', () => {
      const request: UpdateChoiceRequest = {
        id: 'spell.Wizard.0.0',
        value: 'Magic Missile',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    let character: Character;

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
    });

    it('should clear the linked feat choice via featChoiceHandler when switching away from a feat', () => {
      const featSubChoice = {
        id: 'ability.Fighter.4.feat',
        value: 'Alert',
        level: 4,
      };
      character.choices.classSelection = [featSubChoice];

      const existingChoice = {
        id: 'ability.Fighter.4.0',
        value: SpeciesFeatureName.FEAT,
        level: 4,
      };
      const newChoice = {
        id: 'ability.Fighter.4.0',
        value: 'twoAbilityScores',
        level: 4,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(featChoiceHandler.handle).toHaveBeenCalledWith(
        character,
        'classSelection',
        { ...featSubChoice, value: '' },
        featSubChoice,
      );
    });

    it('should not call featChoiceHandler when the existing choice value is not FEAT', () => {
      const featSubChoice = {
        id: 'ability.Fighter.4.feat',
        value: 'Alert',
        level: 4,
      };
      character.choices.classSelection = [featSubChoice];

      const existingChoice = {
        id: 'ability.Fighter.4.0',
        value: 'twoAbilityScores',
        level: 4,
      };
      const newChoice = {
        id: 'ability.Fighter.4.0',
        value: 'oneAbilityScore',
        level: 4,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(featChoiceHandler.handle).not.toHaveBeenCalled();
    });

    it('should not call featChoiceHandler when there is no matching sub-choice in the section', () => {
      character.choices.classSelection = [
        { id: 'ability.Wizard.2.feat', value: 'Alert', level: 2 },
      ];

      const existingChoice = {
        id: 'ability.Fighter.4.0',
        value: SpeciesFeatureName.FEAT,
        level: 4,
      };
      const newChoice = {
        id: 'ability.Fighter.4.0',
        value: 'twoAbilityScores',
        level: 4,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(featChoiceHandler.handle).not.toHaveBeenCalled();
    });

    it('should remove other choices matching the same class, feature and level as the new choice', () => {
      const matchingOtherChoice = {
        id: 'ability.Fighter.4.feat',
        value: 'Alert',
        level: 4,
      };
      const unrelatedChoice = {
        id: 'ability.Wizard.2.0',
        value: 'oneAbilityScore',
        level: 2,
      };
      const sameIdAsNewChoice = {
        id: 'ability.Fighter.4.0',
        value: SpeciesFeatureName.FEAT,
        level: 4,
      };
      character.choices.classSelection = [
        matchingOtherChoice,
        unrelatedChoice,
        sameIdAsNewChoice,
      ];

      const newChoice = {
        id: 'ability.Fighter.4.0',
        value: 'twoAbilityScores',
        level: 4,
      };

      handler.handle(character, 'classSelection', newChoice, sameIdAsNewChoice);

      expect(character.choices.classSelection).toEqual([
        unrelatedChoice,
        sameIdAsNewChoice,
      ]);
    });

    it('should always call choiceValidationService.removeInvalidChoices with the character', () => {
      const newChoice = {
        id: 'ability.Fighter.4.0',
        value: 'twoAbilityScores',
        level: 4,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(choiceValidationService.removeInvalidChoices).toHaveBeenCalledWith(
        character,
      );
    });
  });
});
