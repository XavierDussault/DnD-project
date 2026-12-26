import { Test } from '@nestjs/testing';
import { AccountRepository } from 'src/account/domain/account-repository';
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
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { InventoryService } from 'src/equipment/application/inventory.service';
import { FeatName } from '~dtos/enums/feat-name';
import { UpdateChoiceRequest } from '~dtos/requests/character/update-choice-request';
import { createCharacterFixture } from '../domain/character-fixture';

describe('CharacterService - updateCharacterChoice', () => {
  let service: CharacterService;
  let character: Character;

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
  const characterSheetService = {
    createCharacterSheet: jest.fn(),
    findCharacterSheetById: jest.fn(),
    updateCharacterSheet: jest.fn(),
  };

  const choiceService = {
    updateCharacterChoice: jest.fn(),
  };
  const featService = {
    updateCharacterFeat: jest.fn(),
  };
  const assembler = { toDto: jest.fn(), toDtos: jest.fn() };

  beforeEach(async () => {
    jest.clearAllMocks();
    character = createCharacterFixture();

    const moduleSetup = Test.createTestingModule({
      providers: [
        CharacterService,
        { provide: CharacterAssembler, useValue: assembler },
        { provide: InventoryService, useValue: inventoryService },
        { provide: CharacterSheetService, useValue: characterSheetService },
        { provide: CharacterClassSelectionService, useValue: {} },
        { provide: CharacterBackgroundService, useValue: {} },
        { provide: CharacterSpeciesService, useValue: {} },
        { provide: CharacterChoiceService, useValue: choiceService },
        { provide: CharacterActionUsageService, useValue: {} },
        { provide: CharacterFeatService, useValue: featService },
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

  it('should reconcile equipped items when dual wielder feat is removed', async () => {
    const dualWielderChoiceId = 'classSelection.feats.0';
    character.choices.classSelection = [
      { id: dualWielderChoiceId, value: FeatName.DUAL_WIELDER, level: 4 },
    ];
    characterRepository.findById.mockResolvedValue(character);
    characterRepository.save.mockResolvedValue(character);

    const request: UpdateChoiceRequest = {
      section: 'classSelection',
      type: 'feat',
      id: dualWielderChoiceId,
      value: FeatName.ALERT,
      level: 4,
    };

    await service.updateCharacterChoice(character.id, request);

    expect(choiceService.updateCharacterChoice).toHaveBeenCalledWith(
      character,
      request,
    );
    expect(inventoryService.reconcileEquippedItems).toHaveBeenCalledWith(
      character.inventoryId,
    );
  });

  it('should not reconcile equipped items when dual wielder feat state does not change', async () => {
    const featChoiceId = 'classSelection.feats.1';
    character.choices.classSelection = [
      { id: featChoiceId, value: FeatName.ALERT, level: 4 },
    ];
    characterRepository.findById.mockResolvedValue(character);
    characterRepository.save.mockResolvedValue(character);

    const request: UpdateChoiceRequest = {
      section: 'classSelection',
      type: 'feat',
      id: featChoiceId,
      value: FeatName.SKILLED,
      level: 4,
    };

    await service.updateCharacterChoice(character.id, request);

    expect(choiceService.updateCharacterChoice).toHaveBeenCalledWith(
      character,
      request,
    );
    expect(inventoryService.reconcileEquippedItems).not.toHaveBeenCalled();
  });
});
