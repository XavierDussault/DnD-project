import { Inject, Injectable } from '@nestjs/common';
import { CharacterAssembler } from './assemblers/character.assembler';
import { AccountRepository } from 'src/account/domain/account-repository';
import { CharacterRepository } from '../domain/character-repository';
import { Character, Choice } from '../domain/character';
import { randomUUID } from 'crypto';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { UpdatePreferencesRequest } from '../api/requests/update-preferences-request';
import { ClassName } from '~dtos/enums/class-name';
import { UpdateHpRequest } from '../api/requests/update-hp-request';
import { UpdateChoiceRequest } from '../api/requests/update-choice-request';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { Proficiencies } from '~dtos/dto/character-dto';
import { Skill, SKILLS } from '~dtos/constants/skills';
import {
  WeaponCategory,
  WeaponGroup,
} from '~dtos/enums/weapons/weapon-classification';
import { ALL_TOOLS, Tool } from '~dtos/enums/tools/tool';
import { Ability } from '~dtos/enums/ability';
import { ArmorType } from '~dtos/enums/armor-type';
import { ALL_LANGUAGES, Language } from '~dtos/enums/languages/languages';
import { ALL_SPELLS } from '~dtos/constants/spells/spell';
import { findMaxSpellLevel } from '~dtos/utils/spellsUtils';
@Injectable()
export class CharacterService {
  constructor(
    private readonly characterAssembler: CharacterAssembler,
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
  ) {}

  async createCharacter(userId: string) {
    const account = await this.accountRepository.findByUserId(userId);

    const newCharacter: Character = {
      id: randomUUID(),
      accountId: account.id,
      name: `${account.userName}'s character`,
      xp: 0,
      classes: [],
      preferences: {
        advancementType: AdvancementType.XP,
        hitPointType: HitPointsManagement.FIXED,
        encumbranceType: EncumbraceType.USE,
        coinWeight: false,
      },
      healthPoints: { rolledHp: 1 },
      choices: {
        classSelection: [],
        background: [],
        species: [],
      },
      proficiencies: {
        armor: [],
        weapons: [],
        tools: [],
        savingThrows: [],
        skills: [],
        languages: [],
      },
    };

    const createdCharacter = await this.characterRepository.save(newCharacter);
    return this.characterAssembler.toDto(createdCharacter);
  }

  async findMyCharacters(userId: string) {
    const account = await this.accountRepository.findByUserId(userId);
    const characters = await this.characterRepository.findByAccountId(
      account.id,
    );

    return this.characterAssembler.toDtos(characters);
  }

  async findCharacterById(characterId: string) {
    const character = await this.characterRepository.findById(characterId);

    return this.characterAssembler.toDto(character);
  }

  async updateCharacterName(userId: string, characterId: string, name: string) {
    const account = await this.accountRepository.findByUserId(userId);

    const character = await this.characterRepository.findById(characterId);

    character.name =
      name.trim().length !== 0 ? name : `${account.userName}'s character`;

    return this.updateCharacter(character);
  }

  async updateCharacterPreferences(
    characterId: string,
    request: UpdatePreferencesRequest,
  ) {
    const character = await this.characterRepository.findById(characterId);

    character.preferences.advancementType = request.advancementType;
    character.preferences.hitPointType = request.hitPointType;
    character.preferences.encumbranceType = request.encumbranceType;
    character.preferences.coinWeight = request.coinWeight;

    return this.updateCharacter(character);
  }

  async addCharacterClass(
    characterId: string,
    className: ClassName,
    edition: number,
  ) {
    const character = await this.characterRepository.findById(characterId);

    const matchingClass = CLASSES.find(
      (characterClass) =>
        characterClass.type === className && characterClass.edition === edition,
    );

    character.classes = [
      ...character.classes,
      { name: className, level: 1, edition },
    ];
    // TODO comprendre la logique de multiclass
    character.proficiencies = {
      ...character.proficiencies,
      armor: [
        ...character.proficiencies.armor,
        ...matchingClass.proficiencies.armor,
      ],
      weapons: [
        ...character.proficiencies.weapons,
        ...matchingClass.proficiencies.weapons,
      ],
      savingThrows: [
        ...character.proficiencies.savingThrows,
        ...matchingClass.proficiencies.saves,
      ],
      tools: Array.isArray(matchingClass.proficiencies.tools)
        ? [
            ...character.proficiencies.tools,
            ...matchingClass.proficiencies.tools,
          ]
        : character.proficiencies.tools,
      skills: character.proficiencies.skills,
    };

    return this.updateCharacter(character);
  }

  async updateCharacterXp(characterId: string, xp: number) {
    const character = await this.characterRepository.findById(characterId);

    character.xp = xp;

    return this.updateCharacter(character);
  }

  async updateCharacterHp(characterId: string, request: UpdateHpRequest) {
    const character = await this.characterRepository.findById(characterId);

    character.healthPoints.rolledHp = request.rolledHp;
    character.healthPoints.hpModifier = request.hpModifier ?? null;
    character.healthPoints.overrideHp = request.overrideHp ?? null;

    return this.updateCharacter(character);
  }

  async updateCharacterClassLevel(
    characterId: string,
    className: ClassName,
    newLevel: number,
  ) {
    const character = await this.characterRepository.findById(characterId);

    const matchingClass = character.classes.find(
      (characterClass) => characterClass.name === className,
    );

    if (newLevel < matchingClass.level) {
      character.choices.classSelection.forEach((choice) => {
        if (newLevel < choice.level) {
          const proficiencyKey = this.findProficiencyKey(choice.id);
          if (proficiencyKey) {
            this.updateProficiencies(character, proficiencyKey, choice.value);
          }
        }
      });
      character.choices.classSelection =
        character.choices.classSelection.filter(
          (choice) => choice.level <= newLevel,
        );

      character.choices.classSelection =
        character.choices.classSelection.filter((choice) => {
          const matchingSpell = ALL_SPELLS.find(
            (spell) => spell.name === choice.value,
          );
          const referenceClass = CLASSES.find(
            (characteClass) =>
              characteClass.type === matchingClass.name &&
              characteClass.edition === matchingClass.edition,
          );
          const maxSpellLevel = findMaxSpellLevel(referenceClass, newLevel);
          return (
            choice.id.includes('spell.') &&
            matchingSpell?.level <= maxSpellLevel
          );
        });
    }

    character.classes = character.classes.map((characterClass) =>
      characterClass.name === className
        ? { name: className, level: newLevel, edition: characterClass.edition }
        : characterClass,
    );

    return this.updateCharacter(character);
  }

  async removeCharacterClass(characterId: string, className: ClassName) {
    const character = await this.characterRepository.findById(characterId);

    const matchingClass = CLASSES.find(
      (characterClass) =>
        characterClass.type === className &&
        character.classes.find(
          (classLevel) => classLevel.edition === characterClass.edition,
        ),
    );

    character.classes = character.classes.filter(
      (characterClass) => characterClass.name !== className,
    );
    character.proficiencies.armor = character.proficiencies.armor.filter(
      (armor) => !matchingClass.proficiencies.armor.includes(armor),
    );
    character.proficiencies.weapons = character.proficiencies.weapons.filter(
      (weapons) => !matchingClass.proficiencies.weapons.includes(weapons),
    );
    character.proficiencies.tools = character.proficiencies.tools.filter(
      (tools) => {
        if (Array.isArray(matchingClass.proficiencies.tools)) {
          return !matchingClass.proficiencies.tools.includes(tools);
        }
        return matchingClass.proficiencies.tools.types.includes(tools);
      },
    );
    character.proficiencies.savingThrows =
      character.proficiencies.savingThrows.filter(
        (savingThrows) =>
          !matchingClass.proficiencies.saves.includes(savingThrows),
      );
    character.proficiencies.skills = character.proficiencies.skills.filter(
      (skills) =>
        !matchingClass.proficiencies.skillsOptions.types.includes(skills),
    );

    character.choices.classSelection.forEach((choice) => {
      const proficiencyKey = this.findProficiencyKey(choice.id);
      if (proficiencyKey) {
        this.updateProficiencies(character, proficiencyKey, choice.value);
      }
    });
    character.choices = { classSelection: [], background: [], species: [] };

    return this.updateCharacter(character);
  }

  async updateCharacterChoice(
    characterId: string,
    request: UpdateChoiceRequest,
  ) {
    const character = await this.characterRepository.findById(characterId);

    const newChoice = {
      id: request.id,
      value: request.value,
      level: request.level,
    };
    const proficiencyKey = this.findProficiencyKey(request.id);

    const existingChoice: Choice | undefined = character.choices[
      request.section
    ].find((choice: Choice) => choice.id === newChoice.id);

    if (existingChoice) {
      this.updateChoices(character, request.section, request.id, request.value);
      if (proficiencyKey) {
        this.updateProficiencies(
          character,
          proficiencyKey,
          existingChoice.value,
          request.value,
        );
      }
    } else {
      character.choices[request.section].push(newChoice);
      if (proficiencyKey) {
        this.addProficiency(character, proficiencyKey, newChoice.value);
      }
    }

    return this.updateCharacter(character);
  }

  private async updateCharacter(character: Character) {
    const updatedCharacter = await this.characterRepository.save(character);

    return this.characterAssembler.toDto(updatedCharacter);
  }

  private findProficiencyKey(input: string) {
    const keys = Object.keys({
      armor: [],
      savingThrows: [],
      skills: [],
      tools: [],
      weapons: [],
      languages: [],
    } as Proficiencies) as (keyof Proficiencies)[];

    return keys.find((key) => input.includes(key));
  }

  private updateProficiencies(
    character: Character,
    key: string,
    oldValue: string,
    newValue?: string,
  ) {
    const sources = {
      tools: ALL_TOOLS,
      skills: SKILLS,
      languages: ALL_LANGUAGES,
    };
    const source = sources[key] || null;

    const proficiencyList = character.proficiencies[key];

    if (source) {
      character.proficiencies[key] = newValue
        ? proficiencyList.map((item) =>
            item.name === oldValue
              ? source.find(
                  (proficiency: Skill | Tool | Language) =>
                    proficiency.name === newValue,
                )
              : item,
          )
        : proficiencyList.filter((item) => item.name !== oldValue);
    } else {
      character.proficiencies[key] = newValue
        ? proficiencyList.map((item) => (item === oldValue ? newValue : item))
        : proficiencyList.filter((item) => item !== oldValue);
    }
  }

  private addProficiency(character: Character, key: string, value: string) {
    const sources = {
      tools: ALL_TOOLS,
      skills: SKILLS,
      languages: ALL_LANGUAGES,
    };
    const source = sources[key] || null;

    if (source) {
      const proficiency = source.find((item) => item.name === value);
      if (proficiency) {
        character.proficiencies[key].push(proficiency);
      }
    } else {
      character.proficiencies[key].push(
        value as ArmorType | Ability | WeaponCategory | WeaponGroup,
      );
    }
  }

  private updateChoices(
    character: Character,
    section: string,
    id: string,
    newValue?: string,
  ) {
    const choices: Choice[] = character.choices[section];
    const oldValue = choices.find((choice) => choice.id === id)?.value;
    character.choices[section] = newValue
      ? choices.map((choice: Choice) =>
          choice.id === id ? { ...choice, value: newValue } : choice,
        )
      : this.removeChildrenChoices(id, choices, oldValue);
  }

  private removeChildrenChoices(
    id: string,
    choices: Choice[],
    oldValue?: string,
  ) {
    if (oldValue === 'Humanoid') {
      return choices.filter(
        (choice) => !choice.id.includes('humanoid') && choice.id !== id,
      );
    }
    return choices.filter((choice: Choice) => choice.id !== id);
  }
}
