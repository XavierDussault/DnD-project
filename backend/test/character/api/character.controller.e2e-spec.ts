import { HttpStatus, INestApplication } from '@nestjs/common';
import { AccountRepository } from 'src/account/domain/account-repository';
import { UpdateSpellSlotsRequest } from 'src/character/api/requests/update-spell-slots-request';
import { AddDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/add-dice-group.strategy';
import { ApplyDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/apply-dice-group.strategy';
import { RemoveDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/remove-dice-group.strategy';
import { ResetDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/reset-dice-group.strategy';
import { RollDiceGroupStrategy } from 'src/character/application/abilityScores/action-strategy/roll-dice-group.strategy';
import { UpdateDiceGroupStrategyFactory } from 'src/character/application/abilityScores/action-strategy/update-dice-group-strategy.factory';
import { CharacterAbilityService } from 'src/character/application/abilityScores/character-ability.service';
import { CharacterAssembler } from 'src/character/application/assemblers/character.assembler';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterBackgroundService } from 'src/character/application/character-background.service';
import { CharacterFeatService } from 'src/character/application/character-feat.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { CharacterRestService } from 'src/character/application/character-rest.service';
import { CharacterSpeciesService } from 'src/character/application/character-species.service';
import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { CharacterService } from 'src/character/application/character.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { FeatChoiceHandler } from 'src/character/application/choice/choice-handlers/feats-choice.handler';
import { ChoiceValidationService } from 'src/character/application/choice/choice-validation.service';
import { CharacterClassSelectionService } from 'src/character/application/classSelection/character-classSelection.service';
import { LearnSpellStrategy } from 'src/character/application/classSelection/spells/action-strategy/learn-spell.strategy';
import { RemoveSpellStrategy } from 'src/character/application/classSelection/spells/action-strategy/remove-spell.strategy';
import { UpdateSpellStrategyFactory } from 'src/character/application/classSelection/spells/action-strategy/update-spell-strategy.factory';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { CharacterModule } from 'src/character/character.module';
import { CHOICE_HANDLERS } from 'src/character/choice-handler.token';
import { Character } from 'src/character/domain/character';
import { CharacterRepository } from 'src/character/domain/character-repository';
import { CharacterSheetAssembler } from 'src/characterSheet/application/assemblers/characterSheet.assembler';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { CharacterSheetRepository } from 'src/characterSheet/domain/characterSheet.repository';
import { EquipmentItemAssembler } from 'src/equipment/application/assemblers/equipment-item.assembler';
import { InventoryAssembler } from 'src/equipment/application/assemblers/inventory.assembler';
import { InventoryEquipRulesService } from 'src/equipment/application/inventory-equip-rules.service';
import { InventoryService } from 'src/equipment/application/inventory.service';
import { InventoryRepository } from 'src/equipment/domain/inventory-repository';
import request from 'supertest';
import { createAccountFixture } from 'test/account/domain/account.fixture';
import { createCharacterSheetFixture } from 'test/characterSheet/domain/characterSheet-fixture';
import { createInventoryFixture } from 'test/equipment/domain/inventory.fixture';
import { setupE2ETest } from 'test/setup-e2e';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { Ability } from '~dtos/enums/ability';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { ClassName } from '~dtos/enums/class-name';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { MoneyType } from '~dtos/enums/money-type';
import { DiceGroupAction } from '~dtos/enums/requests/DiceGroupAction';
import { Size } from '~dtos/enums/size';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { SpellSlotPoolType } from '~dtos/enums/spell-slot-pool-type';
import { SubClassName } from '~dtos/enums/subclass-name';
import { UpdateChargeRequest } from '~dtos/requests/character/update-charge-request';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';
import { createCharacterDtoFixture } from '../application/character-dto.fixture';
import { createCharacterFixture } from '../domain/character-fixture';

describe('CharacterController (e2e)', () => {
  let app: INestApplication;
  let characterRepository: jest.Mocked<CharacterRepository>;
  let accountRepository: jest.Mocked<AccountRepository>;
  let inventoryRepository: jest.Mocked<InventoryRepository>;
  let characterSheetRepository: jest.Mocked<CharacterSheetRepository>;
  let character: Character;
  let characterSheet: CharacterSheet;
  const account = createAccountFixture();

  beforeAll(async () => {
    const { app: application, get } = await setupE2ETest({
      module: CharacterModule,
      providers: [
        CharacterAssembler,
        CharacterStatsService,
        CharacterService,
        CharacterClassSelectionService,
        CharacterBackgroundService,
        CharacterFeatService,
        CharacterRestService,
        CharacterSpeciesService,
        CharacterProficiencyService,
        CharacterChoiceService,
        CharacterSpellService,
        CharacterAbilityService,
        CharacterSheetService,
        CharacterSheetAssembler,
        CharacterActionUsageService,
        InventoryService,
        InventoryEquipRulesService,
        InventoryAssembler,
        EquipmentItemAssembler,
        UpdateSpellStrategyFactory,
        UpdateDiceGroupStrategyFactory,
        ChoiceValidationService,
        LearnSpellStrategy,
        RemoveSpellStrategy,
        AddDiceGroupStrategy,
        RemoveDiceGroupStrategy,
        ResetDiceGroupStrategy,
        RollDiceGroupStrategy,
        ApplyDiceGroupStrategy,
        FeatChoiceHandler,
        { provide: CHOICE_HANDLERS, useFactory: () => [] },
        {
          provide: AccountRepository,
          useValue: {
            findByUserId: jest.fn(),
            save: jest.fn(),
            findById: jest.fn(),
            existsForUser: jest.fn(),
          },
        },
        {
          provide: CharacterRepository,
          useValue: {
            save: jest.fn(),
            findByAccountId: jest.fn(),
            findById: jest.fn(),
            deleteById: jest.fn(),
          },
        },
        {
          provide: InventoryRepository,
          useValue: {
            save: jest.fn(),
            findById: jest.fn(),
          },
        },
        {
          provide: CharacterSheetRepository,
          useValue: {
            save: jest.fn(),
            findById: jest.fn(),
          },
        },
      ],
      useMockers: true,
    });

    app = application;
    characterRepository = get(CharacterRepository);
    accountRepository = get(AccountRepository);
    characterSheetRepository = get(CharacterSheetRepository);
    inventoryRepository = get(InventoryRepository);
  });

  beforeEach(() => {
    character = createCharacterFixture({
      species: { name: SpeciesName.TIEFLING, edition: 2014 },
      size: Size.MEDIUM,
    });
    characterSheet = createCharacterSheetFixture({
      id: 'sheet-id',
      characterId: character.id,
    });
    inventoryRepository.findById.mockResolvedValue(createInventoryFixture());

    characterSheetRepository.findById.mockResolvedValue(
      createCharacterSheetFixture(characterSheet),
    );
    characterSheetRepository.save.mockResolvedValue(characterSheet);
  });

  describe('POST /characters', () => {
    it('should create a new character', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([character]);
      characterRepository.save.mockResolvedValue(character);
      inventoryRepository.save.mockResolvedValue({
        id: 'inventory-id',
        characterId: character.id,
        currency: {
          [MoneyType.COPPER]: 0,
          [MoneyType.SILVER]: 0,
          [MoneyType.ELECTRUM]: 0,
          [MoneyType.GOLD]: 0,
          [MoneyType.PLATINUM]: 0,
        },
        items: [],
      });

      const res = await request(app.getHttpServer())
        .post('/characters')
        .expect(HttpStatus.CREATED);

      expect(res.body).toEqual({
        ...createCharacterDtoFixture(character),
      });

      expect(res.body.id).toEqual(expect.any(String));

      expect(accountRepository.findByUserId).toHaveBeenCalledWith(
        account.userId,
      );
      expect(characterRepository.findByAccountId).toHaveBeenCalledWith(
        account.id,
      );
    });
  });

  describe('DELETE /characters/:id', () => {
    it('should delete character', async () => {
      characterRepository.deleteById.mockResolvedValue(undefined);

      await request(app.getHttpServer())
        .delete(`/characters/${character.id}`)
        .expect(HttpStatus.NO_CONTENT);
    });
  });

  describe('GET /characters', () => {
    it('should return user characters', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findByAccountId.mockResolvedValue([character]);

      const res = await request(app.getHttpServer())
        .get('/characters')
        .expect(HttpStatus.OK);

      expect(res.body).toEqual([createCharacterDtoFixture(character)]);
    });
  });

  describe('GET /characters/:id', () => {
    it('should return character by id', async () => {
      characterRepository.findById.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .get(`/characters/${character.id}`)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(createCharacterDtoFixture(character));
    });
  });

  describe('PATCH /characters/:id/name', () => {
    const newName = 'newName';

    it('should change character name', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockImplementation(
        async (updatedCharacter) => updatedCharacter,
      );

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/name`)
        .send({ name: newName })
        .expect(HttpStatus.OK);

      expect(res.body.name).toEqual(newName);
      expect(characterRepository.save).toHaveBeenCalledWith(
        expect.objectContaining({
          name: newName,
        }),
      );
    });

    it('should use default name if name is empty', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockImplementation(
        async (updatedCharacter) => updatedCharacter,
      );

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/name`)
        .send({ name: '   ' })
        .expect(HttpStatus.OK);

      expect(res.body.name).toEqual(`${account.userName}'s character`);
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/name`)
        .send({ name: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('name must be a string');
    });
  });

  describe('PATCH /characters/:id/preferences', () => {
    const req = {
      advancementType: AdvancementType.MILESTONE,
      hitPointType: HitPointsManagement.FIXED,
      encumbranceType: EncumbraceType.IGNORE,
      coinWeight: true,
    };
    it('should change character preferences', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockImplementation(
        async (updatedCharacter) => updatedCharacter,
      );

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/preferences`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.preferences).toEqual({
        advancementType: AdvancementType.MILESTONE,
        hitPointType: HitPointsManagement.FIXED,
        encumbranceType: EncumbraceType.IGNORE,
        coinWeight: true,
      });

      expect(characterRepository.save).toHaveBeenCalledWith(character);
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/preferences`)
        .send({ ...req, coinWeight: 'test' })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('coinWeight must be a boolean value');
    });
  });

  describe('PATCH /characters/:id/add-class', () => {
    const req = { className: ClassName.DRUID, edition: 2014 };

    it('should add character class', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/add-class`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.classes).toEqual(
        createCharacterDtoFixture(character).classes,
      );
    });
  });

  describe('PATCH /characters/:id/xp', () => {
    const req = { xp: 500 };

    it('should update character xp', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/xp`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.xp).toEqual(createCharacterDtoFixture(character).xp);
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/xp`)
        .send({ xp: 'xp' })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'xp must be a number conforming to the specified constraints',
      );
    });
  });

  describe('PATCH /characters/:id/hp', () => {
    const req = { rolledHp: 65 };

    it('should update character hp', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/hp`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.healthPoints).toEqual(
        createCharacterDtoFixture(character).healthPoints,
      );
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/hp`)
        .send({ rolledHp: 'hp' })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'rolledHp must be a number conforming to the specified constraints',
      );
    });
  });

  describe('PATCH /characters/:id/class-level', () => {
    const req = { className: ClassName.DRUID, level: 4 };

    it('should update character class-level', async () => {
      character.classes = [{ name: ClassName.DRUID, level: 1, edition: 2014 }];
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/class-level`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.classes).toEqual(
        createCharacterDtoFixture(character).classes,
      );
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/class-level`)
        .send({ ...req, level: 'level' })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'level must be a number conforming to the specified constraints',
      );
    });
  });

  describe('PATCH /characters/:id/remove-class', () => {
    const req = { className: ClassName.DRUID, edition: 2014 };

    it('should remove character class', async () => {
      character.classes = [{ name: ClassName.DRUID, level: 1, edition: 2014 }];

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/remove-class`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.classes).toEqual(
        createCharacterDtoFixture(character).classes,
      );
    });
  });

  describe('PATCH /characters/:id/choice', () => {
    let req = {
      id: 'background',
      section: 'background',
      type: 'background',
      value: '',
      level: 0,
    };
    it('should handle background choice', async () => {
      character.choices = {
        background: [{ id: 'background', level: 0, value: 'Acolyte' }],
        classSelection: [],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/choice`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(
        expect.objectContaining(createCharacterDtoFixture(character)),
      );
    });

    it('should handle charcteristics choice', async () => {
      req = {
        id: 'characteristics.alignment',
        section: 'background',
        type: 'alignment',
        value: 'Neutral',
        level: 0,
      };
      character.choices = {
        background: [
          { id: 'characteristics.alignment', level: 0, value: 'Loyal Good' },
        ],
        classSelection: [],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/choice`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.characteristics).toEqual(
        createCharacterDtoFixture(character).characteristics,
      );
    });

    it('should handle proficiency choice', async () => {
      req = {
        id: 'skills.test',
        section: 'classSelection',
        type: 'skills',
        value: 'Stealth',
        level: 0,
      };
      character.choices = {
        background: [],
        classSelection: [
          { id: 'skills.test', level: 0, value: 'Intimidation' },
        ],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/choice`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(
        expect.objectContaining(createCharacterDtoFixture(character)),
      );
    });

    it('should handle spell choice', async () => {
      req = {
        id: 'spell.test',
        section: 'classSelection',
        type: 'spell',
        value: 'Fireball',
        level: 0,
      };

      character.choices = {
        background: [],
        classSelection: [{ id: 'spell.test', level: 0, value: 'Wish' }],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/choice`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(
        expect.objectContaining(createCharacterDtoFixture(character)),
      );
    });

    it('should handle subclass choice', async () => {
      req = {
        id: 'subclass.test',
        section: 'classSelection',
        type: 'subclass',
        value: SubClassName.ASSASSIN,
        level: 3,
      };

      character.classes = [{ name: ClassName.ROGUE, level: 3, edition: 2014 }];
      character.choices = {
        background: [],
        classSelection: [
          {
            id: 'subclass.test',
            level: 3,
            value: SubClassName.THIEF,
          },
        ],
        species: [],
        abilityScores: [],
        equipment: [],
      };

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/choice`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(
        expect.objectContaining(
          createCharacterDtoFixture(character, { hitDice: ['3d8'] }),
        ),
      );
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/choice`)
        .send({ ...req, id: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('id must be a string');
    });
  });

  describe('PATCH /characters/:id/spells/learn', () => {
    const req = {
      name: SpellName.ANTILIFE_SHELL,
      edition: 2014,
      spellbook: true,
      className: ClassName.DRUID,
    };

    it('should add character spell', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/spells/learn`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.spells).toEqual(
        createCharacterDtoFixture(character).spells,
      );
    });
  });

  describe('PATCH /characters/:id/spells/remove', () => {
    const req = {
      name: SpellName.ANTILIFE_SHELL,
      edition: 2014,
      spellbook: true,
      className: ClassName.DRUID,
    };

    it('should remove character spell', async () => {
      const spell = findReferenceSpell(req.name, req.edition);

      character.spells = [{ spell, className: ClassName.DRUID }];

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/spells/remove`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.spells).toEqual(
        createCharacterDtoFixture(character).spells,
      );
    });
  });

  describe('PATCH /characters/:id/characteristics', () => {
    const req = {
      hair: 'brown',
    };

    it('should update character characteristics', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/characteristics`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.characteristics).toEqual(
        createCharacterDtoFixture(character).characteristics,
      );
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/characteristics`)
        .send({ hair: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('hair must be a string');
    });
  });

  describe('PATCH /characters/:id/notes', () => {
    const req = {
      backstory: 'test',
    };

    it('should update character notes', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/notes`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.notes).toEqual(
        createCharacterDtoFixture(character).notes,
      );
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/notes`)
        .send({ backstory: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('backstory must be a string');
    });
  });

  describe('PATCH /characters/:id/appearance', () => {
    const req = {
      appearance: 'Silver hair and bright green eyes',
    };

    it('should update character appearance', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/appearance`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.appearance).toEqual(req.appearance);
    });

    it('should return 400 if request is invalid', async () => {
      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/appearance`)
        .send({ appearance: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain('appearance must be a string');
    });
  });

  describe('PATCH /characters/:id/species', () => {
    const req = {
      speciesName: SpeciesName.HILL_DWARF,
      edition: 2014,
    };

    it('should update character species', async () => {
      character.species = { name: SpeciesName.DRAGONORN, edition: 2014 };

      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/species`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(createCharacterDtoFixture(character));
      expect(res.body.abilityScores.Constitution.bonus).toBe(2);
      expect(res.body.abilityScores.Wisdom.bonus).toBe(1);
    });

    it('should return 400 if request is invalid', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/species`)
        .send({ ...req, edition: true })
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'edition must be a number conforming to the specified constraints',
      );
    });
  });

  describe('PATCH /characters/:id/diceGroups/:action', () => {
    it('should update dice group', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const req = {
        id: character.diceGroups[0].id,
      };

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/diceGroups/${DiceGroupAction.ADD}`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.diceGroups).toEqual(
        createCharacterDtoFixture(character).diceGroups,
      );
    });
  });

  describe('PATCH /characters/:id/abilityScores', () => {
    it('should update character ability score', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const req = {
        ability: Ability.STRENGTH,
        baseScore: 15,
      };

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/abilityScores`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.abilityScores).toEqual(
        createCharacterDtoFixture(character).abilityScores,
      );
    });
  });

  describe('PATCH /characters/:id/charge-usage', () => {
    it('should update charge usage', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const req: UpdateChargeRequest = {
        trackingId: 'trackingId',
        usedCharges: 1,
      };

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/charge-usage`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.actionUsages).toEqual(
        createCharacterDtoFixture(character).actionUsages,
      );
    });
  });

  describe('PATCH /characters/:id/spell-slots-usage', () => {
    it('should update charge usage', async () => {
      characterRepository.findById.mockResolvedValue(character);
      characterRepository.save.mockResolvedValue(character);

      const req: UpdateSpellSlotsRequest = {
        poolType: SpellSlotPoolType.PACT_MAGIC,
        spellLevel: 1,
        usedSlots: 1,
      };

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/spell-slots-usage`)
        .send(req)
        .expect(HttpStatus.OK);

      expect(res.body.actionUsages).toEqual(
        createCharacterDtoFixture(character).actionUsages,
      );
    });
  });

  describe('common Request validation', () => {
    describe('ChangeClassRequest', () => {
      it('should return 400 if request is invalid', async () => {
        const req = { className: ClassName.DRUID, edition: 2014 };

        const res = await request(app.getHttpServer())
          .patch(`/characters/${character.id}/add-class`)
          .send({ ...req, className: 'someName' })
          .expect(HttpStatus.BAD_REQUEST);

        expect(res.body.message).toContain(
          'className must be one of the following values: Artificer, Barbarian, Bard, Cleric, Druid, Fighter, Monk, Paladin, Ranger, Rogue, Sorcerer, Warlock, Wizard',
        );
      });
    });

    describe('SpellRequest', () => {
      it('should return 400 if request is invalid', async () => {
        const req = {
          name: SpellName.ANTILIFE_SHELL,
          edition: 2014,
          spellbook: true,
        };

        const res = await request(app.getHttpServer())
          .patch(`/characters/${character.id}/spells/learn`)
          .send({ ...req, spellbook: 'spellbook' })
          .expect(HttpStatus.BAD_REQUEST);

        expect(res.body.message).toContain('spellbook must be a boolean value');
      });
    });
  });

  describe('Not found errors', () => {
    const newName = 'newName';
    it('should return 404 if account not found', async () => {
      accountRepository.findByUserId.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .patch(`/characters/${character.id}/name`)
        .send({ name: newName })
        .expect(HttpStatus.NOT_FOUND);

      expect(res.body.message).toEqual('Account not found');
    });

    it('should return 404 if character not found', async () => {
      accountRepository.findByUserId.mockResolvedValue(account);
      characterRepository.findById.mockResolvedValue(null);

      const res = await request(app.getHttpServer())
        .patch(`/characters/not-found-id/name`)
        .send({ name: newName })
        .expect(HttpStatus.NOT_FOUND);

      expect(res.body.message).toEqual('Character not found');
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
