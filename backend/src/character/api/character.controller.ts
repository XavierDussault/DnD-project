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
import { User } from 'src/auth/api/decorators/auth-user.decorator';
import { AuthUser } from 'src/auth/domain/auth-user';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { SpellAction } from '~dtos/enums/requests/SpellAction';
import { CharacterService } from '../application/character.service';
import { CharacterRestService } from '../application/character-rest.service';
import { ChangeClassRequest } from './requests/change-class-request';
import { ChangeSpeciesRequest } from './requests/change-species-request';
import { RollDiceRequest } from './requests/roll-dice-request';
import { SpellRequest } from './requests/spell-request';
import { UpdateAbilityScoresRequest } from './requests/update-ability-scores-request';
import { UpdateAppearanceRequest } from './requests/update-appearance-request';
import { UpdateCharacteristicsRequest } from './requests/update-characteristics-request';
import { UpdateChargeRequest } from './requests/update-charge-request';
import { UpdateChoiceRequest } from './requests/update-choice-request';
import { UpdateClassLevelRequest } from './requests/update-class-level-request';
import { UpdateDiceGroupRequest } from './requests/update-dice-group-request';
import { UpdateHpRequest } from './requests/update-hp-request';
import { UpdateNameRequest } from './requests/update-name-request';
import { UpdateNotesRequest } from './requests/update-notes-request';
import { UpdatePreferencesRequest } from './requests/update-preferences-request';
import { UpdateSpellSlotsRequest } from './requests/update-spell-slots-request';
import { UpdateXpRequest } from './requests/update-xp-request';
import { UpdateFeatRequest } from '~dtos/requests/character/update-feat-request';
import { TakeRestRequest } from './requests/take-rest-request';

@Controller('characters')
export class CharacterController {
  constructor(
    private readonly characterService: CharacterService,
    private readonly characterRestService: CharacterRestService,
  ) {}

  @Post()
  async createCharacter(@User() user: AuthUser) {
    return this.characterService.createCharacter(user.uid);
  }

  @Delete(':characterId')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteCharacter(@Param('characterId') characterId: string) {
    return this.characterService.deleteCharacter(characterId);
  }

  @Get()
  async findMyCharacters(@User() user: AuthUser) {
    return this.characterService.findMyCharacters(user.uid);
  }

  @Get(':characterId')
  async findCharacterById(@Param('characterId') characterId: string) {
    return this.characterService.findCharacterById(characterId);
  }

  @Patch(':characterId/name')
  async updateCharacterName(
    @User() user: AuthUser,
    @Param('characterId') characterId: string,
    @Body() { name }: UpdateNameRequest,
  ) {
    return this.characterService.updateCharacterName(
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
    return this.characterService.updateCharacterPreferences(
      characterId,
      request,
    );
  }

  @Patch(':characterId/add-class')
  async addCharacterClass(
    @Param('characterId') characterId: string,
    @Body() { className, edition }: ChangeClassRequest,
  ) {
    return this.characterService.addCharacterClass(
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
    return this.characterService.updateCharacterXp(characterId, xp);
  }

  @Patch(':characterId/hp')
  async updateCharacterHp(
    @Param('characterId') characterId: string,
    @Body() request: UpdateHpRequest,
  ) {
    return this.characterService.updateCharacterHp(characterId, request);
  }

  @Patch(':characterId/class-level')
  async updateCharacterClassLevel(
    @Param('characterId') characterId: string,
    @Body() { className, level }: UpdateClassLevelRequest,
  ) {
    return this.characterService.updateCharacterClassLevel(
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
    return this.characterService.removeCharacterClass(characterId, className);
  }

  @Patch(':characterId/choice')
  async updateCharacterChoice(
    @Param('characterId') characterId: string,
    @Body() request: UpdateChoiceRequest,
  ) {
    return this.characterService.updateCharacterChoice(characterId, request);
  }

  @Patch(':characterId/feats')
  async updateCharacterFeat(
    @Param('characterId') characterId: string,
    @Body() request: UpdateFeatRequest,
  ) {
    return this.characterService.updateCharacterFeat(characterId, request);
  }

  @Patch(':characterId/spells/:action')
  async updateSpells(
    @Param('characterId') characterId: string,
    @Param('action') action: SpellAction,
    @Body() body: SpellRequest,
  ) {
    return this.characterService.updateSpells(characterId, action, body);
  }

  @Patch(':characterId/characteristics')
  async updateCharacteristics(
    @Param('characterId') characterId: string,
    @Body() request: UpdateCharacteristicsRequest,
  ) {
    return this.characterService.updateCharacteristics(characterId, request);
  }
  @Patch(':characterId/notes')
  async updateNotes(
    @Param('characterId') characterId: string,
    @Body() request: UpdateNotesRequest,
  ) {
    return this.characterService.updateNotes(characterId, request);
  }

  @Patch(':characterId/appearance')
  async updateAppearance(
    @Param('characterId') characterId: string,
    @Body() request: UpdateAppearanceRequest,
  ) {
    return this.characterService.updateAppearance(characterId, request);
  }

  @Patch(':characterId/species')
  async updateSpecies(
    @Param('characterId') characterId: string,
    @Body() { speciesName, edition }: ChangeSpeciesRequest,
  ) {
    return this.characterService.changeSpecies(
      characterId,
      speciesName,
      edition,
    );
  }

  @Patch(':characterId/diceGroups/:action')
  async updateDiceGroup(
    @Param('characterId') characterId: string,
    @Param('action') action: DiceGroupAction,
    @Body() body: UpdateDiceGroupRequest | RollDiceRequest | undefined,
  ) {
    return this.characterService.updateDiceGroup(characterId, action, body);
  }

  @Patch(':characterId/abilityScores')
  async updateAbilityScores(
    @Param('characterId') characterId: string,
    @Body() request: UpdateAbilityScoresRequest,
  ) {
    return this.characterService.applyAbilityScore(characterId, request);
  }

  @Patch(':characterId/charge-usage')
  async updateChargeUsage(
    @Param('characterId') characterId: string,
    @Body() request: UpdateChargeRequest,
  ) {
    return this.characterService.updateChargeUsage(characterId, request);
  }

  @Patch(':characterId/spell-slots-usage')
  async updateSpellSlotsUsage(
    @Param('characterId') characterId: string,
    @Body() request: UpdateSpellSlotsRequest,
  ) {
    return this.characterService.updateSpellSlotsUsage(characterId, request);
  }

  @Post(':characterId/rest')
  async takeRest(
    @Param('characterId') characterId: string,
    @Body() request: TakeRestRequest,
  ) {
    return this.characterRestService.takeRest(characterId, request);
  }
}
