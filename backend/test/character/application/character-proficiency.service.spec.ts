import { Test } from '@nestjs/testing';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { createCharacterFixture } from '../domain/character-fixture';
import {
  COBBLER_TOOLS,
  THIEVES_TOOLS,
  TINKER_TOOLS,
} from '~dtos/enums/tools/tool';
import {
  ATHLETICS,
  DECEPTION,
  INSIGHT,
  PERCEPTION,
} from '~dtos/constants/skills';
import { Ability } from '~dtos/enums/ability';
import {
  WeaponCategory,
  WeaponGroup,
} from '~dtos/enums/weapons/weapon-classification';
import { ArmorType } from '~dtos/enums/armor-type';
import { COMMON, DRACONIC, ELVISH, ORC } from '~dtos/enums/languages/languages';
import {
  AbilityScores,
  Character,
  Proficiencies,
} from 'src/character/domain/character';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { Specie, SpecieCore } from '~dtos/constants/species/species';
import {
  createSpeciesCoreFixture,
  createSpeciesFeatureFixture,
  createSpeciesFixture,
} from '../domain/species-fixture';
import {
  createCharacterClassFixture,
  createSublassFixture,
} from '../domain/characterClass-fixture';
import { ClassName } from '~dtos/enums/class-name';
import { Size } from '~dtos/enums/size';
import { Condition } from '~dtos/enums/conditions';
import { DamageType } from '~dtos/enums/damage-type';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { Background } from '~dtos/constants/background/background';

describe('CharacterProficiencyService', () => {
  let proficiencyService: CharacterProficiencyService;

  beforeEach(async () => {
    const moduleSetup = Test.createTestingModule({
      providers: [CharacterProficiencyService],
    });

    const module = await moduleSetup.compile();

    proficiencyService = module.get<CharacterProficiencyService>(
      CharacterProficiencyService,
    );
  });

  describe('updateProficiencies', () => {
    let character: Character;
    beforeEach(async () => {
      character = createCharacterFixture({
        proficiencies: {
          armor: [ArmorType.SHIELDS],
          languages: [DRACONIC],
          savingThrows: [Ability.DEXTERITY],
          skills: [ATHLETICS],
          tools: [COBBLER_TOOLS],
          weapons: [WeaponCategory.MARTIAL, WeaponGroup.BATTLEAXE],
        },
      });
    });

    describe('replace value', () => {
      it('should replace value armor with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'armor',
          ArmorType.SHIELDS,
          ArmorType.HEAVY,
        );
        expect(character.proficiencies.armor.length).toEqual(1);
        expect(character.proficiencies.armor).toContain(ArmorType.HEAVY);
      });
      it('should replace value weapon with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'weapons',
          WeaponCategory.MARTIAL,
          WeaponCategory.SIMPLE,
        );

        expect(character.proficiencies.weapons.length).toEqual(2);
        expect(character.proficiencies.weapons).toContain(
          WeaponCategory.SIMPLE,
        );
      });
      it('should replace value tool with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'tools',
          COBBLER_TOOLS.name,
          TINKER_TOOLS.name,
        );

        expect(character.proficiencies.tools.length).toEqual(1);
        expect(character.proficiencies.tools).toContain(TINKER_TOOLS);
      });
      it('should replace value language with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'languages',
          DRACONIC.name,
          ORC.name,
        );

        expect(character.proficiencies.languages.length).toEqual(1);
        expect(character.proficiencies.languages).toContain(ORC);
      });
      it('should replace value savingThrow with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'savingThrows',
          Ability.DEXTERITY,
          Ability.STRENGTH,
        );

        expect(character.proficiencies.savingThrows.length).toEqual(1);
        expect(character.proficiencies.savingThrows).toContain(
          Ability.STRENGTH,
        );
      });
      it('should replace value skill with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'skills',
          ATHLETICS.name,
          DECEPTION.name,
        );

        expect(character.proficiencies.skills.length).toEqual(1);
        expect(character.proficiencies.skills).toContain(DECEPTION);
      });
    });
    describe('remove value', () => {
      it('should remove armor value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'armor',
          ArmorType.SHIELDS,
        );

        expect(character.proficiencies.armor.length).toEqual(0);
      });
      it('should remove weapon value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'weapons',
          WeaponCategory.MARTIAL,
        );

        expect(character.proficiencies.weapons.length).toEqual(1);
        expect(character.proficiencies.weapons).not.toContain(
          WeaponCategory.MARTIAL,
        );
      });
      it('should remove value tool when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'tools',
          COBBLER_TOOLS.name,
        );

        expect(character.proficiencies.tools.length).toEqual(0);
      });
      it('should remove language value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'languages',
          DRACONIC.name,
        );

        expect(character.proficiencies.languages.length).toEqual(0);
      });
      it('should remove savingThrow value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'savingThrows',
          Ability.DEXTERITY,
        );

        expect(character.proficiencies.savingThrows.length).toEqual(0);
      });
      it('should remove skill value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'skills',
          ATHLETICS.name,
        );

        expect(character.proficiencies.skills.length).toEqual(0);
      });
    });
  });

  describe('addProficiency', () => {
    let character: Character;
    beforeEach(async () => {
      character = createCharacterFixture();
    });

    it('should add new armor to proficiencies', () => {
      proficiencyService.addProficiency(character, 'armor', ArmorType.SHIELDS);

      expect(character.proficiencies.armor).toContain(ArmorType.SHIELDS);
    });
    it('should add new weaponGroup to proficiencies', () => {
      proficiencyService.addProficiency(
        character,
        'weapons',
        WeaponGroup.BATTLEAXE,
      );

      expect(character.proficiencies.weapons).toContain(WeaponGroup.BATTLEAXE);
    });
    it('should add new weaponCategory to proficiencies', () => {
      proficiencyService.addProficiency(
        character,
        'weapons',
        WeaponCategory.MARTIAL,
      );

      expect(character.proficiencies.weapons).toContain(WeaponCategory.MARTIAL);
    });
    it('should add new tool to proficiencies', () => {
      proficiencyService.addProficiency(character, 'tools', COBBLER_TOOLS.name);

      expect(character.proficiencies.tools).toContain(COBBLER_TOOLS);
    });
    it('should add new language to proficiencies', () => {
      proficiencyService.addProficiency(character, 'languages', DRACONIC.name);

      expect(character.proficiencies.languages).toContain(DRACONIC);
    });
    it('should add new savingThrow to proficiencies', () => {
      proficiencyService.addProficiency(
        character,
        'savingThrows',
        Ability.DEXTERITY,
      );

      expect(character.proficiencies.savingThrows).toContain(Ability.DEXTERITY);
    });
    it('should add new skill to proficiencies', () => {
      proficiencyService.addProficiency(character, 'skills', ATHLETICS.name);

      expect(character.proficiencies.skills).toContain(ATHLETICS);
    });
  });

  describe('findProficiencyKey', () => {
    it('should return "armor" when input is "armor"', () => {
      expect(proficiencyService.findProficiencyKey('armor')).toBe('armor');
    });

    it('should return "weapons" when input is "weapons"', () => {
      expect(proficiencyService.findProficiencyKey('weapons')).toBe('weapons');
    });

    it('should return "savingThrows" when input is "savingThrows"', () => {
      expect(proficiencyService.findProficiencyKey('savingThrows')).toBe(
        'savingThrows',
      );
    });

    it('should return "languages" when input is "languages"', () => {
      expect(proficiencyService.findProficiencyKey('languages')).toBe(
        'languages',
      );
    });

    it('should return "tools" when input is "tools"', () => {
      expect(proficiencyService.findProficiencyKey('tools')).toBe('tools');
    });

    it('should return "skills" when input is "skills"', () => {
      expect(proficiencyService.findProficiencyKey('skills')).toBe('skills');
    });

    it('should return undefined if no key is matched', () => {
      expect(
        proficiencyService.findProficiencyKey('some unrelated string'),
      ).toBeUndefined();
    });
  });

  describe('addClassProficiencies', () => {
    let character: Character;
    beforeEach(async () => {
      character = createCharacterFixture();
    });

    it('should add armor proficiency from class', () => {
      const referenceClass = createCharacterClassFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT],
          weapons: [],
          savingThrows: [],
          tools: [],
          skills: { types: [], maxOptions: 0 },
        },
      });

      proficiencyService.addClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toContain(ArmorType.LIGHT);
    });

    it('should add multiple proficiencies from class', () => {
      const referenceClass = createCharacterClassFixture({
        proficiencies: {
          armor: [ArmorType.MEDIUM],
          weapons: [WeaponCategory.SIMPLE],
          savingThrows: [Ability.DEXTERITY],
          tools: [],
          skills: { types: [], maxOptions: 0 },
        },
      });

      proficiencyService.addClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toContain(ArmorType.MEDIUM);
      expect(character.proficiencies.weapons).toContain(WeaponCategory.SIMPLE);
      expect(character.proficiencies.savingThrows).toContain(Ability.DEXTERITY);
    });

    it('should not duplicate proficiencies', () => {
      character.proficiencies.armor = [ArmorType.HEAVY];

      const referenceClass = createCharacterClassFixture({
        proficiencies: {
          armor: [ArmorType.HEAVY],
          weapons: [],
          savingThrows: [],
          tools: [],
          skills: { types: [], maxOptions: 0 },
        },
      });

      proficiencyService.addClassProficiencies(character, referenceClass);

      const count = character.proficiencies.armor.filter(
        (item) => item === ArmorType.HEAVY,
      ).length;

      expect(count).toBe(1);
    });

    it('should not throw if no proficiencies are defined', () => {
      const referenceClass = createCharacterClassFixture({
        proficiencies: {
          armor: [],
          weapons: [],
          savingThrows: [],
          tools: [],
          skills: { types: [], maxOptions: 0 },
        },
      });

      expect(() =>
        proficiencyService.addClassProficiencies(character, referenceClass),
      ).not.toThrow();

      expect(character.proficiencies.armor).toHaveLength(0);
    });
  });

  describe('clearClassProficiencies', () => {
    let referenceClass: CharacterClass;
    let characterProficiencies: Proficiencies;
    beforeEach(() => {
      referenceClass = createCharacterClassFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
          savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
          tools: [THIEVES_TOOLS],
          weapons: [
            WeaponCategory.MARTIAL,
            WeaponGroup.SHORTBOW,
            WeaponGroup.CLUB,
          ],
          skills: { types: [], maxOptions: 0 },
        },
      });

      characterProficiencies = {
        armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
        savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
        tools: [THIEVES_TOOLS],
        weapons: [
          WeaponCategory.MARTIAL,
          WeaponGroup.SHORTBOW,
          WeaponGroup.CLUB,
        ],
        skills: [INSIGHT, PERCEPTION],
        languages: [COMMON, ELVISH],
      };
    });

    it('should remove class proficiencies from class if not also in background/species choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });
      proficiencyService.clearClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.weapons).toEqual([]);
      expect(character.proficiencies.tools).toEqual([]);
      expect(character.proficiencies.skills).toEqual([INSIGHT, PERCEPTION]);
      expect(character.proficiencies.languages).toEqual([COMMON, ELVISH]);
    });

    it('should keep proficiencies if they exist in background/species choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        choices: {
          classSelection: [],
          background: [
            { id: 'bg.armor', level: 0, value: ArmorType.LIGHT },
            { id: 'bg.weapons', level: 0, value: WeaponCategory.MARTIAL },
          ],
          species: [{ id: 'sp.tools', level: 0, value: THIEVES_TOOLS.name }],
        },
      });

      proficiencyService.clearClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toEqual([ArmorType.LIGHT]);
      expect(character.proficiencies.weapons).toEqual([WeaponCategory.MARTIAL]);
      expect(character.proficiencies.tools).toEqual([THIEVES_TOOLS]);
      expect(character.proficiencies.skills).toEqual([INSIGHT, PERCEPTION]);
      expect(character.proficiencies.languages).toEqual([COMMON, ELVISH]);
    });

    it('should remove proficiency from classSelection choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        choices: {
          classSelection: [
            { id: 'cls.skills', level: 0, value: PERCEPTION.name },
            { id: 'cls.languages', level: 0, value: COMMON.name },
          ],
          background: [],
          species: [],
        },
      });

      proficiencyService.clearClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.weapons).toEqual([]);
      expect(character.proficiencies.tools).toEqual([]);
      expect(character.proficiencies.skills).toEqual([INSIGHT]);
      expect(character.proficiencies.languages).toEqual([ELVISH]);
    });

    it('should keep proficiencies from background', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        choices: {
          classSelection: [
            { id: 'cls.skills', level: 0, value: INSIGHT.name },
            { id: 'cls.languages', level: 0, value: COMMON.name },
          ],
          background: [],
          species: [],
        },
        background: {
          feature: BackgroundName.GUILD_ARTISAN,
          characteristics: BackgroundName.GUILD_ARTISAN,
        },
      });

      proficiencyService.clearClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.weapons).toEqual([]);
      expect(character.proficiencies.tools).toEqual([]);
      expect(character.proficiencies.skills).toEqual([INSIGHT, PERCEPTION]);
      expect(character.proficiencies.languages).toEqual([ELVISH]);
    });

    it('should keep proficiencies from species', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        choices: {
          classSelection: [
            { id: 'cls.skills', level: 0, value: INSIGHT.name },
            { id: 'cls.languages', level: 0, value: ELVISH.name },
          ],
          background: [],
          species: [],
        },
        species: { name: SpeciesName.HIGH_ELF, edition: 2014 },
      });

      proficiencyService.clearClassProficiencies(character, referenceClass);

      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.weapons).toEqual([WeaponGroup.SHORTBOW]);
      expect(character.proficiencies.tools).toEqual([]);
      expect(character.proficiencies.skills).toEqual([PERCEPTION]);
      expect(character.proficiencies.languages).toEqual([COMMON, ELVISH]);
    });
  });

  describe('updateSpeciesProficiencies', () => {
    let referenceSpecies: SpecieCore;
    let parentSpecies: Specie;
    let characterProficiencies: Proficiencies;
    beforeEach(() => {
      referenceSpecies = createSpeciesCoreFixture({});
      parentSpecies = createSpeciesFixture({});

      characterProficiencies = {
        armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
        savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
        tools: [THIEVES_TOOLS],
        weapons: [
          WeaponCategory.MARTIAL,
          WeaponGroup.SHORTBOW,
          WeaponGroup.CLUB,
        ],
        skills: [INSIGHT, PERCEPTION],
        languages: [COMMON, ELVISH],
      };
    });

    it('should only add new proficiencies if no previous species', () => {
      const character = createCharacterFixture();
      referenceSpecies = createSpeciesCoreFixture({
        features: [
          createSpeciesFeatureFixture({
            armor: { proficiencie: [ArmorType.LIGHT] },
          }),
          createSpeciesFeatureFixture({
            tools: { proficiencie: [THIEVES_TOOLS] },
          }),
          createSpeciesFeatureFixture({
            weapons: { proficiencie: [WeaponCategory.MARTIAL] },
          }),
          createSpeciesFeatureFixture({
            weapons: { proficiencie: [WeaponGroup.CLUB] },
          }),
          createSpeciesFeatureFixture({
            skills: { proficiencie: [PERCEPTION] },
          }),
          createSpeciesFeatureFixture({
            languages: { proficiencie: [ELVISH] },
          }),
        ],
      });
      parentSpecies = createSpeciesFixture({
        features: [
          createSpeciesFeatureFixture({
            armor: { proficiencie: [ArmorType.MEDIUM] },
          }),
          createSpeciesFeatureFixture({
            weapons: { proficiencie: [WeaponGroup.SHORTBOW] },
          }),
          createSpeciesFeatureFixture({
            skills: { proficiencie: [INSIGHT] },
          }),
        ],
        languages: { proficiencie: [COMMON] },
      });
      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT, ArmorType.MEDIUM]),
      );
      expect(character.proficiencies.weapons).toEqual(
        expect.arrayContaining([
          WeaponCategory.MARTIAL,
          WeaponGroup.CLUB,
          WeaponGroup.SHORTBOW,
        ]),
      );
      expect(character.proficiencies.tools).toEqual(
        expect.arrayContaining([THIEVES_TOOLS]),
      );
      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([INSIGHT, PERCEPTION]),
      );
      expect(character.proficiencies.languages).toEqual(
        expect.arrayContaining([COMMON, ELVISH]),
      );
      expect(character.proficiencies.savingThrows).toEqual(
        expect.arrayContaining([]),
      );
    });

    it('should remove species proficiencies if not also in classSelection/background choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
      });

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT, ArmorType.MEDIUM]),
      );
      expect(character.proficiencies.weapons).toEqual(
        expect.arrayContaining([WeaponCategory.MARTIAL, WeaponGroup.CLUB]),
      );
      expect(character.proficiencies.tools).toEqual(
        expect.arrayContaining([THIEVES_TOOLS]),
      );
      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([INSIGHT]),
      );
      expect(character.proficiencies.languages).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.savingThrows).toEqual(
        expect.arrayContaining([Ability.DEXTERITY, Ability.WISDOM]),
      );
    });

    it('should keep proficiencies if they exist in classSelection/background choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
        choices: {
          classSelection: [
            { id: 'cls.languages', level: 0, value: ELVISH.name },
          ],
          background: [
            { id: 'bg.weapons', level: 0, value: WeaponGroup.SHORTBOW },
          ],
          species: [],
        },
      });

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT, ArmorType.MEDIUM]),
      );
      expect(character.proficiencies.weapons).toEqual(
        expect.arrayContaining([
          WeaponCategory.MARTIAL,
          WeaponGroup.CLUB,
          WeaponGroup.SHORTBOW,
        ]),
      );
      expect(character.proficiencies.tools).toEqual(
        expect.arrayContaining([THIEVES_TOOLS]),
      );
      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([INSIGHT]),
      );
      expect(character.proficiencies.languages).toEqual(
        expect.arrayContaining([ELVISH]),
      );
      expect(character.proficiencies.savingThrows).toEqual(
        expect.arrayContaining([Ability.DEXTERITY, Ability.WISDOM]),
      );
    });

    it('should remove proficiency from species choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
        choices: {
          classSelection: [],
          background: [],
          species: [
            { id: 'sp.armor', level: 0, value: ArmorType.MEDIUM },
            { id: 'sp.weapons', level: 0, value: WeaponCategory.MARTIAL },
            { id: 'sp.tools', level: 0, value: THIEVES_TOOLS.name },
            { id: 'sp.skills', level: 0, value: INSIGHT.name },
          ],
        },
      });

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT]),
      );
      expect(character.proficiencies.weapons).toEqual(
        expect.arrayContaining([WeaponGroup.CLUB]),
      );
      expect(character.proficiencies.tools).toEqual(expect.arrayContaining([]));
      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.languages).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.savingThrows).toEqual(
        expect.arrayContaining([Ability.DEXTERITY, Ability.WISDOM]),
      );
    });

    it('should keep proficiencies from classSelection', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
        choices: {
          classSelection: [],
          background: [],
          species: [
            { id: 'sp.armor', level: 0, value: ArmorType.MEDIUM },
            { id: 'sp.weapons', level: 0, value: WeaponCategory.MARTIAL },
            { id: 'sp.tools', level: 0, value: THIEVES_TOOLS.name },
            { id: 'sp.skills', level: 0, value: INSIGHT.name },
          ],
        },
        classes: [{ name: ClassName.RANGER, level: 1, edition: 2014 }],
      });

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT, ArmorType.MEDIUM]),
      );
      expect(character.proficiencies.weapons).toEqual(
        expect.arrayContaining([WeaponCategory.MARTIAL]),
      );
      expect(character.proficiencies.tools).toEqual(expect.arrayContaining([]));
      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.languages).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.savingThrows).toEqual(
        expect.arrayContaining([Ability.DEXTERITY, Ability.WISDOM]),
      );
    });

    it('should keep proficiencies from background', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
        species: { name: SpeciesName.WOOD_ELF, edition: 2014 },
        choices: {
          classSelection: [],
          background: [],
          species: [
            { id: 'sp.armor', level: 0, value: ArmorType.MEDIUM },
            { id: 'sp.weapons', level: 0, value: WeaponCategory.MARTIAL },
            { id: 'sp.tools', level: 0, value: THIEVES_TOOLS.name },
            { id: 'sp.skills', level: 0, value: INSIGHT.name },
          ],
        },
        background: {
          feature: BackgroundName.GUILD_ARTISAN,
          characteristics: BackgroundName.GUILD_ARTISAN,
        },
      });

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT]),
      );
      expect(character.proficiencies.weapons).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.tools).toEqual(expect.arrayContaining([]));
      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([INSIGHT]),
      );
      expect(character.proficiencies.languages).toEqual(
        expect.arrayContaining([]),
      );
      expect(character.proficiencies.savingThrows).toEqual(
        expect.arrayContaining([Ability.DEXTERITY, Ability.WISDOM]),
      );
    });

    // TODO move following in SpeciesService
    it('should assign parent species speed', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });
      parentSpecies.speed = 30;
      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.speed).toEqual(30);
    });

    it('should assign fleet of foot speed when having feature', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });
      parentSpecies.speed = 30;
      referenceSpecies.features = [
        createSpeciesFeatureFixture({
          name: SpeciesFeatureName.FLEET_OF_FOOT,
          speed: 35,
        }),
      ];
      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.speed).toEqual(35);
    });

    it('should assign greatest dakvision value', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });
      parentSpecies.features = [
        createSpeciesFeatureFixture({ darkvision: 60 }),
      ];
      referenceSpecies.features = [
        createSpeciesFeatureFixture({ darkvision: 120 }),
      ];
      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.darkvision).toEqual(120);
    });

    it('should assign species size', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });
      parentSpecies.size = Size.MEDIUM;

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.size).toEqual(Size.MEDIUM);
    });

    it('should assign species condition advantage and resistances', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });

      parentSpecies.features = [
        createSpeciesFeatureFixture({
          conditionAdvantage: [Condition.POISONED],
        }),
      ];
      referenceSpecies.features = [
        createSpeciesFeatureFixture({
          damageResistance: [DamageType.POISON],
        }),
      ];

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.conditionAdvantage).toEqual([Condition.POISONED]);
      expect(character.damageResistance).toEqual([DamageType.POISON]);
    });

    it('should reassign abilityScores with total modifiers', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });

      parentSpecies.features = [
        createSpeciesFeatureFixture({
          abilityIncrease: [
            { abilities: [Ability.CHARISMA, Ability.INTELLIGENCE], score: 2 },
          ],
        }),
        createSpeciesFeatureFixture({
          abilityIncrease: [{ abilities: [Ability.CHARISMA], score: 1 }],
        }),
      ];
      referenceSpecies.features = [
        createSpeciesFeatureFixture({
          abilityIncrease: [
            {
              abilities: [
                Ability.CONSTITUTION,
                Ability.STRENGTH,
                Ability.CHARISMA,
              ],
              score: 1,
            },
          ],
        }),
      ];

      proficiencyService.updateSpeciesProficiencies(
        character,
        referenceSpecies,
        parentSpecies,
      );

      expect(character.abilityScores).toEqual({
        [Ability.STRENGTH]: 11,
        [Ability.DEXTERITY]: 10,
        [Ability.CONSTITUTION]: 11,
        [Ability.INTELLIGENCE]: 12,
        [Ability.WISDOM]: 10,
        [Ability.CHARISMA]: 14,
      } satisfies AbilityScores);
    });
  });
  describe('addSubclassProficiencies', () => {
    it('should add all subclass proficiencies except skills', () => {
      const subclass = createSublassFixture({
        proficienciesUpgrades: {
          armor: [ArmorType.HEAVY],
          tools: [THIEVES_TOOLS],
          weapons: [WeaponGroup.BATTLEAXE],
          skills: { types: [], maxOptions: 0 },
          savingThrows: [],
        },
      });

      const character = createCharacterFixture();

      proficiencyService.addSubclassProficiencies(character, subclass);

      expect(character.proficiencies.armor).toContain(ArmorType.HEAVY);
      expect(character.proficiencies.tools).toContain(THIEVES_TOOLS);
      expect(character.proficiencies.weapons).toContain(WeaponGroup.BATTLEAXE);
      expect(character.proficiencies.skills).not.toContain(DECEPTION);
    });

    it('should not throw if no proficienciesUpgrades defined', () => {
      const subclass = createSublassFixture();
      const character = createCharacterFixture();

      expect(() =>
        proficiencyService.addSubclassProficiencies(character, subclass),
      ).not.toThrow();
    });
  });

  describe('removeSubclassProficiencies', () => {
    it('should remove proficiencies added by subclass', () => {
      const subclass = createSublassFixture({
        proficienciesUpgrades: {
          armor: [ArmorType.LIGHT],
          tools: [COBBLER_TOOLS],
          weapons: [WeaponCategory.SIMPLE],
          skills: { types: [], maxOptions: 0 },
          savingThrows: [],
        },
      });

      const character = createCharacterFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT],
          tools: [COBBLER_TOOLS],
          weapons: [WeaponCategory.SIMPLE],
          skills: [],
          savingThrows: [],
          languages: [],
        },
      });

      proficiencyService.removeSubclassProficiencies(character, subclass);

      expect(character.proficiencies.armor).not.toContain(ArmorType.LIGHT);
      expect(character.proficiencies.tools).not.toContain(COBBLER_TOOLS);
      expect(character.proficiencies.weapons).not.toContain(
        WeaponCategory.SIMPLE,
      );
    });

    it('should not throw if no proficienciesUpgrades defined', () => {
      const subclass = createSublassFixture();
      const character = createCharacterFixture();

      expect(() =>
        proficiencyService.removeSubclassProficiencies(character, subclass),
      ).not.toThrow();
    });
  });

  describe('addBackgroundProficiencies', () => {
    it('should add skills and tools from background', () => {
      const character = createCharacterFixture();
      const background = {
        skills: { proficiencie: [INSIGHT, PERCEPTION] },
        tools: { proficiencie: [COBBLER_TOOLS] },
      } as Background;

      proficiencyService.addBackgroundProficiencies(character, background);

      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([INSIGHT, PERCEPTION]),
      );
      expect(character.proficiencies.tools).toEqual(
        expect.arrayContaining([COBBLER_TOOLS]),
      );
    });

    it('should handle background without tools', () => {
      const character = createCharacterFixture();
      const background = {
        skills: { proficiencie: [DECEPTION] },
      } as Background;

      proficiencyService.addBackgroundProficiencies(character, background);

      expect(character.proficiencies.skills).toEqual(
        expect.arrayContaining([DECEPTION]),
      );
      expect(character.proficiencies.tools).toEqual([]);
    });

    it('should do nothing if background is undefined', () => {
      const character = createCharacterFixture();

      expect(() =>
        proficiencyService.addBackgroundProficiencies(character, undefined),
      ).not.toThrow();

      expect(character.proficiencies.skills).toEqual([]);
      expect(character.proficiencies.tools).toEqual([]);
    });
  });

  describe('removeBackgroundProficiencies', () => {
    it('should remove skills and tools from background', () => {
      const character = createCharacterFixture({
        proficiencies: {
          skills: [INSIGHT, PERCEPTION],
          tools: [COBBLER_TOOLS, TINKER_TOOLS],
          armor: [],
          weapons: [],
          savingThrows: [],
          languages: [],
        },
      });

      const background = {
        skills: { proficiencie: [PERCEPTION] },
        tools: { proficiencie: [TINKER_TOOLS] },
      } as Background;

      proficiencyService.removeBackgroundProficiencies(character, background);

      expect(character.proficiencies.skills).toEqual([INSIGHT]);
      expect(character.proficiencies.tools).toEqual([COBBLER_TOOLS]);
    });

    it('should do nothing if background is undefined', () => {
      const character = createCharacterFixture({
        proficiencies: {
          skills: [INSIGHT],
          tools: [COBBLER_TOOLS],
          armor: [],
          weapons: [],
          savingThrows: [],
          languages: [],
        },
      });

      expect(() =>
        proficiencyService.removeBackgroundProficiencies(character, undefined),
      ).not.toThrow();

      expect(character.proficiencies.skills).toEqual([INSIGHT]);
      expect(character.proficiencies.tools).toEqual([COBBLER_TOOLS]);
    });
  });
});
