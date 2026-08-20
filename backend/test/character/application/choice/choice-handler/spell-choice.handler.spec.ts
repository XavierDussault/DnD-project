import { Test } from '@nestjs/testing';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { SpellChoiceHandler } from 'src/character/application/choice/choice-handlers/spell-choice.handler';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { Character } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { ClassName } from '~dtos/enums/class-name';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { SubClassName } from '~dtos/enums/subclass-name';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

describe('SpellChoiceHandler', () => {
  let handler: SpellChoiceHandler;
  const spellService = {
    addSpell: jest.fn(),
    removeSpell: jest.fn(),
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        SpellChoiceHandler,
        {
          provide: CharacterSpellService,
          useValue: spellService,
        },
      ],
    }).compile();

    handler = moduleRef.get(SpellChoiceHandler);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('supports', () => {
    it('should return true for base spell choice (no bonus/subchoice)', () => {
      const request: UpdateChoiceRequest = {
        id: 'spell.some-source.0.0',
        value: 'Magic Missile',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('should return false if id does not contain "spell."', () => {
      const request: UpdateChoiceRequest = {
        id: 'feats.some-feat.0.0',
        value: 'SomeFeat',
        section: 'classSelection',
        type: 'feat',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('should return false for BONUS_CANTRIP', () => {
      const request: UpdateChoiceRequest = {
        id: `spell.${SubClassFeatureName.BONUS_CANTRIP}.0.0`,
        value: 'Light',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('should return false for ADDITIONAL_MAGICAL_SECRETS', () => {
      const request: UpdateChoiceRequest = {
        id: `spell.${SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS}.0.0`,
        value: 'Silence',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(false);
    });
  });

  describe('handle', () => {
    let character: Character;

    beforeEach(() => {
      character = createCharacterFixture({
        spells: [],
        spellbook: [
          {
            spell: findReferenceSpell(SpellName.FIRE_BOLT),
            className: ClassName.WIZARD,
          },
        ],
      });
    });

    it('should remove existing spell from spells and spellbook, then add new spell', () => {
      const existingChoice = {
        id: 'spell.Wizard.0.0',
        value: 'Fire Bolt',
        level: 1,
      };

      const newChoice = {
        id: 'spell.Wizard.0.0',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(spellService.removeSpell).toHaveBeenCalledWith(
        expect.any(Array),
        expect.stringMatching('Fire Bolt'),
        ClassName.WIZARD,
      );

      expect(spellService.addSpell).toHaveBeenCalledWith(
        character.spells,
        'Magic Missile',
        ClassName.WIZARD,
      );
    });

    it('should remove from spells only if not found in spellbook', () => {
      character.spellbook = [];

      const existingChoice = {
        id: 'spell.Wizard.0.0',
        value: 'Fire Bolt',
        level: 1,
      };

      const newChoice = {
        id: 'spell.Wizard.0.0',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(spellService.removeSpell).toHaveBeenCalledWith(
        [],
        'Fire Bolt',
        ClassName.WIZARD,
      );

      expect(spellService.removeSpell).toHaveBeenCalledTimes(1);
    });

    it('should add spell if no existing choice', () => {
      const newChoice = {
        id: 'spell.Wizard.0.0',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(spellService.addSpell).toHaveBeenCalledWith(
        [],
        'Magic Missile',
        ClassName.WIZARD,
      );
    });

    it('should do nothing if newChoice.value is null', () => {
      const newChoice = {
        id: 'spell.source.0.0',
        value: null,
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(spellService.addSpell).not.toHaveBeenCalled();
      expect(spellService.removeSpell).not.toHaveBeenCalled();
    });
    describe('class name resolution', () => {
      let handler: SpellChoiceHandler;
      let character: Character;
      const spellService = {
        addSpell: jest.fn(),
        removeSpell: jest.fn(),
      };

      beforeEach(async () => {
        const moduleRef = await Test.createTestingModule({
          providers: [
            SpellChoiceHandler,
            { provide: CharacterSpellService, useValue: spellService },
          ],
        }).compile();

        handler = moduleRef.get(SpellChoiceHandler);

        character = createCharacterFixture({
          spells: [],
          spellbook: [],
          choices: {
            classSelection: [
              {
                id: 'subclass',
                value: SubClassName.SCHOOL_OF_ABJURATION,
                level: 2,
              },
            ],
            background: [],
            species: [],
            abilityScores: [],
            equipment: [],
          },
        });
      });

      afterEach(() => {
        jest.clearAllMocks();
      });

      it('should resolve the class name directly from the choice id when it contains a class name segment', () => {
        const newChoice = {
          id: 'spell.Wizard.0.0',
          value: 'Magic Missile',
          level: 1,
        };

        (character.classes = [
          {
            name: ClassName.WIZARD,
            level: 3,
            edition: 2014,
          },
        ]),
          handler.handle(character, 'classSelection', newChoice);

        expect(spellService.addSpell).toHaveBeenCalledWith(
          [],
          'Magic Missile',
          ClassName.WIZARD,
        );
      });

      it('should resolve the class name from a feature owned by one of the character classes', () => {
        const newChoice = {
          id: 'spell.Arcane Recovery.0.0',
          value: 'Magic Missile',
          level: 1,
        };

        (character.classes = [
          {
            name: ClassName.WIZARD,
            level: 3,
            edition: 2014,
          },
        ]),
          handler.handle(character, 'classSelection', newChoice);

        expect(spellService.addSpell).toHaveBeenCalledWith(
          [],
          'Magic Missile',
          ClassName.WIZARD,
        );
      });

      it('should resolve the class name from a feature owned by a subclass', () => {
        const newChoice = {
          id: 'spell.Magical Secrets.0.0',
          value: 'Silence',
          level: 1,
        };

        character.classes = [
          {
            name: ClassName.BARD,
            level: 12,
            edition: 2014,
          },
        ];

        character.choices.classSelection = [
          {
            id: 'subclass',
            value: SubClassName.COLLEGE_OF_LORE,
            level: 3,
          },
        ];

        handler.handle(character, 'classSelection', newChoice);

        expect(spellService.addSpell).toHaveBeenCalledWith(
          [],
          'Silence',
          ClassName.BARD,
        );
      });

      it('should not resolve a class from a feature the character does not yet have the level for', () => {
        const newChoice = {
          id: 'spell.Arcane Recovery.0.0',
          value: 'Magic Missile',
          level: 1,
        };
        (character.classes = [
          {
            name: ClassName.WIZARD,
            level: 1,
            edition: 2014,
          },
        ]),
          handler.handle(character, 'classSelection', newChoice);

        expect(spellService.addSpell).toHaveBeenCalledWith(
          [],
          'Magic Missile',
          undefined,
        );
      });

      it('should resolve the class name from a feat granting the spell choice', () => {
        character.choices.species = [
          {
            id: 'feats.species.0.0',
            value: 'Magic Initiate (Wizard)',
            level: 0,
          },
        ];

        const newChoice = {
          id: 'spell.species.0.0',
          value: 'Fire Bolt',
          level: 1,
        };

        handler.handle(character, 'classSelection', newChoice);

        expect(spellService.addSpell).toHaveBeenCalledWith(
          [],
          'Fire Bolt',
          ClassName.WIZARD,
        );
      });

      it('should pass className undefined when no resolution strategy matches', () => {
        const newChoice = {
          id: 'spell.some-unmatched-source.0.0',
          value: 'Fire Bolt',
          level: 1,
        };

        handler.handle(character, 'classSelection', newChoice);

        expect(spellService.addSpell).toHaveBeenCalledWith(
          [],
          'Fire Bolt',
          undefined,
        );
      });
    });
  });
});
