import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { UpdateDiceGroupStrategyFactory } from 'src/character/application/abilityScores/action-strategy/update-dice-group-strategy.factory';
import { UpdateSpellStrategy } from 'src/character/application/classSelection/spells/action-strategy/update-spell.strategy';
import { SpellAction } from '~dtos/enums/requests/SpellAction';
import { SpellRequest } from 'src/character/api/requests/spell-request';
import { UpdateSpellStrategyFactory } from 'src/character/application/classSelection/spells/action-strategy/update-spell-strategy.factory';

describe('UpdateSpellStrategyFactory', () => {
  const mockStrategy = (action: SpellAction) =>
    ({
      action,
      execute: jest.fn(),
    }) as UpdateSpellStrategy<SpellRequest>;

  const learn = mockStrategy(SpellAction.LEARN);
  const remove = mockStrategy(SpellAction.REMOVE);

  let factory: UpdateSpellStrategyFactory;

  beforeEach(() => {
    factory = new UpdateSpellStrategyFactory(learn, remove);
  });

  it.each([
    [SpellAction.LEARN, learn],
    [SpellAction.REMOVE, remove],
  ])('should return %s strategy', (action, expected) => {
    const strategy = factory.getStrategy(action);
    expect(strategy).toBe(expected);
  });

  it('should throw when strategy does not exist', () => {
    expect(() => factory.getStrategy('UNKNOWN' as SpellAction)).toThrow(
      UnhandledActionException,
    );
  });
});
