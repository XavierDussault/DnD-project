import { Test } from '@nestjs/testing';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { FeatChoiceHandler } from 'src/character/application/choice/choice-handlers/feats-choice.handler';
import { AbilityScores } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { THIEVES_TOOLS } from '~dtos/constants/equipment/tool';
import { Ability } from '~dtos/enums/ability';
import { ArmorType } from '~dtos/enums/armor-type';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { FeatName } from '~dtos/enums/feat-name';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { getReferenceFeat } from '~dtos/utils/speciesUtils';

describe('FeatChoiceHandler', () => {
  let handler: FeatChoiceHandler;
  const proficiencyService = {
    updateProficiencies: jest.fn(),
    addProficiency: jest.fn(),
    clearFeatProficiencies: jest.fn(),
    clearFeatArmorProficiencies: jest.fn(),
  };

  const actionUsageService = {
    reconcileResourceUsages: jest.fn(),
  };

  let defaultAbilityScores: AbilityScores;
  beforeEach(async () => {
    defaultAbilityScores = {
      [Ability.CONSTITUTION]: { baseScore: 10, bonus: 1 },
      [Ability.CHARISMA]: { baseScore: 10, bonus: 1 },
      [Ability.DEXTERITY]: { baseScore: 10, bonus: 1 },
      [Ability.INTELLIGENCE]: { baseScore: 10, bonus: 1 },
      [Ability.STRENGTH]: { baseScore: 10, bonus: 1 },
      [Ability.WISDOM]: { baseScore: 10, bonus: 1 },
    };
    const moduleRef = await Test.createTestingModule({
      providers: [
        FeatChoiceHandler,
        { provide: CharacterProficiencyService, useValue: proficiencyService },
        { provide: CharacterActionUsageService, useValue: actionUsageService },
      ],
    }).compile();

    handler = moduleRef.get(FeatChoiceHandler);
    jest.clearAllMocks();
  });

  describe('supports', () => {
    it('returns true for main feat choices (id contains "feats.")', () => {
      const request: UpdateChoiceRequest = {
        id: 'character.feats.0',
        value: 'SomeFeat',
        type: 'feat',
        section: 'classSelection',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('returns false for non-feat and non-subchoice ids', () => {
      const request: UpdateChoiceRequest = {
        id: 'class.0',
        value: 'Wizard',
        type: 'class',
        section: 'classSelection',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('returns true for ASI subchoices when last two numbers have one > 1', () => {
      const request: UpdateChoiceRequest = {
        id: `${ClassFeatureName.ABILITY_SCORE_IMPROVEMENT}.0.2`,
        value: 'Anything',
        type: 'other',
        section: 'classSelection',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('returns false for ASI subchoices when last two numbers are <= 1', () => {
      const request: UpdateChoiceRequest = {
        id: `${ClassFeatureName.ABILITY_SCORE_IMPROVEMENT}.0.1`,
        value: 'Anything',
        type: 'other',
        section: 'classSelection',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('returns true for Species feat subchoices when last two numbers have one > 0', () => {
      const request: UpdateChoiceRequest = {
        id: `${SpeciesFeatureName.FEAT}.0.1`,
        value: 'Anything',
        type: 'other',
        section: 'speciesSelection',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('returns true for additional feat option choices in the first slot', () => {
      const request: UpdateChoiceRequest = {
        id: 'Skilled.characterFeat.0.0',
        value: 'Acrobatics',
        type: 'Skilled',
        section: 'species',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('returns false for Species feat subchoices when last two numbers are 0', () => {
      const request: UpdateChoiceRequest = {
        id: `${SpeciesFeatureName.FEAT}.0.0`,
        value: 'Anything',
        type: 'other',
        section: 'speciesSelection',
      };

      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    it('updates saving throw proficiency for RESILIENT', () => {
      const character = createCharacterFixture({
        abilityScores: { ...defaultAbilityScores },
        proficiencies: {
          savingThrows: [Ability.CONSTITUTION],
          armor: [],
          languages: [],
          skills: [],
          tools: [],
          weapons: [],
        },
      });

      handler.handle(
        character,
        'classSelection',
        {
          id: 'Resilient.test.Feat.1.0',
          value: Ability.DEXTERITY,
          level: 0,
        },
        {
          id: 'Resilient.test.Feat.1.0',
          value: Ability.CONSTITUTION,
          level: 0,
        },
      );

      expect(character.abilityScores[Ability.CONSTITUTION].bonus).toBe(0);
      expect(character.abilityScores[Ability.DEXTERITY].bonus).toBe(2);
      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'savingThrows',
        Ability.CONSTITUTION,
      );
      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'savingThrows',
        Ability.DEXTERITY,
      );
    });

    it('adds skill proficiency for SKILLED feat', () => {
      const character = createCharacterFixture();
      handler.handle(character, 'classSelection', {
        id: 'Skilled.test.Feat.1.0',
        value: 'Stealth',
        level: 0,
      });
      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'skills',
        'Stealth',
      );
    });

    it('adds proficiency for the first additional SKILLED choice', () => {
      const character = createCharacterFixture();
      handler.handle(character, 'species', {
        id: 'Skilled.characterFeat.0.0',
        value: 'Acrobatics',
        level: 0,
      });

      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'skills',
        'Acrobatics',
      );
    });

    it('removes proficiency for the first additional SKILLED choice', () => {
      const character = createCharacterFixture();
      handler.handle(
        character,
        'species',
        {
          id: 'Skilled.characterFeat.0.0',
          value: '',
          level: 0,
        },
        {
          id: 'Skilled.characterFeat.0.0',
          value: 'Acrobatics',
          level: 0,
        },
      );

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'skills',
        'Acrobatics',
      );
    });

    it('adds tool proficiency for SKILLED feat', () => {
      const character = createCharacterFixture();
      handler.handle(character, 'classSelection', {
        id: 'Skilled.test.Feat.1.0',
        value: THIEVES_TOOLS.name,
        level: 0,
      });
      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'tools',
        THIEVES_TOOLS.name,
      );
    });

    it('updates skill/tool proficiencies on SKILLED update', () => {
      const character = createCharacterFixture();
      handler.handle(
        character,
        'classSelection',
        {
          id: 'Skilled.test.Feat.1.0',
          value: 'Sleight of Hand',
          level: 0,
        },
        {
          id: 'Skilled.test.Feat.1.0',
          value: 'Stealth',
          level: 0,
        },
      );

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'skills',
        'Stealth',
      );
      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'tools',
        'Stealth',
      );
    });

    it('removes subchoices matching the previous feat value', () => {
      const character = createCharacterFixture({
        choices: {
          classSelection: [
            { id: 'feats.test.Feat.0.0', value: 'Resilient', level: 0 },
            {
              id: 'Resilient.test.Feat.1.0',
              value: Ability.CONSTITUTION,
              level: 0,
            },
            {
              id: 'Resilient.test.Feat.2.0',
              value: Ability.CONSTITUTION,
              level: 0,
            },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const existingChoice = {
        id: 'feats.test.Feat.0.0',
        value: 'Resilient',
        level: 0,
      };

      const newChoice = {
        id: 'feats.test.Feat.0.0',
        value: 'Skilled',
        level: 0,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      const remainingChoices = character.choices.classSelection.map(
        (c) => c.id,
      );
      expect(remainingChoices).toContain('feats.test.Feat.0.0');
      expect(remainingChoices).not.toContain('Resilient.test.Feat');
      expect(remainingChoices).not.toContain(
        'Resilient.test.Feat.savingThrows.0',
      );
      expect(remainingChoices).not.toContain(
        'Resilient.test.Feat.abilityScores.0',
      );
    });

    it('removes subchoices for old RESILIENT when new choice is not feats', () => {
      const character = createCharacterFixture({
        choices: {
          classSelection: [
            {
              id: `Resilient.${ClassFeatureName.ABILITY_SCORE_IMPROVEMENT}.2.0`,
              value: Ability.CONSTITUTION,
              level: 0,
            },
            { id: 'SomeOtherChoice.1.0', value: 'foo', level: 0 },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const existingChoice = {
        id: `Resilient.${ClassFeatureName.ABILITY_SCORE_IMPROVEMENT}.2.0`,
        value: Ability.CONSTITUTION,
        level: 0,
      };
      const newChoice = {
        id: `Resilient.${ClassFeatureName.ABILITY_SCORE_IMPROVEMENT}.2.0`,
        value: Ability.DEXTERITY,
        level: 0,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'savingThrows',
        Ability.CONSTITUTION,
      );
      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'savingThrows',
        Ability.DEXTERITY,
      );
    });
    it('adds armor and ability score bonuses when adding a new main feat', () => {
      const character = createCharacterFixture({});

      handler.handle(character, 'classSelection', {
        id: 'feats.test.Feat.0.0',
        value: FeatName.HEAVILY_ARMORED,
        level: 0,
      });

      expect(proficiencyService.clearFeatProficiencies).toHaveBeenCalled();
      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'armor',
        ArmorType.HEAVY,
      );
      expect(character.abilityScores[Ability.STRENGTH].bonus).toBe(1);
    });

    it('removes old armor proficiencies and ability bonuses when changing main feat', () => {
      const character = createCharacterFixture({
        abilityScores: { ...defaultAbilityScores },
      });

      const oldFeat = getReferenceFeat(FeatName.LIGHTLY_ARMORED);

      handler.handle(
        character,
        'classSelection',
        {
          id: 'feats.test.Feat.0.0',
          value: FeatName.HEAVILY_ARMORED,
          level: 0,
        },
        {
          id: 'feats.test.Feat.0.0',
          value: FeatName.LIGHTLY_ARMORED,
          level: 0,
        },
      );

      expect(
        proficiencyService.clearFeatArmorProficiencies,
      ).toHaveBeenCalledWith(character, 'classSelection', oldFeat.armor);
      expect(character.abilityScores[Ability.DEXTERITY]).toBe(
        defaultAbilityScores[Ability.DEXTERITY],
      );
      expect(proficiencyService.addProficiency).toHaveBeenCalledWith(
        character,
        'armor',
        ArmorType.HEAVY,
      );
    });
  });
});
