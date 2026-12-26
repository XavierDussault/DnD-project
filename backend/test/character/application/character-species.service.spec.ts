import { Test } from '@nestjs/testing';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { CharacterSpeciesService } from 'src/character/application/character-species.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { SightType } from '~dtos/enums/sight-type';
import { Size } from '~dtos/enums/size';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { SpecieCore } from '~dtos/types/species.type';
import { createCharacterFixture } from '../domain/character-fixture';
import { createSpeciesCoreFixture } from '../domain/species-fixture';
import { getAbilityBonuses } from '~dtos/utils/abilityBonusUtils';

describe('CharacterSpeciesService', () => {
  let speciesService: CharacterSpeciesService;
  const proficiencyService = { updateSpeciesProficiencies: jest.fn() };
  const choiceService = {
    clearAllSectionChoices: jest.fn(),
    removeInvalidChoices: jest.fn(),
  };
  const actionUsageService = { reconcileResourceUsages: jest.fn() };

  let referenceSpecies: SpecieCore;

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
        { provide: CharacterActionUsageService, useValue: actionUsageService },
      ],
    });

    const module = await moduleSetup.compile();

    speciesService = module.get<CharacterSpeciesService>(
      CharacterSpeciesService,
    );

    referenceSpecies = createSpeciesCoreFixture();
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

      expect(character.speed).toEqual({
        Burrowing: 0,
        Climbing: 0,
        Flying: 0,
        Swimming: 0,
        Walking: 30,
      });
    });

    it('should assign greatest dakvision value', () => {
      const character = createCharacterFixture();

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(character.sight[SightType.DARKVISION]).toEqual(120);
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
      const character = createCharacterFixture({ species: undefined });

      speciesService.changeSpecies(
        character,
        referenceSpecies.name,
        referenceSpecies.edition,
      );

      expect(getAbilityBonuses(character)).toEqual({
        [Ability.STRENGTH]: 0,
        [Ability.DEXTERITY]: 2,
        [Ability.CONSTITUTION]: 0,
        [Ability.INTELLIGENCE]: 0,
        [Ability.WISDOM]: 0,
        [Ability.CHARISMA]: 1,
      });
    });
  });
});
