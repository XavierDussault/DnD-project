import { Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { AuthUser } from 'src/auth/domain/auth-user';
import { DatabaseModule } from 'src/database.module';
import { CharacterAssembler } from './application/assemblers/character.assembler';
import { CharacterController } from './api/character.controller';
import { CharacterService } from './application/character.service';
import { CharacterBackgroundService } from './application/character-background.service';
import { CharacterSpeciesService } from './application/character-species.service';
import { CharacterStatsService } from './application/character-stats.service';
import { CharacterChoiceModule } from './character-choice.module';
import { CharacterAbilityModule } from './character-ability.module';
import { CharacterProficiencyModule } from './character-proficiency.module';
import { CharacterClassModule } from './character-class.module';
import { CharacterSpellFactoryModule } from './character-spell-factory.module';

@Module({
  controllers: [CharacterController],
  imports: [
    DatabaseModule.forRoot(),
    ClsModule.forFeature(AuthUser),
    CharacterProficiencyModule,
    CharacterChoiceModule,
    CharacterClassModule,
    CharacterAbilityModule,
    CharacterSpellFactoryModule,
  ],
  providers: [
    CharacterAssembler,
    CharacterStatsService,
    CharacterService,
    CharacterBackgroundService,
    CharacterSpeciesService,
  ],
  exports: [],
})
export class CharacterModule {}
