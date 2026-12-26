import { Inject, Injectable } from '@nestjs/common';
import { XP_TABLE } from '~dtos/constants/xp-table';
import { ClassName } from '~dtos/enums/class-name';
import { CharacterClass, ClassFeature } from '~dtos/types/character-class.type';
import { getReferenceClass } from '~dtos/utils/classNameUtils';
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

    const totalClassLevel = character.classes.reduce(
      (sum, classLevel) => sum + classLevel.level,
      0,
    );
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
      this.removeAbilityScoreIncreases(
        character,
        referenceClass,
        matchingClass.level,
        newLevel,
      );
    } else {
      this.proficiencyService.addClassLevelProficiencies(
        character,
        referenceClass,
        newLevel,
      );
      this.addAbilityScoreIncreases(
        character,
        referenceClass,
        matchingClass.level,
        newLevel,
      );
    }
    this.actionUsageService.reconcileCharacterActionUsages(character);

    const totalClassLevel = character.classes.reduce(
      (sum, classLevel) => sum + classLevel.level,
      0,
    );

    if (totalClassLevel > character.maxLevel) {
      this.updateCharacterXp(character, XP_TABLE[totalClassLevel - 1]);
    }
  }

  private addAbilityScoreIncreases(
    character: Character,
    referenceClass: CharacterClass,
    previousLevel: number,
    newLevel: number,
  ) {
    this.applyAbilityScoreIncreases(
      character,
      this.getAbilityScoreIncreases(referenceClass, previousLevel, newLevel),
      1,
    );
  }

  private removeAbilityScoreIncreases(
    character: Character,
    referenceClass: CharacterClass,
    previousLevel: number,
    newLevel: number,
  ) {
    this.applyAbilityScoreIncreases(
      character,
      this.getAbilityScoreIncreases(referenceClass, newLevel, previousLevel),
      -1,
    );
  }

  private getAbilityScoreIncreases(
    referenceClass: CharacterClass,
    lowerLevel: number,
    higherLevel: number,
  ) {
    return referenceClass.features
      .filter(({ levels }) =>
        levels.some((level) => level > lowerLevel && level <= higherLevel),
      )
      .flatMap(({ abilityIncrease }) => abilityIncrease ?? []);
  }

  private applyAbilityScoreIncreases(
    character: Character,
    increases: NonNullable<ClassFeature['abilityIncrease']>,
    direction: 1 | -1,
  ) {
    increases.forEach(({ abilities, score }) => {
      abilities.forEach((ability) => {
        character.abilityScores[ability].bonus += direction * score;
      });
    });
  }

  async removeCharacterClass(character: Character, className: ClassName) {
    const { matchingClass, referenceClass } = getReferenceClass(
      { ...character, hitDice: [], name: '' },
      className,
    );

    character.classes = character.classes.filter(
      (characterClass) => characterClass.name !== className,
    );

    this.proficiencyService.clearClassProficiencies(character, referenceClass);
    this.proficiencyService.removeHigherLevelProficiencies(
      character,
      referenceClass,
      0,
    );
    this.removeAbilityScoreIncreases(
      character,
      referenceClass,
      matchingClass.level,
      0,
    );

    this.choiceService.clearAllSectionChoices(character, 'classSelection');

    character.spells = [];
    character.spellbook = [];

    const totalClassLevel = character.classes.reduce(
      (sum, classLevel) => sum + classLevel.level,
      0,
    );
    this.updateCharacterXp(character, XP_TABLE[totalClassLevel - 1] ?? 0);

    this.choiceService.removeInvalidChoices(character);
    this.actionUsageService.reconcileResourceUsages(character);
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
