import { Inject, Injectable } from '@nestjs/common';
import { Character, ClassLevel } from '../domain/character';
import { ClassName } from '~dtos/enums/class-name';
import { UpdateHpRequest } from '../api/requests/update-hp-request';
import { findReferenceClass } from '~dtos/utils/classNameUtils';
import { CharacterProficiencyService } from './character-proficiencies.service';
import { CharacterClass } from '~dtos/constants/classes/character-class';
import { SpellRequest } from '../api/requests/spell-request';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';
import { CharacterSpellService } from './character-spells.service';
import { CharacterChoiceService } from './character-choices.service';
@Injectable()
export class CharacterClassSelectionService {
  constructor(
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
  ) {}

  async addCharacterClass(
    character: Character,
    className: ClassName,
    edition: number,
  ) {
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
  }

  async updateCharacterXp(character: Character, xp: number) {
    // should update max level available
    //TODO add character.maxLevel
    character.xp = xp;
  }

  async updateCharacterHp(character: Character, request: UpdateHpRequest) {
    character.healthPoints.rolledHp = request.rolledHp;
    character.healthPoints.hpModifier = request.hpModifier ?? null;
    character.healthPoints.overrideHp = request.overrideHp ?? null;
  }

  async updateCharacterClassLevel(
    character: Character,
    className: ClassName,
    newLevel: number,
  ) {
    // should update xp/maxLevel if totalLevel > maxLevel
    // xp = 950/lv3  newLevel = 5 => change XP +maxLevel
    // xp = 950/lv3  newLevel = 3 => keep Xp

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
  }

  async removeCharacterClass(character: Character, className: ClassName) {
    const { referenceClass } = this.getReferenceClass(character, className);

    character.classes = character.classes.filter(
      (characterClass) => characterClass.name !== className,
    );

    this.proficiencyService.clearClassProficiencies(character, referenceClass);

    this.choiceService.clearAllSectionChoices(character, 'classSelection');

    character.spells = [];
    character.spellbook = [];
  }

  async learnSpell(character: Character, request: SpellRequest) {
    const referenceSpell = findReferenceSpell(request.name, request.edition);

    const shouldAddToSpellbook =
      referenceSpell.level === 0 || request.spellbook;
    const shouldAddToSpells = referenceSpell.level === 0 || !request.spellbook;

    if (shouldAddToSpellbook) {
      character.spellbook = this.spellService.addSpell(
        character.spellbook,
        request.name,
      );
    }

    if (shouldAddToSpells) {
      character.spells = this.spellService.addSpell(
        character.spells,
        request.name,
      );
    }
  }

  async removeSpell(character: Character, request: SpellRequest) {
    if (!request.spellbook) {
      character.spells = this.spellService.removeSpell(
        character.spells,
        request.name,
      );
    }
    character.spellbook = this.spellService.removeSpell(
      character.spellbook,
      request.name,
    );

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => choice.value !== request.name,
    );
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
