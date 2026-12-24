import { Test } from '@nestjs/testing';
import { CharacterFeatService } from 'src/character/application/character-feat.service';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { Ability } from '~dtos/enums/ability';
import { FeatName } from '~dtos/enums/feat-name';

describe('CharacterFeatService', () => {
  let service: CharacterFeatService;
  const proficiencyService = {
    addProficiency: jest.fn(),
    clearFeatArmorProficiencies: jest.fn(),
  };
  const actionUsageService = {
    reconcileResourceUsages: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        CharacterFeatService,
        { provide: CharacterProficiencyService, useValue: proficiencyService },
        { provide: CharacterActionUsageService, useValue: actionUsageService },
      ],
    }).compile();

    service = moduleRef.get(CharacterFeatService);
    jest.clearAllMocks();
  });

  it('adds and removes an extra feat and reverses its ability bonus', () => {
    const character = createCharacterFixture();

    service.updateCharacterFeat(character, {
      action: 'add',
      featName: FeatName.ACTOR,
    });

    expect(character.additionalFeats).toContain(FeatName.ACTOR);
    expect(character.abilityScores[Ability.CHARISMA].bonus).toBe(1);
    expect(actionUsageService.reconcileResourceUsages).toHaveBeenCalledWith(
      character,
    );

    service.updateCharacterFeat(character, {
      action: 'remove',
      featName: FeatName.ACTOR,
    });

    expect(character.additionalFeats).not.toContain(FeatName.ACTOR);
    expect(character.abilityScores[Ability.CHARISMA].bonus).toBe(0);
    expect(
      proficiencyService.clearFeatArmorProficiencies,
    ).toHaveBeenCalledWith(character, undefined, []);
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
    expect(character.abilityScores[Ability.CHARISMA].bonus).toBe(0);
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
});
