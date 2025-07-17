import { Test } from '@nestjs/testing';
import { CharacterSpellService } from 'src/character/application/character-spells.service';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { createCharacter } from '../domain/character-fixture';
import { Character } from 'src/character/domain/character';
import Spell from '~dtos/constants/spells/spell';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

describe('CharacterSpellService', () => {
  let character: Character;
  let spellService: CharacterSpellService;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [CharacterSpellService],
    });

    const module = await moduleSetup.compile();

    spellService = module.get<CharacterSpellService>(CharacterSpellService);
  });

  beforeEach(() => {
    spellService = new CharacterSpellService();

    character = createCharacter({});
  });
  describe('addSpell', () => {
    it('should call add spell to character.spells', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);

      spellService.addSpell(character, spellName);

      expect(character.spells).toEqual([refSpell]);
    });

    it('should keep same spells in character.spells if add existing spell', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);

      character.spells = [refSpell];

      spellService.addSpell(character, spellName);

      expect(character.spells).toEqual([refSpell]);
    });
  });

  describe('removeSpell', () => {
    it('should remove spell from character.spells', () => {
      const spellName = SpellName.ACID_SPLASH;
      const originalSpells = [spellName, SpellName.AID].map((spellName) =>
        findReferenceSpell(spellName),
      );
      const filteredSpells = [originalSpells[1]];

      character.spells = originalSpells;

      spellService.removeSpell(character, spellName);

      expect(character.spells).toEqual(filteredSpells);
    });
  });
});
