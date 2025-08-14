import { OptionGroup } from "~dtos/constants/classes/character-class";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { FEATS } from "~dtos/constants/feats";
import { translateOptionText } from "../../../builder.utils";

function recalculateFeatOptions(
  character: Character,
  options?: OptionGroup[],
): OptionGroup[] | undefined {
  if (!options) return undefined;

  const availableFeats = FEATS.filter(
    (feat) =>
      (feat.prerequesite && feat.prerequesite.condition(character)) ||
      !feat.prerequesite,
  ).map((feat) => ({
    text: translateOptionText("feat", feat.name, "species"),
    value: feat.name,
    descriptionEn: feat.descriptionEn,
    descriptionFr: feat.descriptionFr,
  }));

  const featChoice = character.choices?.species.find((choice) =>
    choice.id.includes(SpeciesFeatureName.FEAT),
  );

  const referenceFeat = FEATS.find((feat) => feat.name === featChoice?.value);

  const updatedOptions: OptionGroup[] = options.map((group) => {
    if (group.type === "feats") {
      return {
        ...group,
        options: availableFeats,
      };
    }
    return group;
  });

  const extraFeatOptions: OptionGroup[] = [];

  if (referenceFeat) {
    if (referenceFeat.options) {
      extraFeatOptions.push(...referenceFeat.options);
    }
  }
  return [...updatedOptions, ...extraFeatOptions];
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
