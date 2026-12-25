import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Account } from 'src/account/domain/account';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { InventoryService } from 'src/equipment/application/inventory.service';
import { MAX_CHARACTERS } from '~dtos/constants/common-constants';
import { Ability } from '~dtos/enums/ability';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { ClassName } from '~dtos/enums/class-name';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { FeatName } from '~dtos/enums/feat-name';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { SpellAction } from '~dtos/enums/requests/SpellAction';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { UpdateFeatRequest } from '~dtos/requests/character/update-feat-request';
import { UpdateSpellSlotsRequest } from '~dtos/requests/character/update-spell-slots-request';
import { RollDiceRequest } from '../api/requests/roll-dice-request';
import { SpellRequest } from '../api/requests/spell-request';
import { UpdateAbilityScoresRequest } from '../api/requests/update-ability-scores-request';
import { UpdateAppearanceRequest } from '../api/requests/update-appearance-request';
import { UpdateCharacteristicsRequest } from '../api/requests/update-characteristics-request';
import { UpdateChargeRequest } from '../api/requests/update-charge-request';
import { UpdateChoiceRequest } from '../api/requests/update-choice-request';
import { UpdateDiceGroupRequest } from '../api/requests/update-dice-group-request';
import { UpdateHpRequest } from '../api/requests/update-hp-request';
import { UpdateNotesRequest } from '../api/requests/update-notes-request';
import { UpdatePreferencesRequest } from '../api/requests/update-preferences-request';
import { Character } from '../domain/character';
import { CharacterRepository } from '../domain/character-repository';
import { CharacterNotFoundException } from '../domain/exceptions/character-not-found-exception';
import { TooMuchCharacterException } from '../domain/exceptions/too-much-character-exception';
import { UpdateDiceGroupStrategyFactory } from './abilityScores/action-strategy/update-dice-group-strategy.factory';
import { CharacterAbilityService } from './abilityScores/character-ability.service';
import { CharacterAssembler } from './assemblers/character.assembler';
import { CharacterActionUsageService } from './character-action-usage.service';
import { CharacterBackgroundService } from './character-background.service';
import { CharacterFeatService } from './character-feat.service';
import { CharacterSpeciesService } from './character-species.service';
import { CharacterChoiceService } from './choice/character-choices.service';
import { CharacterClassSelectionService } from './classSelection/character-classSelection.service';
import { UpdateSpellStrategyFactory } from './classSelection/spells/action-strategy/update-spell-strategy.factory';
import { CharacterDto } from './dtos/character.dto';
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
    @Inject(UpdateSpellStrategyFactory)
    private readonly updateSpellStrategyFactory: UpdateSpellStrategyFactory,
    @Inject(UpdateDiceGroupStrategyFactory)
    private readonly updateDiceGroupStrategyFactory: UpdateDiceGroupStrategyFactory,
    @Inject(InventoryService)
    private readonly inventoryService: InventoryService,
    @Inject(CharacterSheetService)
    private readonly characterSheetService: CharacterSheetService,
    @Inject(CharacterActionUsageService)
    private readonly actionUsageService: CharacterActionUsageService,
    @Inject(CharacterFeatService)
    private readonly featService: CharacterFeatService,
  ) {}

  async createCharacter(userId: string) {
    const account = await this.getAccount(userId);

    const accountCharacters = await this.characterRepository.findByAccountId(
      account.id,
    );

    if (accountCharacters.length === MAX_CHARACTERS) {
      throw new TooMuchCharacterException();
    }

    const newCharacterId = randomUUID();
    const { id: inventoryId } =
      await this.inventoryService.createInventory(newCharacterId);

    const { id: characterSheetId } =
      this.characterSheetService.createCharacterSheet(newCharacterId);

    try {
      const createdCharacter = await this.characterRepository.save(
        CharacterService.createNewCharacter(
          account,
          newCharacterId,
          inventoryId,
          characterSheetId,
        ),
      );

      return this.characterAssembler.toDto(createdCharacter);
    } catch (err) {
      await this.inventoryService.deleteInventory(inventoryId);
      throw new Error('Failed to create character', { cause: err });
    }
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

    return this.getAndUpdateCharacter(characterId, (character) => {
      character.name =
        name.trim().length === 0 ? `${account.userName}'s character` : name;
    });
  }

  async updateCharacterPreferences(
    characterId: string,
    request: UpdatePreferencesRequest,
  ) {
    return this.getAndUpdateCharacter(characterId, (character) => {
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
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.addCharacterClass(character, className, edition),
    );
  }

  async updateCharacterXp(characterId: string, xp: number) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.updateCharacterXp(character, xp),
    );
  }

  async updateCharacterHp(characterId: string, request: UpdateHpRequest) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.classService.updateCharacterHp(character, request),
    );
  }

  async updateCharacterClassLevel(
    characterId: string,
    className: ClassName,
    newLevel: number,
  ) {
    const character = await this.getCharacter(characterId);

    const hadDualWielder = this.verifyClassDualWielder(character);

    const characterDto = await this.getAndUpdateCharacter(characterId, (char) =>
      this.classService.updateCharacterClassLevel(char, className, newLevel),
    );

    const hasDualWielder = this.verifyClassDualWielder(characterDto);

    if (hasDualWielder !== hadDualWielder) {
      await this.inventoryService.reconcileEquippedItems(character.inventoryId);
    }

    return characterDto;
  }

  async removeCharacterClass(characterId: string, className: ClassName) {
    const character = await this.getCharacter(characterId);

    const hadDualWielder = this.verifyClassDualWielder(character);

    const characterDto = await this.getAndUpdateCharacter(characterId, (char) =>
      this.classService.removeCharacterClass(char, className),
    );

    const hasDualWielder = this.verifyClassDualWielder(characterDto);

    if (hasDualWielder !== hadDualWielder) {
      await this.inventoryService.reconcileEquippedItems(character.inventoryId);
    }

    return characterDto;
  }

  async updateCharacterChoice(
    characterId: string,
    request: UpdateChoiceRequest,
  ) {
    const character = await this.getCharacter(characterId);

    const existingChoice = character.choices[request.section].find(
      (choice) => choice.id === request.id,
    );
    const hadDualWielder = existingChoice?.value === FeatName.DUAL_WIELDER;

    const characterDto = await this.getAndUpdateCharacter(
      characterId,
      (char) => {
        this.choiceService.updateCharacterChoice(char, request);
      },
    );

    const isFeatChoice = request.id.includes('feats.');

    if (isFeatChoice && hadDualWielder) {
      await this.inventoryService.reconcileEquippedItems(character.inventoryId);
    }

    return characterDto;
  }

  async updateCharacterFeat(characterId: string, request: UpdateFeatRequest) {
    const character = await this.getCharacter(characterId);
    const hadDualWielder =
      this.verifyClassDualWielder(character) ||
      this.verifySpeciesDualWielder(character);

    const characterDto = await this.getAndUpdateCharacter(characterId, (char) =>
      this.featService.updateCharacterFeat(char, request),
    );

    const hasDualWielder =
      this.verifyClassDualWielder(characterDto) ||
      this.verifySpeciesDualWielder(characterDto);

    if (hadDualWielder !== hasDualWielder) {
      await this.inventoryService.reconcileEquippedItems(character.inventoryId);
    }

    return characterDto;
  }

  async updateSpells(
    characterId: string,
    action: SpellAction,
    body: SpellRequest,
  ) {
    const strategy = this.updateSpellStrategyFactory.getStrategy(action);
    return this.getAndUpdateCharacter(characterId, (character) =>
      strategy.execute(character, body),
    );
  }

  async updateCharacteristics(
    characterId: string,
    request: UpdateCharacteristicsRequest,
  ) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.backgroundService.updateCharacteristics(character, request),
    );
  }

  async updateNotes(characterId: string, request: UpdateNotesRequest) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.backgroundService.updateNotes(character, request),
    );
  }

  async updateAppearance(
    characterId: string,
    request: UpdateAppearanceRequest,
  ) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.backgroundService.updateAppearance(character, request),
    );
  }

  async changeSpecies(
    characterId: string,
    speciesName: SpeciesName,
    edition: number,
  ) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.speciesService.changeSpecies(character, speciesName, edition),
    );
  }

  async updateDiceGroup(
    characterId: string,
    action: DiceGroupAction,
    body?: UpdateDiceGroupRequest | RollDiceRequest | undefined,
  ) {
    const strategy = this.updateDiceGroupStrategyFactory.getStrategy(action);
    return this.getAndUpdateCharacter(characterId, (character) =>
      strategy.execute(character, body),
    );
  }

  async applyAbilityScore(
    characterId: string,
    request: UpdateAbilityScoresRequest,
  ) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.abilityService.applyAbilityScore(character, request),
    );
  }

  async updateChargeUsage(characterId: string, request: UpdateChargeRequest) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.actionUsageService.updateResourceUsage(character, request),
    );
  }

  async updateSpellSlotsUsage(
    characterId: string,
    request: UpdateSpellSlotsRequest,
  ) {
    return this.getAndUpdateCharacter(characterId, (character) =>
      this.actionUsageService.updateSpellSlotsUsage(character, request),
    );
  }

  private static createNewCharacter(
    account: Account,
    characterId: string,
    inventoryId: string,
    characterSheetId: string,
  ): Character {
    return {
      id: characterId,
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
      appearance: null,
      notes: {
        allies: null,
        backstory: null,
        enemies: null,
        organizations: null,
        other: null,
      },
      choices: {
        classSelection: [],
        background: [],
        species: [],
        abilityScores: [],
        equipment: [],
      },
      additionalFeats: [],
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
      sight: { Darkvision: 0, Blindsight: 0, Tremorsense: 0, Truesight: 0 },
      conditionAdvantage: [],
      conditionImmunity: [],
      damageResistance: [],
      damageImmunity: [],
      diceGroups: [
        {
          id: randomUUID(),
          rolls: Array.from({ length: 6 }, () => ({
            dice: [],
          })),
        },
      ],
      actionUsages: [],
      spellSlotUsages: [],
      hitDiceUsed: [],
      species: null,
      abilityGenerationMethod: null,
      size: null,
      speed: { Walking: 0, Climbing: 0, Swimming: 0, Flying: 0, Burrowing: 0 },
      inventoryId,
      characterSheetId,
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

  private verifyClassDualWielder(character: Character | CharacterDto): boolean {
    return (
      character.choices.classSelection.some(
        (choice) => choice.value === FeatName.DUAL_WIELDER,
      ) || character.additionalFeats.includes(FeatName.DUAL_WIELDER)
    );
  }

  private verifySpeciesDualWielder(
    character: Character | CharacterDto,
  ): boolean {
    return (
      character.choices.species.some(
        (choice) => choice.value === FeatName.DUAL_WIELDER,
      ) || character.additionalFeats.includes(FeatName.DUAL_WIELDER)
    );
  }
}
