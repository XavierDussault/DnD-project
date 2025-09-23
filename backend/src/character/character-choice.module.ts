import { Module } from '@nestjs/common';
import { CharacterChoiceService } from './application/choice/character-choices.service';
import { CHOICE_HANDLERS } from './choice-handler.token';
import { ProficiencyChoiceHandler } from './application/choice/choice-handlers/proficiency-choice.handler';
import { BackgroundChoiceHandler } from './application/choice/choice-handlers/background-choice.handler';
import { CharacteristicsChoiceHandler } from './application/choice/choice-handlers/characteristics-choice.handler';
import { SpellChoiceHandler } from './application/choice/choice-handlers/spell-choice.handler';
import { SubclassChoiceHandler } from './application/choice/choice-handlers/subclass-choice.handler';
import { FeatChoiceHandler } from './application/choice/choice-handlers/feats-choice.handler';
import { GeneralChoiceHandler } from './application/choice/choice-handlers/general-choice.handler';
import { AbilityGenerationChoiceHandler } from './application/choice/choice-handlers/ability-generation-choice.handler';
import { AbilityBaseScoreChoiceHandler } from './application/choice/choice-handlers/ability-baseScore-choice.handler';
import { ChoiceValidationService } from './application/choice/choice-validation.service';
import { CharacterProficiencyModule } from './character-proficiency.module';
import { CharacterSpellModule } from './character-spell.module';
import { AbilityImprovementChoiceHandler } from './application/choice/choice-handlers/ability-improvement-handler';
import { CharacterStatsService } from './application/character-stats.service';

@Module({
  imports: [CharacterProficiencyModule, CharacterSpellModule],
  providers: [
    CharacterChoiceService,
    ChoiceValidationService,
    ProficiencyChoiceHandler,
    BackgroundChoiceHandler,
    SpellChoiceHandler,
    SubclassChoiceHandler,
    CharacteristicsChoiceHandler,
    FeatChoiceHandler,
    GeneralChoiceHandler,
    AbilityGenerationChoiceHandler,
    AbilityBaseScoreChoiceHandler,
    AbilityImprovementChoiceHandler,
    CharacterStatsService,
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
        abilityGenerationHandler: AbilityGenerationChoiceHandler,
        baseScoreHandler: AbilityBaseScoreChoiceHandler,
        abilityImprovement: AbilityImprovementChoiceHandler,
      ) => [
        profHandler,
        bgHandler,
        spellHandler,
        subclassHandler,
        charHandler,
        featsHandler,
        generalHandler,
        abilityGenerationHandler,
        baseScoreHandler,
        abilityImprovement,
      ],
      inject: [
        ProficiencyChoiceHandler,
        BackgroundChoiceHandler,
        SpellChoiceHandler,
        SubclassChoiceHandler,
        CharacteristicsChoiceHandler,
        FeatChoiceHandler,
        GeneralChoiceHandler,
        AbilityGenerationChoiceHandler,
        AbilityBaseScoreChoiceHandler,
        AbilityImprovementChoiceHandler,
      ],
    },
  ],
  exports: [CharacterChoiceService, CHOICE_HANDLERS],
})
export class CharacterChoiceModule {}
