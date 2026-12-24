import CharacterSheetText from "@/locales/interfaces/CharacterBuilder/CharacterSheet/CharacterSheetText";
import Paragraph from "@/pages/dashboard/CharacterBuilder/components/Paragraph";
import { Character } from "~dtos/dto/character-dto";
import { ResolvedAction } from "~dtos/utils/actionsUtils";
import CharacterFeatSlideoverContent from "./CharacterFeatSlideoverContent";
import ClassFeatSlideoverContent from "./ClassFeatSlideoverContent";
import ClassFeatureSlideoverContent from "./ClassFeatureSlideoverContent";
import SpeciesFeatSlideoverContent from "./SpeciesFeatSlideoverContent";
import SpeciesFeatureSlideoverContent from "./SpeciesFeatureSlideoverContent";

interface Props {
  readonly owner: NonNullable<ResolvedAction["owner"]>;
  readonly character: Character;
  readonly lang: string;
  readonly text: CharacterSheetText["actions"];
}

export default function OwnerDescription({
  owner,
  character,
  lang,
  text,
}: Props) {
  switch (owner.kind) {
    case "classFeature":
      return (
        <ClassFeatureSlideoverContent
          character={character}
          classLevel={owner.classLevel}
          feature={owner.feature}
          characterClassName={owner.characterClassName}
          lang={lang}
          text={{
            level: text.level,
            choices: text.choices,
            select: text.select,
            feats: text.classFeatureNames,
          }}
        />
      );
    case "speciesFeature":
      return (
        <SpeciesFeatureSlideoverContent
          character={character}
          feature={owner.feature}
          characterSpecies={owner.characterSpecies}
          lang={lang}
          featuresText={{
            feats: text.speciesFeatureNames,
            select: text.select,
            choices: text.choices,
          }}
        />
      );
    case "classFeat":
      return (
        <ClassFeatSlideoverContent
          character={character}
          parentFeature={owner.feature}
          classLevel={owner.classLevel}
          feat={owner.feat}
          characterClassName={owner.characterClassName}
          lang={lang}
          text={text.select}
        />
      );
    case "speciesFeat":
      return (
        <SpeciesFeatSlideoverContent
          character={character}
          parentFeature={owner.feature}
          feat={owner.feat}
          characterSpecies={owner.characterSpecies}
          lang={lang}
          text={text.select}
        />
      );
    case "characterFeat":
      return (
        <CharacterFeatSlideoverContent
          character={character}
          feat={owner.feat}
          lang={lang}
          text={text.select}
        />
      );
    case "constant":
      return (
        <>
          {(lang === "en"
            ? owner.descriptionEn
            : owner.descriptionFr
          ).paragraphs.map((paragraph, index) => (
            <Paragraph
              key={`constant-owner-desc-${index}`}
              paragraph={paragraph}
            />
          ))}
        </>
      );
    default:
      return null;
  }
}
