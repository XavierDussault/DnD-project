import { Test } from '@nestjs/testing';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { FeatName } from '~dtos/enums/feat-name';
import { Ability } from '~dtos/enums/ability';
import { FeatChoiceHandler } from 'src/character/application/choice/choice-handlers/feats-choice.handler';
import { THIEVES_TOOLS } from '~dtos/enums/tools/tool';
import { FEATS } from '~dtos/constants/feats';
import { AbilityScores } from 'src/character/domain/character';
import { ArmorType } from '~dtos/enums/armor-type';

describe('FeatChoiceHandler', () => {
  let handler: FeatChoiceHandler;
  const proficiencyService = {
    updateProficiencies: jest.fn(),
    addProficiency: jest.fn(),
    clearFeatProficiencies: jest.fn(),
    clearFeatArmorProficiencies: jest.fn(),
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
      ],
    }).compile();

    handler = moduleRef.get(FeatChoiceHandler);
    jest.clearAllMocks();
  });

  describe('supports', () => {
    it('returns true for feat choices', () => {
      const request: UpdateChoiceRequest = {
        id: 'Spell Sniper (Bard).0.0',
        value: FeatName.SPELL_SNIPER_BARD,
        type: FeatName.SPELL_SNIPER_BARD,
        section: 'classSelection',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('returns false for non-feat choices', () => {
      const request: UpdateChoiceRequest = {
        id: 'class.0',
        value: 'Wizard',
        type: 'class',
        section: 'classSelection',
      };
      expect(handler.supports(request)).toBe(false);
    });
    it('returns true when last two numbers in id have a value > 0', () => {
      const request: UpdateChoiceRequest = {
        id: 'SomeChoice.1.2', // lastTwo = [1,2]
        value: 'Anything',
        type: 'other',
        section: 'classSelection',
      };
      expect(handler.supports(request)).toBe(true);
    });

    it('returns true for feat subchoice type even without feats. in id', () => {
      const request: UpdateChoiceRequest = {
        id: 'Resilient.test.0.0',
        value: Ability.CONSTITUTION,
        type: FeatName.RESILIENT,
        section: 'classSelection',
      };
      expect(handler.supports(request)).toBe(true);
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
            { id: 'Resilient.test.0.0', value: Ability.CONSTITUTION, level: 0 },
            { id: 'SomeOtherChoice.1.0', value: 'foo', level: 0 },
          ],
          background: [],
          species: [],
          abilityScores: [],
        },
      });

      const existingChoice = {
        id: 'Resilient.test.0.0',
        value: Ability.CONSTITUTION,
        level: 0,
      };
      const newChoice = {
        id: 'Resilient.test.0.0',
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

      const oldFeat = FEATS.find(
        (feat) => feat.name === FeatName.LIGHTLY_ARMORED,
      );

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
