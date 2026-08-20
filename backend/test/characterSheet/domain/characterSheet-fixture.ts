import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { Ability } from '~dtos/enums/ability';
import { Condition } from '~dtos/enums/conditions';
import { DefenseType } from '~dtos/enums/defense-type';
import { SightType } from '~dtos/enums/sight-type';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';

export function createCharacterSheetFixture(
  characterSheet?: Partial<CharacterSheet>,
): CharacterSheet {
  return {
    id: 'character-sheet-id',
    characterId: 'character-id',

    heroicInspiration: false,

    hitPoints: {
      currentHP: 0,
      temporaryHP: 0,
      deathSaves: {
        success: 0,
        failure: 0,
      },
    },

    speeds: {
      [SpeedType.WALKING]: {
        speed: 30,
      },
      [SpeedType.CLIMBING]: {
        speed: 0,
      },
      [SpeedType.SWIMMING]: {
        speed: 0,
      },
      [SpeedType.FLYING]: {
        speed: 0,
      },
      [SpeedType.BURROWING]: {
        speed: 0,
      },
      display: SpeedType.WALKING,
    },

    initiative: {},

    armorClass: {
      currentAC: {},
      baseAC: {},
      magicBonuses: {},
      additionalBonus: {},
    },

    defenses: {
      [DefenseType.RESISTANCE]: [],
      [DefenseType.IMMUNITY]: [],
      [DefenseType.VULNERABILITY]: [],
    },

    conditions: {
      [Condition.BLINDED]: false,
      [Condition.CHARMED]: false,
      [Condition.DEAFENED]: false,
      [Condition.FRIGHTENED]: false,
      [Condition.GRAPPLED]: false,
      [Condition.INCAPACITATED]: false,
      [Condition.INVISIBLE]: false,
      [Condition.PARALYZED]: false,
      [Condition.PETRIFIED]: false,
      [Condition.POISONED]: false,
      [Condition.PRONE]: false,
      [Condition.RESTRAINED]: false,
      [Condition.STUNNED]: false,
      [Condition.UNCONSCIOUS]: false,
      exhaustionLevel: 0,
    },

    savingThrows: {
      [Ability.STRENGTH]: createSavingThrowFixture(),
      [Ability.DEXTERITY]: createSavingThrowFixture(),
      [Ability.CONSTITUTION]: createSavingThrowFixture(),
      [Ability.INTELLIGENCE]: createSavingThrowFixture(),
      [Ability.WISDOM]: createSavingThrowFixture(),
      [Ability.CHARISMA]: createSavingThrowFixture(),
    },

    senses: {
      passivePerception: {},
      passiveInvestigation: {},
      passiveInsight: {},

      [SightType.DARKVISION]: {},
      [SightType.BLINDSIGHT]: {},
      [SightType.TREMORSENSE]: {},
      [SightType.TRUESIGHT]: {},
    },

    skills: {
      [SkillName.ACROBATICS]: createSkillFixture(),
      [SkillName.ANIMAL_HANDLING]: createSkillFixture(),
      [SkillName.ARCANA]: createSkillFixture(),
      [SkillName.ATHLETICS]: createSkillFixture(),
      [SkillName.DECEPTION]: createSkillFixture(),
      [SkillName.HISTORY]: createSkillFixture(),
      [SkillName.INSIGHT]: createSkillFixture(),
      [SkillName.INTIMIDATION]: createSkillFixture(),
      [SkillName.INVESTIGATION]: createSkillFixture(),
      [SkillName.MEDICINE]: createSkillFixture(),
      [SkillName.NATURE]: createSkillFixture(),
      [SkillName.PERCEPTION]: createSkillFixture(),
      [SkillName.PERFORMANCE]: createSkillFixture(),
      [SkillName.PERSUASION]: createSkillFixture(),
      [SkillName.RELIGION]: createSkillFixture(),
      [SkillName.SLEIGHT_OF_HAND]: createSkillFixture(),
      [SkillName.STEALTH]: createSkillFixture(),
      [SkillName.SURVIVAL]: createSkillFixture(),
    },

    proficiencies: {
      armor: [],
      weapons: [],
      tools: [],
      languages: [],
    },

    ...characterSheet,
  };
}

function createSkillFixture() {
  return {
    overrideScore: {},
    magicBonus: {},
    additionalBonus: {},
    proficiencyLevel: {},
    statOverride: {},
  };
}

function createSavingThrowFixture() {
  return {
    overrideScore: {},
    magicBonus: {},
    additionalBonus: {},
    proficiencyLevel: {},
  };
}
