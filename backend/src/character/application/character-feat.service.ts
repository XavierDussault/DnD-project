import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character } from 'src/character/domain/character';
import { UpdateFeatRequest } from '~dtos/requests/character/update-feat-request';
import { getReferenceFeat } from '~dtos/utils/speciesUtils';
import { CharacterActionUsageService } from './character-action-usage.service';
import { CharacterChoiceService } from './choice/character-choices.service';
import { CharacterProficiencyService } from './character-proficiencies.service';

@Injectable()
export class CharacterFeatService {
  constructor(
    @Inject(CharacterProficiencyService)
    private readonly proficiencyService: CharacterProficiencyService,
    @Inject(CharacterActionUsageService)
    private readonly actionUsageService: CharacterActionUsageService,
    @Inject(CharacterChoiceService)
    private readonly choiceService: CharacterChoiceService,
  ) {}

  updateCharacterFeat(character: Character, request: UpdateFeatRequest) {
    const feat = getReferenceFeat(request.featName);
    if (!feat) {
      throw new BadRequestException('Unknown feat');
    }

    if (request.action === 'add') {
      const alreadyChosen = [
        ...character.choices.classSelection,
        ...character.choices.species,
      ].some((choice) => choice.value === feat.name);
      if (
        character.additionalFeats.includes(feat.name) ||
        alreadyChosen
      ) {
        throw new BadRequestException('Feat is already owned');
      }

      const prerequisiteCharacter = {
        ...character,
        name: character.name ?? '',
        hitDice: [],
      };
      if (
        feat.prerequesite &&
        !feat.prerequesite.condition(prerequisiteCharacter)
      ) {
        throw new BadRequestException('Feat prerequisites are not met');
      }

      this.clearFeatOptionChoices(character, feat);
      character.additionalFeats.push(feat.name);
      feat.abilityIncrease?.forEach((increase) => {
        increase.abilities.forEach((ability) => {
          character.abilityScores[ability].bonus += increase.score;
        });
      });
      feat.armor?.forEach((armor) =>
        this.proficiencyService.addProficiency(character, 'armor', armor),
      );
    } else if (request.action === 'remove') {
      const featIndex = character.additionalFeats.indexOf(feat.name);
      if (featIndex < 0) {
        throw new BadRequestException('Only manually added feats can be removed');
      }

      this.clearFeatOptionChoices(character, feat);
      character.additionalFeats.splice(featIndex, 1);
      feat.abilityIncrease?.forEach((increase) => {
        increase.abilities.forEach((ability) => {
          character.abilityScores[ability].bonus -= increase.score;
        });
      });
      this.proficiencyService.clearFeatArmorProficiencies(
        character,
        undefined,
        feat.armor ?? [],
      );
    } else {
      throw new BadRequestException('Unsupported feat action');
    }

    this.actionUsageService.reconcileResourceUsages(character);
  }

  private clearFeatOptionChoices(
    character: Character,
    feat: NonNullable<ReturnType<typeof getReferenceFeat>>,
  ) {
    feat.options?.forEach((optionGroup, groupIndex) => {
      Array.from({ length: optionGroup.upgrades.times }).forEach(
        (_, choiceIndex) => {
          const id = `${optionGroup.type}.characterFeat.${groupIndex}.${choiceIndex}`;
          const hasChoice = character.choices[optionGroup.section].some(
            (choice) => choice.id === id,
          );
          if (!hasChoice) {
            return;
          }

          const request: UpdateChoiceRequest = {
            id,
            section: optionGroup.section,
            type: optionGroup.type,
            value: '',
            level: optionGroup.upgrades.level ?? null,
          };
          this.choiceService.updateCharacterChoice(character, request);
        },
      );
    });
  }
}
