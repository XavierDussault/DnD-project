import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';
import { Injectable } from '@nestjs/common';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';

@Injectable()
export class UpdateDiceGroupStrategyFactory {
  private readonly strategies: Map<
    string,
    UpdateDiceGroupStrategy<DiceGroupAction>
  >;

  constructor(
    add: UpdateDiceGroupStrategy<DiceGroupAction>,
    remove: UpdateDiceGroupStrategy<DiceGroupAction>,
    reset: UpdateDiceGroupStrategy<DiceGroupAction>,
    roll: UpdateDiceGroupStrategy<DiceGroupAction>,
    apply: UpdateDiceGroupStrategy<DiceGroupAction>,
  ) {
    this.strategies = new Map(
      [add, remove, reset, roll, apply].map((s) => [s.action, s]),
    );
  }

  getStrategy(
    action: DiceGroupAction,
  ): UpdateDiceGroupStrategy<DiceGroupAction> {
    const strategy = this.strategies.get(action);
    if (!strategy) {
      throw new UnhandledActionException();
    }
    return strategy;
  }
}
