import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { TOOLS_2014 } from '~dtos/constants/equipment/tool';
import { SKILLS } from '~dtos/constants/skills';
import { Ability } from '~dtos/enums/ability';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { FeatName } from '~dtos/enums/feat-name';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { getReferenceFeat } from '~dtos/utils/speciesUtils';
import { CharacterActionUsageService } from '../../character-action-usage.service';
import { CharacterProficiencyService } from '../../character-proficiencies.service';
import { ChoiceHandler } from './choice.handler';

@Injectable()
export class FeatChoiceHandler extends ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterActionUsageService)
    private readonly actionUsageService: CharacterActionUsageService,
  ) {
    super();
  }

  supports(request: UpdateChoiceRequest): boolean {
    return (
      this.isMainFeatChoice(request.id) ||
      this.isCharacterFeatChoice(request.id) ||
      this.isFeatSubChoice(request.id)
    );
  }

  handle(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    if (this.isMainFeatChoice(newChoice.id)) {
      this.handleMainFeatChange(character, section, newChoice, existingChoice);
    } else if (this.isCharacterFeatChoice(newChoice.id)) {
      this.handleSubFeatChange(character, newChoice, existingChoice);
    } else if (this.isFeatSubChoice(newChoice.id)) {
      this.handleSubFeatChange(character, newChoice, existingChoice);
    }
    this.actionUsageService.reconcileResourceUsages(character);
  }

  private handleMainFeatChange(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    this.proficiencyService.clearFeatProficiencies(character, section);

    character.choices[section] = character.choices[section].filter((choice) => {
      if (!existingChoice) {
        return true;
      }

      return (
        this.isAbilityScoreImprovementChoice(choice.value) ||
        !this.isSameFeatParent(choice.id, existingChoice.id) ||
        choice.id === newChoice.id
      );
    });

    if (existingChoice) {
      const oldFeat = getReferenceFeat(existingChoice.value);
      this.proficiencyService.clearFeatArmorProficiencies(
        character,
        section,
        oldFeat?.armor ?? [],
      );
      oldFeat?.abilityIncrease?.forEach((increase) => {
        increase.abilities.forEach((ability) => {
          character.abilityScores[ability].bonus =
            character.abilityScores[ability].bonus - increase.score;
        });
      });
    }

    if (newChoice.value) {
      const feat = getReferenceFeat(newChoice.value);
      feat?.armor?.forEach((armor) =>
        this.proficiencyService.addProficiency(character, 'armor', armor),
      );
      feat?.abilityIncrease?.forEach((increase) => {
        increase.abilities.forEach((ability) => {
          character.abilityScores[ability].bonus =
            character.abilityScores[ability].bonus + increase.score;
        });
      });
    }
  }

  private handleSubFeatChange(
    character: Character,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    if (existingChoice) {
      this.removeFeatEffect(character, existingChoice);
    }

    if (newChoice.value) {
      this.applyFeatEffect(character, newChoice);
    }
  }

  private removeFeatEffect(character: Character, choice: Choice) {
    const type = choice.id.split('.')[0];

    if (type === FeatName.RESILIENT) {
      const oldAbility = choice.value as Ability;
      character.abilityScores[oldAbility].bonus -= 1;
      this.proficiencyService.updateProficiencies(
        character,
        'savingThrows',
        oldAbility,
      );
    }

    if (type === FeatName.SKILLED) {
      const oldValue = choice.value;
      this.proficiencyService.updateProficiencies(
        character,
        'skills',
        oldValue,
      );
      this.proficiencyService.updateProficiencies(character, 'tools', oldValue);
    }
  }

  private applyFeatEffect(character: Character, choice: Choice) {
    const type = choice.id.split('.')[0];

    if (type === FeatName.RESILIENT) {
      const value = choice.value as Ability;

      character.abilityScores[value].bonus =
        character.abilityScores[value].bonus + 1;
      this.proficiencyService.addProficiency(character, 'savingThrows', value);
    }

    if (type === FeatName.SKILLED) {
      const value = choice.value;

      const isSkill = SKILLS.some((skill) => skill.name === value);
      const isTool = TOOLS_2014.some((tool) => tool.name === value);

      if (isSkill) {
        this.proficiencyService.addProficiency(character, 'skills', value);
      } else if (isTool) {
        this.proficiencyService.addProficiency(character, 'tools', value);
      }
    }
  }

  private isMainFeatChoice(id: string): boolean {
    return id.includes('feats.');
  }

  private isCharacterFeatChoice(id: string): boolean {
    return id.includes('.characterFeat.');
  }

  private isSameFeatParent(id1: string, id2: string): boolean {
    const [_, section1, choice1] = id1.split('.');
    const [__, section2, choice2] = id2.split('.');
    return section1 === section2 && choice1 === choice2;
  }

  private isFeatSubChoice(id: string) {
    const lastTwo = this.extractChoiceIndex(id);

    return (
      (id.includes(ClassFeatureName.ABILITY_SCORE_IMPROVEMENT) &&
        lastTwo.some((n) => n > 1)) ||
      (id.includes(SpeciesFeatureName.FEAT) && lastTwo.some((n) => n > 0))
    );
  }

  private isAbilityScoreImprovementChoice(value: string) {
    return (
      value === ClassFeatureName.ABILITY_SCORE_IMPROVEMENT ||
      value === SpeciesFeatureName.FEAT
    );
  }
}
