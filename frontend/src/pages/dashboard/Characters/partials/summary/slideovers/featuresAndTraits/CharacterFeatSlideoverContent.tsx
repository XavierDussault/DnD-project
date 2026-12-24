import FormsText from "@/locales/interfaces/FormsText";
import FeatDescription from "@/pages/dashboard/CharacterBuilder/components/Species/FeatDescription";
import { Character } from "~dtos/dto/character-dto";
import { Feat } from "~dtos/types/feats.type";

interface Props {
  readonly character: Character;
  readonly feat: Feat;
  readonly lang: string;
  readonly text: FormsText;
}

export default function CharacterFeatSlideoverContent({
  character,
  feat,
  lang,
  text,
}: Props) {
  return (
    <div className="mt-2">
      <FeatDescription
        character={character}
        feat={feat}
        lang={lang}
        selectText={text}
        optionsGroup={feat.options}
        buildId={(g, i, k) => `${g.type}.characterFeat.${i}.${k}`}
      />
    </div>
  );
}
