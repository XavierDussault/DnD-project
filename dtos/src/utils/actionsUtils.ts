import {
  Character,
  CharacterSpecie,
  Choices,
  ClassLevel,
} from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";
import { ClassName } from "~dtos/enums/class-name";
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

function getOwnerFeature(
  owner: BackendFeatureOwner,
): Feat | BaseFeature | SpeciesFeature {
  switch (owner.kind) {
    case "classFeature":
    case "speciesFeature":
      return owner.feature;
    case "classFeat":
    case "speciesFeat":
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

function parseChoiceId(id: string) {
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
}: {
  classes: ClassLevel[];
  choices: Choices;
  species?: CharacterSpecie;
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
        const { featureName } = parseChoiceId(choice.id);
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
        const { featureName } = parseChoiceId(choice.id);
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

  return [
    classFeatureOwners,
    subClassFeatureOwners,
    speciesFeatureOwners,
    chosenClassFeats,
    chosenSpeciesFeats,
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

  const usesByTrackingId = new Map<string, LimitedUse[]>();
  for (const owner of owners) {
    const feature = getOwnerFeature(owner);
    if (feature?.uses) {
      const grants = feature.actionGrants ?? [];
      const keys = new Set(
        grants.length > 0
          ? grants.map((g) => getTrackingKey(owner, g))
          : [
              "sharedResourceId" in feature && feature.sharedResourceId
                ? feature.sharedResourceId
                : feature.name,
            ],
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

  const combinedUsesByTrackingId = new Map<string, LimitedUse>();
  for (const [key, usesList] of usesByTrackingId) {
    combinedUsesByTrackingId.set(
      key,
      usesList.length === 1 ? usesList[0] : combineLimitedUses(usesList),
    );
  }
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

function combineLimitedUses(usesList: LimitedUse[]): LimitedUse {
  return {
    amount: (character: Character, equippedItems: Inventory["items"]) =>
      usesList.reduce((sum, u) => {
        const value =
          typeof u.amount === "function"
            ? u.amount(character, equippedItems)
            : u.amount;
        return sum + value;
      }, 0),
    recharge: usesList[0].recharge,
    rechargeAmount: "all",
  };
}
