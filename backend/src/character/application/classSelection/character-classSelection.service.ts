import { Inject, Injectable } from '@nestjs/common';
import { XP_TABLE } from '~dtos/constants/xp-table';
import { ClassName } from '~dtos/enums/class-name';
import { CharacterClass } from '~dtos/types/character-class.type';
import {
  findChosenSubclass,
  findReferenceClass,
  getReferenceClass,
} from '~dtos/utils/classNameUtils';
import { findReferenceSpell } from '~dtos/utils/spellsUtils';
import { SpellRequest } from '../../api/requests/spell-request';
import { UpdateHpRequest } from '../../api/requests/update-hp-request';
import { Character } from '../../domain/character';
import { CharacterActionUsageService } from '../character-action-usage.service';
import { CharacterProficiencyService } from '../character-proficiencies.service';
import { CharacterChoiceService } from '../choice/character-choices.service';
import { CharacterSpellService } from './spells/character-spells.service';
@Injectable()
export class CharacterClassSelectionService {
  constructor(
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
    @Inject(CharacterActionUsageService)
    private readonly actionUsageService: CharacterActionUsageService,
  ) {}

  async addCharacterClass(
    character: Character,
    className: ClassName,
    edition: number,
  ) {
    const { referenceClass } = getReferenceClass(
      { ...character, hitDice: [], name: '' },
      className,
      edition,
    );
    character.classes = [
      ...character.classes,
      { name: className, level: 1, edition },
    ];

    this.proficiencyService.addClassProficiencies(character, referenceClass);

    const totalClassLevel = this.getTotalClassLevel(character);
    this.updateCharacterXp(character, XP_TABLE[totalClassLevel - 1]);
    this.actionUsageService.reconcileCharacterActionUsages(character);
  }

  async updateCharacterXp(character: Character, xp: number) {
    const { level, proficiencyBonus } = this.getLevelInfo(xp);

    character.xp = xp;
    character.maxLevel = level;
    character.proficiencyBonus = proficiencyBonus;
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
    const { matchingClass, referenceClass } = getReferenceClass(
      { ...character, hitDice: [], name: '' },
      className,
    );

    const previousTotalLevel = this.getTotalClassLevel(character);

    character.classes = character.classes.map((characterClass) =>
      characterClass.name === className
        ? { name: className, level: newLevel, edition: characterClass.edition }
        : characterClass,
    );

    if (newLevel < matchingClass.level) {
      this.choiceService.removeHigherLevelChoices(
        character,
        referenceClass,
        newLevel,
      );
      this.proficiencyService.removeHigherLevelProficiencies(
        character,
        referenceClass,
        newLevel,
      );
    } else {
      this.proficiencyService.addClassLevelProficiencies(
        character,
        referenceClass,
        newLevel,
      );
    }
    this.actionUsageService.reconcileCharacterActionUsages(character);

    const totalClassLevel = this.getTotalClassLevel(character);

    const isLoweringHighestLevel =
      totalClassLevel < previousTotalLevel &&
      previousTotalLevel >= character.maxLevel;

    if (isLoweringHighestLevel || totalClassLevel > character.maxLevel) {
      this.updateCharacterXp(character, XP_TABLE[totalClassLevel - 1]);
    }
  }

  async removeCharacterClass(character: Character, className: ClassName) {
    const { referenceClass } = getReferenceClass(
      { ...character, hitDice: [], name: '' },
      className,
    );

    const [previousFirstClass] = character.classes;
    const removedSpellClasses = this.getSpellClasses(character, referenceClass);

    character.classes = character.classes.filter(
      (characterClass) => characterClass.name !== className,
    );

    const removedChoices = this.choiceService.removeClassChoices(
      character,
      className,
    );
    this.proficiencyService.clearClassProficiencies(
      character,
      referenceClass,
      removedChoices,
    );
    this.proficiencyService.removeHigherLevelProficiencies(
      character,
      referenceClass,
      0,
    );

    this.addNewFirstClassProficiencies(character, previousFirstClass.name);

    const isKeptSpell = ({ className: spellClass }: Character['spells'][0]) =>
      character.classes.some(({ name }) => name === spellClass) ||
      !removedSpellClasses.includes(spellClass);
    character.spells = character.spells.filter(isKeptSpell);
    character.spellbook = character.spellbook.filter(isKeptSpell);

    const totalClassLevel = this.getTotalClassLevel(character);
    this.updateCharacterXp(character, XP_TABLE[totalClassLevel - 1] ?? 0);

    this.choiceService.removeInvalidChoices(character);
    this.actionUsageService.reconcileCharacterActionUsages(character);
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
        request.className,
      );
    }

    if (shouldAddToSpells) {
      character.spells = this.spellService.addSpell(
        character.spells,
        request.name,
        request.className,
      );
    }
  }

  async removeSpell(character: Character, request: SpellRequest) {
    if (request.spellbook) {
      character.spellbook = this.spellService.removeSpell(
        character.spellbook,
        request.name,
        request.className,
      );
    }
    character.spells = this.spellService.removeSpell(
      character.spells,
      request.name,
      request.className,
    );

    character.choices.classSelection = character.choices.classSelection.filter(
      (choice) => choice.value !== request.name,
    );

    this.choiceService.removeInvalidChoices(character);
  }

  private addNewFirstClassProficiencies(
    character: Character,
    previousFirstClassName: ClassName,
  ) {
    const [firstClass] = character.classes;
    if (!firstClass || firstClass.name === previousFirstClassName) {
      return;
    }

    this.proficiencyService.addClassProficiencies(
      character,
      findReferenceClass(firstClass.name, firstClass.edition),
    );
  }

  private getSpellClasses(
    character: Character,
    referenceClass: CharacterClass,
  ): ClassName[] {
    const subclass = findChosenSubclass(character.choices, referenceClass);
    return [
      referenceClass.type,
      ...(subclass?.spellCastingClass ? [subclass.spellCastingClass] : []),
    ];
  }

  private getTotalClassLevel(character: Character) {
    return character.classes.reduce((sum, { level }) => sum + level, 0);
  }

  private getLevelInfo(xp: number) {
    let level = 20;

    for (let i = 0; i < XP_TABLE.length; i += 1) {
      if (xp >= XP_TABLE[i]) {
        level = i + 1;
      }
    }

    const proficiencyBonus = Math.ceil(level / 4) + 1;
    return { level, proficiencyBonus };
  }
}
