import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { Character } from 'src/character/domain/character';
import { Ability } from '~dtos/enums/ability';
import { UpdateAbilityScoresRequest } from '~dtos/requests/character/update-ability-scores-request';
import * as abilityUtils from '~dtos/utils/abilityUtils';
import { CharacterAbilityService } from 'src/character/application/abilityScores/character-ability.service';

describe('CharacterAbilityService', () => {
  let service: CharacterAbilityService;
  let character: Character;

  beforeEach(() => {
    service = new CharacterAbilityService();
    character = createCharacterFixture({
      choices: {
        abilityScores: [],
        background: [],
        classSelection: [],
        species: [],
        equipment:[],
      },
      abilityScores: {
        Charisma: {
          baseScore: 8,
          bonus: 0,
          overrideScore: null,
          scoreModifier: null,
        },
        Constitution: {
          baseScore: 8,
          bonus: 0,
          overrideScore: null,
          scoreModifier: null,
        },
        Dexterity: {
          baseScore: 8,
          bonus: 0,
          overrideScore: null,
          scoreModifier: null,
        },
        Intelligence: {
          baseScore: 8,
          bonus: 0,
          overrideScore: null,
          scoreModifier: null,
        },
        Strength: {
          baseScore: 8,
          bonus: 0,
          overrideScore: null,
          scoreModifier: null,
        },
        Wisdom: {
          baseScore: 8,
          bonus: 0,
          overrideScore: null,
          scoreModifier: null,
        },
      },
      diceGroups: [],
    });
  });

  describe('addDiceGroup', () => {
    it('should add a dice group with 6 empty rolls', () => {
      service.addDiceGroup(character);
      expect(character.diceGroups).toHaveLength(1);
      expect(character.diceGroups[0].rolls).toHaveLength(6);
      expect(
        character.diceGroups[0].rolls.every((r) => r.dice.length === 0),
      ).toBe(true);
      expect(character.diceGroups[0].id).toBeDefined();
    });
  });

  describe('removeDiceGroup', () => {
    beforeEach(() => {
      service.addDiceGroup(character);
      character.choices.abilityScores = [
        {
          id: `STR.0.${character.diceGroups[0].id}`,
          value: Ability.STRENGTH,
          level: 0,
        },
      ];
    });

    it('should remove the group and clear related choices', () => {
      const diceGroupId = character.diceGroups[0].id;
      service.removeDiceGroup(character, diceGroupId);

      expect(character.diceGroups).toHaveLength(0);
      expect(character.choices.abilityScores).toHaveLength(0);
    });

    it('should not remove unrelated groups or choices', () => {
      service.addDiceGroup(character);
      const secondId = character.diceGroups[1].id;
      character.choices.abilityScores.push({
        id: `DEX.0.${secondId}`,
        value: Ability.DEXTERITY,
        level: 0,
      });

      service.removeDiceGroup(character, character.diceGroups[0].id);

      expect(character.diceGroups).toHaveLength(1);
      expect(character.choices.abilityScores).toHaveLength(1);
      expect(character.diceGroups[0].id).toBe(secondId);
    });
  });

  describe('resetDiceGroup', () => {
    beforeEach(() => {
      service.addDiceGroup(character);
      const groupId = character.diceGroups[0].id;
      character.diceGroups[0].rolls[0] = { dice: [6, 6, 6, 6] };
      character.choices.abilityScores = [
        { id: `WIS.0.${groupId}`, value: Ability.WISDOM, level: 0 },
      ];
    });

    it('should reset rolls to empty for the group', () => {
      const groupId = character.diceGroups[0].id;

      service.resetDiceGroup(character, groupId);

      expect(
        character.diceGroups[0].rolls.every((r) => r.dice.length === 0),
      ).toBe(true);
    });

    it('should clear related choices', () => {
      const groupId = character.diceGroups[0].id;
      service.resetDiceGroup(character, groupId);

      expect(character.choices.abilityScores).toHaveLength(0);
    });
  });

  describe('rollDiceGroup', () => {
    beforeEach(() => {
      service.addDiceGroup(character);
    });

    it('should roll 4 dice and assign them to the given roll index', () => {
      const groupId = character.diceGroups[0].id;

      service.rollDiceGroup(character, groupId, 2);

      const roll = character.diceGroups[0].rolls[2];

      expect(roll.dice).toHaveLength(4);
      roll.dice.forEach((value) => {
        expect(value).toBeGreaterThanOrEqual(1);
        expect(value).toBeLessThanOrEqual(6);
      });
    });

    it('should not modify other rolls', () => {
      const groupId = character.diceGroups[0].id;
      service.rollDiceGroup(character, groupId, 1);

      expect(character.diceGroups[0].rolls[0].dice).toEqual([]);
      expect(character.diceGroups[0].rolls[2].dice).toEqual([]);
    });
  });

  describe('applyRolledAbilities', () => {
    beforeEach(() => {
      service.addDiceGroup(character);
      const groupId = character.diceGroups[0].id;

      character.diceGroups[0].rolls[0] = { dice: [6, 6, 6, 1] };

      character.choices.abilityScores = [
        {
          id: `${Ability.STRENGTH}.0.${groupId}`,
          value: Ability.STRENGTH,
          level: 0,
        },
      ];

      jest
        .spyOn(abilityUtils, 'calculateTopThreeSum')
        .mockImplementation(() => 18);
    });

    it('should apply calculated score to the chosen ability', () => {
      const groupId = character.diceGroups[0].id;

      service.applyRolledAbilities(character, groupId);

      expect(character.abilityScores[Ability.STRENGTH].baseScore).toBe(18);
      expect(abilityUtils.calculateTopThreeSum).toHaveBeenCalledWith([
        6, 6, 6, 1,
      ]);
    });

    it('should not change scores if group not found', () => {
      service.applyRolledAbilities(character, 'invalid-id');

      expect(character.abilityScores.Strength.baseScore).toBe(8);
    });

    it('should skip missing rolls gracefully', () => {
      character.diceGroups[0].rolls[0] = null;

      const groupId = character.diceGroups[0].id;
      service.applyRolledAbilities(character, groupId);

      expect(character.abilityScores.Strength.baseScore).toBe(8);
    });
  });

  describe('applyAbilityScore', () => {
    it('should update ability baseScore, overrideScore, and scoreModifier', () => {
      const request: UpdateAbilityScoresRequest = {
        ability: Ability.DEXTERITY,
        baseScore: 15,
        overrideScore: 18,
        scoreModifier: 4,
      };

      service.applyAbilityScore(character, request);

      expect(character.abilityScores.Dexterity).toEqual({
        baseScore: 15,
        bonus: 0,
        overrideScore: 18,
        scoreModifier: 4,
      });
    });

    it('should allow null values for overrides', () => {
      const request: UpdateAbilityScoresRequest = {
        ability: Ability.WISDOM,
        baseScore: null,
        overrideScore: null,
        scoreModifier: null,
      };

      service.applyAbilityScore(character, request);

      expect(character.abilityScores.Wisdom).toEqual({
        baseScore: null,
        bonus: 0,
        overrideScore: null,
        scoreModifier: null,
      });
    });
  });
});
