import {
  Body,
  Controller,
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

@Controller('characters')
export class CharacterController {
  constructor(private readonly characterService: CharacterService) {}

  @Post()
  async createCharacter(@User() user: AuthUser, @Res() res: Response) {
    const character = await this.characterService.createCharacter(user.uid);
    return res.status(HttpStatus.OK).json(character);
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
}
