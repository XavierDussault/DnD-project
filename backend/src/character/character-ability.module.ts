import { Module } from '@nestjs/common';
import { CharacterAbilityService } from './application/abilityScores/character-ability.service';
import { UpdateDiceGroupStrategyFactory } from './application/abilityScores/action-strategy/update-dice-group-strategy.factory';
import { AddDiceGroupStrategy } from './application/abilityScores/action-strategy/add-dice-group.strategy';
import { ApplyDiceGroupStrategy } from './application/abilityScores/action-strategy/apply-dice-group.strategy';
import { RemoveDiceGroupStrategy } from './application/abilityScores/action-strategy/remove-dice-group.strategy';
import { ResetDiceGroupStrategy } from './application/abilityScores/action-strategy/reset-dice-group.strategy';
import { RollDiceGroupStrategy } from './application/abilityScores/action-strategy/roll-dice-group.strategy';

@Module({
  providers: [
    CharacterAbilityService,
    UpdateDiceGroupStrategyFactory,
    AddDiceGroupStrategy,
    RemoveDiceGroupStrategy,
    ResetDiceGroupStrategy,
    RollDiceGroupStrategy,
    ApplyDiceGroupStrategy,
  ],
  exports: [CharacterAbilityService, UpdateDiceGroupStrategyFactory],
})
export class CharacterAbilityModule {}
