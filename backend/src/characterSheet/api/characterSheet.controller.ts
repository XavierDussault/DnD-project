import { Controller, Get, Param } from '@nestjs/common';
import { CharacterSheetService } from '../application/characterSheet.service';

@Controller('character-sheets')
export class CharacterSheetController {
  constructor(private readonly characterSheetService: CharacterSheetService) {}

  @Get(':characterSheetId')
  async findCharacterSheetById(@Param('characterSheetId') characterSheetId: string) {
    return this.characterSheetService.findCharacterSheetById(characterSheetId);
  }
}
