import { Choices } from "~dtos/dto/character-dto";
import { Ability } from "~dtos/enums/ability";
import { FeatName } from "~dtos/enums/feat-name";
import { getAllFeatureOwners } from "./actionsUtils";
import {
  findGlobalSpecies,
  getReferenceFeat,
  mergeSpeciesFeatures,
} from "./speciesUtils";

type AbilityBonusSource = Parameters<typeof getAllFeatureOwners>[0];

const FEAT_CHOICE_TYPE = "feats.";
const ABILITY_CHOICE_TYPE = "abilityScores.";

function getFeatNames({ choices, additionalFeats = [] }: AbilityBonusSource) {
  const chosenFeats = [...choices.classSelection, ...choices.species]
    .filter(({ id }) => id.includes(FEAT_CHOICE_TYPE))
    .map(({ value }) => value);

  return [...chosenFeats, ...additionalFeats];
}

function getFeatureAbilityIncreases(
  source: AbilityBonusSource,
  featNames: string[],
) {
  const { parentSpecies, referenceSpecies } = findGlobalSpecies(source.species);
  const speciesFeatures = mergeSpeciesFeatures(
    parentSpecies,
    referenceSpecies?.name,
  );
  const classFeatures = getAllFeatureOwners(source).flatMap((owner) =>
    owner.kind === "classFeature" ? [owner.feature] : [],
  );
  const feats = featNames.flatMap((name) => getReferenceFeat(name) ?? []);

  return [...speciesFeatures, ...classFeatures, ...feats].flatMap(
    ({ abilityIncrease }) => abilityIncrease ?? [],
  );
}

function getChosenAbilities(choices: Choices, featNames: string[]) {
  const isResilient = featNames.includes(FeatName.RESILIENT);

  return [...choices.background, ...choices.classSelection, ...choices.species]
    .filter(
      ({ id }) =>
        id.includes(ABILITY_CHOICE_TYPE) ||
        (isResilient && id.startsWith(`${FeatName.RESILIENT}.`)),
    )
    .map(({ value }) => value);
}

export function getAbilityBonuses(
  source: AbilityBonusSource,
): Record<Ability, number> {
  const featNames = getFeatNames(source);
  const increases = getFeatureAbilityIncreases(source, featNames);
  const chosenAbilities = getChosenAbilities(source.choices, featNames);

  const getBonus = (ability: Ability) =>
    increases
      .filter(({ abilities }) => abilities.includes(ability))
      .reduce((total, { score }) => total + score, 0) +
    chosenAbilities.filter((chosen) => chosen === ability).length;

  return Object.fromEntries(
    Object.values(Ability).map((ability) => [ability, getBonus(ability)]),
  ) as Record<Ability, number>;
}
