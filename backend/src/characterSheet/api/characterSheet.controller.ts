import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { CharacterSheetService } from '../application/characterSheet.service';
import { UpdateCharacterSheetRequest } from './requests/update-characterSheet-request';

@Controller('character-sheets')
export class CharacterSheetController {
  constructor(private readonly characterSheetService: CharacterSheetService) {}

  @Get(':characterSheetId')
  async findCharacterSheetById(@Param('characterSheetId') characterSheetId: string) {
    return this.characterSheetService.findCharacterSheetById(characterSheetId);
  }

  @Patch(':characterSheetId')
  async updateCharacterSheet(@Param('characterSheetId') characterSheetId: string, @Body() updateData: UpdateCharacterSheetRequest) {
    return this.characterSheetService.updateCharacterSheet(characterSheetId, updateData);
  }
}
