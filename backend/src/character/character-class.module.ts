import { Module } from '@nestjs/common';
import { CharacterClassSelectionService } from './application/classSelection/character-classSelection.service';
import { CharacterActionUsageModule } from './character-action-usage.module';
import { CharacterChoiceModule } from './character-choice.module';
import { CharacterProficiencyModule } from './character-proficiency.module';
import { CharacterSpellModule } from './character-spell.module';

@Module({
  imports: [
    CharacterProficiencyModule,
    CharacterChoiceModule,
    CharacterActionUsageModule,
    CharacterSpellModule,
  ],
  providers: [CharacterClassSelectionService],
  exports: [CharacterClassSelectionService],
})
export class CharacterClassModule {}
