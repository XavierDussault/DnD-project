import { Test } from '@nestjs/testing';
import { CharacterSpellService } from 'src/character/application/classSelection/spells/character-spells.service';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { ClassName } from '~dtos/enums/class-name';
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

      spellList = spellService.addSpell(spellList, spellName, ClassName.WIZARD);

      expect(spellList).toEqual([
        { spell: refSpell, className: ClassName.WIZARD },
      ]);
    });

    it('should add spell to character.spells if only spell matches', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);
      let spellList = [
        {
          spell: refSpell,
          className: ClassName.WIZARD,
        },
      ];

      spellList = spellService.addSpell(spellList, spellName, ClassName.BARD);

      expect(spellList).toEqual([
        { spell: refSpell, className: ClassName.WIZARD },
        { spell: refSpell, className: ClassName.BARD },
      ]);
    });

    it('should add spell to character.spells if only className matches', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);
      let spellList = [
        {
          spell: findReferenceSpell(SpellName.AID),
          className: ClassName.WIZARD,
        },
      ];

      spellList = spellService.addSpell(spellList, spellName, ClassName.WIZARD);

      expect(spellList).toEqual([
        {
          spell: findReferenceSpell(SpellName.AID),
          className: ClassName.WIZARD,
        },
        { spell: refSpell, className: ClassName.WIZARD },
      ]);
    });

    it('should keep same spells in spellList if add existing spell', () => {
      const spellName = SpellName.ACID_SPLASH;
      const refSpell = findReferenceSpell(spellName);

      let spellList = [{ spell: refSpell, className: ClassName.WIZARD }];

      spellList = spellService.addSpell(spellList, spellName, ClassName.WIZARD);

      expect(spellList).toEqual([
        { spell: refSpell, className: ClassName.WIZARD },
      ]);
    });
  });

  describe('removeSpell', () => {
    it('should remove spell from spellList if all Params match', () => {
      const spellName = SpellName.ACID_SPLASH;
      const originalSpells = [spellName, SpellName.AID].map((name) => ({
        spell: findReferenceSpell(name),
        className: ClassName.WIZARD,
      }));
      const filteredSpells = [originalSpells[1]];

      let spellList = originalSpells;

      spellList = spellService.removeSpell(
        spellList,
        spellName,
        ClassName.WIZARD,
      );

      expect(spellList).toEqual(filteredSpells);
    });

    it('should not remove spell from spellList if only spell matches', () => {
      const spellName = SpellName.ACID_SPLASH;
      const originalSpells = [spellName, SpellName.AID].map((name) => ({
        spell: findReferenceSpell(name),
        className: ClassName.WIZARD,
      }));

      let spellList = originalSpells;

      spellList = spellService.removeSpell(
        spellList,
        spellName,
        ClassName.BARD,
      );

      expect(spellList).toEqual(originalSpells);
    });

    it('should not remove spell from spellList if only className matches', () => {
      const spellName = SpellName.ACID_SPLASH;
      const originalSpells = [spellName, SpellName.AID].map((name) => ({
        spell: findReferenceSpell(name),
        className: ClassName.WIZARD,
      }));

      let spellList = originalSpells;

      spellList = spellService.removeSpell(
        spellList,
        SpellName.ALARM,
        ClassName.BARD,
      );

      expect(spellList).toEqual(originalSpells);
    });
  });
});
