import FormsText from "@/locales/interfaces/FormsText";
import FeatDescription from "@/pages/dashboard/CharacterBuilder/components/Species/FeatDescription";
import {
  buildSpeciesOptionId,
  recalculateSpeciesOptions,
  sliceFeatOwnOptions,
} from "@/pages/dashboard/CharacterBuilder/components/Species/utils/speciesOptionsUtils";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { Feat } from "~dtos/types/feats.type";
import { SpeciesFeature } from "~dtos/types/species.type";

interface Props {
  readonly character: Character;
  readonly parentFeature: SpeciesFeature;
  readonly feat: Feat;
  readonly characterSpecies?: SpeciesName;
  readonly lang: string;
  readonly text: FormsText;
}

export default function SpeciesFeatSlideoverContent({
  character,
  parentFeature,
  feat,
  characterSpecies = undefined,
  lang,
  text,
}: Props) {
  const baseOptionsLength = parentFeature.options?.length ?? 0;

  const fullOptions = recalculateSpeciesOptions(
    character,
    parentFeature.name,
    parentFeature.options,
  );

  const featOwnOptions = sliceFeatOwnOptions(baseOptionsLength, fullOptions);

  return (
    <div className="mt-2">
      <FeatDescription
        character={character}
        feat={feat}
        lang={lang}
        selectText={text}
        optionsGroup={featOwnOptions}
        buildId={(g, i, k) =>
          buildSpeciesOptionId(
            g,
            characterSpecies,
            parentFeature.name,
            baseOptionsLength + i,
            k,
          )
        }
      />
    </div>
  );
}
