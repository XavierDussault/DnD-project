import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { DRACONIC_ANCESTRIES } from '~dtos/enums/draconic-ancestry/draconicAncestry';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { FEATS } from '~dtos/constants/feats';
import { ChoiceValidationService } from '../choice-validation.service';

@Injectable()
export class GeneralChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(ChoiceValidationService)
    private readonly choiceValidationService: ChoiceValidationService,
  ) {}

  supports(request: UpdateChoiceRequest): boolean {
    return (
      (this.isDragonColorChoice(request.id) && request.section === 'species') ||
      this.isChoiceWithConditions(request.id)
    );
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    if (this.isDragonColorChoice(newChoice.id)) {
      this.handleDragonColorChoice(character, newChoice, existingChoice);
    } else if (
      this.isChoiceWithConditions(newChoice.id) ||
      this.isEldritchBlastSpell(newChoice, existingChoice)
    ) {
      this.choiceValidationService.removeInvalidChoices(character);
    }
  }

  private handleDragonColorChoice(
    character: Character,
    newChoice: Choice,
    existingChoice?: Choice,
  ) {
    const ancestry = DRACONIC_ANCESTRIES.find(
      (a) => a.color === newChoice.value,
    );
    const previousAncestry = DRACONIC_ANCESTRIES.find(
      (a) => a.color === existingChoice?.value,
    );

    if (previousAncestry) {
      character.damageResistance = character.damageResistance.filter(
        (r) => r !== previousAncestry.damageType,
      );
    }

    if (ancestry && !character.damageResistance.includes(ancestry.damageType)) {
      character.damageResistance.push(ancestry.damageType);
    }
  }

  private isDragonColorChoice(choiceId: string) {
    return choiceId.includes('dragonColor');
  }

  private isChoiceWithConditions(choiceId: string) {
    return this.isPactBoonChoice(choiceId) || this.isFeatChoice(choiceId);
  }

  private isPactBoonChoice(choiceId: string) {
    return choiceId.includes('pactBoon');
  }

  private isFeatChoice(choiceId: string) {
    const parts = choiceId.split('.');
    const lastTwo = parts.slice(-2).map(Number);

    return (
      choiceId.includes('feats.') ||
      this.isFeatSubChoice(choiceId) ||
      lastTwo.some((n) => n > 0)
    );
  }

  private isFeatSubChoice(choiceId: string): boolean {
    return FEATS.some((feat) => choiceId.includes(feat.name));
  }

  private isEldritchBlastSpell(newChoice: Choice, existingChoice?: Choice) {
    return (
      existingChoice?.value === SpellName.ELDRITCH_BLAST &&
      newChoice.value !== SpellName.ELDRITCH_BLAST
    );
  }
}
