import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { UpdateDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/update-dice-group.strategy';
import { UpdateDiceGroupStrategyFactory } from 'src/character/application/abilityScores/action-strategy/update-dice-group-strategy.factory';

describe('UpdateDiceGroupStrategyFactory', () => {
  const mockStrategy = (action: DiceGroupAction) =>
    ({
      action,
      execute: jest.fn(),
    }) as UpdateDiceGroupStrategy<DiceGroupAction>;

  const add = mockStrategy(DiceGroupAction.ADD);
  const remove = mockStrategy(DiceGroupAction.REMOVE);
  const reset = mockStrategy(DiceGroupAction.RESET);
  const roll = mockStrategy(DiceGroupAction.ROLL);
  const apply = mockStrategy(DiceGroupAction.APPLY);

  let factory: UpdateDiceGroupStrategyFactory;

  beforeEach(() => {
    factory = new UpdateDiceGroupStrategyFactory(
      add,
      remove,
      reset,
      roll,
      apply,
    );
  });

  it.each([
    [DiceGroupAction.ADD, add],
    [DiceGroupAction.REMOVE, remove],
    [DiceGroupAction.RESET, reset],
    [DiceGroupAction.ROLL, roll],
    [DiceGroupAction.APPLY, apply],
  ])('should return %s strategy', (action, expected) => {
    const strategy = factory.getStrategy(action);
    expect(strategy).toBe(expected);
  });

  it('should throw when strategy does not exist', () => {
    expect(() => factory.getStrategy('UNKNOWN' as DiceGroupAction)).toThrow(
      UnhandledActionException,
    );
  });
});
