import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { CharacterService } from '../application/character.service';
import { User } from 'src/auth/api/decorators/auth-user.decorator';
import { AuthUser } from 'src/auth/domain/auth-user';
import { UpdateNameRequest } from './requests/update-name-request';
import { UpdatePreferencesRequest } from './requests/update-preferences-request';
import { ChangeClassRequest } from './requests/change-class-request';
import { UpdateXpRequest } from './requests/update-xp-request';
import { UpdateHpRequest } from './requests/update-hp-request';
import { UpdateClassLevelRequest } from './requests/update-class-level-request';
import { UpdateChoiceRequest } from './requests/update-choice-request';
import { SpellRequest } from './requests/spell-request';
import { UpdateCharacteristicsRequest } from './requests/update-characteristics-request';
import { UpdateNotesRequest } from './requests/update-notes-request';
import { ChangeSpeciesRequest } from './requests/change-species-request';

@Controller('characters')
export class CharacterController {
  constructor(private readonly characterService: CharacterService) {}

  @Post()
  async createCharacter(@User() user: AuthUser, @Res() res: Response) {
    const character = await this.characterService.createCharacter(user.uid);
    return res.status(HttpStatus.OK).json(character);
  }

  @Delete(':characterId')
  async deleteCharacter(
    @Param('characterId') characterId: string,
    @Res() res: Response,
  ) {
    await this.characterService.deleteCharacter(characterId);
    return res.status(HttpStatus.NO_CONTENT).json();
  }

  @Get()
  async findMyCharacters(@User() user: AuthUser, @Res() res: Response) {
    const characters = await this.characterService.findMyCharacters(user.uid);
    return res.status(HttpStatus.OK).json(characters);
  }

  @Get(':characterId')
  async findCharacterById(
    @Param('characterId') characterId: string,
    @Res() res: Response,
  ) {
    const character =
      await this.characterService.findCharacterById(characterId);

    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/name')
  async updateCharacterName(
    @User() user: AuthUser,
    @Param('characterId') characterId: string,
    @Body() { name }: UpdateNameRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacterName(
      user.uid,
      characterId,
      name,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/preferences')
  async updateCharacterPreferences(
    @Param('characterId') characterId: string,
    @Body() request: UpdatePreferencesRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacterPreferences(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/add-class')
  async addCharacterClass(
    @Param('characterId') characterId: string,
    @Body() { className, edition }: ChangeClassRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.addCharacterClass(
      characterId,
      className,
      edition,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/xp')
  async updateCharacterXp(
    @Param('characterId') characterId: string,
    @Body() { xp }: UpdateXpRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacterXp(
      characterId,
      xp,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/hp')
  async updateCharacterHp(
    @Param('characterId') characterId: string,
    @Body() request: UpdateHpRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacterHp(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/class-level')
  async updateCharacterClassLevel(
    @Param('characterId') characterId: string,
    @Body() { className, level }: UpdateClassLevelRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacterClassLevel(
      characterId,
      className,
      level,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/remove-class')
  async removeCharacterClass(
    @Param('characterId') characterId: string,
    @Body() { className }: ChangeClassRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.removeCharacterClass(
      characterId,
      className,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/choice')
  async updateCharacterChoice(
    @Param('characterId') characterId: string,
    @Body() request: UpdateChoiceRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacterChoice(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/spells/learn')
  async learnSpell(
    @Param('characterId') characterId: string,
    @Body() request: SpellRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.learnSpell(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/spells/remove')
  async removeSpell(
    @Param('characterId') characterId: string,
    @Body() request: SpellRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.removeSpell(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/characteristics')
  async updateCharacteristics(
    @Param('characterId') characterId: string,
    @Body() request: UpdateCharacteristicsRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateCharacteristics(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }
  @Patch(':characterId/notes')
  async updateNotes(
    @Param('characterId') characterId: string,
    @Body() request: UpdateNotesRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.updateNotes(
      characterId,
      request,
    );
    return res.status(HttpStatus.OK).json(character);
  }

  @Patch(':characterId/species')
  async updateSpecies(
    @Param('characterId') characterId: string,
    @Body() { speciesName, edition }: ChangeSpeciesRequest,
    @Res() res: Response,
  ) {
    const character = await this.characterService.changeSpecies(
      characterId,
      speciesName,
      edition,
    );
    return res.status(HttpStatus.OK).json(character);
  }
}
