import { Test } from '@nestjs/testing';
import { AccountRepository } from 'src/account/domain/account-repository';
import { AccountNotFoundException } from 'src/account/domain/exceptions/account-not-found-exception';
import { SpellRequest } from 'src/character/api/requests/spell-request';
import { UpdateAbilityScoresRequest } from 'src/character/api/requests/update-ability-scores-request';
import { UpdateChargeRequest } from 'src/character/api/requests/update-charge-request';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { UpdateDiceGroupRequest } from 'src/character/api/requests/update-dice-group-request';
import { UpdateHpRequest } from 'src/character/api/requests/update-hp-request';
import { UpdateAppearanceRequest } from 'src/character/api/requests/update-appearance-request';
import { UpdateNotesRequest } from 'src/character/api/requests/update-notes-request';
import { UpdatePreferencesRequest } from 'src/character/api/requests/update-preferences-request';
import { UpdateSpellSlotsRequest } from 'src/character/api/requests/update-spell-slots-request';
import { UpdateDiceGroupStrategyFactory } from 'src/character/application/abilityScores/action-strategy/update-dice-group-strategy.factory';
import { CharacterAbilityService } from 'src/character/application/abilityScores/character-ability.service';
import { CharacterAssembler } from 'src/character/application/assemblers/character.assembler';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterBackgroundService } from 'src/character/application/character-background.service';
import { CharacterFeatService } from 'src/character/application/character-feat.service';
import { CharacterSpeciesService } from 'src/character/application/character-species.service';
import { CharacterService } from 'src/character/application/character.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { CharacterClassSelectionService } from 'src/character/application/classSelection/character-classSelection.service';
import { UpdateSpellStrategyFactory } from 'src/character/application/classSelection/spells/action-strategy/update-spell-strategy.factory';
import { Character } from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { CharacterNotFoundException } from 'src/character/domain/exceptions/character-not-found-exception';
import { TooMuchCharacterException } from 'src/character/domain/exceptions/too-much-character-exception';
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
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { UpdateCharacteristicsRequest } from '~dtos/requests/character/update-characteristics-request';
import { UpdateFeatRequest } from '~dtos/requests/character/update-feat-request';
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
    deleteInventory: jest.fn(),
    reconcileEquippedItems: jest.fn(),
  };

  const characterSheetService = {
    createCharacterSheet: jest.fn(),
  };

  const assembler = {
    toDto: jest.fn(),
    toDtos: jest.fn(),
  };

  const choiceService = {
    updateCharacterChoice: jest.fn(),
  };

  const classService = {
    addCharacterClass: jest.fn(),
    updateCharacterXp: jest.fn(),
    updateCharacterHp: jest.fn(),
    updateCharacterClassLevel: jest.fn(),
    removeCharacterClass: jest.fn(),
  };

  const backgroundService = {
    updateCharacteristics: jest.fn(),
    updateNotes: jest.fn(),
    updateAppearance: jest.fn(),
  };

  const speciesService = {
    changeSpecies: jest.fn(),
  };

  const abilityService = {
    applyAbilityScore: jest.fn(),
  };

  const actionUsageService = {
    updateResourceUsage: jest.fn(),
    updateSpellSlotsUsage: jest.fn(),
  };

  const featService = {
    updateCharacterFeat: jest.fn(),
  };

  const updateSpellStrategy = {
    execute: jest.fn(),
  };

  const updateSpellStrategyFactory = {
    getStrategy: jest.fn(),
  };

  const updateDiceGroupStrategy = {
    execute: jest.fn(),
  };

  const updateDiceGroupStrategyFactory = {
    getStrategy: jest.fn(),
  };

  let character: Character;

  beforeEach(async () => {
    jest.clearAllMocks();

    character = createCharacterFixture();

    const moduleSetup = Test.createTestingModule({
      providers: [
        CharacterService,

        { provide: CharacterAssembler, useValue: assembler },
        { provide: InventoryService, useValue: inventoryService },
        { provide: CharacterSheetService, useValue: characterSheetService },

        {
          provide: CharacterClassSelectionService,
          useValue: classService,
        },
        {
          provide: CharacterActionUsageService,
          useValue: actionUsageService,
        },
        {
          provide: CharacterFeatService,
          useValue: featService,
        },
        {
          provide: CharacterBackgroundService,
          useValue: backgroundService,
        },
        {
          provide: CharacterSpeciesService,
          useValue: speciesService,
        },
        {
          provide: CharacterChoiceService,
          useValue: choiceService,
        },
        {
          provide: CharacterAbilityService,
          useValue: abilityService,
        },
        {
          provide: UpdateSpellStrategyFactory,
          useValue: updateSpellStrategyFactory,
        },
        {
          provide: UpdateDiceGroupStrategyFactory,
          useValue: updateDiceGroupStrategyFactory,
        },

        {
          provide: AccountRepository,
          useValue: accountRepository,
        },
        {
          provide: CharacterRepository,
          useValue: characterRepository,
        },
      ],
    });

    const module = await moduleSetup.compile();

    service = module.get<CharacterService>(CharacterService);

    assembler.toDto.mockImplementation((value) => value);
    assembler.toDtos.mockImplementation((value) => value);

    characterRepository.save.mockImplementation(
      async (value: Character) => value,
    );

    characterRepository.findById.mockResolvedValue(character);
  });

  describe('createCharacter', () => {
    it('should throw if account does not exist', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      await expect(service.createCharacter('user-id')).rejects.toThrow(
        AccountNotFoundException,
      );

      expect(characterRepository.findByAccountId).not.toHaveBeenCalled();
      expect(inventoryService.createInventory).not.toHaveBeenCalled();
    });

    it('should throw TooMuchCharacterException if account reached character limit', async () => {
      const account = {
        id: 'account-id',
        userName: 'John',
      };

      accountRepository.findByUserId.mockResolvedValue(account);

      characterRepository.findByAccountId.mockResolvedValue(
        Array.from({ length: MAX_CHARACTERS }, () => character),
      );

      await expect(service.createCharacter('user-id')).rejects.toThrow(
        TooMuchCharacterException,
      );

      expect(inventoryService.createInventory).not.toHaveBeenCalled();
      expect(characterRepository.save).not.toHaveBeenCalled();
    });

    it('should create and return a new character', async () => {
      const account = {
        id: 'account-id',
        userName: 'John',
      };

      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([]);

      inventoryService.createInventory.mockResolvedValue({
        id: 'inventory-id',
      });

      characterSheetService.createCharacterSheet.mockReturnValue({
        id: 'character-sheet-id',
      });

      const savedCharacter = createCharacterFixture({
        id: 'new-character-id',
        accountId: account.id,
        name: "John's character",
        inventoryId: 'inventory-id',
        characterSheetId: 'character-sheet-id',
      });

      characterRepository.save.mockResolvedValue(savedCharacter);

      assembler.toDto.mockReturnValue(savedCharacter);

      const result = await service.createCharacter('user-id');

      expect(inventoryService.createInventory).toHaveBeenCalledWith(
        expect.any(String),
      );

      expect(characterSheetService.createCharacterSheet).toHaveBeenCalledWith(
        expect.any(String),
      );

      expect(characterRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          accountId: account.id,
          name: "John's character",
          inventoryId: 'inventory-id',
          characterSheetId: 'character-sheet-id',
          maxLevel: 1,
          proficiencyBonus: 2,
          xp: 0,
          classes: [],
          spells: [],
          spellbook: [],
          actionUsages: [],
          spellSlotUsages: [],
        }),
      );

      expect(assembler.toDto).toHaveBeenCalledWith(savedCharacter);
      expect(result).toBe(savedCharacter);
    });

    it('should delete inventory and throw if character creation fails', async () => {
      const account = {
        id: 'account-id',
        userName: 'John',
      };

      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([]);

      inventoryService.createInventory.mockResolvedValue({
        id: 'inventory-id',
      });

      characterSheetService.createCharacterSheet.mockReturnValue({
        id: 'character-sheet-id',
      });

      characterRepository.save.mockRejectedValue(new Error('Database error'));

      await expect(service.createCharacter('user-id')).rejects.toThrow(
        'Failed to create character',
      );

      expect(inventoryService.deleteInventory).toHaveBeenCalledWith(
        'inventory-id',
      );
    });
  });

  describe('deleteCharacter', () => {
    it('should delete character by id', async () => {
      await service.deleteCharacter('character-id');

      expect(characterRepository.deleteById).toHaveBeenCalledWith(
        'character-id',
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

    it('should return character DTOs if account is found', async () => {
      const account = {
        id: 'account-id',
        userName: 'John',
      };

      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([character]);

      const result = await service.findMyCharacters('user-id');

      expect(characterRepository.findByAccountId).toHaveBeenCalledWith(
        account.id,
      );
      expect(assembler.toDtos).toHaveBeenCalledWith([character]);
      expect(result).toEqual([character]);
    });
  });

  describe('findCharacterById', () => {
    it('should return the character DTO', async () => {
      characterRepository.findById.mockResolvedValue(character);

      const result = await service.findCharacterById(character.id);

      expect(characterRepository.findById).toHaveBeenCalledWith(character.id);
      expect(assembler.toDto).toHaveBeenCalledWith(character);
      expect(result).toBe(character);
    });

    it('should throw CharacterNotFoundException if character does not exist', async () => {
      characterRepository.findById.mockResolvedValue(null);

      await expect(service.findCharacterById('not-found-id')).rejects.toThrow(
        CharacterNotFoundException,
      );
    });
  });

  describe('updateCharacterName', () => {
    it('should throw if account does not exist', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      await expect(
        service.updateCharacterName('user-id', character.id, 'New name'),
      ).rejects.toThrow(AccountNotFoundException);
    });

    it('should throw if character does not exist', async () => {
      accountRepository.findByUserId.mockResolvedValue({
        id: 'account-id',
        userName: 'John',
      });

      characterRepository.findById.mockResolvedValue(null);

      await expect(
        service.updateCharacterName('user-id', character.id, 'New name'),
      ).rejects.toThrow(CharacterNotFoundException);
    });

    it('should update the character name', async () => {
      accountRepository.findByUserId.mockResolvedValue({
        id: 'account-id',
        userName: 'John',
      });

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterName(
        'user-id',
        character.id,
        'New character name',
      );

      expect(character.name).toBe('New character name');
      expect(characterRepository.save).toHaveBeenCalledWith(character);
      expect(assembler.toDto).toHaveBeenCalledWith(character);
    });

    it('should use the account username when the name is empty', async () => {
      accountRepository.findByUserId.mockResolvedValue({
        id: 'account-id',
        userName: 'John',
      });

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterName('user-id', character.id, '   ');

      expect(character.name).toBe("John's character");
      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateCharacterPreferences', () => {
    it('should update all preferences', async () => {
      const request: UpdatePreferencesRequest = {
        advancementType: AdvancementType.MILESTONE,
        hitPointType: HitPointsManagement.MANUAL,
        encumbranceType: EncumbraceType.IGNORE,
        coinWeight: true,
      };

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterPreferences(character.id, request);

      expect(character.preferences).toEqual(request);
      expect(characterRepository.save).toHaveBeenCalledWith(character);
      expect(assembler.toDto).toHaveBeenCalledWith(character);
    });

    it('should throw if character does not exist', async () => {
      characterRepository.findById.mockResolvedValue(null);

      const request: UpdatePreferencesRequest = {
        advancementType: AdvancementType.MILESTONE,
        hitPointType: HitPointsManagement.MANUAL,
        encumbranceType: EncumbraceType.IGNORE,
        coinWeight: true,
      };

      await expect(
        service.updateCharacterPreferences('not-found-id', request),
      ).rejects.toThrow(CharacterNotFoundException);
    });
  });

  describe('addCharacterClass', () => {
    it('should delegate to CharacterClassSelectionService', async () => {
      characterRepository.findById.mockResolvedValue(character);

      await service.addCharacterClass(character.id, ClassName.WIZARD, 2014);

      expect(classService.addCharacterClass).toHaveBeenCalledWith(
        character,
        ClassName.WIZARD,
        2014,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateCharacterXp', () => {
    it('should delegate to CharacterClassSelectionService', async () => {
      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterXp(character.id, 1500);

      expect(classService.updateCharacterXp).toHaveBeenCalledWith(
        character,
        1500,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateCharacterHp', () => {
    it('should delegate to CharacterClassSelectionService', async () => {
      const request = {
        rolledHp: 10,
        hpModifier: 2,
        overrideHp: 0,
      } as UpdateHpRequest;

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterHp(character.id, request);

      expect(classService.updateCharacterHp).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateCharacterClassLevel', () => {
    it('should update class level without reconciling inventory when Dual Wielder status does not change', async () => {
      characterRepository.findById.mockResolvedValue(character);

      const updatedCharacter = createCharacterFixture({
        choices: {
          ...character.choices,
          classSelection: [],
        },
      });

      classService.updateCharacterClassLevel.mockImplementation(
        (char: Character) => char,
      );

      characterRepository.save.mockResolvedValue(updatedCharacter);

      const result = await service.updateCharacterClassLevel(
        character.id,
        ClassName.FIGHTER,
        5,
      );

      expect(classService.updateCharacterClassLevel).toHaveBeenCalledWith(
        character,
        ClassName.FIGHTER,
        5,
      );

      expect(inventoryService.reconcileEquippedItems).not.toHaveBeenCalled();

      expect(result).toBe(updatedCharacter);
    });

    it('should reconcile inventory when Dual Wielder is gained', async () => {
      const initialCharacter = createCharacterFixture({
        inventoryId: 'inventory-id',
        choices: {
          ...character.choices,
          classSelection: [],
        },
      });

      const updatedCharacter = createCharacterFixture({
        inventoryId: 'inventory-id',
        choices: {
          ...character.choices,
          classSelection: [
            {
              id: 'feat-choice',
              value: FeatName.DUAL_WIELDER,
              level: 4,
            },
          ],
        },
      });

      characterRepository.findById.mockResolvedValue(initialCharacter);
      characterRepository.save.mockResolvedValue(updatedCharacter);

      classService.updateCharacterClassLevel.mockImplementation(
        (char: Character) => char,
      );

      /*
       * Le mock du service de classe ne modifie pas réellement le character.
       * On retourne donc explicitement le personnage contenant le feat depuis
       * l'assembler pour tester la logique du CharacterService.
       */
      assembler.toDto.mockReturnValue(updatedCharacter);

      await service.updateCharacterClassLevel(
        initialCharacter.id,
        ClassName.FIGHTER,
        4,
      );

      expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
        initialCharacter.inventoryId,
      );
    });

    it('should reconcile inventory when Dual Wielder is lost', async () => {
      const initialCharacter = createCharacterFixture({
        inventoryId: 'inventory-id',
        choices: {
          ...character.choices,
          classSelection: [
            {
              id: 'feat-choice',
              value: FeatName.DUAL_WIELDER,
              level: 4,
            },
          ],
        },
      });

      const updatedCharacter = createCharacterFixture({
        inventoryId: 'inventory-id',
        choices: {
          ...character.choices,
          classSelection: [],
        },
      });

      characterRepository.findById.mockResolvedValue(initialCharacter);
      characterRepository.save.mockResolvedValue(updatedCharacter);

      classService.updateCharacterClassLevel.mockImplementation(
        (char: Character) => char,
      );

      assembler.toDto.mockReturnValue(updatedCharacter);

      await service.updateCharacterClassLevel(
        initialCharacter.id,
        ClassName.FIGHTER,
        3,
      );

      expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
        initialCharacter.inventoryId,
      );
    });
  });

  describe('removeCharacterClass', () => {
    it('should remove a class without reconciling inventory when Dual Wielder status does not change', async () => {
      characterRepository.findById.mockResolvedValue(character);

      classService.removeCharacterClass.mockImplementation(
        (char: Character) => char,
      );

      await service.removeCharacterClass(character.id, ClassName.FIGHTER);

      expect(classService.removeCharacterClass).toHaveBeenCalledWith(
        character,
        ClassName.FIGHTER,
      );

      expect(inventoryService.reconcileEquippedItems).not.toHaveBeenCalled();
    });

    it('should reconcile inventory when Dual Wielder is removed', async () => {
      const initialCharacter = createCharacterFixture({
        choices: {
          ...character.choices,
          classSelection: [
            {
              id: 'feat-choice',
              value: FeatName.DUAL_WIELDER,
              level: 4,
            },
          ],
        },
      });

      const updatedCharacter = createCharacterFixture({
        choices: {
          ...character.choices,
          classSelection: [],
        },
      });

      characterRepository.findById.mockResolvedValue(initialCharacter);
      characterRepository.save.mockResolvedValue(updatedCharacter);

      assembler.toDto.mockReturnValue(updatedCharacter);

      classService.removeCharacterClass.mockImplementation(
        (char: Character) => char,
      );

      await service.removeCharacterClass(
        initialCharacter.id,
        ClassName.FIGHTER,
      );

      expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
        initialCharacter.inventoryId,
      );
    });
  });

  describe('updateCharacterChoice', () => {
    it('should update a character choice', async () => {
      const request: UpdateChoiceRequest = {
        id: 'background.some-choice',
        section: 'background',
        value: 'some-value',
        type: 'background',
        level: 1,
      };

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterChoice(character.id, request);

      expect(choiceService.updateCharacterChoice).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });

    it('should reconcile inventory when replacing an existing Dual Wielder feat', async () => {
      const request: UpdateChoiceRequest = {
        id: 'feats.some-feat',
        section: 'classSelection',
        value: 'some-other-feat',
        type: 'feat',
        level: 4,
      };

      const initialCharacter = createCharacterFixture({
        inventoryId: 'inventory-id',
        choices: {
          ...character.choices,
          classSelection: [
            {
              id: request.id,
              value: FeatName.DUAL_WIELDER,
              level: 4,
            },
          ],
        },
      });

      characterRepository.findById.mockResolvedValue(initialCharacter);

      await service.updateCharacterChoice(initialCharacter.id, request);

      expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
        initialCharacter.inventoryId,
      );
    });

    it('should not reconcile inventory when replacing a non-Dual-Wielder feat', async () => {
      const request: UpdateChoiceRequest = {
        id: 'feats.some-feat',
        section: 'classSelection',
        value: 'some-other-feat',
        type: 'feat',
        level: 4,
      };

      const initialCharacter = createCharacterFixture({
        choices: {
          ...character.choices,
          classSelection: [
            {
              id: request.id,
              value: 'OTHER_FEAT',
              level: 4,
            },
          ],
        },
      });

      characterRepository.findById.mockResolvedValue(initialCharacter);

      await service.updateCharacterChoice(initialCharacter.id, request);

      expect(inventoryService.reconcileEquippedItems).not.toHaveBeenCalled();
    });

    it('should not reconcile inventory for a non-feat choice', async () => {
      const request: UpdateChoiceRequest = {
        id: 'classSelection.some-choice',
        section: 'classSelection',
        value: 'some-value',
        type: 'choice',
        level: 1,
      };

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacterChoice(character.id, request);

      expect(inventoryService.reconcileEquippedItems).not.toHaveBeenCalled();
    });
  });

  describe('updateCharacterFeat', () => {
    it('should reconcile inventory when Dual Wielder is added manually', async () => {
      const request: UpdateFeatRequest = {
        action: 'add',
        featName: FeatName.DUAL_WIELDER,
      };
      characterRepository.findById.mockResolvedValue(character);
      featService.updateCharacterFeat.mockImplementation(
        (char: Character) => char.additionalFeats.push(FeatName.DUAL_WIELDER),
      );

      await service.updateCharacterFeat(character.id, request);

      expect(featService.updateCharacterFeat).toHaveBeenCalledWith(
        character,
        request,
      );
      expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
        character.inventoryId,
      );
    });

    it('should reconcile inventory when Dual Wielder is removed manually', async () => {
      const characterWithFeat = createCharacterFixture({
        additionalFeats: [FeatName.DUAL_WIELDER],
      });
      const request: UpdateFeatRequest = {
        action: 'remove',
        featName: FeatName.DUAL_WIELDER,
      };
      characterRepository.findById.mockResolvedValue(characterWithFeat);
      featService.updateCharacterFeat.mockImplementation(
        (char: Character) => char.additionalFeats.splice(0, 1),
      );

      await service.updateCharacterFeat(characterWithFeat.id, request);

      expect(featService.updateCharacterFeat).toHaveBeenCalledWith(
        characterWithFeat,
        request,
      );
      expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
        characterWithFeat.inventoryId,
      );
    });
  });

  describe('updateSpells', () => {
    it('should get the appropriate strategy and execute it', async () => {
      const request = {} as SpellRequest;

      updateSpellStrategyFactory.getStrategy.mockReturnValue(
        updateSpellStrategy,
      );

      characterRepository.findById.mockResolvedValue(character);

      await service.updateSpells(character.id, SpellAction.LEARN, request);

      expect(updateSpellStrategyFactory.getStrategy).toHaveBeenCalledWith(
        SpellAction.LEARN,
      );

      expect(updateSpellStrategy.execute).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateCharacteristics', () => {
    it('should delegate to CharacterBackgroundService', async () => {
      const request: UpdateCharacteristicsRequest = {
        age: '30',
      };

      characterRepository.findById.mockResolvedValue(character);

      await service.updateCharacteristics(character.id, request);

      expect(backgroundService.updateCharacteristics).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateNotes', () => {
    it('should delegate to CharacterBackgroundService', async () => {
      const request = {
        allies: 'some allies',
      } as UpdateNotesRequest;

      characterRepository.findById.mockResolvedValue(character);

      await service.updateNotes(character.id, request);

      expect(backgroundService.updateNotes).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateAppearance', () => {
    it('should delegate to CharacterBackgroundService and save the character', async () => {
      const request: UpdateAppearanceRequest = {
        appearance: 'Silver hair and bright green eyes',
      };

      characterRepository.findById.mockResolvedValue(character);

      await service.updateAppearance(character.id, request);

      expect(backgroundService.updateAppearance).toHaveBeenCalledWith(
        character,
        request,
      );
      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('changeSpecies', () => {
    it('should delegate to CharacterSpeciesService', async () => {
      characterRepository.findById.mockResolvedValue(character);

      await service.changeSpecies(character.id, SpeciesName.HUMAN, 2014);

      expect(speciesService.changeSpecies).toHaveBeenCalledWith(
        character,
        SpeciesName.HUMAN,
        2014,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateDiceGroup', () => {
    it('should get the appropriate strategy and execute it', async () => {
      const body = {} as UpdateDiceGroupRequest;

      updateDiceGroupStrategyFactory.getStrategy.mockReturnValue(
        updateDiceGroupStrategy,
      );

      characterRepository.findById.mockResolvedValue(character);

      await service.updateDiceGroup(character.id, DiceGroupAction.ADD, body);

      expect(updateDiceGroupStrategyFactory.getStrategy).toHaveBeenCalledWith(
        DiceGroupAction.ADD,
      );

      expect(updateDiceGroupStrategy.execute).toHaveBeenCalledWith(
        character,
        body,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });

    it('should allow updateDiceGroup without a body', async () => {
      updateDiceGroupStrategyFactory.getStrategy.mockReturnValue(
        updateDiceGroupStrategy,
      );

      characterRepository.findById.mockResolvedValue(character);

      await service.updateDiceGroup(character.id, DiceGroupAction.RESET);

      expect(updateDiceGroupStrategy.execute).toHaveBeenCalledWith(
        character,
        undefined,
      );
    });
  });

  describe('applyAbilityScore', () => {
    it('should delegate to CharacterAbilityService', async () => {
      const request = {
        ability: Ability.STRENGTH,
        score: 15,
      } as UpdateAbilityScoresRequest;

      characterRepository.findById.mockResolvedValue(character);

      await service.applyAbilityScore(character.id, request);

      expect(abilityService.applyAbilityScore).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateChargeUsage', () => {
    it('should delegate to CharacterActionUsageService', async () => {
      const request = {
        trackingId: 'feature-1',
        usedCharges: 1,
      } as UpdateChargeRequest;

      characterRepository.findById.mockResolvedValue(character);

      await service.updateChargeUsage(character.id, request);

      expect(actionUsageService.updateResourceUsage).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('updateSpellSlotsUsage', () => {
    it('should delegate to CharacterActionUsageService', async () => {
      const request = {
        poolType: SpellSlotPoolType.SPELLCASTING,
        spellLevel: 3,
        usedSlots: 1,
      } as UpdateSpellSlotsRequest;

      characterRepository.findById.mockResolvedValue(character);

      await service.updateSpellSlotsUsage(character.id, request);

      expect(actionUsageService.updateSpellSlotsUsage).toHaveBeenCalledWith(
        character,
        request,
      );

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });
  });

  describe('error propagation', () => {
    it('should not save the character if the operation throws', async () => {
      const request = {
        ability: Ability.STRENGTH,
        score: 15,
      } as UpdateAbilityScoresRequest;

      characterRepository.findById.mockResolvedValue(character);

      abilityService.applyAbilityScore.mockImplementation(() => {
        throw new Error('Operation failed');
      });

      await expect(
        service.applyAbilityScore(character.id, request),
      ).rejects.toThrow('Operation failed');

      expect(characterRepository.save).not.toHaveBeenCalled();
    });

    it('should not save the character if the repository cannot find it', async () => {
      characterRepository.findById.mockResolvedValue(null);

      await expect(
        service.updateChargeUsage(character.id, {
          trackingId: 'feature-1',
          usedCharges: 1,
        }),
      ).rejects.toThrow(CharacterNotFoundException);

      expect(actionUsageService.updateResourceUsage).not.toHaveBeenCalled();
      expect(characterRepository.save).not.toHaveBeenCalled();
    });
  });
});
