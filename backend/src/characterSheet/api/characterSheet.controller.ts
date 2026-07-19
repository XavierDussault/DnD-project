import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { DefenseType } from '~dtos/enums/defense-type';
import { CharacterSheetService } from '../application/characterSheet.service';
import { CharacterSheet, ProficiencySection } from '../domain/characterSheet';
import { AddDefenseRequest } from './requests/add-defense-request';
import { AddProficiencyRequest } from './requests/add-proficiency-request';
import { UpdateCharacterSheetRequest } from './requests/update-characterSheet-request';

@Controller('character-sheets')
export class CharacterSheetController {
  constructor(private readonly characterSheetService: CharacterSheetService) {}

  @Get(':characterSheetId')
  async findCharacterSheetById(
    @Param('characterSheetId') characterSheetId: string,
  ) {
    return this.characterSheetService.findCharacterSheetById(characterSheetId);
  }

  @Patch(':characterSheetId')
  async updateCharacterSheet(
    @Param('characterSheetId') characterSheetId: string,
    @Body() updateData: UpdateCharacterSheetRequest,
  ) {
    return this.characterSheetService.updateCharacterSheet(
      characterSheetId,
      updateData,
    );
  }

  @Patch(':id/proficiencies/:section')
  addProficiency(
    @Param('id') id: string,
    @Param('section') section: ProficiencySection,
    @Body() request: AddProficiencyRequest,
  ): Promise<CharacterSheet> {
    return this.characterSheetService.addProficiency(id, section, request);
  }

  @Delete(':id/proficiencies/:section/:index')
  removeProficiency(
    @Param('id') id: string,
    @Param('section') section: ProficiencySection,
    @Param('index', ParseIntPipe) index: number,
  ): Promise<CharacterSheet> {
    return this.characterSheetService.removeProficiency(id, section, index);
  }

  @Patch(':id/defenses/:section')
  addDefense(
    @Param('id') id: string,
    @Param('section') section: DefenseType,
    @Body() request: AddDefenseRequest,
  ): Promise<CharacterSheet> {
    return this.characterSheetService.addDefense(id, section, request);
  }

  @Delete(':id/defenses/:section/:index')
  removeDefense(
    @Param('id') id: string,
    @Param('section') section: DefenseType,
    @Param('index', ParseIntPipe) index: number,
  ): Promise<CharacterSheet> {
    return this.characterSheetService.removeDefense(id, section, index);
  }
}
