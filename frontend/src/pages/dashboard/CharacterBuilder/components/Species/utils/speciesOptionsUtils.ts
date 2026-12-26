import { FEATS_2014 } from "~dtos/constants/feats-2014";
import { Character, Choices } from "~dtos/dto/character-dto";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { OptionGroup } from "~dtos/types/options.type";
import { getReferenceFeat } from "~dtos/utils/speciesUtils";
import { translateOptionText } from "../../../builder.utils";

export function buildSpeciesOptionId(
  optionGroup: OptionGroup,
  characterSpecies: SpeciesName | undefined,
  featurePath: string,
  groupIndex: number,
  choiceIndex: number,
) {
  return `${optionGroup.type}.${featurePath}.${characterSpecies}.${groupIndex}.${choiceIndex}`;
}

export function recalculateFeatOptions(
  character: Character,
  options: OptionGroup[],
  section: keyof Choices,
  level?: number,
): OptionGroup[] {
  const addedFeats = new Set(character.additionalFeats);
  const availableFeats = FEATS_2014.filter(
    (feat) =>
      !addedFeats.has(feat.name) &&
      (feat.prerequesite?.condition(character) || !feat.prerequesite),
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
  if (featureName === SpeciesFeatureName.FEAT) {
    return recalculateFeatOptions(character, options, "species");
  }

  return options;
}

export function sliceFeatOwnOptions(
  baseOptionsLength: number,
  fullOptions = [] as OptionGroup[],
): OptionGroup[] {
  return fullOptions.slice(baseOptionsLength);
}
