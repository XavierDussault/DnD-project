import { Inject, Injectable } from '@nestjs/common';
import { AbilityScores, Character } from '../domain/character';
import { CharacterChoiceService } from './character-choices.service';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { SpeciesName } from '~dtos/enums/species/species-name';
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import { Specie, SpecieCore } from '~dtos/constants/species/species';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { FeatName } from '~dtos/enums/feat-name';
import { ChoiceValidationService } from './choice-validation.service';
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

    this.updateSpeciesAttribute(character, referenceSpecies, parentSpecies);

    character.species = { name: speciesName, edition };

    this.choiceService.clearAllSectionChoices(character, 'species');
    this.choiceService.removeInvalidChoices(character);
  }

  private updateSpeciesAttribute(
    character: Character,
    referenceSpecies: SpecieCore,
    parentSpecies: Specie,
  ) {
    const newSpeciesFeatures = mergeSpeciesFeatures(
      parentSpecies,
      referenceSpecies.name,
    );

    character.speed = parentSpecies.speed;

    const maxDarkvision = Math.max(
      0,
      ...newSpeciesFeatures.map((feat) => feat.darkvision ?? 0),
    );
    character.darkvision = maxDarkvision;

    character.size = parentSpecies.size;

    character.conditionAdvantage = newSpeciesFeatures.flatMap(
      (feat) => feat.conditionAdvantage ?? [],
    );
    character.damageResistance = newSpeciesFeatures.flatMap(
      (feat) => feat.damageResistance ?? [],
    );

    const abilityScores: AbilityScores = {
      Strength: 10,
      Dexterity: 10,
      Constitution: 10,
      Intelligence: 10,
      Wisdom: 10,
      Charisma: 10,
    };

    newSpeciesFeatures
      .flatMap((feat) => feat.abilityIncrease ?? [])
      .forEach((inc) => {
        inc.abilities.forEach((ability) => {
          abilityScores[ability] = abilityScores[ability] + inc.score;
        });
      });

    character.abilityScores = abilityScores;
  }
}
