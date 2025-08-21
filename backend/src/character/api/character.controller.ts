import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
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
import { UpdateDiceGroupRequest } from './requests/update-dice-group-request';
import { RollDiceRequest } from './requests/roll-dice-request';
import { UpdateAbilityScoresRequest } from './requests/update-ability-scores-request';

@Controller('characters')
export class CharacterController {
  constructor(private readonly characterService: CharacterService) {}

  @Post()
  async createCharacter(@User() user: AuthUser) {
    return await this.characterService.createCharacter(user.uid);
  }

  @Delete(':characterId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCharacter(@Param('characterId') characterId: string) {
    return await this.characterService.deleteCharacter(characterId);
  }

  @Get()
  async findMyCharacters(@User() user: AuthUser) {
    return await this.characterService.findMyCharacters(user.uid);
  }

  @Get(':characterId')
  async findCharacterById(@Param('characterId') characterId: string) {
    return await this.characterService.findCharacterById(characterId);
  }

  @Patch(':characterId/name')
  async updateCharacterName(
    @User() user: AuthUser,
    @Param('characterId') characterId: string,
    @Body() { name }: UpdateNameRequest,
  ) {
    return await this.characterService.updateCharacterName(
      user.uid,
      characterId,
      name,
    );
  }

  @Patch(':characterId/preferences')
  async updateCharacterPreferences(
    @Param('characterId') characterId: string,
    @Body() request: UpdatePreferencesRequest,
  ) {
    return await this.characterService.updateCharacterPreferences(
      characterId,
      request,
    );
  }

  @Patch(':characterId/add-class')
  async addCharacterClass(
    @Param('characterId') characterId: string,
    @Body() { className, edition }: ChangeClassRequest,
  ) {
    return await this.characterService.addCharacterClass(
      characterId,
      className,
      edition,
    );
  }

  @Patch(':characterId/xp')
  async updateCharacterXp(
    @Param('characterId') characterId: string,
    @Body() { xp }: UpdateXpRequest,
  ) {
    return await this.characterService.updateCharacterXp(characterId, xp);
  }

  @Patch(':characterId/hp')
  async updateCharacterHp(
    @Param('characterId') characterId: string,
    @Body() request: UpdateHpRequest,
  ) {
    return await this.characterService.updateCharacterHp(characterId, request);
  }

  @Patch(':characterId/class-level')
  async updateCharacterClassLevel(
    @Param('characterId') characterId: string,
    @Body() { className, level }: UpdateClassLevelRequest,
  ) {
    return await this.characterService.updateCharacterClassLevel(
      characterId,
      className,
      level,
    );
  }

  @Patch(':characterId/remove-class')
  async removeCharacterClass(
    @Param('characterId') characterId: string,
    @Body() { className }: ChangeClassRequest,
  ) {
    return await this.characterService.removeCharacterClass(
      characterId,
      className,
    );
  }

  @Patch(':characterId/choice')
  async updateCharacterChoice(
    @Param('characterId') characterId: string,
    @Body() request: UpdateChoiceRequest,
  ) {
    return await this.characterService.updateCharacterChoice(
      characterId,
      request,
    );
  }

  @Patch(':characterId/spells/learn')
  async learnSpell(
    @Param('characterId') characterId: string,
    @Body() request: SpellRequest,
  ) {
    return await this.characterService.learnSpell(characterId, request);
  }

  @Patch(':characterId/spells/remove')
  async removeSpell(
    @Param('characterId') characterId: string,
    @Body() request: SpellRequest,
  ) {
    return await this.characterService.removeSpell(characterId, request);
  }

  @Patch(':characterId/characteristics')
  async updateCharacteristics(
    @Param('characterId') characterId: string,
    @Body() request: UpdateCharacteristicsRequest,
  ) {
    return await this.characterService.updateCharacteristics(
      characterId,
      request,
    );
  }
  @Patch(':characterId/notes')
  async updateNotes(
    @Param('characterId') characterId: string,
    @Body() request: UpdateNotesRequest,
  ) {
    return await this.characterService.updateNotes(characterId, request);
  }

  @Patch(':characterId/species')
  async updateSpecies(
    @Param('characterId') characterId: string,
    @Body() { speciesName, edition }: ChangeSpeciesRequest,
  ) {
    return await this.characterService.changeSpecies(
      characterId,
      speciesName,
      edition,
    );
  }

  @Patch(':characterId/diceGroups/add')
  async addDiceGroup(@Param('characterId') characterId: string) {
    return await this.characterService.addDiceGroup(characterId);
  }

  @Patch(':characterId/diceGroups/remove')
  async removeDiceGroup(
    @Param('characterId') characterId: string,
    @Body() { diceGroupId }: UpdateDiceGroupRequest,
  ) {
    return await this.characterService.removeDiceGroup(
      characterId,
      diceGroupId,
    );
  }

  @Patch(':characterId/diceGroups/reset')
  async resetDiceGroup(
    @Param('characterId') characterId: string,
    @Body() { diceGroupId }: UpdateDiceGroupRequest,
  ) {
    return await this.characterService.resetDiceGroup(characterId, diceGroupId);
  }

  @Patch(':characterId/diceGroups/roll')
  async rollDiceGroup(
    @Param('characterId') characterId: string,
    @Body() { diceGroupId, rollIndex }: RollDiceRequest,
  ) {
    return await this.characterService.rollDiceGroup(
      characterId,
      diceGroupId,
      rollIndex,
    );
  }

  @Patch(':characterId/diceGroups/apply')
  async applyRolledAbilities(
    @Param('characterId') characterId: string,
    @Body() { diceGroupId }: UpdateDiceGroupRequest,
  ) {
    return await this.characterService.applyRolledAbilities(
      characterId,
      diceGroupId,
    );
  }

  @Patch(':characterId/abilityScores')
  async updateAbilityScores(
    @Param('characterId') characterId: string,
    @Body() request: UpdateAbilityScoresRequest,
  ) {
    return await this.characterService.applyAbilityScore(characterId, request);
  }
}
