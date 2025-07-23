import { SpeciesName } from '~dtos/enums/species/species-name';
import {
  findGlobalSpecies,
  mergeSpeciesFeatures,
} from '~dtos/utils/speciesUtils';
import { createCharacterFixture } from '../domain/character-fixture';
import { CharacterSpeciesService } from 'src/character/application/character-species.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { CharacterChoiceService } from 'src/character/application/character-choices.service';
import { Test } from '@nestjs/testing';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { Ability } from '~dtos/enums/ability';
import {
  createSpeciesCoreFixture,
  createSpeciesFeatureFixture,
  createSpeciesFixture,
} from '../domain/species-fixture';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { Size } from '~dtos/enums/size';
import { Specie, SpecieCore } from '~dtos/constants/species/species';

describe('CharacterSpeciesService', () => {
  let speciesService: CharacterSpeciesService;
  const proficiencyService = { updateSpeciesProficiencies: jest.fn() };
  const choiceService = { clearAllSectionChoices: jest.fn() };

  let referenceSpecies: SpecieCore;
  let parentSpecies: Specie;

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

    referenceSpecies = createSpeciesCoreFixture();
    parentSpecies = createSpeciesFixture();
  });

  describe('changeSpecies', () => {
    beforeEach(() => {
      jest.resetAllMocks();
    });

    it('should update species, proficiencies, and clear species choices', async () => {
      const character = createCharacterFixture();

      await speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(
        proficiencyService.updateSpeciesProficiencies,
      ).toHaveBeenCalledTimes(1);

      expect(character.species).toEqual({
        name: referenceSpecies.name,
        edition: referenceSpecies.edition,
      });

      expect(choiceService.clearAllSectionChoices).toHaveBeenCalledWith(
        character,
        'species',
      );
    });
    it('should assign parent species speed', () => {
      const character = createCharacterFixture();

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.speed).toEqual(30);
    });

    it('should assign fleet of foot speed when having feature', () => {
      const character = createCharacterFixture();
      referenceSpecies.name = SpeciesName.WOOD_ELF;

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.speed).toEqual(35);
    });

    it('should assign greatest dakvision value', () => {
      const character = createCharacterFixture();

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.darkvision).toEqual(120);
    });

    it('should assign species size', () => {
      const character = createCharacterFixture();

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.size).toEqual(Size.MEDIUM);
    });

    it('should assign species condition advantage and resistances', () => {
      const character = createCharacterFixture();

      referenceSpecies.name = SpeciesName.MOUNTAIN_DWARF;

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.conditionAdvantage).toEqual([Condition.POISONED]);
      expect(character.damageResistance).toEqual([DamageType.POISON]);
    });

    it('should reassign abilityScores with total modifiers', () => {
      const character = createCharacterFixture();

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.abilityScores).toEqual({
        [Ability.STRENGTH]: 10,
        [Ability.DEXTERITY]: 12,
        [Ability.CONSTITUTION]: 10,
        [Ability.INTELLIGENCE]: 10,
        [Ability.WISDOM]: 10,
        [Ability.CHARISMA]: 11,
      });
    });
  });
});
