import { OptionGroup } from "~dtos/constants/classes/character-class";
import { Character, Choices } from "~dtos/dto/character-dto";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { FEATS } from "~dtos/constants/feats";
import { translateOptionText } from "../../../builder.utils";

export function recalculateFeatOptions(
  character: Character,
  options: OptionGroup[],
  section: keyof Choices,
  level?: number,
): OptionGroup[] {
  const availableFeats = FEATS.filter(
    (feat) =>
      (feat.prerequesite && feat.prerequesite.condition(character)) ||
      !feat.prerequesite,
  ).map((feat) => ({
    text: translateOptionText("feats", feat.name, "species"),
    value: feat.name,
    descriptionEn: feat.descriptionEn,
    descriptionFr: feat.descriptionFr,
  }));

  const featChoice = character.choices[section].find(
    (choice) =>
      choice.id.includes(SpeciesFeatureName.FEAT) ||
      FEATS.find((feat) => feat.name === choice?.value),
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
      extraFeatOptions.push(
        ...referenceFeat.options.map((option) => ({
          ...option,
          section,
          upgrades: { ...option.upgrades, level },
        })),
      );
    }
  }
  return [...updatedOptions, ...extraFeatOptions];
}

export function recalculateSpeciesOptions(
  character: Character,
  featureName: SpeciesFeatureName,
  options: OptionGroup[] = [],
): OptionGroup[] | undefined {
  switch (featureName) {
    case SpeciesFeatureName.FEAT:
      return recalculateFeatOptions(character, options, "species");
    default:
      return options;
  }
}
