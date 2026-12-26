import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Ability } from '~dtos/enums/ability';
import { DefenseType } from '~dtos/enums/defense-type';
import { SkillName } from '~dtos/enums/skill-name';
import { SpeedType } from '~dtos/enums/speed-type';
import { AddDefenseRequest } from '../api/requests/add-defense-request';
import { AddProficiencyRequest } from '../api/requests/add-proficiency-request';
import { UpdateCharacterSheetRequest } from '../api/requests/update-characterSheet-request';
import {
  CharacterDefenses,
  CharacterProficiencies,
  CharacterSheet,
  OverrideSavingThrow,
  OverrideSkill,
  ProficiencySection,
} from '../domain/characterSheet';
import { CharacterSheetRepository } from '../domain/characterSheet.repository';
import { CharacterSheetAssembler } from './assemblers/characterSheet.assembler';

const createScoreAndNotes = () => ({ score: null, notes: null });
const createSpeedEntry = () => ({ speed: null, notes: null });
const createAbilityModifier = () => ({
  additionalBonus: createScoreAndNotes(),
  magicBonus: createScoreAndNotes(),
  overrideScore: createScoreAndNotes(),
  proficiencyLevel: { level: null, notes: null },
});
const createSkillEntry = () => ({
  additionalBonus: createScoreAndNotes(),
  magicBonus: createScoreAndNotes(),
  overrideScore: createScoreAndNotes(),
  proficiencyLevel: { level: null, notes: null },
  statOverride: { ability: null, notes: null },
});
const createRangeSense = () => ({ range: 0, notes: null });

const CONDITIONS = {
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
};

@Injectable()
export class CharacterSheetService {
  constructor(
    private readonly characterSheetAssembler: CharacterSheetAssembler,
    @Inject(CharacterSheetRepository)
    private readonly characterSheetRepository: CharacterSheetRepository,
  ) {}

  createCharacterSheet(newCharacterId: string): CharacterSheet {
    const newCharacterSheet = {
      id: randomUUID(),
      characterId: newCharacterId,
      heroicInspiration: false,
      hitPoints: {
        currentHP: null,
        temporaryHP: 0,
        maxHpModifier: null,
        deathSaves: { success: 0, failure: 0 },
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
      defenses: {
        [DefenseType.RESISTANCE]: [],
        [DefenseType.IMMUNITY]: [],
        [DefenseType.VULNERABILITY]: [],
      },
      conditions: { ...CONDITIONS, exhaustionLevel: 0 },
      savingThrows: Object.fromEntries(
        Object.values(Ability).map((ability) => [
          ability,
          createAbilityModifier(),
        ]),
      ) as Record<Ability, OverrideSavingThrow>,
      senses: {
        passivePerception: createScoreAndNotes(),
        passiveInvestigation: createScoreAndNotes(),
        passiveInsight: createScoreAndNotes(),
        Blindsight: createRangeSense(),
        Darkvision: createRangeSense(),
        Tremorsense: createRangeSense(),
        Truesight: createRangeSense(),
      },
      skills: Object.fromEntries(
        Object.values(SkillName).map((skill) => [skill, createSkillEntry()]),
      ) as Record<SkillName, OverrideSkill>,
      proficiencies: {
        armor: [],
        weapons: [],
        tools: [],
        languages: [],
      },
    } satisfies CharacterSheet;
    this.characterSheetRepository.save(newCharacterSheet);
    return this.characterSheetAssembler.toDto(newCharacterSheet);
  }

  async findCharacterSheetById(characterSheetId: string) {
    const characterSheet =
      await this.characterSheetRepository.findById(characterSheetId);

    return this.characterSheetAssembler.toDto(characterSheet);
  }

  async updateCharacterSheet(
    characterSheetId: string,
    updateData: UpdateCharacterSheetRequest,
  ) {
    return this.getAndUpdateCharacterSheet(
      characterSheetId,
      (characterSheet) => {
        Object.assign(
          characterSheet,
          this.deepMerge(characterSheet, updateData),
        );
      },
    );
  }

  async addProficiency<T extends ProficiencySection>(
    characterSheetId: string,
    section: T,
    proficiency: AddProficiencyRequest,
  ): Promise<CharacterSheet> {
    return this.getAndUpdateCharacterSheet(
      characterSheetId,
      (characterSheet) => {
        const current = characterSheet.proficiencies[section];
        characterSheet.proficiencies = this.setProficiencySection(
          characterSheet.proficiencies,
          section,
          [...current, proficiency] as CharacterProficiencies[T],
        );
      },
    );
  }

  async removeProficiency<T extends ProficiencySection>(
    characterSheetId: string,
    section: T,
    index: number,
  ): Promise<CharacterSheet> {
    return this.getAndUpdateCharacterSheet(
      characterSheetId,
      (characterSheet) => {
        const list = [...characterSheet.proficiencies[section]];
        list.splice(index, 1);
        characterSheet.proficiencies = this.setProficiencySection(
          characterSheet.proficiencies,
          section,
          list as CharacterProficiencies[T],
        );
      },
    );
  }

  async addDefense(
    characterSheetId: string,
    section: DefenseType,
    defense: AddDefenseRequest,
  ): Promise<CharacterSheet> {
    return this.getAndUpdateCharacterSheet(
      characterSheetId,
      (characterSheet) => {
        const current = characterSheet.defenses[section];
        characterSheet.defenses = this.setDefenseSection(
          characterSheet.defenses,
          section,
          [...current, defense] as CharacterDefenses[DefenseType],
        );
      },
    );
  }

  async removeDefense(
    characterSheetId: string,
    section: DefenseType,
    index: number,
  ): Promise<CharacterSheet> {
    return this.getAndUpdateCharacterSheet(
      characterSheetId,
      (characterSheet) => {
        const list = [...characterSheet.defenses[section]];
        list.splice(index, 1);
        characterSheet.defenses = this.setDefenseSection(
          characterSheet.defenses,
          section,
          list as CharacterDefenses[DefenseType],
        );
      },
    );
  }

  private async getAndUpdateCharacterSheet(
    characterSheetId: string,
    operation: (characterSheet: CharacterSheet) => void | Promise<void>,
  ): Promise<CharacterSheet> {
    const characterSheet =
      await this.characterSheetRepository.findById(characterSheetId);

    await operation(characterSheet);

    const updatedCharacterSheet =
      await this.characterSheetRepository.save(characterSheet);

    return this.characterSheetAssembler.toDto(updatedCharacterSheet);
  }

  private deepMerge(
    target: CharacterSheet,
    source: UpdateCharacterSheetRequest,
  ): CharacterSheet {
    const output = { ...target };

    for (const key in source) {
      if (source[key] !== undefined) {
        if (this.isObject(source[key]) && !Array.isArray(source[key])) {
          output[key] = this.deepMerge(output[key] || {}, source[key]);
        } else {
          output[key] = source[key];
        }
      }
    }

    return output;
  }

  private isObject(item): boolean {
    return item && typeof item === 'object' && !Array.isArray(item);
  }

  private setProficiencySection<T extends ProficiencySection>(
    proficiencies: CharacterProficiencies,
    section: T,
    list: CharacterProficiencies[T],
  ): CharacterProficiencies {
    return {
      ...proficiencies,
      [section]: list,
    } as CharacterProficiencies;
  }

  private setDefenseSection(
    defenses: CharacterDefenses,
    section: DefenseType,
    list: CharacterDefenses[DefenseType],
  ): CharacterDefenses {
    return {
      ...defenses,
      [section]: list,
    } as CharacterDefenses;
  }
}
