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
import { UpdateChoiceRequest } from '../api/requests/update-choice-request';
import { Account } from 'src/account/domain/account';
import { CharacterChoiceService } from './character-choices.service';
import { SpellRequest } from '../api/requests/spell-request';
import { Ability } from '~dtos/enums/ability';
import { UpdateCharacteristicsRequest } from '../api/requests/update-characteristics-request';
import { UpdateNotesRequest } from '../api/requests/update-notes-request';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { CharacterBackgroundService } from './character-background.service';
import { CharacterClassSelectionService } from './character-classSelection.service';
import { CharacterSpeciesService } from './character-species.service';
import { CharacterDto } from './dtos/character.dto';
import { CharacterNotFoundException } from '../domain/exceptions/character-not-found-exception';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { CharacterAbilityService } from './character-ability.service';
import { UpdateAbilityScoresRequest } from '../api/requests/update-ability-scores-request';
@Injectable()
export class CharacterService {
  private static readonly BASE_ABILITY_SCORE = { baseScore: 8, bonus: 0 };

  constructor(
    private readonly characterAssembler: CharacterAssembler,
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
    @Inject(CharacterClassSelectionService)
    private readonly classService: CharacterClassSelectionService,
    @Inject(CharacterBackgroundService)
    private readonly backgroundService: CharacterBackgroundService,
    @Inject(CharacterSpeciesService)
    private readonly speciesService: CharacterSpeciesService,
    @Inject(CharacterAbilityService)
    private readonly abilityService: CharacterAbilityService,
  ) {}

  async createCharacter(userId: string) {
    const account = await this.getAccount(userId);

    const createdCharacter = await this.characterRepository.save(
      CharacterService.createNewCharacter(account),
    );
    return this.characterAssembler.toDto(createdCharacter);
  }

  async deleteCharacter(characterId: string) {
    await this.characterRepository.deleteById(characterId);
  }

  async findMyCharacters(userId: string) {
    const account = await this.getAccount(userId);

    const characters = await this.characterRepository.findByAccountId(
      account.id,
    );

    return this.characterAssembler.toDtos(characters);
  }

  async findCharacterById(characterId: string) {
    const character = await this.getCharacter(characterId);

    return this.characterAssembler.toDto(character);
  }

  async updateCharacterName(userId: string, characterId: string, name: string) {
    const account = await this.getAccount(userId);

    return await this.getAndUpdateCharacter(characterId, (character) => {
      character.name =
        name.trim().length !== 0 ? name : `${account.userName}'s character`;
    });
  }

  async updateCharacterPreferences(
    characterId: string,
    request: UpdatePreferencesRequest,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) => {
      character.preferences.advancementType = request.advancementType;
      character.preferences.hitPointType = request.hitPointType;
      character.preferences.encumbranceType = request.encumbranceType;
      character.preferences.coinWeight = request.coinWeight;
    });
  }

  async addCharacterClass(
    characterId: string,
    className: ClassName,
    edition: number,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.addCharacterClass(character, className, edition),
    );
  }

  async updateCharacterXp(characterId: string, xp: number) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.updateCharacterXp(character, xp),
    );
  }

  async updateCharacterHp(characterId: string, request: UpdateHpRequest) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.updateCharacterHp(character, request),
    );
  }

  async updateCharacterClassLevel(
    characterId: string,
    className: ClassName,
    newLevel: number,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.updateCharacterClassLevel(
        character,
        className,
        newLevel,
      ),
    );
  }

  async removeCharacterClass(characterId: string, className: ClassName) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.removeCharacterClass(character, className),
    );
  }

  async updateCharacterChoice(
    characterId: string,
    request: UpdateChoiceRequest,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) => {
      this.choiceService.updateCharacterChoice(character, request);
    });
  }

  async learnSpell(characterId: string, request: SpellRequest) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.learnSpell(character, request),
    );
  }

  async removeSpell(characterId: string, request: SpellRequest) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.removeSpell(character, request),
    );
  }

  async updateCharacteristics(
    characterId: string,
    request: UpdateCharacteristicsRequest,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.backgroundService.updateCharacteristics(character, request),
    );
  }

  async updateNotes(characterId: string, request: UpdateNotesRequest) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.backgroundService.updateNotes(character, request),
    );
  }

  async changeSpecies(
    characterId: string,
    speciesName: SpeciesName,
    edition: number,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.speciesService.changeSpecies(character, speciesName, edition),
    );
  }

  async addDiceGroup(characterId: string) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.addDiceGroup(character),
    );
  }
  async removeDiceGroup(characterId: string, diceGroupId: string) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.removeDiceGroup(character, diceGroupId),
    );
  }

  async resetDiceGroup(characterId: string, diceGroupId: string) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.resetDiceGroup(character, diceGroupId),
    );
  }

  async rollDiceGroup(
    characterId: string,
    diceGroupId: string,
    rollIndex: number,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.rollDiceGroup(character, diceGroupId, rollIndex),
    );
  }

  async applyRolledAbilities(characterId: string, diceGroupId: string) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.applyRolledAbilities(character, diceGroupId),
    );
  }
  async applyAbilityScore(
    characterId: string,
    request: UpdateAbilityScoresRequest,
  ) {
    return await this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.applyAbilityScore(character, request),
    );
  }

  private static createNewCharacter(account: Account): Character {
    return {
      id: randomUUID(),
      accountId: account.id,
      name: `${account.userName}'s character`,
      maxLevel: 1,
      proficiencyBonus: 2,
      xp: 0,
      classes: [],
      preferences: {
        advancementType: AdvancementType.XP,
        hitPointType: HitPointsManagement.FIXED,
        encumbranceType: EncumbraceType.USE,
        coinWeight: false,
      },
      healthPoints: { rolledHp: 1 },
      background: {
        feature: null,
        characteristics: null,
      },
      characteristics: {},
      notes: {},
      choices: {
        classSelection: [],
        background: [],
        species: [],
        abilityScores: [],
      },
      proficiencies: {
        armor: [],
        weapons: [],
        tools: [],
        savingThrows: [],
        skills: [],
        languages: [],
      },
      spells: [],
      spellbook: [],
      abilityScores: {
        [Ability.STRENGTH]: this.BASE_ABILITY_SCORE,
        [Ability.DEXTERITY]: this.BASE_ABILITY_SCORE,
        [Ability.CONSTITUTION]: this.BASE_ABILITY_SCORE,
        [Ability.INTELLIGENCE]: this.BASE_ABILITY_SCORE,
        [Ability.WISDOM]: this.BASE_ABILITY_SCORE,
        [Ability.CHARISMA]: this.BASE_ABILITY_SCORE,
      },
      darkvision: 0,
      conditionAdvantage: [],
      conditionImmunity: [],
      damageResistance: [],
      damageImmunity: [],
      diceGroups: [
        {
          id: randomUUID(),
          rolls: [...Array(6)].map(() => ({
            dice: [],
          })),
        },
      ],
    };
  }

  private async getAccount(userId: string) {
    const account = await this.accountRepository.findByUserId(userId);
    if (!account) {
      throw new AccountNotFoundException();
    }
    return account;
  }

  private async getCharacter(characterId: string) {
    const character = await this.characterRepository.findById(characterId);

    if (!character) {
      throw new CharacterNotFoundException();
    }
    return character;
  }

  private async getAndUpdateCharacter(
    characterId: string,
    operation: (character: Character) => void | Promise<void>,
  ): Promise<CharacterDto> {
    const character = await this.getCharacter(characterId);

    await operation(character);

    const updatedCharacter = await this.characterRepository.save(character);

    return this.characterAssembler.toDto(updatedCharacter);
  }
}
