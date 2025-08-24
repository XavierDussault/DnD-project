import { Inject, Injectable } from '@nestjs/common';
import { ChoiceHandler } from './choice.handler';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { FeatName } from '~dtos/enums/feat-name';
import { CharacterProficiencyService } from '../../character-proficiencies.service';
import { SKILLS } from '~dtos/constants/skills';
import { ALL_TOOLS } from '~dtos/enums/tools/tool';
import { FEATS } from '~dtos/constants/feats';
import { Ability } from '~dtos/enums/ability';
import { SpeciesFeatureName } from '~dtos/enums/species/species-feature-name';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';

@Injectable()
export class FeatChoiceHandler implements ChoiceHandler {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
  ) {}

  supports(request: UpdateChoiceRequest): boolean {
    return this.isMainFeatChoice(request.id) || this.isSubChoice(request.id);
  }

  handle(
    character: Character,
    section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    if (this.isMainFeatChoice(newChoice.id)) {
      this.handleMainFeatChange(character, section, newChoice, existingChoice);
    } else if (this.isSubChoice(newChoice.id)) {
      this.handleSubFeatChange(character, newChoice, existingChoice);
    }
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
      const oldFeat = FEATS.find((feat) => feat.name === existingChoice.value);
      this.proficiencyService.clearFeatArmorProficiencies(
        character,
        section,
        oldFeat?.armor ?? [],
      ),
        oldFeat?.abilityIncrease?.forEach((increase) => {
          increase.abilities.forEach((ability) => {
            character.abilityScores[ability].bonus =
              character.abilityScores[ability].bonus - increase.score;
          });
        });
    }

    if (newChoice.value) {
      const feat = FEATS.find((feat) => feat.name === newChoice.value);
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
      const isTool = ALL_TOOLS.some((tool) => tool.name === value);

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

  private isSameFeatParent(id1: string, id2: string): boolean {
    const [_, section1, choice1] = id1.split('.');
    const [__, section2, choice2] = id2.split('.');
    return section1 === section2 && choice1 === choice2;
  }

  private isFeatSubChoice(choiceId: string): boolean {
    return FEATS.some((feat) => choiceId.includes(feat.name));
  }

  private isSubChoice(id: string) {
    const parts = id.split('.');
    const lastTwo = parts.slice(-2).map(Number);

    return this.isFeatSubChoice(id) || lastTwo.some((n) => n > 0);
  }

  private isAbilityScoreImprovementChoice(value: string) {
    return (
      value === ClassFeatureName.ABILITY_SCORE_IMPROVEMENT ||
      value === SpeciesFeatureName.FEAT
    );
  }
}
