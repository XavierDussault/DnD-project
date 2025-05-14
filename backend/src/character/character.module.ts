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
import { CharacterChoiceService } from './application/character-choices.service';
import { CharacterProficiencyService } from './application/character-proficiencies.service';
import { CharacterSpellService } from './application/character-spells.service';

@Module({
  controllers: [CharacterController],
  imports: [PrismaModule, ClsModule.forFeature(AuthUser), FindAccountModule],
  providers: [
    CharacterAssembler,
    CharacterService,
    CharacterChoiceService,
    CharacterSpellService,
    CharacterProficiencyService,
    { provide: CharacterRepository, useClass: MongoCharacterRepository },
  ],
  exports: [],
})
export class CharacterModule {}
