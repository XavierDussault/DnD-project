import { Inject, Injectable } from '@nestjs/common';
import { UpdateSpellStrategy } from './update-spell.strategy';
import { LearnSpellStrategy } from './learn-spell.strategy';
import { RemoveSpellStrategy } from './remove-spell.strategy';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { SpellAction } from '~dtos/enums/requests/SpellAction';
import { SpellRequest } from 'src/character/api/requests/spell-request';

@Injectable()
export class UpdateSpellStrategyFactory {
  private readonly strategies: Map<string, UpdateSpellStrategy<SpellRequest>>;

  constructor(
    @Inject(LearnSpellStrategy)
    learn: UpdateSpellStrategy<SpellRequest>,
    @Inject(RemoveSpellStrategy)
    remove: UpdateSpellStrategy<SpellRequest>,
  ) {
    this.strategies = new Map([learn, remove].map((s) => [s.action, s]));
  }

  getStrategy(action: SpellAction): UpdateSpellStrategy<SpellRequest> {
    const strategy = this.strategies.get(action);
    if (!strategy) {
      throw new UnhandledActionException();
    }
    return strategy;
  }
}
