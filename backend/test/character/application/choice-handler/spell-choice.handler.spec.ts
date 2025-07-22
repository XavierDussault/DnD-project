import { Test } from '@nestjs/testing';
import { SpellChoiceHandler } from 'src/character/application/choice-handlers/spell-choice.handler';
import { CharacterSpellService } from 'src/character/application/character-spells.service';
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
    it('should return true for spell choice', () => {
      const request: UpdateChoiceRequest = {
        id: 'spell.magic-missile',
        value: 'Magic Missile',
        section: 'classSelection',
        type: 'spell',
      };

      expect(handler.supports(request)).toBe(true);
    });

    it('should return false if id does not include "spell."', () => {
      const request: UpdateChoiceRequest = {
        id: 'not-a-spell-choice',
        value: 'NotASpell',
        section: 'classSelection',
        type: 'choice',
      };

      expect(handler.supports(request)).toBe(false);
    });

    it('should return false if id includes BONUS_CANTRIP name', () => {
      const request: UpdateChoiceRequest = {
        id: `spell.${SubClassFeatureName.BONUS_CANTRIP}`,
        value: 'Light',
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
        spellbook: [findReferenceSpell(SpellName.FIRE_BOLT)],
      });
    });

    it('should remove existing spell and add new spell', () => {
      const existingChoice = {
        id: 'spell.magic-missile',
        value: 'Fire Bolt',
        level: 1,
      };

      const newChoice = {
        id: 'spell.magic-missile',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice, existingChoice);

      expect(spellService.removeSpell).toHaveBeenCalledWith(
        character.spells,
        'Fire Bolt',
      );

      expect(spellService.removeSpell).toHaveBeenCalledWith(
        character.spellbook,
        'Fire Bolt',
      );

      expect(spellService.addSpell).toHaveBeenCalledWith(
        character.spells,
        'Magic Missile',
      );
    });

    it('should only add spell if there is no existing choice', () => {
      const newChoice = {
        id: 'spell.magic-missile',
        value: 'Magic Missile',
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(spellService.removeSpell).not.toHaveBeenCalled();
      expect(spellService.addSpell).toHaveBeenCalledWith(
        character.spells,
        'Magic Missile',
      );
    });

    it('should do nothing if newChoice has no value', () => {
      const newChoice = {
        id: 'spell.magic-missile',
        value: null,
        level: 1,
      };

      handler.handle(character, 'classSelection', newChoice);

      expect(spellService.addSpell).not.toHaveBeenCalled();
      expect(spellService.removeSpell).not.toHaveBeenCalled();
    });
  });
});
