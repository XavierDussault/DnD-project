import { SpeciesName } from '~dtos/enums/species/species-name';
import { findGlobalSpecies } from '~dtos/utils/speciesUtils';
import { createCharacterFixture } from '../domain/character-fixture';
import { CharacterSpeciesService } from 'src/character/application/character-species.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { CharacterChoiceService } from 'src/character/application/character-choices.service';
import { Test } from '@nestjs/testing';

jest.mock('~dtos/utils/speciesUtils', () => ({
  findGlobalSpecies: jest.fn(),
}));

describe('CharacterSpeciesService', () => {
  let speciesService: CharacterSpeciesService;
  const proficiencyService = { updateSpeciesProficiencies: jest.fn() };
  const choiceService = { clearAllSectionChoices: jest.fn() };

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [
        CharacterSpeciesService,
        {
          provide: CharacterChoiceService,
          useValue: choiceService,
        },
        { provide: CharacterProficiencyService, useValue: proficiencyService },
        { provide: CharacterChoiceService, useValue: choiceService },
      ],
    });

    const module = await moduleSetup.compile();

    speciesService = module.get<CharacterSpeciesService>(
      CharacterSpeciesService,
    );
  });

  describe('changeSpecies', () => {
    it('should update species, proficiencies, and clear species choices', async () => {
      const character = createCharacterFixture();

      const speciesName = SpeciesName.ELF;
      const edition = 2014;

      const referenceSpecies = { name: speciesName };
      const parentSpecies = { name: 'Fey Ancestry' };

      (findGlobalSpecies as jest.Mock).mockReturnValue({
        referenceSpecies,
        parentSpecies,
      });

      await speciesService.changeSpecies(character, speciesName, edition);

      expect(findGlobalSpecies).toHaveBeenCalledWith({
        name: speciesName,
        edition,
      });

      expect(
        proficiencyService.updateSpeciesProficiencies,
      ).toHaveBeenCalledWith(character, referenceSpecies, parentSpecies);

      expect(character.species).toEqual({
        name: speciesName,
        edition,
      });

      expect(choiceService.clearAllSectionChoices).toHaveBeenCalledWith(
        character,
        'species',
      );
    });
  });
});
