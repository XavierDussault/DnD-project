import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CharacterSheetService } from 'src/characterSheet/application/characterSheet.service';
import { CharacterSheet } from 'src/characterSheet/domain/characterSheet';
import { HitDiceUsage } from '~dtos/dto/character-dto';
import { TakeRestResponse } from '~dtos/dto/take-rest-response';
import { ClassName } from '~dtos/enums/class-name';
import { RestType } from '~dtos/enums/rest-type';
import { SlotRecharge } from '~dtos/enums/slot-recharge';
import { TakeRestRequest } from '~dtos/requests/character/take-rest-request';
import { findReferenceClass } from '~dtos/utils/classNameUtils';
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

    const currentHP =
      characterSheet.hitPoints.currentHP ?? request.maxHitPoints;

    if (request.restType === RestType.LONG && currentHP < 1) {
      throw new BadRequestException(
        'A character must have at least 1 hit point to start a long rest.',
      );
    }

    const hitDiceUsed =
      request.restType === RestType.SHORT
        ? this.addSpentHitDice(character, request.hitDiceUsed)
        : this.recoverHitDice(character);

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

  private recoverHitDice({
    classes,
    hitDiceUsed,
  }: Character): HitDiceUsage[] {
    const totalLevel = classes.reduce((total, { level }) => total + level, 0);
    let recoverableDice = Math.max(1, Math.floor(totalLevel / 2));

    return [...hitDiceUsed]
      .sort(
        (first, second) =>
          this.getHitDie(second.className) - this.getHitDie(first.className),
      )
      .map(({ className, count }) => {
        const recoveredDice = Math.min(count, recoverableDice);
        recoverableDice -= recoveredDice;
        return { className, count: count - recoveredDice };
      })
      .filter(({ count }) => count > 0);
  }

  private getHitDie(className: ClassName): number {
    return findReferenceClass(className)?.hitDie ?? 0;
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
    const currentHP =
      characterSheet.hitPoints.currentHP ?? request.maxHitPoints;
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
        temporaryHP: 0,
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
