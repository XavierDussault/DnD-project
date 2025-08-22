import { Module } from '@nestjs/common';
import { ClsModule } from 'nestjs-cls';
import { AuthUser } from 'src/auth/domain/auth-user';
import { PrismaModule } from 'src/prisma/prisma.module';
import { CharacterAssembler } from './application/assemblers/character.assembler';
import { CharacterController } from './api/character.controller';
import { CharacterService } from './application/character.service';
import { CharacterRepository } from './domain/character-repository';
import { MongoCharacterRepository } from './infrastructure/persistence/mongo-character-repository';
import { FindAccountModule } from 'src/account/find-account.module';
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
    PrismaModule,
    ClsModule.forFeature(AuthUser),
    FindAccountModule,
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
    { provide: CharacterRepository, useClass: MongoCharacterRepository },
  ],
  exports: [],
})
export class CharacterModule {}
