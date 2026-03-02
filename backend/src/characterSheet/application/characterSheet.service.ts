import { Injectable } from '@nestjs/common';
import { Ability } from '~dtos/enums/ability';
import { ProficiencyLevel } from '~dtos/enums/Proficiency-level';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';
import { CharacterSheet } from '../domain/character-sheet';
import { CharacterSheetNotFoundException } from '../domain/exceptions/character-not-found-exception';
import { CharacterSheetAssembler } from './assemblers/characterSheet.assembler';

const createScoreAndNotes = () => ({ score: null, notes: null });
const createSpeedEntry = () => ({ speed: null, notes: null });
const createAbilityModifier = () => ({
  additionalBonus: createScoreAndNotes(),
  magicBonus: createScoreAndNotes(),
  overrideScore: createScoreAndNotes(),
  proficiencyLevel: null,
});
const createSkillEntry = () => ({
  additionalBonus: createScoreAndNotes(),
  magicBonus: createScoreAndNotes(),
  overrideScore: createScoreAndNotes(),
  proficiencyLevel: null,
  statOverride: { ability: null, notes: null },
});
const createRangeSense = () => ({ range: null, notes: null });

const ABILITIES = [
  'Strength',
  'Dexterity',
  'Charisma',
  'Constitution',
  'Intelligence',
  'Wisdom',
] as const;
const SKILLS = [
  'Acrobatics',
  'Animal Handling',
  'Arcana',
  'Athletics',
  'Deception',
  'History',
  'Insight',
  'Intimidation',
  'Investigation',
  'Medicine',
  'Nature',
  'Perception',
  'Performance',
  'Persuasion',
  'Religion',
  'Sleight of Hand',
  'Stealth',
  'Survival',
] as const;
const CONDITIONS = {
  Blinded: false,
  Charmed: false,
  Deafened: false,
  exhaustionLevel: 0,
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
};

@Injectable()
export class CharacterSheetService {
  constructor(
    private readonly characterSheetAssembler: CharacterSheetAssembler,
  ) {}

  createCharacterSheet(newCharacterId: string): CharacterSheet {
    return {
      id: 'characterSheetId',
      characterId: newCharacterId,
      heroicInspiration: false,
      hitPoints: {
        currentHP: 3,
        temporaryHP: null,
        maxHpModifier: null,
      },
      speeds: {
        ...Object.fromEntries(
          Object.values(SpeedType).map((speed) => [speed, createSpeedEntry()]),
        ),
        display: SpeedType.WALKING,
      } as Record<SpeedType, { speed?: number; notes?: string }> & {
        display: SpeedType;
      },
      initiative: {
        modifier: null,
        abilityModifier: null,
        notes: null,
      },
      armorClass: {
        currentAC: createScoreAndNotes(),
        baseAC: createScoreAndNotes(),
        magicBonuses: createScoreAndNotes(),
        additionalBonus: createScoreAndNotes(),
      },
      conditions: { ...CONDITIONS },
      savingThrows: Object.fromEntries(
        Object.values(Ability).map((ability) => [
          ability,
          createAbilityModifier(),
        ]),
      ) as Record<
        Ability,
        {
          overrideScore: { score?: number; notes?: string };
          magicBonus: { score?: number; notes?: string };
          additionalBonus: { score?: number; notes?: string };
          proficiencyLevel?: ProficiencyLevel;
        }
      >,
      senses: {
        passivePerception: createScoreAndNotes(),
        passiveInvestigation: createScoreAndNotes(),
        passiveInsight: createScoreAndNotes(),
        blindsight: createRangeSense(),
        darkvision: createRangeSense(),
        tremorsense: createRangeSense(),
        truesight: createRangeSense(),
      },
      skills: Object.fromEntries(
        Object.values(SkillName).map((skill) => [skill, createSkillEntry()]),
      ) as Record<
        SkillName,
        {
          additionalBonus: { score?: number; notes?: string };
          magicBonus: { score?: number; notes?: string };
          overrideScore: { score?: number; notes?: string };
          proficiencyLevel?: ProficiencyLevel;
          statOverride: { ability: Ability | null; notes: string | null };
        }
      >,
    };
  }

  async findCharacterSheetById(characterId: string) {
    const character = this.getCharacterSheet(characterId);

    return this.characterSheetAssembler.toDto(character);
  }

  private getCharacterSheet(characterSheetId: string): CharacterSheet {
    const characterSheet: CharacterSheet = {
      id: characterSheetId,
      characterId: 'characterId',
      heroicInspiration:false,
      hitPoints: {
        currentHP: 3,
        temporaryHP: null,
        maxHpModifier: null,
      },
      speeds: {
        ...Object.fromEntries(
          Object.values(SpeedType).map((speed) => [speed, createSpeedEntry()]),
        ),
        display: SpeedType.WALKING,
      } as Record<SpeedType, { speed?: number; notes?: string }> & {
        display: SpeedType;
      },
      initiative: {
        modifier: null,
        abilityModifier: null,
        notes: null,
      },
      armorClass: {
        currentAC: createScoreAndNotes(),
        baseAC: createScoreAndNotes(),
        magicBonuses: createScoreAndNotes(),
        additionalBonus: createScoreAndNotes(),
      },
      conditions: { ...CONDITIONS },
      savingThrows: Object.fromEntries(
        Object.values(Ability).map((ability) => [
          ability,
          createAbilityModifier(),
        ]),
      ) as Record<
        Ability,
        {
          overrideScore: { score?: number; notes?: string };
          magicBonus: { score?: number; notes?: string };
          additionalBonus: { score?: number; notes?: string };
          proficiencyLevel?: ProficiencyLevel;
        }
      >,
      senses: {
        passivePerception: createScoreAndNotes(),
        passiveInvestigation: createScoreAndNotes(),
        passiveInsight: createScoreAndNotes(),
        blindsight: createRangeSense(),
        darkvision: createRangeSense(),
        tremorsense: createRangeSense(),
        truesight: createRangeSense(),
      },
      skills: Object.fromEntries(
        Object.values(SkillName).map((skill) => [skill, createSkillEntry()]),
      ) as Record<
        SkillName,
        {
          additionalBonus: { score?: number; notes?: string };
          magicBonus: { score?: number; notes?: string };
          overrideScore: { score?: number; notes?: string };
          proficiencyLevel?: ProficiencyLevel;
          statOverride: { ability: Ability | null; notes: string | null };
        }
      >,
    };

    if (!characterSheet) {
      throw new CharacterSheetNotFoundException();
    }

    return characterSheet;
  }
}
