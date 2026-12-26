import { Inject, Injectable } from '@nestjs/common';
import { Character } from 'src/character/domain/character';
import { CharacterStatsService } from '../character-stats.service';
import { CharacterDto } from '../dtos/character.dto';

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
      character.hitDiceUsed,
      character.choices,
      this.characterStatsService.getProficiencies(character),
      character.spells,
      character.spellbook,
      this.characterStatsService.calculateAbilityScores(
        character.choices,
        character.abilityScores,
      ),
      character.sight,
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
      this.characterStatsService.calculateSpeed(character),
      character.diceGroups,
      character.actionUsages,
      character.spellSlotUsages,
      character.inventoryId,
      character.characterSheetId,
      character.additionalFeats,
      character.abilityGenerationMethod,
      character.species,
      character.size,
      character.appearance,
    );
  }

  toDtos(characters: Character[]) {
    return characters.map((character) => this.toDto(character));
  }
}
