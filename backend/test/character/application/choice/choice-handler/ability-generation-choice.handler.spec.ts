import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice } from 'src/character/domain/character';
import { AbilityGenerationMethod } from '~dtos/enums/ability-generation-method';
import { Ability } from '~dtos/enums/ability';
import { AbilityGenerationChoiceHandler } from 'src/character/application/choice/choice-handlers/ability-generation-choice.handler';

describe('AbilityGenerationChoiceHandler', () => {
  let handler: AbilityGenerationChoiceHandler;
  let character: Character;

  beforeEach(() => {
    handler = new AbilityGenerationChoiceHandler();

    character = {
      abilityGenerationMethod: undefined,
      abilityScores: Object.values(Ability).reduce(
        (acc, ability) => ({
          ...acc,
          [ability]: { baseScore: 10 },
        }),
        {} as Character['abilityScores'],
      ),
      choices: {
        abilityScores: [
          { id: 'abilityGenerationMethod-foo', value: 'something' },
          { id: 'other-choice', value: 'bar' },
        ],
      },
    } as unknown as Character;
  });

  describe('supports', () => {
    it('should return true if request type is generationMethod', () => {
      const request: UpdateChoiceRequest = {
        id: 'test',
        section: 'abilityScores',
        value: '',
        type: 'generationMethod',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('should return false if request type is not generationMethod', () => {
      const request: UpdateChoiceRequest = {
        type: 'somethingElse',
        id: 'test',
        section: 'abilityScores',
        value: '',
      };
      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    it('should set abilityGenerationMethod and nullify baseScores if newChoice.value exists', () => {
      const newChoice: Choice = {
        id: 'generationMethod-choice',
        value: AbilityGenerationMethod.STANDARD_ARRAY,
        level: 0,
      };

      handler.handle(character, 'abilityScores', newChoice);

      expect(character.abilityGenerationMethod).toBe(
        AbilityGenerationMethod.STANDARD_ARRAY,
      );

      Object.values(Ability).forEach((ability) => {
        expect(character.abilityScores[ability].baseScore).toBeNull();
      });
    });

    it('should reset baseScores to 8 if newChoice.value is falsy', () => {
      const newChoice: Choice = {
        id: 'generationMethod-choice',
        value: '',
        level: 0,
      };

      handler.handle(character, 'abilityScores', newChoice);

      Object.values(Ability).forEach((ability) => {
        expect(character.abilityScores[ability].baseScore).toBe(8);
      });
    });

    it('should filter abilityScores choices to only keep those with id including "abilityGenerationMethod"', () => {
      const newChoice: Choice = {
        id: 'generationMethod-choice',
        value: AbilityGenerationMethod.POINT_BUY,
        level: 0,
      };

      handler.handle(character, 'abilityScores', newChoice);

      expect(character.choices.abilityScores).toEqual([
        { id: 'abilityGenerationMethod-foo', value: 'something' },
      ]);
    });
  });
});
