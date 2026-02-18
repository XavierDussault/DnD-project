import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { AbilityBaseScoreChoiceHandler } from 'src/character/application/choice/choice-handlers/ability-baseScore-choice.handler';
import { Character, Choice } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { Ability } from '~dtos/enums/ability';

describe('AbilityBaseScoreChoiceHandler', () => {
  let handler: AbilityBaseScoreChoiceHandler;
  let character: Character;

  beforeEach(() => {
    handler = new AbilityBaseScoreChoiceHandler();

    character = createCharacterFixture({
      abilityScores: {
        [Ability.STRENGTH]: { baseScore: 8, bonus: 0 },
        [Ability.DEXTERITY]: { baseScore: 8, bonus: 0 },
        [Ability.CONSTITUTION]: { baseScore: 8, bonus: 0 },
        [Ability.INTELLIGENCE]: { baseScore: 8, bonus: 0 },
        [Ability.WISDOM]: { baseScore: 8, bonus: 0 },
        [Ability.CHARISMA]: { baseScore: 8, bonus: 0 },
      },
      choices: {
        abilityScores: [],
        background: [],
        classSelection: [],
        species: [],
        equipment:[],
      },
    });
  });

  describe('supports', () => {
    it('should return true when request.type is baseScore', () => {
      const request: UpdateChoiceRequest = {
        type: 'baseScore',
        id: 'x',
        value: '10',
        section: 'abilityScores',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('should return false when request.type is not baseScore', () => {
      const request: UpdateChoiceRequest = {
        type: 'somethingElse',
        id: 'x',
        value: '10',
        section: 'abilityScores',
      };
      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    it('should update the correct ability baseScore', () => {
      const choice: Choice = {
        id: `abilityScores.${Ability.STRENGTH}.baseScore`,
        value: '15',
        level: 0,
      };

      handler.handle(character, 'abilityScores', choice);

      expect(character.abilityScores[Ability.STRENGTH].baseScore).toBe(15);
    });

    it('should set baseScore to null if value is undefined', () => {
      const choice: Choice = {
        id: `abilityScores.${Ability.DEXTERITY}.baseScore`,
        value: null,
        level: 0,
      };

      handler.handle(character, 'abilityScores', choice);

      expect(character.abilityScores[Ability.DEXTERITY].baseScore).toBeNull();
    });

    it('should parse value as integer', () => {
      const choice: Choice = {
        id: `abilityScores.${Ability.CONSTITUTION}.baseScore`,
        value: '12',
        level: 0,
      };

      handler.handle(character, 'abilityScores', choice);

      expect(
        typeof character.abilityScores[Ability.CONSTITUTION].baseScore,
      ).toBe('number');
      expect(character.abilityScores[Ability.CONSTITUTION].baseScore).toBe(12);
    });
  });
});
