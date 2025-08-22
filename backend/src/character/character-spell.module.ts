import { Module } from '@nestjs/common';
import { CharacterSpellService } from './application/classSelection/spells/character-spells.service';

@Module({
  providers: [CharacterSpellService],
  exports: [CharacterSpellService],
})
export class CharacterSpellModule {}
