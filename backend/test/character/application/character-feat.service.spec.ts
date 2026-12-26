import { Test } from '@nestjs/testing';
import { CharacterFeatService } from 'src/character/application/character-feat.service';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { Character } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { Ability } from '~dtos/enums/ability';
import { FeatName } from '~dtos/enums/feat-name';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { CharacterStatsService } from 'src/character/application/character-stats.service';
import { getAbilityBonuses } from '~dtos/utils/abilityBonusUtils';

describe('CharacterFeatService', () => {
  let service: CharacterFeatService;
  const proficiencyService = {
    addProficiency: jest.fn(),
    clearFeatArmorProficiencies: jest.fn(),
  };
  const actionUsageService = {
    reconcileResourceUsages: jest.fn(),
  };
  const choiceService = {
    updateCharacterChoice: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        CharacterFeatService,
        { provide: CharacterProficiencyService, useValue: proficiencyService },
        { provide: CharacterActionUsageService, useValue: actionUsageService },
        { provide: CharacterChoiceService, useValue: choiceService },
        CharacterStatsService,
      ],
    }).compile();

    service = moduleRef.get(CharacterFeatService);
    jest.clearAllMocks();
    choiceService.updateCharacterChoice.mockImplementation(
      (character: Character, request: UpdateChoiceRequest) => {
        character.choices[request.section] = character.choices[
          request.section
        ].filter((choice) => choice.id !== request.id);
      },
    );
  });

  it('adds and removes an extra feat and reverses its ability bonus', () => {
    const character = createCharacterFixture();

    service.updateCharacterFeat(character, {
      action: 'add',
      featName: FeatName.ACTOR,
    });

    expect(character.additionalFeats).toContain(FeatName.ACTOR);
    expect(getAbilityBonuses(character)[Ability.CHARISMA]).toBe(1);
    expect(actionUsageService.reconcileResourceUsages).toHaveBeenCalledWith(
      character,
    );

    service.updateCharacterFeat(character, {
      action: 'remove',
      featName: FeatName.ACTOR,
    });

    expect(character.additionalFeats).not.toContain(FeatName.ACTOR);
    expect(getAbilityBonuses(character)[Ability.CHARISMA]).toBe(0);
    expect(proficiencyService.clearFeatArmorProficiencies).toHaveBeenCalledWith(
      character,
      undefined,
      [],
    );
  });

  it('rejects an extra feat when its prerequisites are not met', () => {
    const character = createCharacterFixture();

    expect(() =>
      service.updateCharacterFeat(character, {
        action: 'add',
        featName: FeatName.ELEMENTAL_ADEPT,
      }),
    ).toThrow('Feat prerequisites are not met');
    expect(character.additionalFeats).toEqual([]);
    expect(actionUsageService.reconcileResourceUsages).not.toHaveBeenCalled();
  });

  it('rejects adding a feat that the character already owns', () => {
    const character = createCharacterFixture({
      additionalFeats: [FeatName.ACTOR],
    });

    expect(() =>
      service.updateCharacterFeat(character, {
        action: 'add',
        featName: FeatName.ACTOR,
      }),
    ).toThrow('Feat is already owned');
    expect(getAbilityBonuses(character)[Ability.CHARISMA]).toBe(1);
  });

  it('does not allow a creation feat to be removed', () => {
    const character = createCharacterFixture({
      choices: {
        background: [],
        classSelection: [
          { id: 'character.feats.0', value: FeatName.ACTOR, level: 1 },
        ],
        species: [],
        abilityScores: [],
        equipment: [],
      },
    });

    expect(() =>
      service.updateCharacterFeat(character, {
        action: 'remove',
        featName: FeatName.ACTOR,
      }),
    ).toThrow('Only manually added feats can be removed');
    expect(character.choices.classSelection).toHaveLength(1);
    expect(character.additionalFeats).toEqual([]);
  });

  it('clears selected options when removing an additional feat', () => {
    const retainedChoice = {
      id: 'other-choice',
      value: 'retained',
      level: 1,
    };
    const character = createCharacterFixture({
      additionalFeats: [FeatName.SKILLED],
      choices: {
        background: [],
        classSelection: [],
        species: [
          {
            id: 'Skilled.characterFeat.0.0',
            value: 'Acrobatics',
            level: 1,
          },
          retainedChoice,
        ],
        abilityScores: [],
        equipment: [],
      },
    });

    service.updateCharacterFeat(character, {
      action: 'remove',
      featName: FeatName.SKILLED,
    });

    expect(choiceService.updateCharacterChoice).toHaveBeenCalledWith(
      character,
      expect.objectContaining({
        id: 'Skilled.characterFeat.0.0',
        section: 'species',
        value: '',
      }),
    );
    expect(character.choices.species).toEqual([retainedChoice]);
  });

  it('clears stale options before adding an additional feat', () => {
    const character = createCharacterFixture({
      choices: {
        background: [],
        classSelection: [],
        species: [
          {
            id: 'Skilled.characterFeat.0.0',
            value: 'Acrobatics',
            level: 1,
          },
        ],
        abilityScores: [],
        equipment: [],
      },
    });

    service.updateCharacterFeat(character, {
      action: 'add',
      featName: FeatName.SKILLED,
    });

    expect(choiceService.updateCharacterChoice).toHaveBeenCalledWith(
      character,
      expect.objectContaining({
        id: 'Skilled.characterFeat.0.0',
        section: 'species',
        value: '',
      }),
    );
    expect(character.choices.species).toEqual([]);
    expect(character.additionalFeats).toContain(FeatName.SKILLED);
  });
});
