import { Test } from '@nestjs/testing';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { createCharacterFixture } from '../domain/character-fixture';
import { Character } from 'src/character/domain/character';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';

describe('CharacterSpellService', () => {
  let spellService: CharacterSpellService;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [CharacterSpellService],
    });

    const module = await moduleSetup.compile();

    spellService = module.get<CharacterSpellService>(CharacterSpellService);
  });

  describe('addSpell', () => {
    it('should add spell to character.spells', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);
      let spellList = [];

      spellList = spellService.addSpell(spellList, spellName);

      expect(spellList).toEqual([refSpell]);
    });

    it('should keep same spells in spellList if add existing spell', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);

      let spellList = [refSpell];

      spellList = spellService.addSpell(spellList, spellName);

      expect(spellList).toEqual([refSpell]);
    });
  });

  describe('removeSpell', () => {
    it('should remove spell from spellList', () => {
      const spellName = SpellName.ACID_SPLASH;
      const originalSpells = [spellName, SpellName.AID].map((spellName) =>
        findReferenceSpell(spellName),
      );
      const filteredSpells = [originalSpells[1]];

      let spellList = originalSpells;

      spellList = spellService.removeSpell(spellList, spellName);

      expect(spellList).toEqual(filteredSpells);
    });
  });
});
