import { AddDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/add-dice-group.strategy';
import { ApplyDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/apply-dice-group.strategy';
import { RemoveDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/remove-dice-group.strategy';
import { ResetDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/reset-dice-group.strategy';
import { RollDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/roll-dice-group.strategy';
import { CharacterAbilityService } from 'src/character/application/abilityScores/character-ability.service';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { Character } from 'src/character/domain/character';
import { UpdateDiceGroupRequest } from 'src/character/api/requests/update-dice-group-request';
import { RollDiceRequest } from 'src/character/api/requests/roll-dice-request';

describe('DiceGroup Strategies', () => {
  let abilityService: jest.Mocked<CharacterAbilityService>;
  const character: Character = {} as Character;

  beforeEach(() => {
    abilityService = {
      addDiceGroup: jest.fn(),
      applyRolledAbilities: jest.fn(),
      removeDiceGroup: jest.fn(),
      resetDiceGroup: jest.fn(),
      rollDiceGroup: jest.fn(),
    } as unknown as jest.Mocked<CharacterAbilityService>;
  });

  type StrategyTestCase = {
    name: string;
    StrategyClass: new (abilityService: CharacterAbilityService) => {
      action: DiceGroupAction;
      execute: (character: Character, body?) => void;
    };
    action: DiceGroupAction;
    expectedMethod: keyof CharacterAbilityService;
    args: [Character, unknown?];
    expectedArgs: unknown[];
  };

  const cases: StrategyTestCase[] = [
    {
      name: 'AddDiceGroupStrategy',
      StrategyClass: AddDiceGroupStrategy,
      action: DiceGroupAction.ADD,
      expectedMethod: 'addDiceGroup',
      args: [character],
      expectedArgs: [character],
    },
    {
      name: 'ApplyDiceGroupStrategy',
      StrategyClass: ApplyDiceGroupStrategy,
      action: DiceGroupAction.APPLY,
      expectedMethod: 'applyRolledAbilities',
      args: [character, { diceGroupId: 'g1' }],
      expectedArgs: [character, 'g1'],
    },
    {
      name: 'RemoveDiceGroupStrategy',
      StrategyClass: RemoveDiceGroupStrategy,
      action: DiceGroupAction.REMOVE,
      expectedMethod: 'removeDiceGroup',
      args: [character, { diceGroupId: 'g1' }],
      expectedArgs: [character, 'g1'],
    },
    {
      name: 'ResetDiceGroupStrategy',
      StrategyClass: ResetDiceGroupStrategy,
      action: DiceGroupAction.RESET,
      expectedMethod: 'resetDiceGroup',
      args: [character, { diceGroupId: 'g1' }],
      expectedArgs: [character, 'g1'],
    },
    {
      name: 'RollDiceGroupStrategy',
      StrategyClass: RollDiceGroupStrategy,
      action: DiceGroupAction.ROLL,
      expectedMethod: 'rollDiceGroup',
      args: [character, { diceGroupId: 'g1', rollIndex: 2 }],
      expectedArgs: [character, 'g1', 2],
    },
  ];

  describe.each(cases)(
    '$name',
    ({ StrategyClass, action, expectedMethod, args, expectedArgs }) => {
      let strategy: InstanceType<typeof StrategyClass>;

      beforeEach(() => {
        strategy = new StrategyClass(abilityService);
      });

      it(`should have action = ${action}`, () => {
        expect(strategy.action).toBe(action);
      });

      it(`should delegate to abilityService.${expectedMethod}`, () => {
        strategy.execute(...args);
        expect(abilityService[expectedMethod]).toHaveBeenCalledWith(
          ...expectedArgs,
        );
      });
    },
  );
});
