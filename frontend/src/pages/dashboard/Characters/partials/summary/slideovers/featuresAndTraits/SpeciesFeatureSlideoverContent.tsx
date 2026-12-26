import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import SpeciesFeatureDescription from "@/pages/dashboard/CharacterBuilder/components/Species/SpeciesFeatureDescription";
import { recalculateSpeciesOptions } from "@/pages/dashboard/CharacterBuilder/components/Species/utils/speciesOptionsUtils";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { SpeciesFeature } from "~dtos/types/species.type";
interface Props {
  readonly character: Character;
  readonly feature: SpeciesFeature;
  readonly characterSpecies?: SpeciesName;
  readonly lang: string;
  readonly featuresText: SpecieModalText["features"];
}

export default function SpeciesFeatureSlideoverContent({
  character,
  feature,
  characterSpecies = undefined,
  lang,
  featuresText,
}: Props) {
  const recalculatedOptions = recalculateSpeciesOptions(
    character,
    feature.name,
    feature.options,
  );

  return (
    <div className="mt-2">
      <SpeciesFeatureDescription
        character={character}
        feature={feature}
        characterSpecies={characterSpecies}
        lang={lang}
        featuresText={featuresText}
        optionsGroup={recalculatedOptions}
      />
    </div>
  );
}
