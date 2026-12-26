import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { Character } from "~dtos/dto/character-dto";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { OptionGroup } from "~dtos/types/options.type";
import { SpeciesFeature } from "~dtos/types/species.type";
import { translateOptionText } from "../../builder.utils";
import FeatureOptionsList from "../FeatureOptionsList";
import FeatureParagraphs from "../FeatureParagraphs";
import { buildSpeciesOptionId } from "./utils/speciesOptionsUtils";

interface Props {
  readonly character: Character;
  readonly feature: SpeciesFeature;
  readonly characterSpecies?: SpeciesName;
  readonly lang: string;
  readonly featuresText: SpecieModalText["features"];
  readonly optionsGroup?: OptionGroup[];
}

export default function SpeciesFeatureDescription({
  character,
  feature,
  characterSpecies,
  lang,
  featuresText,
  optionsGroup = [],
}: Props) {
  const { updateChoice } = useCharacter(character?.id);
  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;
  return (
    <>
      <FeatureParagraphs
        lang={lang}
        paragraphs={descriptions.paragraphs}
        keyPrefix="speciefeat-paragraph"
      />
      <FeatureOptionsList
        optionsGroup={optionsGroup}
        lang={lang}
        text={featuresText.select}
        character={character}
        buildKey={(g, i) => `${g.section}-${g.type}.${i}`}
        buildId={(g, i, k) =>
          buildSpeciesOptionId(g, characterSpecies, feature.name, i, k)
        }
        transformGroup={(g) => ({
          ...g,
          options: g.options.map((option) => ({
            ...option,
            text: translateOptionText(g.type, option.value, g.section),
          })),
        })}
        onSelectionChange={updateChoice}
      />
    </>
  );
}
