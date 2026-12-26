import {
  Character,
  CharacterSpecie,
  Choices,
  ClassLevel,
} from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
import { SharedResourceId } from "~dtos/enums/shared-resource-id";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { ActionGrant } from "~dtos/types/action-grant";
import { BaseFeature, ClassFeature } from "~dtos/types/character-class.type";
import { Feat } from "~dtos/types/feats.type";
import { LimitedUse } from "~dtos/types/limited-use.type";
import { SpeciesFeature } from "~dtos/types/species.type";
import {
  expandFeatureByLevel,
  getClassesAndSubclasses,
} from "./classNameUtils";
import { resolve } from "./commonUtils";
import DescriptionText from "./DescriptionText";
import { findGlobalSpecies, getReferenceFeat } from "./speciesUtils";

const NON_STACKING_RESOURCE_IDS = new Set<string>([
  SharedResourceId.CHANNEL_DIVINITY,
]);

export type FeatureOwner =
  | {
      kind: "classFeature";
      feature: BaseFeature;
      classLevel: ClassLevel;
      characterClassName: ClassName;
    }
  | {
      kind: "speciesFeature";
      feature: SpeciesFeature;
      characterSpecies?: SpeciesName;
    }
  | {
      kind: "classFeat";
      feat: Feat;
      feature: BaseFeature;
      classLevel: ClassLevel;
      characterClassName: ClassName;
    }
  | {
      kind: "speciesFeat";
      feat: Feat;
      feature: SpeciesFeature;
      characterSpecies?: SpeciesName;
    }
  | {
      kind: "characterFeat";
      feat: Feat;
    }
  | ({
      kind: "constant";
      titleEn: string;
      titleFr: string;
    } & DescriptionText);

export type BackendFeatureOwner = Exclude<FeatureOwner, { kind: "constant" }>;

export interface ResolvedAction<TGrant extends ActionGrant = ActionGrant> {
  owner?: FeatureOwner;
  grant: TGrant;
  trackingId: string;
  limitedUse?: LimitedUse;
}

export interface ResolvedFeatureUse extends Omit<ResolvedAction, "grant"> {
  grant?: ActionGrant;
}

export function getOwnerFeature(
  owner: BackendFeatureOwner,
): Feat | BaseFeature | SpeciesFeature {
  switch (owner.kind) {
    case "classFeature":
    case "speciesFeature":
      return owner.feature;
    case "classFeat":
    case "speciesFeat":
    case "characterFeat":
      return owner.feat;
  }
}

export function getTrackingKey(
  owner: BackendFeatureOwner,
  grant?: ActionGrant,
): string {
  if (grant && "sharedResourceId" in grant && grant.sharedResourceId) {
    return grant.sharedResourceId;
  }
  return getOwnerFeature(owner)?.name;
}

function parseClassChoiceId(id: string) {
  const [type, ownerTag, featureName] = id.split(".");
  return { type, ownerTag, featureName };
}

function buildOwnersForFeature(
  feature: ClassFeature,
  currentLevel: number,
  buildOwner: (
    applicableLevel: number,
  ) => Extract<FeatureOwner, { kind: "classFeature" }>,
): Extract<FeatureOwner, { kind: "classFeature" }>[] {
  const applicableLevels = feature.levels.filter((lvl) => lvl <= currentLevel);
  if (applicableLevels.length === 0) {
    return [];
  }

  if (feature.isRepeatableChoice) {
    // Un owner distinct par niveau atteint — ex: ASI à 4, 8, 12...
    return applicableLevels.map((applicableLevel) =>
      buildOwner(applicableLevel),
    );
  }

  // Une seule instance, au dernier palier atteint — ex: Combat Superiority
  const highestApplicableLevel = Math.max(...applicableLevels);
  return [buildOwner(highestApplicableLevel)];
}

export function getAllFeatureOwners({
  classes,
  choices,
  species,
  additionalFeats = [],
}: {
  classes: ClassLevel[];
  choices: Choices;
  species?: CharacterSpecie;
  additionalFeats?: Character["additionalFeats"];
}): BackendFeatureOwner[] {
  const { characterClasses, subClasses } = getClassesAndSubclasses({
    classes,
    choices,
  });

  const classFeatureOwners: Extract<FeatureOwner, { kind: "classFeature" }>[] =
    [...characterClasses].flatMap(({ characterClass, level }) =>
      (characterClass?.features ?? []).flatMap((feature) =>
        buildOwnersForFeature(feature, level ?? 0, (applicableLevel) => ({
          feature: expandFeatureByLevel(feature, applicableLevel),
          kind: "classFeature" as const,
          classLevel: {
            level: applicableLevel,
            name: characterClass.type || ClassName.ARTIFICER,
            edition: characterClass.edition || 2014,
          } satisfies ClassLevel,
          characterClassName: characterClass?.type,
        })),
      ),
    );

  const subClassFeatureOwners: Extract<
    FeatureOwner,
    { kind: "classFeature" }
  >[] = [...subClasses].flatMap(({ characterClass, level }) => {
    const parentClass = characterClasses.find((c) =>
      c.characterClass.subclasses.some((s) => s.name === characterClass?.name),
    );
    return (characterClass?.features ?? []).flatMap((feature) =>
      buildOwnersForFeature(feature, level ?? 0, (applicableLevel) => ({
        feature: expandFeatureByLevel(feature, applicableLevel),
        kind: "classFeature" as const,
        classLevel: {
          name: parentClass?.characterClass?.type || ClassName.ARTIFICER,
          level: applicableLevel,
          edition: characterClass?.edition || 0,
        } satisfies ClassLevel,
        characterClassName:
          parentClass?.characterClass?.type || ClassName.ARTIFICER,
      })),
    );
  });

  const { referenceSpecies, parentSpecies } = findGlobalSpecies(species);
  const speciesFeatureList = [
    referenceSpecies?.features ?? [],
    !referenceSpecies && parentSpecies?.features ? parentSpecies.features : [],
  ].flat();

  const speciesFeatureOwners: Extract<
    FeatureOwner,
    { kind: "speciesFeature" }
  >[] = speciesFeatureList.map((feature) => ({
    feature,
    kind: "speciesFeature" as const,
    characterSpecies: species?.name,
  }));

  const chosenClassFeats: Extract<FeatureOwner, { kind: "classFeat" }>[] =
    choices.classSelection
      .filter(
        (choice) => isMainFeatChoice(choice.id) || isFeatSubChoice(choice.id),
      )
      .map((choice) => {
        const feat = getReferenceFeat(choice.value);
        if (!feat) {
          return undefined;
        }
        const { featureName } = parseClassChoiceId(choice.id);
        const parentOwner = classFeatureOwners.find(
          (owner) => owner.feature.name === featureName,
        );
        if (!parentOwner) {
          return undefined;
        }
        return {
          feat,
          kind: "classFeat" as const,
          feature: parentOwner.feature,
          classLevel: parentOwner.classLevel,
          characterClassName: parentOwner.characterClassName,
        };
      })
      .filter((owner) => owner !== undefined);

  const chosenSpeciesFeats: Extract<FeatureOwner, { kind: "speciesFeat" }>[] =
    choices.species
      .filter(
        (choice) => isMainFeatChoice(choice.id) || isFeatSubChoice(choice.id),
      )
      .map((choice) => {
        const feat = getReferenceFeat(choice.value);
        if (!feat) {
          return undefined;
        }
        const [, featureName] = choice.id.split(".");
        const parentOwner = speciesFeatureOwners.find(
          (owner) => owner.feature.name === featureName,
        );
        if (!parentOwner) {
          return undefined;
        }
        return {
          feat,
          kind: "speciesFeat" as const,
          feature: parentOwner.feature,
          characterSpecies: parentOwner.characterSpecies,
        };
      })
      .filter((owner) => owner !== undefined);

  const characterFeatOwners: Extract<
    FeatureOwner,
    { kind: "characterFeat" }
  >[] = additionalFeats
    .map((featName) => getReferenceFeat(featName))
    .filter((feat): feat is Feat => feat !== undefined)
    .map((feat) => ({ feat, kind: "characterFeat" }));

  return [
    classFeatureOwners,
    subClassFeatureOwners,
    speciesFeatureOwners,
    chosenClassFeats,
    chosenSpeciesFeats,
    characterFeatOwners,
  ].flat();
}

function extractChoiceIndex(choiceId: string) {
  const parts = choiceId.split(".");
  return parts.slice(-2).map(Number);
}

function isMainFeatChoice(id: string): boolean {
  return id.includes("feats.");
}

function isFeatSubChoice(id: string) {
  const lastTwo = extractChoiceIndex(id);

  return (
    (id.includes(ClassFeatureName.ABILITY_SCORE_IMPROVEMENT) &&
      lastTwo.includes(1)) ||
    (id.includes(SpeciesFeatureName.FEAT) && lastTwo.includes(0))
  );
}

export function getAllResolvedActions(character: Character): ResolvedAction[] {
  const owners = getAllFeatureOwners(character);
  const combinedUsesByTrackingId = getCombinedUsesByTrackingId(
    character,
    owners,
  );
  return owners.flatMap((owner) => {
    const feature = getOwnerFeature(owner);
    return (feature?.actionGrants ?? [])
      .filter((grant) => resolve(grant.isGranted, character))
      .map((grant) => {
        const trackingId = getTrackingKey(owner, grant);
        return {
          owner,
          grant,
          trackingId,
          limitedUse: combinedUsesByTrackingId.get(trackingId),
        };
      });
  });
}

export function getResolvedFeatureUses(
  character: Character,
  owner: BackendFeatureOwner,
): ResolvedFeatureUse[] {
  const feature = getOwnerFeature(owner);
  if (!feature?.uses) {
    return [];
  }

  const owners = getAllFeatureOwners(character);
  const combinedUsesByTrackingId = getCombinedUsesByTrackingId(
    character,
    owners,
  );
  const grants = (feature.actionGrants ?? []).filter((grant) =>
    resolve(grant.isGranted, character),
  );
  const featureGrants = feature.actionGrants ?? [];
  const featureUses = featureGrants.length
    ? grants.map((grant) => ({
        grant,
        trackingId: getTrackingKey(owner, grant),
      }))
    : [{ grant: undefined, trackingId: getFeatureTrackingKey(owner) }];

  return featureUses.map(({ grant, trackingId }) => ({
    owner,
    grant,
    trackingId,
    limitedUse: combinedUsesByTrackingId.get(trackingId),
  }));
}

export function getFeatureUsesByTrackingId(
  character: Character,
): Map<string, LimitedUse> {
  return getCombinedUsesByTrackingId(character, getAllFeatureOwners(character));
}

export function getLimitedUseByTrackingId(
  character: Character,
  trackingId: string,
): LimitedUse | undefined {
  return getFeatureUsesByTrackingId(character).get(trackingId);
}

function getCombinedUsesByTrackingId(
  character: Character,
  owners: BackendFeatureOwner[],
): Map<string, LimitedUse> {
  const usesByTrackingId = new Map<string, LimitedUse[]>();
  for (const owner of owners) {
    const feature = getOwnerFeature(owner);
    if (feature?.uses) {
      const grants = feature.actionGrants ?? [];
      const keys = new Set(
        grants.length > 0
          ? grants.map((grant) => getTrackingKey(owner, grant))
          : [getFeatureTrackingKey(owner)],
      );
      for (const key of keys) {
        const existing = usesByTrackingId.get(key) ?? [];
        const limitedUse = resolve(feature.uses, {
          ...character,
          hitDice: [],
          name: "",
        });
        if (limitedUse) {
          usesByTrackingId.set(key, [...existing, limitedUse]);
        }
      }
    }
  }

  return new Map(
    [...usesByTrackingId].map(([key, usesList]) => [
      key,
      usesList.length === 1
        ? usesList[0]
        : combineLimitedUses(usesList, !NON_STACKING_RESOURCE_IDS.has(key)),
    ]),
  );
}

function getFeatureTrackingKey(owner: BackendFeatureOwner): string {
  const feature = getOwnerFeature(owner);
  return "sharedResourceId" in feature && feature.sharedResourceId
    ? feature.sharedResourceId
    : feature.name;
}

function combineLimitedUses(
  usesList: LimitedUse[],
  canStack: boolean,
): LimitedUse {
  return {
    amount: (character: Character, equippedItems: Inventory["items"]) => {
      const amounts = usesList.map(({ amount }) =>
        typeof amount === "function"
          ? amount(character, equippedItems)
          : amount,
      );
      return canStack
        ? amounts.reduce((sum, amount) => sum + amount, 0)
        : Math.max(...amounts);
    },
    recharge: usesList[0].recharge,
    rechargeAmount: "all",
  };
}
