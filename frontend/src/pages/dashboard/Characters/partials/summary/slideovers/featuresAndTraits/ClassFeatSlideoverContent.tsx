import FormsText from "@/locales/interfaces/FormsText";
import {
  buildClassOptionId,
  recalculateClassOptions,
} from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classOptionsUtils";
import FeatDescription from "@/pages/dashboard/CharacterBuilder/components/Species/FeatDescription";
import { sliceFeatOwnOptions } from "@/pages/dashboard/CharacterBuilder/components/Species/utils/speciesOptionsUtils";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { BaseFeature } from "~dtos/types/character-class.type";
import { Feat } from "~dtos/types/feats.type";

interface Props {
  readonly character: Character;
  readonly parentFeature: BaseFeature;
  readonly classLevel: ClassLevel;
  readonly feat: Feat;
  readonly characterClassName: ClassName;
  readonly lang: string;
  readonly text: FormsText;
}

export default function ClassFeatSlideoverContent({
  character,
  parentFeature,
  classLevel,
  feat,
  characterClassName,
  lang,
  text,
}: Props) {
  const baseOptionsLength = (parentFeature.options?.length ?? 0) + 1;

  const fullOptions = recalculateClassOptions(
    character,
    classLevel,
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
          buildClassOptionId(
            g,
            characterClassName,
            parentFeature.name,
            baseOptionsLength + i,
            k,
          )
        }
      />
    </div>
  );
}
