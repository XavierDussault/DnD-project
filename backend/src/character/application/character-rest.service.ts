import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { HitDiceUsage } from '~dtos/dto/character-dto';
import { TakeRestResponse } from '~dtos/dto/take-rest-response';
import { RestType } from '~dtos/enums/rest-type';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { TakeRestRequest } from '~dtos/requests/character/take-rest-request';
import { Character } from '../domain/character';
import { CharacterRepository } from '../domain/character-repository';
import { CharacterAssembler } from './assemblers/character.assembler';

@Injectable()
export class CharacterRestService {
  constructor(
    @Inject(CharacterRepository)
    private readonly characterRepository: CharacterRepository,
    private readonly characterSheetService: CharacterSheetService,
    private readonly characterAssembler: CharacterAssembler,
  ) {}

  async takeRest(
    characterId: string,
    request: TakeRestRequest,
  ): Promise<TakeRestResponse> {
    const character = await this.characterRepository.findById(characterId);
    const characterSheet =
      await this.characterSheetService.findCharacterSheetById(
        character.characterSheetId,
      );

    if (
      request.restType === RestType.LONG &&
      characterSheet.hitPoints.currentHP < 1
    ) {
      throw new BadRequestException(
        'A character must have at least 1 hit point to start a long rest.',
      );
    }

    const hitDiceUsed =
      request.restType === RestType.SHORT
        ? this.addSpentHitDice(character, request.hitDiceUsed)
        : [];

    character.hitDiceUsed = hitDiceUsed;
    character.actionUsages = character.actionUsages.map((usage) =>
      this.shouldRecharge(usage.recharge, request.restType)
        ? { ...usage, chargeUsed: 0 }
        : usage,
    );
    character.spellSlotUsages = character.spellSlotUsages.map((usage) =>
      this.shouldRecharge(usage.recharge, request.restType)
        ? { ...usage, slotsUsed: 0 }
        : usage,
    );

    const updatedCharacter = await this.characterRepository.save(character);
    const updatedSheet = await this.updateCharacterSheet(
      characterSheet,
      request,
    );

    return {
      character: this.characterAssembler.toDto(updatedCharacter),
      characterSheet: updatedSheet,
    };
  }

  private addSpentHitDice(
    character: Character,
    newlySpent: HitDiceUsage[],
  ): HitDiceUsage[] {
    const levelsByClass = new Map(
      character.classes.map(({ name, level }) => [name, level]),
    );
    const existing = new Map(
      character.hitDiceUsed
        .filter(({ className }) => levelsByClass.has(className))
        .map(({ className, count }) => [
          className,
          Math.min(count, levelsByClass.get(className) ?? 0),
        ]),
    );

    for (const usage of newlySpent) {
      const level = levelsByClass.get(usage.className);
      const totalSpent = (existing.get(usage.className) ?? 0) + usage.count;
      if (level === undefined || totalSpent > level) {
        throw new BadRequestException(
          `Invalid number of Hit Dice for ${usage.className}.`,
        );
      }
      existing.set(usage.className, totalSpent);
    }

    return [...existing]
      .filter(([className, count]) => levelsByClass.has(className) && count > 0)
      .map(([className, count]) => ({ className, count }));
  }

  private shouldRecharge(recharge: SlotRecharge, restType: RestType): boolean {
    return (
      recharge === SlotRecharge.SHORT_REST ||
      (restType === RestType.LONG && recharge === SlotRecharge.LONG_REST)
    );
  }

  private async updateCharacterSheet(
    characterSheet: CharacterSheet,
    request: TakeRestRequest,
  ) {
    const currentHP = characterSheet.hitPoints.currentHP;
    const hitPoints = {
      currentHP:
        request.restType === RestType.LONG
          ? request.maxHitPoints
          : Math.min(
              request.maxHitPoints,
              currentHP + request.hitPointsRecovered,
            ),
    };

    if (request.restType === RestType.LONG) {
      Object.assign(hitPoints, {
        maxHpModifier: 0,
        deathSaves: { success: 0, failure: 0 },
      });
      return this.characterSheetService.updateCharacterSheet(
        characterSheet.id,
        {
          hitPoints,
          conditions: {
            ...characterSheet.conditions,
            exhaustionLevel: Math.max(
              0,
              (characterSheet.conditions.exhaustionLevel ?? 0) - 1,
            ),
          },
        },
      );
    }

    return this.characterSheetService.updateCharacterSheet(characterSheet.id, {
      hitPoints,
    });
  }
}
