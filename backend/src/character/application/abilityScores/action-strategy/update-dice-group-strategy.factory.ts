import { Inject, Injectable } from '@nestjs/common';
import { UpdateDiceGroupStrategy } from './update-dice-group.strategy';
import { RollDiceGroupStrategy } from './roll-dice-group.strategy';
import { AddDiceGroupStrategy } from './add-dice-group.strategy';
import { ResetDiceGroupStrategy } from './reset-dice-group.strategy';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { ApplyDiceGroupStrategy } from './apply-dice-group.strategy';
import { RemoveDiceGroupStrategy } from './remove-dice-group.strategy';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';

@Injectable()
export class UpdateDiceGroupStrategyFactory {
  private readonly strategies: Map<
    string,
    UpdateDiceGroupStrategy<DiceGroupAction>
  >;

  constructor(
    @Inject(AddDiceGroupStrategy)
    add: AddDiceGroupStrategy,
    @Inject(RemoveDiceGroupStrategy)
    remove: RemoveDiceGroupStrategy,
    @Inject(ResetDiceGroupStrategy)
    reset: ResetDiceGroupStrategy,
    @Inject(RollDiceGroupStrategy)
    roll: RollDiceGroupStrategy,
    @Inject(ApplyDiceGroupStrategy)
    apply: ApplyDiceGroupStrategy,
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
