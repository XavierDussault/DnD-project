import { OptionGroup } from "~dtos/constants/classes/character-class";
import { Character, Choices } from "~dtos/dto/character-dto";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { FEATS_2014 } from "~dtos/constants/feats-2014";
import { translateOptionText } from "../../../builder.utils";
import { getReferenceFeat } from "~dtos/utils/speciesUtils";

export function recalculateFeatOptions(
  character: Character,
  options: OptionGroup[],
  section: keyof Choices,
  level?: number,
): OptionGroup[] {
  const availableFeats = FEATS_2014.filter(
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
      getReferenceFeat(choice?.value),
  );

  const referenceFeat = getReferenceFeat(featChoice?.value);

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

  if (referenceFeat?.options) {
    extraFeatOptions.push(
      ...referenceFeat.options.map((option) => ({
        ...option,
        section,
        upgrades: { ...option.upgrades, level },
      })),
    );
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
