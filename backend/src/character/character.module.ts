import { Module } from '@nestjs/common';
import { CharacterSheetModule } from 'src/characterSheet/characterSheet.module';
import { DatabaseModule } from 'src/database.module';
import { InventoryModule } from 'src/equipment/inventory.module';
import { CharacterController } from './api/character.controller';
import { CharacterAssembler } from './application/assemblers/character.assembler';
import { CharacterBackgroundService } from './application/character-background.service';
import { CharacterFeatService } from './application/character-feat.service';
import { CharacterSpeciesService } from './application/character-species.service';
import { CharacterStatsService } from './application/character-stats.service';
import { CharacterService } from './application/character.service';
import { CharacterRestService } from './application/character-rest.service';
import { CharacterAbilityModule } from './character-ability.module';
import { CharacterActionUsageModule } from './character-action-usage.module';
import { CharacterChoiceModule } from './character-choice.module';
import { CharacterClassModule } from './character-class.module';
import { CharacterProficiencyModule } from './character-proficiency.module';
import { CharacterSpellFactoryModule } from './character-spell-factory.module';

@Module({
  controllers: [CharacterController],
  imports: [
    DatabaseModule.forRoot(),
    CharacterProficiencyModule,
    CharacterChoiceModule,
    CharacterActionUsageModule,
    CharacterClassModule,
    CharacterAbilityModule,
    CharacterSpellFactoryModule,
    InventoryModule,
    CharacterSheetModule,
  ],
  providers: [
    CharacterAssembler,
    CharacterStatsService,
    CharacterService,
    CharacterRestService,
    CharacterBackgroundService,
    CharacterFeatService,
    CharacterSpeciesService,
  ],
  exports: [],
})
export class CharacterModule {}
