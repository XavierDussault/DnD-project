import { Module } from '@nestjs/common';
import { CharacterProficiencyService } from './application/character-proficiencies.service';

@Module({
  providers: [CharacterProficiencyService],
  exports: [CharacterProficiencyService],
})
export class CharacterProficiencyModule {}
