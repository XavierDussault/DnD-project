import { Test } from '@nestjs/testing';
import { CharacterProficiencyService } from 'src/character/application/character-proficiencies.service';
import { Character, Proficiencies } from 'src/character/domain/character';

import {
  COBBLER_TOOLS,
  THIEVES_TOOLS,
  TINKER_TOOLS,
} from '~dtos/constants/equipment/tool';
import {
  ATHLETICS,
  DECEPTION,
  INSIGHT,
  PERCEPTION,
} from '~dtos/constants/skills';
import { Ability } from '~dtos/enums/ability';
import { ArmorType } from '~dtos/enums/armor-type';
import { BackgroundName } from '~dtos/enums/background/background-name';
import { ClassName } from '~dtos/enums/class-name';
import {
  WeaponCategory,
  WeaponGroupName,
} from '~dtos/enums/equipment/weapon-classification';
import { FeatName } from '~dtos/enums/feat-name';
import { COMMON, DRACONIC, ELVISH, ORC } from '~dtos/enums/languages/languages';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { Background } from '~dtos/types/background.type';
import { CharacterClass } from '~dtos/types/character-class.type';
import { Specie, SpecieCore } from '~dtos/types/species.type';
import { findReferenceClass } from '~dtos/utils/classNameUtils';
import { createCharacterFixture } from '../domain/character-fixture';
import {
  createCharacterClassFixture,
  createSublassFixture,
} from '../domain/characterClass-fixture';
import {
  createSpeciesCoreFixture,
  createSpeciesFeatureFixture,
  createSpeciesFixture,
} from '../domain/species-fixture';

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
          weapons: [WeaponCategory.MARTIAL, WeaponGroupName.BATTLEAXE],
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
        expect(character.proficiencies.armor).toHaveLength(1);
        expect(character.proficiencies.armor).toContain(ArmorType.HEAVY);
      });
      it('should replace value weapon with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'weapons',
          WeaponCategory.MARTIAL,
          WeaponCategory.SIMPLE,
        );

        expect(character.proficiencies.weapons).toHaveLength(2);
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

        expect(character.proficiencies.tools).toHaveLength(1);
        expect(character.proficiencies.tools).toContain(TINKER_TOOLS);
      });
      it('should replace value language with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'languages',
          DRACONIC.name,
          ORC.name,
        );

        expect(character.proficiencies.languages).toHaveLength(1);
        expect(character.proficiencies.languages).toContain(ORC);
      });
      it('should replace value savingThrow with different value', () => {
        proficiencyService.updateProficiencies(
          character,
          'savingThrows',
          Ability.DEXTERITY,
          Ability.STRENGTH,
        );

        expect(character.proficiencies.savingThrows).toHaveLength(1);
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

        expect(character.proficiencies.skills).toHaveLength(1);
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

        expect(character.proficiencies.armor).toHaveLength(0);
      });
      it('should remove weapon value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'weapons',
          WeaponCategory.MARTIAL,
        );

        expect(character.proficiencies.weapons).toHaveLength(1);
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

        expect(character.proficiencies.tools).toHaveLength(0);
      });
      it('should remove language value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'languages',
          DRACONIC.name,
        );

        expect(character.proficiencies.languages).toHaveLength(0);
      });
      it('should remove savingThrow value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'savingThrows',
          Ability.DEXTERITY,
        );

        expect(character.proficiencies.savingThrows).toHaveLength(0);
      });
      it('should remove skill value when no new specified', () => {
        proficiencyService.updateProficiencies(
          character,
          'skills',
          ATHLETICS.name,
        );

        expect(character.proficiencies.skills).toHaveLength(0);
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
        WeaponGroupName.BATTLEAXE,
      );

      expect(character.proficiencies.weapons).toContain(
        WeaponGroupName.BATTLEAXE,
      );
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
          languages: [],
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
          languages: [],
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
          languages: [],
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
          languages: [],
        },
      });

      expect(() =>
        proficiencyService.addClassProficiencies(character, referenceClass),
      ).not.toThrow();

      expect(character.proficiencies.armor).toHaveLength(0);
    });
  });

  describe('multiclass proficiencies', () => {
    it('should grant only the multiclass proficiencies of an additional class', () => {
      const character = createCharacterFixture({
        classes: [
          { name: ClassName.WIZARD, level: 1, edition: 2014 },
          { name: ClassName.FIGHTER, level: 1, edition: 2014 },
        ],
      });

      proficiencyService.addClassProficiencies(
        character,
        findReferenceClass(ClassName.FIGHTER),
      );

      expect(character.proficiencies.armor).toEqual([
        ArmorType.LIGHT,
        ArmorType.MEDIUM,
        ArmorType.SHIELDS,
      ]);
      expect(character.proficiencies.weapons).toEqual([
        WeaponCategory.SIMPLE,
        WeaponCategory.MARTIAL,
      ]);
      expect(character.proficiencies.savingThrows).toEqual([]);
    });

    it('should grant every proficiency of the first class', () => {
      const character = createCharacterFixture({
        classes: [{ name: ClassName.FIGHTER, level: 1, edition: 2014 }],
      });

      proficiencyService.addClassProficiencies(
        character,
        findReferenceClass(ClassName.FIGHTER),
      );

      expect(character.proficiencies.armor).toContain(ArmorType.HEAVY);
      expect(character.proficiencies.savingThrows).toEqual([
        Ability.STRENGTH,
        Ability.CONSTITUTION,
      ]);
    });
  });

  describe('clearClassProficiencies', () => {
    let referenceClass: CharacterClass;
    let characterProficiencies: Proficiencies;

    const takeClassChoices = (character: Character) => {
      const removedChoices = character.choices.classSelection;
      character.choices.classSelection = [];
      return removedChoices;
    };

    beforeEach(() => {
      referenceClass = createCharacterClassFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
          savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
          tools: [THIEVES_TOOLS],
          weapons: [
            WeaponCategory.MARTIAL,
            WeaponGroupName.SHORTBOW,
            WeaponGroupName.CLUB,
          ],
          skills: { types: [], maxOptions: 0 },
          languages: [],
        },
      });

      characterProficiencies = {
        armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
        savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
        tools: [THIEVES_TOOLS],
        weapons: [
          WeaponCategory.MARTIAL,
          WeaponGroupName.SHORTBOW,
          WeaponGroupName.CLUB,
        ],
        skills: [INSIGHT, PERCEPTION],
        languages: [COMMON, ELVISH],
      };
    });

    it('should remove class proficiencies from class if not also in background/species choices', () => {
      const character = createCharacterFixture({
        proficiencies: characterProficiencies,
      });
      proficiencyService.clearClassProficiencies(
        character,
        referenceClass,
        takeClassChoices(character),
      );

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
          abilityScores: [],
          equipment: [],
        },
      });

      proficiencyService.clearClassProficiencies(
        character,
        referenceClass,
        takeClassChoices(character),
      );

      expect(character.proficiencies.armor).toEqual([ArmorType.LIGHT]);
      expect(character.proficiencies.weapons).toEqual([WeaponCategory.MARTIAL]);
      expect(character.proficiencies.tools).toEqual([THIEVES_TOOLS]);
      expect(character.proficiencies.skills).toEqual([INSIGHT, PERCEPTION]);
      expect(character.proficiencies.languages).toEqual([COMMON, ELVISH]);
    });

    it('should remove proficiency from classSelection choices', () => {
      const character = createCharacterFixture({
        species: undefined,
        proficiencies: characterProficiencies,
        choices: {
          classSelection: [
            { id: 'cls.skills', level: 0, value: PERCEPTION.name },
            { id: 'cls.languages', level: 0, value: COMMON.name },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      proficiencyService.clearClassProficiencies(
        character,
        referenceClass,
        takeClassChoices(character),
      );

      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.weapons).toEqual([]);
      expect(character.proficiencies.tools).toEqual([]);
      expect(character.proficiencies.skills).toEqual([INSIGHT]);
      expect(character.proficiencies.languages).toEqual([ELVISH]);
    });

    it('should keep proficiencies from background', () => {
      const character = createCharacterFixture({
        species: undefined,
        proficiencies: characterProficiencies,
        choices: {
          classSelection: [
            { id: 'cls.skills', level: 0, value: INSIGHT.name },
            { id: 'cls.languages', level: 0, value: COMMON.name },
          ],
          background: [],
          species: [],
          abilityScores: [],
          equipment: [],
        },
        background: {
          feature: BackgroundName.GUILD_ARTISAN,
          characteristics: BackgroundName.GUILD_ARTISAN,
        },
      });

      proficiencyService.clearClassProficiencies(
        character,
        referenceClass,
        takeClassChoices(character),
      );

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
          abilityScores: [],
          equipment: [],
        },
        species: { name: SpeciesName.HIGH_ELF, edition: 2014 },
      });

      proficiencyService.clearClassProficiencies(
        character,
        referenceClass,
        takeClassChoices(character),
      );

      expect(character.proficiencies.armor).toEqual([]);
      expect(character.proficiencies.weapons).toEqual([
        WeaponGroupName.SHORTBOW,
      ]);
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
      parentSpecies = createSpeciesFixture({ subSpecies: [referenceSpecies] });

      characterProficiencies = {
        armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
        savingThrows: [Ability.DEXTERITY, Ability.WISDOM],
        tools: [THIEVES_TOOLS],
        weapons: [
          WeaponCategory.MARTIAL,
          WeaponGroupName.SHORTBOW,
          WeaponGroupName.CLUB,
        ],
        skills: [INSIGHT, PERCEPTION],
        languages: [COMMON, ELVISH],
      };
    });

    it('should only add new proficiencies if no previous species', () => {
      const character = createCharacterFixture();
      referenceSpecies.features = [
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
          weapons: { proficiencie: [WeaponGroupName.CLUB] },
        }),
        createSpeciesFeatureFixture({
          skills: { proficiencie: [PERCEPTION] },
        }),
        createSpeciesFeatureFixture({
          languages: { proficiencie: [ELVISH] },
        }),
      ];

      parentSpecies.features = [
        createSpeciesFeatureFixture({
          armor: { proficiencie: [ArmorType.MEDIUM] },
        }),
        createSpeciesFeatureFixture({
          weapons: { proficiencie: [WeaponGroupName.SHORTBOW] },
        }),
        createSpeciesFeatureFixture({
          skills: { proficiencie: [INSIGHT] },
        }),
      ];
      parentSpecies.languages = { proficiencie: [COMMON] };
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
          WeaponGroupName.CLUB,
          WeaponGroupName.SHORTBOW,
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
        expect.arrayContaining([WeaponCategory.MARTIAL, WeaponGroupName.CLUB]),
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
            { id: 'bg.weapons', level: 0, value: WeaponGroupName.SHORTBOW },
          ],
          species: [],
          abilityScores: [],
          equipment: [],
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
          WeaponGroupName.CLUB,
          WeaponGroupName.SHORTBOW,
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
          abilityScores: [],
          equipment: [],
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
        expect.arrayContaining([WeaponGroupName.CLUB]),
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
          abilityScores: [],
          equipment: [],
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
          abilityScores: [],
          equipment: [],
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
  });
  describe('addSubclassProficiencies', () => {
    it('should add all subclass proficiencies except skills', () => {
      const subclass = createSublassFixture({
        proficienciesUpgrades: {
          armor: [ArmorType.HEAVY],
          tools: [THIEVES_TOOLS],
          weapons: [WeaponGroupName.BATTLEAXE],
          skills: { types: [], maxOptions: 0 },
          savingThrows: [],
        },
      });

      const character = createCharacterFixture();

      proficiencyService.addSubclassProficiencies(character, subclass);

      expect(character.proficiencies.armor).toContain(ArmorType.HEAVY);
      expect(character.proficiencies.tools).toContain(THIEVES_TOOLS);
      expect(character.proficiencies.weapons).toContain(
        WeaponGroupName.BATTLEAXE,
      );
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

  describe('clearFeatArmorProficiencies', () => {
    let character: Character;
    beforeEach(() => {
      character = createCharacterFixture({
        proficiencies: {
          skills: [INSIGHT],
          tools: [COBBLER_TOOLS],
          armor: [ArmorType.LIGHT, ArmorType.MEDIUM],
          weapons: [],
          savingThrows: [],
          languages: [],
        },
      });
    });

    it('should remove proficiency if not preserved', () => {
      proficiencyService.clearFeatArmorProficiencies(character, 'species', [
        ArmorType.LIGHT,
      ]);

      expect(character.proficiencies.armor).toEqual([ArmorType.MEDIUM]);
    });

    it('should not remove proficiency if preserved', () => {
      character.choices.classSelection = [
        { id: 'test', level: 0, value: ArmorType.LIGHT },
      ];
      proficiencyService.clearFeatArmorProficiencies(character, 'species', [
        ArmorType.LIGHT,
      ]);

      expect(character.proficiencies.armor).toEqual([ArmorType.MEDIUM]);
    });

    it('should ignore armorType not in proficiencies', () => {
      proficiencyService.clearFeatArmorProficiencies(character, 'species', [
        ArmorType.HEAVY,
      ]);

      expect(character.proficiencies.armor).toEqual([
        ArmorType.LIGHT,
        ArmorType.MEDIUM,
      ]);
    });
  });

  describe('clearFeatProficiencies', () => {
    let character: Character;
    const section = 'species';

    beforeEach(() => {
      character = createCharacterFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT, ArmorType.HEAVY],
          weapons: [WeaponGroupName.LONGSWORD],
          languages: [],
          savingThrows: [],
          skills: [],
          tools: [],
        },
      });
    });

    it('should remove proficiency from feat', () => {
      character.choices[section] = [
        { id: `feats.${FeatName.RESILIENT}`, value: ArmorType.LIGHT, level: 0 },
      ];

      proficiencyService.clearFeatProficiencies(character, section);

      expect(character.proficiencies.armor).toEqual([ArmorType.HEAVY]);
    });

    it('should remove multiple proficiencies from feat choices', () => {
      character.proficiencies.weapons = [WeaponGroupName.SHORTSWORD];
      character.choices[section] = [
        { id: `feats.${FeatName.RESILIENT}`, value: ArmorType.LIGHT, level: 0 },
        {
          id: `feats.${FeatName.SKILLED}`,
          value: WeaponGroupName.LONGSWORD,
          level: 0,
        },
      ];

      proficiencyService.clearFeatProficiencies(character, section);

      expect(character.proficiencies.armor).toEqual([ArmorType.HEAVY]);
      expect(character.proficiencies.weapons).toEqual([
        WeaponGroupName.SHORTSWORD,
      ]);
    });

    it('should keep preserved proficiencies', () => {
      character.classes = [{ name: ClassName.DRUID, edition: 2014, level: 1 }];
      character.choices[section] = [
        { id: `feats.${FeatName.RESILIENT}`, value: ArmorType.LIGHT, level: 0 },
      ];

      proficiencyService.clearFeatProficiencies(character, section);

      expect(character.proficiencies.armor).toEqual([
        ArmorType.LIGHT,
        ArmorType.HEAVY,
      ]);
    });

    it('should not change if no choice in section', () => {
      character.choices[section] = [
        { id: 'species.human', value: ArmorType.LIGHT, level: 0 },
      ];

      const before = JSON.stringify(character.proficiencies);
      proficiencyService.clearFeatProficiencies(character, section);
      expect(JSON.stringify(character.proficiencies)).toBe(before);
    });
  });

  describe('addClassLevelProficiencies', () => {
    let character: Character;
    beforeEach(() => {
      character = createCharacterFixture();
    });

    it('should add proficiencies from an upgrade whose level requirement is met', () => {
      const referenceClass = createCharacterClassFixture({
        proficienciesUpgrades: [
          {
            level: 5,
            upgrades: {
              armor: [ArmorType.HEAVY],
              tools: [THIEVES_TOOLS.name],
              weapons: [WeaponGroupName.BATTLEAXE],
            },
          },
        ],
      });

      proficiencyService.addClassLevelProficiencies(
        character,
        referenceClass,
        5,
      );

      expect(character.proficiencies.armor).toContain(ArmorType.HEAVY);
      expect(character.proficiencies.tools).toContainEqual(THIEVES_TOOLS);
      expect(character.proficiencies.weapons).toContain(
        WeaponGroupName.BATTLEAXE,
      );
    });

    it('should not add proficiencies from an upgrade whose level requirement is not yet met', () => {
      const referenceClass = createCharacterClassFixture({
        proficienciesUpgrades: [
          { level: 10, upgrades: { armor: [ArmorType.HEAVY] } },
        ],
      });

      proficiencyService.addClassLevelProficiencies(
        character,
        referenceClass,
        5,
      );

      expect(character.proficiencies.armor).not.toContain(ArmorType.HEAVY);
    });

    it('should apply every upgrade whose level requirement is met', () => {
      const referenceClass = createCharacterClassFixture({
        proficienciesUpgrades: [
          { level: 2, upgrades: { armor: [ArmorType.MEDIUM] } },
          { level: 5, upgrades: { armor: [ArmorType.HEAVY] } },
          { level: 10, upgrades: { armor: [ArmorType.SHIELDS] } },
        ],
      });

      proficiencyService.addClassLevelProficiencies(
        character,
        referenceClass,
        5,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.MEDIUM, ArmorType.HEAVY]),
      );
      expect(character.proficiencies.armor).not.toContain(ArmorType.SHIELDS);
    });

    it('should not throw when the class has no proficienciesUpgrades', () => {
      const referenceClass = createCharacterClassFixture();

      expect(() =>
        proficiencyService.addClassLevelProficiencies(
          character,
          referenceClass,
          5,
        ),
      ).not.toThrow();
    });
  });

  describe('removeHigherLevelProficiencies', () => {
    it('should remove a proficiency granted by an upgrade above the new level', () => {
      const referenceClass = createCharacterClassFixture({
        proficienciesUpgrades: [
          { level: 6, upgrades: { armor: [ArmorType.HEAVY] } },
        ],
      });
      const character = createCharacterFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT, ArmorType.HEAVY],
          weapons: [],
          savingThrows: [],
          skills: [],
          tools: [],
          languages: [],
        },
      });

      proficiencyService.removeHigherLevelProficiencies(
        character,
        referenceClass,
        5,
      );

      expect(character.proficiencies.armor).toEqual([ArmorType.LIGHT]);
    });

    it('should keep a proficiency granted by an upgrade at or below the new level', () => {
      const referenceClass = createCharacterClassFixture({
        proficienciesUpgrades: [
          { level: 5, upgrades: { armor: [ArmorType.HEAVY] } },
        ],
      });
      const character = createCharacterFixture({
        proficiencies: {
          armor: [ArmorType.LIGHT, ArmorType.HEAVY],
          weapons: [],
          savingThrows: [],
          skills: [],
          tools: [],
          languages: [],
        },
      });

      proficiencyService.removeHigherLevelProficiencies(
        character,
        referenceClass,
        5,
      );

      expect(character.proficiencies.armor).toEqual(
        expect.arrayContaining([ArmorType.LIGHT, ArmorType.HEAVY]),
      );
    });

    it('should preserve a proficiency also granted by background even if above the new level', () => {
      const referenceClass = createCharacterClassFixture({
        proficienciesUpgrades: [
          { level: 6, upgrades: { armor: [ArmorType.HEAVY] } },
        ],
      });
      const character = createCharacterFixture({
        proficiencies: {
          armor: [ArmorType.HEAVY],
          weapons: [],
          savingThrows: [],
          skills: [],
          tools: [],
          languages: [],
        },
        choices: {
          classSelection: [],
          background: [{ id: 'bg.armor', value: ArmorType.HEAVY, level: 0 }],
          species: [],
          abilityScores: [],
          equipment: [],
        },
      });

      proficiencyService.removeHigherLevelProficiencies(
        character,
        referenceClass,
        5,
      );

      expect(character.proficiencies.armor).toEqual([ArmorType.HEAVY]);
    });

    it('should not throw when the class has no proficienciesUpgrades', () => {
      const referenceClass = createCharacterClassFixture();
      const character = createCharacterFixture();

      expect(() =>
        proficiencyService.removeHigherLevelProficiencies(
          character,
          referenceClass,
          5,
        ),
      ).not.toThrow();
    });
  });
});
