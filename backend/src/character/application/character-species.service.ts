import { Inject, Injectable } from '@nestjs/common';
import { SightType } from '~dtos/enums/sight-type';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { Specie, SpecieCore } from '~dtos/types/species.type';
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import { Character } from '../domain/character';
import { CharacterActionUsageService } from './character-action-usage.service';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { CharacterChoiceService } from './choice/character-choices.service';
@Injectable()
export class CharacterSpeciesService {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
    @Inject(CharacterActionUsageService)
    private readonly actionUsageService: CharacterActionUsageService,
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
    this.actionUsageService.reconcileResourceUsages(character);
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

    for (const sightType of Object.values(SightType)) {
      character.sight[sightType] = Math.max(
        0,
        ...newSpeciesFeatures.map((feat) => feat.sight?.[sightType] ?? 0),
      );
    }

    character.size = parentSpecies.size;

    character.conditionAdvantage = newSpeciesFeatures.flatMap(
      (feat) => feat.conditionAdvantage?.map((adv) => adv.name) ?? [],
    );
    character.damageResistance = newSpeciesFeatures.flatMap(
      (feat) => feat.damageResistance?.map((dr) => dr.type) ?? [],
    );

    const { parentSpecies: oldParent, referenceSpecies: oldReference } =
      findGlobalSpecies(character.species);

    const oldSpeciesFeatures = mergeSpeciesFeatures(
      oldParent,
      oldReference?.name,
    );

    oldSpeciesFeatures
      .flatMap((feat) => feat.abilityIncrease ?? [])
      .forEach((inc) => {
        inc.abilities.forEach((ability) => {
          character.abilityScores[ability].bonus -= inc.score;
        });
      });

    newSpeciesFeatures
      .flatMap((feat) => feat.abilityIncrease ?? [])
      .forEach((inc) => {
        inc.abilities.forEach((ability) => {
          character.abilityScores[ability].bonus += inc.score;
        });
      });
  }
}
