import { Test } from '@nestjs/testing';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { UpdatePreferencesRequest } from 'src/character/api/requests/update-preferences-request';
import { UpdateDiceGroupStrategyFactory } from 'src/character/application/abilityScores/action-strategy/update-dice-group-strategy.factory';
import { CharacterAbilityService } from 'src/character/application/abilityScores/character-ability.service';
import { CharacterAssembler } from 'src/character/application/assemblers/character.assembler';
import { CharacterBackgroundService } from 'src/character/application/character-background.service';
import { CharacterSpeciesService } from 'src/character/application/character-species.service';
import { CharacterService } from 'src/character/application/character.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { CharacterClassSelectionService } from 'src/character/application/classSelection/character-classSelection.service';
import { UpdateSpellStrategyFactory } from 'src/character/application/classSelection/spells/action-strategy/update-spell-strategy.factory';
import { Character } from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { CharacterNotFoundException } from 'src/character/domain/exceptions/character-not-found-exception';
import { TooMuchCharacterException } from 'src/character/domain/exceptions/too-much-character-exception';
import { InventoryService } from 'src/equipment/application/inventory.service';
import { MAX_CHARACTERS } from '~dtos/constants/common-constants';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { createCharacterFixture } from '../domain/character-fixture';

describe('CharacterService', () => {
  let service: CharacterService;
  const characterRepository = {
    save: jest.fn(),
    deleteById: jest.fn(),
    findByAccountId: jest.fn(),
    findById: jest.fn(),
  };
  const accountRepository = {
    findByUserId: jest.fn(),
  };
  const inventoryService = {
    createInventory: jest.fn(),
    reconcileEquippedItems: jest.fn(),
  };
  const assembler = { toDto: jest.fn(), toDtos: jest.fn() };
  let character: Character;
  beforeEach(async () => {
    jest.clearAllMocks();
    character = createCharacterFixture();

    const moduleSetup = Test.createTestingModule({
      providers: [
        CharacterService,
        { provide: CharacterAssembler, useValue: assembler },
        { provide: InventoryService, useValue: inventoryService },
        {
          provide: CharacterClassSelectionService,
          useValue: {},
        },
        { provide: CharacterBackgroundService, useValue: {} },
        { provide: CharacterSpeciesService, useValue: {} },
        { provide: CharacterChoiceService, useValue: {} },
        { provide: CharacterAbilityService, useValue: {} },
        { provide: UpdateSpellStrategyFactory, useValue: {} },
        { provide: UpdateDiceGroupStrategyFactory, useValue: {} },
        { provide: AccountRepository, useValue: accountRepository },
        { provide: CharacterRepository, useValue: characterRepository },
      ],
    });

    const module = await moduleSetup.compile();

    service = module.get<CharacterService>(CharacterService);
  });

  describe('createCharacter', () => {
    it('should create and return a new character', async () => {
      const userId = 'user-id';
      const account = { id: userId, userName: 'John' };
      const savedCharacter = { ...character };

      inventoryService.createInventory.mockResolvedValue({ id: character.id });
      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([character]);
      characterRepository.save.mockResolvedValue(savedCharacter);

      await service.createCharacter(userId);

      expect(accountRepository.findByUserId).toHaveBeenCalledWith(userId);
      expect(characterRepository.save).toHaveBeenCalled();
      expect(assembler.toDto).toHaveBeenCalledWith(savedCharacter);
    });

    it('should throw TooMuchCharacterException if account reached character limit', async () => {
      const userId = 'user-id';
      const account = { id: userId, userName: 'John' };
      const accountCharacters = Array.from(
        { length: MAX_CHARACTERS },
        () => character,
      );

      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue(accountCharacters);

      await expect(service.createCharacter(userId)).rejects.toThrow(
        TooMuchCharacterException,
      );
    });
  });

  describe('findMyCharacters', () => {
    it('should throw AccountNotFoundException if no account is found', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      await expect(service.findMyCharacters('user-id')).rejects.toThrow(
        AccountNotFoundException,
      );
    });

    it('should return characterDtos if account is found', async () => {
      const account = { id: 'account-id', userName: 'John' };

      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([character]);

      await service.findMyCharacters('user-id');

      expect(assembler.toDtos).toHaveBeenCalledWith([character]);
    });
  });
  describe('findCharacterById', () => {
    it('should return character expectedDto for a valid character ID', async () => {
      characterRepository.findById.mockResolvedValue(character);

      await service.findCharacterById('character-id');

      expect(assembler.toDto).toHaveBeenCalledWith(character);
    });
    it('should throw if character is not found', async () => {
      characterRepository.findById.mockResolvedValue(null);

      await expect(service.findCharacterById('not-found-id')).rejects.toThrow(
        CharacterNotFoundException,
      );
    });
  });

  describe('updateCharacterName', () => {
    it('should throw if character is not found via getAndUpdateCharacter', async () => {
      accountRepository.findByUserId.mockResolvedValue({
        userName: 'Test account',
      });
      characterRepository.findById.mockResolvedValue(null);

      await expect(
        service.updateCharacterName('user-id', 'not-found-id', 'newName'),
      ).rejects.toThrow(CharacterNotFoundException);
    });

    it('should assign new name if not empty when trimed', async () => {
      const newName = 'newName';

      accountRepository.findByUserId.mockResolvedValue({
        userName: 'Test account',
      });
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue({
        name: newName,
        ...character,
      });
      await service.updateCharacterName('user-id', 'not-found-id', newName);
      expect(assembler.toDto).toHaveBeenCalledWith(
        createCharacterFixture({
          name: newName,
          ...character,
        }),
      );
    });

    it('should assign default name if empty when trimed', async () => {
      const userName = 'test account';

      const expectedName = `${userName}'s character`;

      accountRepository.findByUserId.mockResolvedValue({
        userName,
      });
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue({
        name: expectedName,
        ...character,
      });
      await service.updateCharacterName('user-id', 'not-found-id', '  ');

      expect(assembler.toDto).toHaveBeenCalledWith(
        createCharacterFixture({
          name: expectedName,
          ...character,
        }),
      );
    });
    describe('updateCharacterName', () => {
      it('should update character preferences', async () => {
        const newCharacter = createCharacterFixture();
        const savedCharacter: Character = {
          ...newCharacter,
          preferences: {
            advancementType: AdvancementType.MILESTONE,
            hitPointType: HitPointsManagement.MANUAL,
            encumbranceType: EncumbraceType.IGNORE,
            coinWeight: true,
          },
        };

        characterRepository.findById.mockResolvedValue(newCharacter);
        characterRepository.save.mockResolvedValue(savedCharacter);

        const request: UpdatePreferencesRequest = {
          advancementType: AdvancementType.MILESTONE,
          hitPointType: HitPointsManagement.MANUAL,
          encumbranceType: EncumbraceType.IGNORE,
          coinWeight: true,
        };

        await service.updateCharacterPreferences(newCharacter.id, request);

        expect(newCharacter.preferences).toEqual(request);
        expect(characterRepository.save).toHaveBeenCalledWith(newCharacter);
        expect(assembler.toDto).toHaveBeenCalledWith(savedCharacter);
      });
    });
  });

});
