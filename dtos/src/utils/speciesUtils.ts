import { OptionGroup } from "~dtos/constants/classes/character-class";
import { SPECIES, SpeciesFeature } from "~dtos/constants/species/species";
import { Ability } from "~dtos/enums/ability";
import { CHOOSABLE_LANGUAGES, Language } from "~dtos/enums/languages/languages";
import { SpeciesFeatureName } from "~dtos/enums/species/species-feature-name";
import { SpeciesName } from "~dtos/enums/species/species-name";

export function createDarkvisionFeature(
  distance: number,
  sentenceEn: string,
  sentenceFr: string,
): SpeciesFeature {
  return {
    name: SpeciesFeatureName.DARKVISION,
    darkvision: distance,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            `${sentenceEn} You can see in dim light within ${distance} feet of you as if it were bright light, and in darkness as if it were dim light. You can't discern color in darkness, only shades of gray.`,
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            `${sentenceFr} Vous pouvez voir dans la pénombre à moins de ${distance} pieds de vous comme une lumière vive, et dans l'obscurité comme une lumière tamisée. Dans l'obscurité, vous ne pouvez distinguer les couleurs, seulement les nuances de gris.`,
          ],
        },
      ],
    },
  };
}

export function createSuperiorDarkvisionFeature(
  oldDistance: number,
  newDistance: number,
): SpeciesFeature {
  return {
    name: SpeciesFeatureName.SUPERIOR_DARKVISION,
    darkvision: newDistance,
    descriptionEn: {
      paragraphs: [
        {
          content: [
            `Your darkvision has a range of ${newDistance} feet, instead of ${oldDistance}.`,
          ],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [
            `Votre vision dans le noir a une portée de  ${newDistance} pieds, au lieu de  ${oldDistance}.`,
          ],
        },
      ],
    },
  };
}

export function createAbilityScoreIncreaseFeature(
  increases: {
    abilities: Ability[];
    score: number;
    options?: OptionGroup;
  }[],
): SpeciesFeature {
  return {
    name: SpeciesFeatureName.ABILITY_SCORE_INCREASE,
    abilityIncrease: increases,
    descriptionEn: {
      paragraphs: [
        {
          content: increases.map((inc) => {
            if (inc.abilities.length) {
              const abilityList =
                inc.abilities.length === 6
                  ? "all ability"
                  : inc.abilities
                      .map(
                        (ability) =>
                          `<strong>${ability
                            .substring(0, 3)
                            .toUpperCase()}</strong>`,
                      )
                      .join(", ") ?? "all abilities";
              return `Increase ${abilityList} score(s) by ${inc.score}.`;
            }
            return `${inc.options?.updgrades.times} different ability scores of your choice increase by ${inc.score}.`;
          }),
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: increases.map((inc) => {
            if (inc.abilities.length) {
              const abilityList =
                inc.abilities.length === 6
                  ? "toutes les abilités"
                  : inc.abilities
                      ?.map(
                        (ability) =>
                          `<strong>${ability
                            .substring(0, 3)
                            .toUpperCase()}</strong>`,
                      )
                      .join(", ") ?? "chaque abilité";
              return `Augmente le score de ${abilityList} de ${inc.score}.`;
            }
            return `Le score de ${inc.options?.updgrades.times} abilités de votre choix augmente de ${inc.score}.`;
          }),
        },
      ],
    },
  };
}

export function createLanguagesFeature(
  descriptionEn: string,
  descriptionFr: string,
  baseLanguages: Language[],
): SpeciesFeature {
  return {
    name: SpeciesFeatureName.LANGUAGES,
    language: {
      proficiencie: [],
      options: {
        isInfinite: false,
        section: "species",
        type: "languages",
        options: CHOOSABLE_LANGUAGES.filter((language) =>
          baseLanguages.includes(language),
        ).map((language) => ({
          text: language.name,
          value: language.name,
        })),
        updgrades: { times: 1 },
      },
    },
    descriptionEn: {
      paragraphs: [
        {
          content: [descriptionEn],
        },
      ],
    },
    descriptionFr: {
      paragraphs: [
        {
          content: [descriptionFr],
        },
      ],
    },
  };
}

export function findReferenceSpecie(specieName: SpeciesName, edition = 2014) {
  const parent = findParentSpecie(specieName, edition);

  if (!parent) {
    return;
  }

  return (
    parent.subSpecies.find(
      (subSpecie) =>
        subSpecie.name === specieName && subSpecie.edition === edition,
    ) ?? parent
  );
}

export function findParentSpecie(specieName: SpeciesName, edition = 2014) {
  return SPECIES.find((specie) =>
    specie.subSpecies.length > 0
      ? specie.subSpecies.some(
          (subSpecie) =>
            subSpecie.name === specieName && subSpecie.edition === edition,
        )
      : specie.name === specieName && specie.edition === edition,
  );
}

export function findGlobalSpecies(specieName: SpeciesName, edition = 2014) {
  return {
    referenceSpecies: findReferenceSpecie(specieName, edition),
    parentSpecies: findParentSpecie(specieName, edition),
  };
}
