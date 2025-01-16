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

    character.classes = [...character.classes, { name: className, level: 1 }];
    // TODO comprendre la logique de multiclass
    character.proficiencies = {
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
    level: number,
  ) {
    const character = await this.characterRepository.findById(characterId);

    character.classes = character.classes.map((characterClass) =>
      characterClass.name === className
        ? { name: className, level }
        : characterClass,
    );

    return this.updateCharacter(character);
  }

  async removeCharacterClass(characterId: string, className: ClassName) {
    const character = await this.characterRepository.findById(characterId);

    // TODO vérifier la version de la classe à la suppression
    const matchingClass = CLASSES.find(
      (characterClass) => characterClass.type === className,
    );

    character.classes = character.classes.filter(
      (characterClass) => characterClass.name !== className,
    );
    character.choices = { classSelection: [], background: [], species: [] };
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
    return this.updateCharacter(character);
  }

  async updateCharacterChoice(
    characterId: string,
    request: UpdateChoiceRequest,
  ) {
    const character = await this.characterRepository.findById(characterId);

    const newChoice = { id: request.id, value: request.value };

    if (
      character.choices[request.section].find(
        (choice: Choice) => choice.id === newChoice.id,
      )
    ) {
      character.choices[request.section] = character.choices[
        request.section
      ].map((choice: Choice) =>
        choice.id === request.id ? newChoice : choice,
      );
    } else {
      character.choices[request.section].push(newChoice);
    }

    return this.updateCharacter(character);
  }

  private async updateCharacter(character: Character) {
    const updatedCharacter = await this.characterRepository.save(character);

    return this.characterAssembler.toDto(updatedCharacter);
  }
}
