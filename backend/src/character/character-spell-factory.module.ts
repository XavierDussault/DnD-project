import { Module } from '@nestjs/common';
import { LearnSpellStrategy } from './application/classSelection/spells/action-strategy/learn-spell.strategy';
import { RemoveSpellStrategy } from './application/classSelection/spells/action-strategy/remove-spell.strategy';
import { UpdateSpellStrategyFactory } from './application/classSelection/spells/action-strategy/update-spell-strategy.factory';
import { CharacterClassModule } from './character-class.module';

@Module({
  imports: [CharacterClassModule],
  providers: [
    UpdateSpellStrategyFactory,
    LearnSpellStrategy,
    RemoveSpellStrategy,
  ],
  exports: [UpdateSpellStrategyFactory],
})
export class CharacterSpellFactoryModule {}
