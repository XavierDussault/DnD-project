import { Inject, Injectable } from '@nestjs/common';
import { CharacterAssembler } from './assemblers/character.assembler';
import { AccountRepository } from 'src/account/domain/account-repository';
import { CharacterRepository } from '../domain/character-repository';
import { Character } from '../domain/character';
import { randomUUID } from 'crypto';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { UpdatePreferencesRequest } from '../api/requests/update-preferences-request';
import { ClassName } from '~dtos/enums/class-name';
import { UpdateHpRequest } from '../api/requests/update-hp-request';

@Injectable()
export class CharacterService {
  constructor(
    private readonly characterAssembler: CharacterAssembler,
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
  ) {}

  async createCharacter(userId: string) {
    const account = await this.accountRepository.findByUserId(userId);

    const newCharacter: Character = {
      id: randomUUID(),
      accountId: account.id,
      name: `${account.userName}'s character`,
      xp: 0,
      classes: [],
      preferences: {
        advancementType: AdvancementType.XP,
        hitPointType: HitPointsManagement.FIXED,
        encumbranceType: EncumbraceType.USE,
        coinWeight: false,
      },
      healthPoints: { rolledHp: 1 },
    };

    const createdCharacter = await this.characterRepository.save(newCharacter);
    return this.characterAssembler.toDto(createdCharacter);
  }

  async findMyCharacters(userId: string) {
    const account = await this.accountRepository.findByUserId(userId);
    const characters = await this.characterRepository.findByAccountId(
      account.id,
    );

    return this.characterAssembler.toDtos(characters);
  }

  async findCharacterById(characterId: string) {
    const character = await this.characterRepository.findById(characterId);

    return this.characterAssembler.toDto(character);
  }

  async updateCharacterName(userId: string, characterId: string, name: string) {
    const account = await this.accountRepository.findByUserId(userId);

    const character = await this.characterRepository.findById(characterId);

    character.name =
      name.trim().length !== 0 ? name : `${account.userName}'s character`;

    return this.updateCharacter(character);
  }

  async updateCharacterPreferences(
    characterId: string,
    request: UpdatePreferencesRequest,
  ) {
    const character = await this.characterRepository.findById(characterId);

    character.preferences.advancementType = request.advancementType;
    character.preferences.hitPointType = request.hitPointType;
    character.preferences.encumbranceType = request.encumbranceType;
    character.preferences.coinWeight = request.coinWeight;

    return this.updateCharacter(character);
  }

  async addCharacterClass(characterId: string, className: ClassName) {
    const character = await this.characterRepository.findById(characterId);

    character.classes = [...character.classes, { name: className, level: 1 }];

    return this.updateCharacter(character);
  }

  async updateCharacterXp(characterId: string, xp: number) {
    const character = await this.characterRepository.findById(characterId);

    character.xp = xp;

    return this.updateCharacter(character);
  }

  async updateCharacterHp(characterId: string, request: UpdateHpRequest) {
    const character = await this.characterRepository.findById(characterId);

    character.healthPoints.rolledHp = request.rolledHp;
    character.healthPoints.hpModifier = request.hpModifier ?? null;
    character.healthPoints.overrideHp = request.overrideHp ?? null;

    return this.updateCharacter(character);
  }

  private async updateCharacter(character: Character) {
    const updatedCharacter = await this.characterRepository.save(character);

    return this.characterAssembler.toDto(updatedCharacter);
  }
}
