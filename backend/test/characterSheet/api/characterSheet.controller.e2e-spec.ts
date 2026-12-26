import { HttpStatus, INestApplication } from '@nestjs/common';
import request from 'supertest';

import { CharacterSheetAssembler } from 'src/characterSheet/application/assemblers/characterSheet.assembler';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { CharacterSheetRepository } from 'src/characterSheet/domain/characterSheet.repository';

import { DefenseType } from '~dtos/enums/defense-type';

import { CharacterSheetModule } from 'src/characterSheet/characterSheet.module';
import { setupE2ETest } from 'test/setup-e2e';
import { DamageType } from '~dtos/enums/damage-type';
import { DefenseCategory } from '~dtos/enums/defense-category';
import { UpdateCharacterSheetRequest } from '~dtos/requests/characterSheet/update-characterSheet-request';
import { createCharacterSheetFixture } from '../domain/characterSheet-fixture';

describe('CharacterSheetController (e2e)', () => {
  let app: INestApplication;

  let characterSheetRepository: jest.Mocked<CharacterSheetRepository>;

  let characterSheet: CharacterSheet;

  beforeAll(async () => {
    const { app: application, get } = await setupE2ETest({
      module: CharacterSheetModule,
      providers: [
        CharacterSheetService,
        CharacterSheetAssembler,
        {
          provide: CharacterSheetRepository,
          useValue: {
            save: jest.fn(),
            findById: jest.fn(),
          },
        },
      ],
    });

    app = application;

    characterSheetRepository = get(CharacterSheetRepository);
  });

  beforeEach(() => {
    characterSheet = createCharacterSheetFixture();

    characterSheetRepository.findById.mockResolvedValue(characterSheet);
  });

  describe('GET /character-sheets/:characterSheetId', () => {
    it('should return character sheet by id', async () => {
      const res = await request(app.getHttpServer())
        .get(`/character-sheets/${characterSheet.id}`)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(characterSheet);

      expect(characterSheetRepository.findById).toHaveBeenCalledWith(
        characterSheet.id,
      );
    });
  });

  describe('PATCH /character-sheets/:characterSheetId', () => {
    it('should partially update a nested object', async () => {
      const updateData: UpdateCharacterSheetRequest = {
        armorClass: {
          baseAC: { score: 15 },
        },
      };

      characterSheetRepository.save.mockImplementation(
        async (updatedCharacterSheet) => updatedCharacterSheet,
      );

      const res = await request(app.getHttpServer())
        .patch(`/character-sheets/${characterSheet.id}`)
        .send(updateData)
        .expect(HttpStatus.OK);

      expect(res.body.armorClass).toEqual({
        ...characterSheet.armorClass,
        baseAC: { score: 15 },
      });
    });
  });

  describe('PATCH /character-sheets/:id/proficiencies/:section', () => {
    it('should add proficiency', async () => {
      const section = 'languages';

      const requestData = {
        name: 'Test Language',
        notes: 'Test Notes',
      };

      characterSheetRepository.save.mockImplementation(
        async (updatedCharacterSheet) => updatedCharacterSheet,
      );

      const res = await request(app.getHttpServer())
        .patch(
          `/character-sheets/${characterSheet.id}/proficiencies/${section}`,
        )
        .send(requestData)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(characterSheet);

      expect(characterSheetRepository.findById).toHaveBeenCalledWith(
        characterSheet.id,
      );

      expect(characterSheetRepository.save).toHaveBeenCalled();
    });
  });

  describe('DELETE /character-sheets/:id/proficiencies/:section/:index', () => {
    it('should remove proficiency', async () => {
      const section = 'languages';
      const index = 0;

      characterSheetRepository.save.mockImplementation(
        async (updatedCharacterSheet) => updatedCharacterSheet,
      );

      const res = await request(app.getHttpServer())
        .delete(
          `/character-sheets/${characterSheet.id}/proficiencies/${section}/${index}`,
        )
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(characterSheet);

      expect(characterSheetRepository.findById).toHaveBeenCalledWith(
        characterSheet.id,
      );

      expect(characterSheetRepository.save).toHaveBeenCalled();
    });

    it('should return 400 if index is invalid', async () => {
      const res = await request(app.getHttpServer())
        .delete(
          `/character-sheets/${characterSheet.id}/proficiencies/languages/not-a-number`,
        )
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'Validation failed (numeric string is expected)',
      );
    });
  });

  describe('PATCH /character-sheets/:id/defenses/:section', () => {
    it('should add defense', async () => {
      const section = DefenseType.IMMUNITY;

      const requestData = {
        key: DamageType.NECROTIC,
        category: DefenseCategory.DAMAGE,
      };

      characterSheetRepository.save.mockImplementation(
        async (updatedCharacterSheet) => updatedCharacterSheet,
      );

      const res = await request(app.getHttpServer())
        .patch(`/character-sheets/${characterSheet.id}/defenses/${section}`)
        .send(requestData)
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(characterSheet);

      expect(characterSheetRepository.findById).toHaveBeenCalledWith(
        characterSheet.id,
      );

      expect(characterSheetRepository.save).toHaveBeenCalled();
    });
  });

  describe('DELETE /character-sheets/:id/defenses/:section/:index', () => {
    it('should remove defense', async () => {
      const section = DefenseType.RESISTANCE;
      const index = 0;

      characterSheetRepository.save.mockImplementation(
        async (updatedCharacterSheet) => updatedCharacterSheet,
      );

      const res = await request(app.getHttpServer())
        .delete(
          `/character-sheets/${characterSheet.id}/defenses/${section}/${index}`,
        )
        .expect(HttpStatus.OK);

      expect(res.body).toEqual(characterSheet);

      expect(characterSheetRepository.findById).toHaveBeenCalledWith(
        characterSheet.id,
      );

      expect(characterSheetRepository.save).toHaveBeenCalled();
    });

    it('should return 400 if index is invalid', async () => {
      const res = await request(app.getHttpServer())
        .delete(
          `/character-sheets/${characterSheet.id}/defenses/${DefenseType.VULNERABILITY}/not-a-number`,
        )
        .expect(HttpStatus.BAD_REQUEST);

      expect(res.body.message).toContain(
        'Validation failed (numeric string is expected)',
      );
    });
  });

  afterAll(async () => {
    await app.close();
  });
});
