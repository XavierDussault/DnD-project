import { Inject, Injectable } from '@nestjs/common';
import { UpdateChoiceRequest } from 'src/character/api/requests/update-choice-request';
import { Character, Choice, Choices } from 'src/character/domain/character';
import { CLASSES } from '~dtos/constants/classes/character-class';
import { SpellName } from '~dtos/constants/spells/basic-rules-2014/spell-name';
import { ClassFeatureName } from '~dtos/enums/class-feature-name';
import { ClassName } from '~dtos/enums/class-name';
import { FeatName } from '~dtos/enums/feat-name';
import { SubClassFeatureName } from '~dtos/enums/subclass-feature-name';
import { getClassesAndSubclasses } from '~dtos/utils/classNameUtils';
import { equalsSpell, findReferenceSpell } from '~dtos/utils/spellsUtils';
import { CharacterSpellService } from '../../classSelection/spells/character-spells.service';
import { ChoiceHandler } from './choice.handler';

@Injectable()
export class SpellChoiceHandler extends ChoiceHandler {
  constructor(
    @Inject(CharacterSpellService)
    private readonly spellService: CharacterSpellService,
  ) {
    super();
  }

  supports(request: UpdateChoiceRequest): boolean {
    return (
      request.id.includes('spell.') &&
      (Object.values(ClassFeatureName).some((featureName) =>
        request.id.includes(`.${featureName}.`),
      ) ||
        !Object.values(SubClassFeatureName).some((featureName) =>
          request.id.includes(`.${featureName}.`),
        ))
    );
  }

  handle(
    character: Character,
    _section: keyof Choices,
    newChoice: Choice,
    existingChoice?: Choice,
  ): void {
    const choiceId = newChoice.id ?? existingChoice?.id;
    const className = choiceId
      ? this.resolveClassNameForSpellChoice(character, choiceId)
      : undefined;

    if (existingChoice) {
      character.spells = this.spellService.removeSpell(
        character.spells,
        existingChoice.value as SpellName,
        className,
      );
      if (
        character.spellbook.some(({ spell }) =>
          equalsSpell(
            spell,
            findReferenceSpell(existingChoice.value as SpellName),
          ),
        )
      ) {
        character.spellbook = this.spellService.removeSpell(
          character.spellbook,
          existingChoice.value as SpellName,
          className,
        );
      }
    }
    if (newChoice.value) {
      character.spells = this.spellService.addSpell(
        character.spells,
        newChoice.value as SpellName,
        className,
      );
    }
  }

  private resolveClassNameForSpellChoice(
    character: Character,
    choiceId: string,
  ): ClassName | undefined {
    return (
      this.resolveFromIdSegment(choiceId) ??
      this.resolveFromOwningFeature(character, choiceId) ??
      this.resolveFromFeat(choiceId, character)
    );
  }

  private resolveFromIdSegment(choiceId: string): ClassName | undefined {
    return Object.values(ClassName).find((cn) => choiceId.includes(`.${cn}.`));
  }

  // Stratégie B: retrouver la classe/sous-classe possédant la feature
  // dont le nom apparaît dans l'id (ex: Magical Secrets -> Bard)
  private resolveFromOwningFeature(
    character: Character,
    choiceId: string,
  ): ClassName | undefined {
    const { characterClasses, subClasses } = getClassesAndSubclasses(character);

    for (const { characterClass, level } of characterClasses) {
      const owns = characterClass.features.some(
        (feature) =>
          choiceId.includes(`.${feature.name}.`) &&
          feature.levels.some((lvl) => lvl <= level),
      );
      if (owns) {
        return characterClass.type;
      }
    }

    for (const entry of subClasses) {
      const owns = entry.characterClass.features.some(
        (feature) =>
          choiceId.includes(`.${feature.name}.`) &&
          feature.levels.some((lvl) => lvl <= entry.level),
      );

      if (owns) {
        return CLASSES.find((cls) =>
          cls.subclasses.some((sub) => sub.name === entry.characterClass.name),
        )?.type;
      }
    }

    return undefined;
  }

  private resolveFromFeat(
    choiceId: string,
    character: Character,
  ): ClassName | undefined {
    const idSegments = choiceId.split('.');
    const choices = [
      character.choices.classSelection,
      character.choices.species,
    ].flat();
    const sameFeatureChoices = choices.filter((choice) =>
      choice.id.includes(`${idSegments[1]}.${idSegments[2]}`),
    );

    const featName = Object.values(FeatName).find((fn) =>
      sameFeatureChoices.some((choice) => choice.value === fn),
    );

    if (!featName) {
      return undefined;
    }

    return Object.values(ClassName).find((cn) => featName.includes(cn));
  }
}
