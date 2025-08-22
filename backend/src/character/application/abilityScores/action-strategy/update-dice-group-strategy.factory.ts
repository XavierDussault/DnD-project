import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';
import { Inject, Injectable } from '@nestjs/common';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { AddDiceGroupStrategy } from './add-dice-group.strategy';
import { ApplyDiceGroupStrategy } from './apply-dice-group.strategy';
import { RollDiceGroupStrategy } from './roll-dice-group.strategy';
import { ResetDiceGroupStrategy } from './reset-dice-group.strategy';
import { RemoveDiceGroupStrategy } from './remove-dice-group.strategy';

@Injectable()
export class UpdateDiceGroupStrategyFactory {
  private readonly strategies: Map<
    string,
    UpdateDiceGroupStrategy<DiceGroupAction>
  >;

  constructor(
    @Inject(AddDiceGroupStrategy)
    add: UpdateDiceGroupStrategy<DiceGroupAction>,
    @Inject(RemoveDiceGroupStrategy)
    remove: UpdateDiceGroupStrategy<DiceGroupAction>,
    @Inject(ResetDiceGroupStrategy)
    reset: UpdateDiceGroupStrategy<DiceGroupAction>,
    @Inject(RollDiceGroupStrategy)
    roll: UpdateDiceGroupStrategy<DiceGroupAction>,
    @Inject(ApplyDiceGroupStrategy)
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
