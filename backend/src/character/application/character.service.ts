import { Inject, Injectable } from '@nestjs/common';
import { CharacterAssembler } from './assemblers/character.assembler';
import { AccountRepository } from 'src/account/domain/account-repository';
import { CharacterRepository } from '../domain/character-repository';
import { Character, ClassLevel } from '../domain/character';
import { randomUUID } from 'crypto';
import { AdvancementType } from '~dtos/enums/advancement-type';
import { HitPointsManagement } from '~dtos/enums/hit-points-management';
import { EncumbraceType } from '~dtos/enums/encumbrance-type';
import { UpdatePreferencesRequest } from '../api/requests/update-preferences-request';
import { ClassName } from '~dtos/enums/class-name';
import { UpdateHpRequest } from '../api/requests/update-hp-request';
import { UpdateChoiceRequest } from '../api/requests/update-choice-request';
import { Account } from 'src/account/domain/account';
import { findReferenceClass } from '~dtos/constants/utils/classes-utils';
import { CharacterChoiceService } from './character-choices.service';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { SpellRequest } from '../api/requests/spell-request';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';
import { Ability } from '~dtos/enums/ability';
import { CharacterSpellService } from './character-spells.service';
import { UpdateCharacteristicsRequest } from '../api/requests/update-characteristics-request';
import { UpdateNotesRequest } from '../api/requests/update-notes-request';
import { SpeciesName } from '~dtos/enums/species/species-name';
import { findGlobalSpecies } from '~dtos/utils/speciesUtils';
@Injectable()
export class CharacterService {
  private static readonly BASE_ABILITY_SCORE = 10;

  constructor(
    private readonly characterAssembler: CharacterAssembler,
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
    @Inject(AccountRepository)
    private readonly accountRepository: AccountRepository,
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
  ) {}

  async createCharacter(userId: string) {
    const account = await this.accountRepository.findByUserId(userId);
    const createdCharacter = await this.characterRepository.save(
      CharacterService.createNewCharacter(account),
    );
    return this.characterAssembler.toDto(createdCharacter);
  }

  async deleteCharacter(characterId: string) {
    await this.characterRepository.deleteById(characterId);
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

    const { referenceClass } = this.getReferenceClass(
      character,
      className,
      edition,
    );
    character.classes = [
      ...character.classes,
      { name: className, level: 1, edition },
    ];

    this.proficiencyService.addClassProficiencies(character, referenceClass);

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

    const { matchingClass, referenceClass } = this.getReferenceClass(
      character,
      className,
    );

    if (newLevel < matchingClass.level) {
      this.choiceService.removeHigherLevelChoices(
        character,
        referenceClass,
        newLevel,
      );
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

    const { referenceClass } = this.getReferenceClass(character, className);

    character.classes = character.classes.filter(
      (characterClass) => characterClass.name !== className,
    );

    this.proficiencyService.clearClassProficiencies(character, referenceClass);

    this.choiceService.clearAllSectionChoices(character, 'species');

    character.spells = [];
    character.spellbook = [];
    return this.updateCharacter(character);
  }

  async updateCharacterChoice(
    characterId: string,
    request: UpdateChoiceRequest,
  ) {
    const character = await this.characterRepository.findById(characterId);

    this.choiceService.updateCharacterChoice(character, request);

    return this.updateCharacter(character);
  }

  async learnSpell(characterId: string, request: SpellRequest) {
    const character = await this.characterRepository.findById(characterId);
    const referenceSpell = findReferenceSpell(request.name, request.edition);

    const shouldAddToSpellbook =
      referenceSpell.level === 0 || request.spellbook;
    const shouldAddToSpells = referenceSpell.level === 0 || !request.spellbook;

    if (shouldAddToSpellbook) {
      this.spellService.addSpell(character, request.name);
    }

    if (shouldAddToSpells) {
      this.spellService.addSpell(character, request.name);
    }

    return this.updateCharacter(character);
  }

  async removeSpell(characterId: string, request: SpellRequest) {
    const character = await this.characterRepository.findById(characterId);

    if (request.spellbook) {
      this.spellService.removeSpell(character, request.name);
    }

    this.spellService.removeSpell(character, request.name);

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => choice.value !== request.name,
    );

    return this.updateCharacter(character);
  }

  async updateCharacteristics(
    characterId: string,
    request: UpdateCharacteristicsRequest,
  ) {
    const character = await this.characterRepository.findById(characterId);

    character.characteristics = { ...character.characteristics, ...request };

    return this.updateCharacter(character);
  }

  async updateNotes(characterId: string, request: UpdateNotesRequest) {
    const character = await this.characterRepository.findById(characterId);

    character.notes = { ...character.notes, ...request };

    return this.updateCharacter(character);
  }

  async changeSpecies(
    characterId: string,
    speciesName: SpeciesName,
    edition: number,
  ) {
    const character = await this.characterRepository.findById(characterId);

    const { referenceSpecies, parentSpecies } = findGlobalSpecies({
      name: speciesName,
      edition,
    });

    character.species = { name: speciesName, edition };

    this.proficiencyService.updateSpeciesProficiencies(
      character,
      referenceSpecies,
      parentSpecies,
    );

    this.choiceService.clearAllSectionChoices(character, 'species');

    return this.updateCharacter(character);
  }

  private async updateCharacter(character: Character) {
    const updatedCharacter = await this.characterRepository.save(character);
    return this.characterAssembler.toDto(updatedCharacter);
  }

  private static createNewCharacter(account: Account): Character {
    return {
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
      background: {
        feature: null,
        characteristics: null,
      },
      characteristics: {},
      notes: {},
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
      spells: [],
      spellbook: [],
      abilityScores: {
        [Ability.STRENGTH]: this.BASE_ABILITY_SCORE,
        [Ability.DEXTERITY]: this.BASE_ABILITY_SCORE,
        [Ability.CONSTITUTION]: this.BASE_ABILITY_SCORE,
        [Ability.INTELLIGENCE]: this.BASE_ABILITY_SCORE,
        [Ability.WISDOM]: this.BASE_ABILITY_SCORE,
        [Ability.CHARISMA]: this.BASE_ABILITY_SCORE,
      },
      darkvision: 0,
      conditionAdvantage: [],
      damageResistance: [],
    };
  }

  private getReferenceClass(
    character: Character,
    className: ClassName,
    edition?: number,
  ): { matchingClass: ClassLevel; referenceClass: CharacterClass } {
    let referenceClass = findReferenceClass(className, edition);
    if (!referenceClass) {
      const matchingClass = character.classes.find(
        (classLevel) => classLevel.name === className,
      );

      referenceClass = findReferenceClass(
        matchingClass.name,
        matchingClass.edition,
      );
      return { matchingClass, referenceClass };
    }

    return { matchingClass: null, referenceClass };
  }
}
