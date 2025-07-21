import { Inject, Injectable } from '@nestjs/common';
import { Character } from '../domain/character';
import { CharacterChoiceService } from './character-choices.service';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { findGlobalSpecies } from '~dtos/utils/speciesUtils';
@Injectable()
export class CharacterSpeciesService {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
  ) {}

  async changeSpecies(
    character: Character,
    speciesName: SpeciesName,
    edition: number,
  ) {
    const { referenceSpecies, parentSpecies } = findGlobalSpecies({
      name: speciesName,
      edition,
    });

    this.proficiencyService.updateSpeciesProficiencies(
      character,
      referenceSpecies,
      parentSpecies,
    );

    character.species = { name: speciesName, edition };

    this.choiceService.clearAllSectionChoices(character, 'species');
  }
}
