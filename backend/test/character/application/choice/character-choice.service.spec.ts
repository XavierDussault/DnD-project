import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { CharacterActionUsageService } from 'src/character/application/character-action-usage.service';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { CharacterChoiceService } from 'src/character/application/choice/character-choices.service';
import { ChoiceValidationService } from 'src/character/application/choice/choice-validation.service';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { Character } from 'src/character/domain/character';
import { UnhandledActionException } from 'src/errors/domain/unhandled-action-exception';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { ClassName } from '~dtos/enums/class-name';
import { EldritchInvocationName } from '~dtos/enums/eldritch-invocation/eldritch-invocation-name';
import { FightingStyleName } from '~dtos/enums/fighting-style-name';
import { CharacterClass } from '~dtos/types/character-class.type';
import { SubClassName } from '~dtos/enums/subclass-name';
import { findReferenceClass } from '~dtos/utils/classNameUtils';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

const STYLE_CHOICE_ID = 'fightingStyle.Paladin.Fighting Style.lv2.0.0';

function createBlessedWarriorFixture(): Character {
  return createCharacterFixture({
    choices: {
      classSelection: [
        {
          id: STYLE_CHOICE_ID,
          value: FightingStyleName.BLESSED_WARRIOR,
          level: 2,
        },
        {
          id: 'spell.Paladin.Fighting Style.lv2.1.0',
          value: SpellName.SACRED_FLAME,
          level: 2,
        },
        {
          id: 'spell.Paladin.Fighting Style.lv2.1.1',
          value: SpellName.GUIDANCE,
          level: 2,
        },
      ],
      background: [],
      species: [],
      abilityScores: [],
      equipment: [],
    },
    spells: [SpellName.SACRED_FLAME, SpellName.GUIDANCE, SpellName.BLESS].map(
      (name) => ({
        spell: findReferenceSpell(name),
        className: ClassName.PALADIN,
      }),
    ),
  });
}

describe('CharacterChoiceService', () => {
  const proficiencyService = {
    findProficiencyKey: jest.fn(),
    updateProficiencies: jest.fn(),
  } as unknown as jest.Mocked<CharacterProficiencyService>;

  const actionUsageService = {
    reconcileCharacterActionUsages: jest.fn(),
    reconcileResourceUsages: jest.fn(),
  } as unknown as jest.Mocked<CharacterActionUsageService>;

  const mockHandler = {
    supports: jest.fn(),
    handle: jest.fn(),
  };

  const validationService = {
    removeInvalidChoices: jest.fn(),
    removeOrphanedRitualSpells: jest.fn(),
  } as unknown as jest.Mocked<ChoiceValidationService>;

  const choiceService = new CharacterChoiceService(
    [mockHandler],
    proficiencyService,
    validationService,
    actionUsageService,
    new CharacterSpellService(),
  );

  describe('updateCharacterChoice', () => {
    it('should call handler and update choices if new', () => {
      const character: Character = createCharacterFixture();

      const request: UpdateChoiceRequest = {
        id: 'choice-1',
        value: 'SomeValue',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(mockHandler.handle).toHaveBeenCalled();
      expect(character.choices.classSelection).toHaveLength(1);
      expect(character.choices.classSelection[0].value).toBe('SomeValue');
    });

    it('should clean the ritual spells when Book of Ancient Secrets is replaced', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [
            {
              id: 'eldritchInvocation.1',
              value: EldritchInvocationName.BOOK_OF_ANCIENT_SECRETS,
              level: 2,
            },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      choiceService.updateCharacterChoice(character, {
        id: 'eldritchInvocation.1',
        value: EldritchInvocationName.DEVILS_SIGHT,
        section: 'classSelection',
        level: 2,
        type: 'eldritchInvocation',
      });

      expect(validationService.removeOrphanedRitualSpells).toHaveBeenCalledWith(
        character,
      );
    });

    it('should remove the granted cantrips when Blessed Warrior is replaced', () => {
      const character = createBlessedWarriorFixture();

      choiceService.updateCharacterChoice(character, {
        id: STYLE_CHOICE_ID,
        value: FightingStyleName.DEFENSE,
        section: 'classSelection',
        level: 2,
        type: 'fightingStyle',
      });

      expect(character.choices.classSelection).toEqual([
        { id: STYLE_CHOICE_ID, value: FightingStyleName.DEFENSE, level: 2 },
      ]);
      expect(character.spells.map(({ spell }) => spell.name)).toEqual([
        SpellName.BLESS,
      ]);
    });

    it('should update an existing choice if it exists (non-Humanoid)', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [
            { id: 'choice-1', value: 'OldValue', level: 1 },
            { id: 'choice-2', value: 'value2', level: 1 },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'choice-1',
        value: 'NewValue',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.classSelection).toHaveLength(2);
      expect(character.choices.classSelection).toEqual([
        { id: 'choice-1', value: 'NewValue', level: 1 },
        { id: 'choice-2', value: 'value2', level: 1 },
      ]);
    });

    it('should update an existing choice if it exists', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [{ id: 'choice-1', value: 'OldValue', level: 1 }],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'choice-1',
        value: 'NewValue',
        section: 'classSelection',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.classSelection).toHaveLength(1);
      expect(character.choices.classSelection[0].value).toBe('NewValue');
    });

    it('should filter out "Humanoid" related choices when oldValue is "Humanoid"', () => {
      const character: Character = createCharacterFixture({
        choices: {
          species: [
            { id: 'species.humanoid.subtype', value: 'SomeValue', level: 1 },
            { id: 'species.humanoid', value: 'Humanoid', level: 1 },
          ],
          classSelection: [],
          background: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'species.humanoid',
        value: 'Montrosity',
        section: 'species',
        level: 1,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.species).toHaveLength(1);
      expect(character.choices.species[0].id).toBe('species.humanoid');
      expect(character.choices.species[0].value).toBe('Montrosity');
    });

    it('should remove a choice when value is falsy (e.g. undefined)', () => {
      const character: Character = createCharacterFixture({
        choices: {
          background: [
            { id: 'bg1', value: 'Val', level: 0 },
            { id: 'bg2', value: 'Val2', level: 0 },
          ],
          classSelection: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      const request: UpdateChoiceRequest = {
        id: 'bg1',
        value: null,
        section: 'background',
        level: 0,
        type: 'test',
      };

      mockHandler.supports.mockReturnValue(true);

      choiceService.updateCharacterChoice(character, request);

      expect(character.choices.background).toHaveLength(1);
      expect(character.choices.background[0].id).toBe('bg2');
    });

    describe('updateCharacterChoice - error handling', () => {
      beforeEach(() => {
        mockHandler.supports.mockReturnValue(true);
      });

      it('should rethrow an error that has a status property unchanged', () => {
        const character: Character = createCharacterFixture();
        const request: UpdateChoiceRequest = {
          id: 'choice-1',
          value: 'SomeValue',
          section: 'classSelection',
          level: 1,
          type: 'test',
        };

        class HttpLikeError extends Error {
          status = 404;
        }
        const originalError = new HttpLikeError('Not found');
        mockHandler.handle.mockImplementation(() => {
          throw originalError;
        });

        expect(() =>
          choiceService.updateCharacterChoice(character, request),
        ).toThrow(originalError);

        expect(
          actionUsageService.reconcileCharacterActionUsages,
        ).not.toHaveBeenCalled();
      });

      it('should wrap an unexpected Error into UnhandledActionException, preserving it as the cause', () => {
        const character: Character = createCharacterFixture();
        const request: UpdateChoiceRequest = {
          id: 'choice-1',
          value: 'SomeValue',
          section: 'classSelection',
          level: 1,
          type: 'test',
        };

        const originalError = new Error('Something broke');
        mockHandler.handle.mockImplementation(() => {
          throw originalError;
        });

        let thrown: unknown;
        try {
          choiceService.updateCharacterChoice(character, request);
        } catch (e) {
          thrown = e;
        }

        expect(thrown).toBeInstanceOf(UnhandledActionException);
        expect((thrown as Error).cause).toBe(originalError);
        expect(
          actionUsageService.reconcileCharacterActionUsages,
        ).not.toHaveBeenCalled();
      });

      it('should wrap a non-Error value thrown during handling into UnhandledActionException without a cause', () => {
        const character: Character = createCharacterFixture();
        const request: UpdateChoiceRequest = {
          id: 'choice-1',
          value: 'SomeValue',
          section: 'classSelection',
          level: 1,
          type: 'test',
        };

        mockHandler.handle.mockImplementation(() => {
          throw 'plain string error';
        });

        let thrown: unknown;
        try {
          choiceService.updateCharacterChoice(character, request);
        } catch (e) {
          thrown = e;
        }

        expect(thrown).toBeInstanceOf(UnhandledActionException);
        expect((thrown as Error).cause).toBeUndefined();
      });
    });
  });

  describe('removeHigherLevelChoices', () => {
    it('should remove the fighting style cantrips below the feature level', () => {
      const character = createBlessedWarriorFixture();

      choiceService.removeHigherLevelChoices(
        character,
        findReferenceClass(ClassName.PALADIN, 2014),
        1,
      );

      expect(character.choices.classSelection).toEqual([]);
      expect(character.spells.filter(({ spell }) => spell.level === 0)).toEqual(
        [],
      );
    });

    it('should remove choices above level and update proficiencies', () => {
      const character: Character = createCharacterFixture({
        choices: {
          classSelection: [
            { id: 'proficiency.test', value: 'val1', level: 5 },
            { id: 'spell.Fireball', value: SpellName.FIREBALL, level: 5 },
            { id: 'simple', value: 'val2', level: 2 },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
        spells: [
          {
            spell: findReferenceSpell(SpellName.FIREBALL, 2014),
            className: ClassName.WIZARD,
          },
        ],
      });

      proficiencyService.findProficiencyKey.mockReturnValue('skills');
      proficiencyService.updateProficiencies.mockImplementation();

      choiceService.removeHigherLevelChoices(
        character,
        findReferenceClass(ClassName.WIZARD),
        3,
      );

      expect(proficiencyService.updateProficiencies).toHaveBeenCalledWith(
        character,
        'skills',
        'val1',
      );
      expect(character.choices.classSelection).toHaveLength(1);
      expect(character.spells).toHaveLength(0);
    });
  });
  describe('multiclass choices', () => {
    const FIGHTER_CHOICE = {
      id: 'skills.Fighter.Proficiencies.lv1.0.0',
      value: 'Athletics',
      level: 1,
    };
    const WIZARD_CHOICES = [
      {
        id: 'skills.Wizard.Proficiencies.lv1.0.0',
        value: 'Arcana',
        level: 1,
      },
      {
        id: 'subclass.Wizard.Arcane Tradition.lv2.0.0',
        value: SubClassName.SCHOOL_OF_EVOCATION,
        level: 2,
      },
    ];
    let character: Character;

    beforeEach(() => {
      character = createCharacterFixture({
        classes: [
          { name: ClassName.FIGHTER, level: 1, edition: 2014 },
          { name: ClassName.WIZARD, level: 5, edition: 2014 },
        ],
        choices: {
          classSelection: [FIGHTER_CHOICE, ...WIZARD_CHOICES],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
        spells: [
          {
            spell: findReferenceSpell(SpellName.FIREBALL, 2014),
            className: ClassName.WIZARD,
          },
        ],
      });
    });

    it('should keep the choices and spells of the other classes when a class loses levels', () => {
      choiceService.removeHigherLevelChoices(
        character,
        findReferenceClass(ClassName.FIGHTER),
        0,
      );

      expect(character.choices.classSelection).toEqual(WIZARD_CHOICES);
      expect(character.spells).toHaveLength(1);
    });

    it('should remove and return only the choices of the removed class', () => {
      const removedChoices = choiceService.removeClassChoices(
        character,
        ClassName.WIZARD,
      );

      expect(removedChoices).toEqual(WIZARD_CHOICES);
      expect(character.choices.classSelection).toEqual([FIGHTER_CHOICE]);
    });
  });
  describe('clearAllSectionChoices', () => {
    it('should remove all choices from section', () => {
      const character: Character = createCharacterFixture({
        choices: {
          background: [{ id: 'bg1', level: 0, value: 'val' }],
          classSelection: [{ id: 'cls', level: 0, value: 'X' }],
          species: [],
          abilityScores: [],
          equipment: [],
        },
        spells: [
          {
            spell: findReferenceSpell(SpellName.FIREBALL, 2014),
            className: ClassName.WIZARD,
          },
        ],
      });

      choiceService.clearAllSectionChoices(character, 'background');

      expect(character.choices.background).toEqual([]);
      expect(character.choices.classSelection).toHaveLength(1);
    });
  });
});
