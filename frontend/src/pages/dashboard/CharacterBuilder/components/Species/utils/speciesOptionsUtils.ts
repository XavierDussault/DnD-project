import { OptionGroup } from "~dtos/constants/classes/character-class";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { FEATS } from "~dtos/constants/feats";

// TODO check prerequesite condition
function recalculateFeatOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  const featChoice = character.choices?.species.find((choice) =>
    choice.id.includes(SpeciesFeatureName.FEAT),
  );

  const referenceFeat = FEATS.find((feat) => feat.name === featChoice?.value);

  if (options && featChoice) {
    const allOptions = [
      options,
      referenceFeat?.options ?? [],
      referenceFeat?.abilityIncrease?.flatMap((inc) => inc.options ?? []) ?? [],
    ].flat();

    return allOptions;
  }
  return options;
}

export function recalculateSpeciesOptions(
  character: Character,
  featureName: SpeciesFeatureName,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  switch (featureName) {
    case SpeciesFeatureName.FEAT:
      return recalculateFeatOptions(character, options);
    default:
      return options;
  }
}
