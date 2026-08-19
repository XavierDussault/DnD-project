import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import SpeciesNameText from "@/locales/interfaces/CharacterBuilder/Species/SpeciesNameText";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { OptionGroup } from "~dtos/types/options.type";
import { SpeciesFeature as Feature } from "~dtos/types/species.type";
import { getIsMissingValue } from "../../builder.utils";
import ToggableBody from "../ToggableBody";
import { useFeatureCollapsible } from "../useFeatureCollapsible";
import SpecieFeatureHeader from "./partials/SpecieFeature/SpecieFeatureHeader";
import SpeciesFeatureDescription from "./SpeciesFeatureDescription";
import { buildSpeciesOptionId } from "./utils/speciesOptionsUtils";

interface Props {
  readonly character: Character;
  readonly feature: Feature;
  readonly characterSpecies?: SpeciesName;
  readonly lang: string;
  readonly featuresText: SpecieModalText["features"];
  readonly speciesText: SpeciesNameText;
  readonly optionsGroup?: OptionGroup[];
  readonly displaySpeciesName?: boolean;
}

export default function SpeciesFeature({
  character,
  feature,
  characterSpecies = undefined,
  lang,
  featuresText,
  speciesText,
  optionsGroup = [],
  displaySpeciesName = false,
}: Props) {
  const { isOpen, onOpen } = useFeatureCollapsible();

  const isMissingValue = getIsMissingValue({
    optionsGroup,
    selectedChoices: character?.choices.species,
    buildId: (group, groupIndex, choiceIndex) =>
      buildSpeciesOptionId(
        group,
        characterSpecies,
        feature.name,
        groupIndex,
        choiceIndex,
      ),
  });

  return (
    <div>
      <SpecieFeatureHeader
        feature={feature}
        featuresText={featuresText}
        optionsGroup={optionsGroup}
        speciesName={characterSpecies}
        speciesText={speciesText}
        onOpen={onOpen}
        isOpen={isOpen}
        isMissingValue={isMissingValue}
        displaySpeciesName={displaySpeciesName}
      />
      <ToggableBody isOpen={isOpen}>
        <SpeciesFeatureDescription
          character={character}
          characterSpecies={characterSpecies}
          feature={feature}
          lang={lang}
          featuresText={featuresText}
          optionsGroup={optionsGroup}
        />
      </ToggableBody>
    </div>
  );
}
