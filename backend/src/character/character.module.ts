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
import { ProficiencyChoiceHandler } from './application/choice-handlers/proficiency-choice.handler';
import { BackgroundChoiceHandler } from './application/choice-handlers/background-choice.handler';
import { CharacteristicsChoiceHandler } from './application/choice-handlers/characteristics-choice.handler';
import { SpellChoiceHandler } from './application/choice-handlers/spell-choice.handler';
import { SubclassChoiceHandler } from './application/choice-handlers/subclass-choice.handler';
import { CHOICE_HANDLERS } from './choice-handler.token';
import { CharacterClassSelectionService } from './application/character-classSelection.service';
import { CharacterBackgroundService } from './application/character-background.service';
import { CharacterSpeciesService } from './application/character-species.service';
import { CharacterStatsService } from './application/character-stats.service';
import { FeatChoiceHandler } from './application/choice-handlers/feats-choice.handler';
import { GeneralChoiceHandler } from './application/choice-handlers/general-choice.handler';
import { ChoiceValidationService } from './application/choice-validation.service';

@Module({
  controllers: [CharacterController],
  imports: [PrismaModule, ClsModule.forFeature(AuthUser), FindAccountModule],
  providers: [
    CharacterAssembler,
    CharacterStatsService,
    CharacterService,
    CharacterChoiceService,
    ChoiceValidationService,
    CharacterSpellService,
    CharacterProficiencyService,
    { provide: CharacterRepository, useClass: MongoCharacterRepository },
    CharacterClassSelectionService,
    CharacterBackgroundService,
    CharacterSpeciesService,
    ProficiencyChoiceHandler,
    BackgroundChoiceHandler,
    SpellChoiceHandler,
    SubclassChoiceHandler,
    CharacteristicsChoiceHandler,
    FeatChoiceHandler,
    GeneralChoiceHandler,
    {
      provide: CHOICE_HANDLERS,
      useFactory: (
        profHandler: ProficiencyChoiceHandler,
        bgHandler: BackgroundChoiceHandler,
        spellHandler: SpellChoiceHandler,
        subclassHandler: SubclassChoiceHandler,
        charHandler: CharacteristicsChoiceHandler,
        featsHandler: FeatChoiceHandler,
        generalHandler: GeneralChoiceHandler,
      ) => [
        profHandler,
        bgHandler,
        spellHandler,
        subclassHandler,
        charHandler,
        featsHandler,
        generalHandler,
      ],
      inject: [
        ProficiencyChoiceHandler,
        BackgroundChoiceHandler,
        SpellChoiceHandler,
        SubclassChoiceHandler,
        CharacteristicsChoiceHandler,
        FeatChoiceHandler,
        GeneralChoiceHandler,
      ],
    },
  ],
  exports: [],
})
export class CharacterModule {}
