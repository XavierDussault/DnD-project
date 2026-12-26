import { CharacterBackgroundService } from 'src/character/application/character-background.service';
import { createCharacterFixture } from '../domain/character-fixture';
import { UpdateCharacteristicsRequest } from 'src/character/api/requests/update-characteristics-request';
import { UpdateNotesRequest } from 'src/character/api/requests/update-notes-request';
import { UpdateAppearanceRequest } from 'src/character/api/requests/update-appearance-request';

describe('CharacterBackgroundService', () => {
  let service: CharacterBackgroundService;

  beforeEach(() => {
    service = new CharacterBackgroundService();
  });

  describe('updateCharacteristics', () => {
    it('should merge and update characteristics', async () => {
      const character = createCharacterFixture({
        characteristics: { bonds: 'Old bond', ideals: 'Freedom' },
      });

      const request: UpdateCharacteristicsRequest = {
        bonds: 'New bond',
        flaws: 'Afraid of spiders',
      };

      await service.updateCharacteristics(character, request);

      expect(character.characteristics).toEqual({
        bonds: 'New bond',
        ideals: 'Freedom',
        flaws: 'Afraid of spiders',
      });
    });
  });

  describe('updateNotes', () => {
    it('should merge and update notes', async () => {
      const character = createCharacterFixture({
        notes: { allies: 'Old ally', organizations: 'Harpers' },
      });

      const request: UpdateNotesRequest = {
        allies: 'New ally',
        backstory: 'Tragic orphan',
      };

      await service.updateNotes(character, request);

      expect(character.notes).toEqual({
        allies: 'New ally',
        organizations: 'Harpers',
        backstory: 'Tragic orphan',
      });
    });
  });

  describe('updateAppearance', () => {
    it('should update the character appearance', () => {
      const character = createCharacterFixture({
        appearance: 'Old appearance',
      });
      const request: UpdateAppearanceRequest = {
        appearance: 'Silver hair and bright green eyes',
      };

      service.updateAppearance(character, request);

      expect(character.appearance).toEqual(
        'Silver hair and bright green eyes',
      );
    });
  });
});
