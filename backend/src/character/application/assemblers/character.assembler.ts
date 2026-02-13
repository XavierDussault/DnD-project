import { Inject, Injectable } from '@nestjs/common';
import { CharacterDto } from '../dtos/character.dto';
import { Character } from 'src/character/domain/character';
import { CharacterStatsService } from '../character-stats.service';

@Injectable()
export class CharacterAssembler {
  constructor(
    @Inject(CharacterStatsService)
    private readonly characterStatsService: CharacterStatsService,
  ) {}

  toDto(character: Character) {
    return new CharacterDto(
      character.id,
      character.name,
      character.xp,
      character.maxLevel,
      character.proficiencyBonus,
      character.classes.map((classLevel) => ({
        ...classLevel,
      })),
      character.background,
      character.characteristics,
      character.notes,
      character.preferences,
      character.healthPoints,
      this.characterStatsService.getHitDice(character.classes),
      character.choices,
      character.proficiencies,
      character.spells,
      character.spellbook,
      this.characterStatsService.calculateAbilityScores(
        character.choices,
        character.abilityScores,
      ),
      character.darkvision,
      character.conditionAdvantage,
      this.characterStatsService.getClassConditionModifiers(character),
      Array.from(
        new Set(
          [
            character.damageResistance,
            this.characterStatsService.getClassDamageTypeModifiers(
              character,
              'damageResistance',
            ),
          ].flat(),
        ),
      ),
      this.characterStatsService.getClassDamageTypeModifiers(
        character,
        'damageImmunity',
      ),
      character.diceGroups,
      {items: [],currency:{CP:0,SP:0,EP:0,GP:0,PP:0},possessions:""},
      character.abilityGenerationMethod,
      character.species,
      this.characterStatsService.calculateSpeed(character),
      character.size,
    );
  }

  toDtos(characters: Character[]) {
    return characters.map((character) => this.toDto(character));
  }
}
