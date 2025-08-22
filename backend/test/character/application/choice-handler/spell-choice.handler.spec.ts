import { Test } from '@nestjs/testing';
import { SpellChoiceHandler } from 'src/character/application/choice/choice-handlers/spell-choice.handler';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { Character } from 'src/character/domain/character';
import { createCharacterFixture } from 'test/character/domain/character-fixture';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';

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
        id: `spell.${SubClassFeatureName.BONUS_CANTRIP}`,
        value: 'Light',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('should return false for ADDITIONAL_MAGICAL_SECRETS', () => {
      const request: UpdateChoiceRequest = {
        id: `spell.${SubClassFeatureName.ADDITIONAL_MAGICAL_SECRETS}`,
        value: 'Silence',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('should return false for sub-choice with non-zero indices', () => {
      const request: UpdateChoiceRequest = {
        id: 'spell.some-source.1.0',
        value: 'Shield',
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
        spellbook: [findReferenceSpell(SpellName.FIRE_BOLT)],
      });
    });

    it('should remove existing spell from spells and spellbook, then add new spell', () => {
      const existingChoice = {
        id: 'spell.source.0.0',
        value: 'Fire Bolt',
        level: 1,
      };

      const newChoice = {
        id: 'spell.source.0.0',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(spellService.removeSpell).toHaveBeenCalledWith(
        expect.any(Array),
        expect.stringMatching('Fire Bolt'),
      );

      expect(spellService.addSpell).toHaveBeenCalledWith(
        character.spells,
        'Magic Missile',
      );
    });

    it('should remove from spells only if not found in spellbook', () => {
      character.spellbook = [];

      const existingChoice = {
        id: 'spell.source.0.0',
        value: 'Fire Bolt',
        level: 1,
      };

      const newChoice = {
        id: 'spell.source.0.0',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(spellService.removeSpell).toHaveBeenCalledWith([], 'Fire Bolt');

      expect(spellService.removeSpell).toHaveBeenCalledTimes(1);
    });

    it('should add spell if no existing choice', () => {
      const newChoice = {
        id: 'spell.source.0.0',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(spellService.addSpell).toHaveBeenCalledWith([], 'Magic Missile');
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
  });
});
