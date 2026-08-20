import { CharacterSheetAssembler } from 'src/characterSheet/application/assemblers/characterSheet.assembler';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { Ability } from '~dtos/enums/ability';
import { DamageType } from '~dtos/enums/damage-type';
import { DefenseCategory } from '~dtos/enums/defense-category';
import { DefenseType } from '~dtos/enums/defense-type';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

describe('CharacterSheetAssembler', () => {
  let assembler: CharacterSheetAssembler;

  beforeEach(() => {
    assembler = new CharacterSheetAssembler();
  });

  it('should map all character sheet fields to DTO', () => {
    const characterSheet = {
      id: 'sheet-1',
      characterId: 'character-1',
      heroicInspiration: true,

      hitPoints: {
        currentHP: 20,
        temporaryHP: 5,
        maxHpModifier: 2,
        deathSaves: {
          success: 1,
          failure: 0,
        },
      },

      speeds: {
        [SpeedType.WALKING]: {
          speed: 30,
        },
        [SpeedType.BURROWING]: {
          speed: 0,
        },
        [SpeedType.CLIMBING]: {
          speed: 0,
        },
        [SpeedType.FLYING]: {
          speed: 0,
        },
        [SpeedType.SWIMMING]: {
          speed: 0,
        },
        display: SpeedType.WALKING,
      },

      initiative: {
        modifier: 3,
        abilityModifier: Ability.DEXTERITY,
        notes: 'Fast reflexes',
      },

      armorClass: {
        currentAC: {
          score: 15,
        },
        baseAC: {
          score: 12,
        },
        magicBonuses: {
          score: 2,
        },
        additionalBonus: {
          score: 1,
        },
      },

      defenses: {
        [DefenseType.RESISTANCE]: [
          {
            key: DamageType.FIRE,
            category: DefenseCategory.DAMAGE,
          },
        ],
        [DefenseType.IMMUNITY]: [],
        [DefenseType.VULNERABILITY]: [],
      },

      conditions: {
        Blinded: false,
        Charmed: false,
        Deafened: false,
        Frightened: false,
        Grappled: false,
        Incapacitated: false,
        Invisible: false,
        Paralyzed: false,
        Petrified: false,
        Poisoned: false,
        Prone: false,
        Restrained: false,
        Stunned: false,
        Unconscious: false,
        exhaustionLevel: 0,
      },

      savingThrows: {
        [Ability.DEXTERITY]: {
          overrideScore: {
            score: 3,
          },
          magicBonus: {},
          additionalBonus: {},
          proficiencyLevel: {},
        },
      },

      senses: {
        passivePerception: {
          score: 15,
        },
        passiveInvestigation: {
          score: 12,
        },
        passiveInsight: {
          score: 13,
        },
        Blindsight: {
          range: 0,
        },
        Darkvision: {
          range: 60,
        },
        Tremorsense: {
          range: 0,
        },
        Truesight: {
          range: 0,
        },
      },

      skills: {
        [SkillName.ACROBATICS]: {
          overrideScore: {
            score: 5,
          },
          additionalBonus: {},
          magicBonus: {},
          proficiencyLevel: {},
          statOverride: {},
        },
      },

      proficiencies: {
        armor: [],
        weapons: [],
        tools: [],
        languages: [],
      },
    } as CharacterSheet;

    const dto = assembler.toDto(characterSheet);

    expect(dto.id).toBe(characterSheet.id);
    expect(dto.characterId).toBe(characterSheet.characterId);
    expect(dto.heroicInspiration).toBe(characterSheet.heroicInspiration);
    expect(dto.hitPoints).toBe(characterSheet.hitPoints);
    expect(dto.speeds).toBe(characterSheet.speeds);
    expect(dto.initiative).toBe(characterSheet.initiative);
    expect(dto.armorClass).toBe(characterSheet.armorClass);
    expect(dto.defenses).toBe(characterSheet.defenses);
    expect(dto.conditions).toBe(characterSheet.conditions);
    expect(dto.savingThrows).toBe(characterSheet.savingThrows);
    expect(dto.senses).toBe(characterSheet.senses);
    expect(dto.skills).toBe(characterSheet.skills);
    expect(dto.proficiencies).toBe(characterSheet.proficiencies);
  });
});
