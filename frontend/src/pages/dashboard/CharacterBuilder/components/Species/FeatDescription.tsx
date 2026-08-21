import FormsText from "@/locales/interfaces/FormsText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { Character } from "~dtos/dto/character-dto";
import { Feat } from "~dtos/types/feats.type";
import { OptionGroup } from "~dtos/types/options.type";
import { translateOptionText } from "../../builder.utils";
import FeatureOptionsList from "../FeatureOptionsList";
import FeatureParagraphs from "../FeatureParagraphs";

interface Props {
  readonly character: Character;
  readonly feat: Feat;
  readonly lang: string;
  readonly selectText: FormsText;
  readonly optionsGroup?: OptionGroup[];
  readonly buildId: (
    optionGroup: OptionGroup,
    groupIndex: number,
    choiceIndex: number,
  ) => string;
  readonly buildKey?: (optionGroup: OptionGroup, groupIndex: number) => string;
}

export default function FeatDescription({
  character,
  feat,
  lang,
  selectText,
  optionsGroup = [],
  buildId,
  buildKey = (g, i) => `${g.section}-${g.type}.${i}`,
}: Props) {
  const { updateChoice } = useCharacter(character?.id);
  const descriptions = lang === "en" ? feat.descriptionEn : feat.descriptionFr;

  return (
    <>
      <FeatureParagraphs
        lang={lang}
        paragraphs={descriptions.paragraphs}
        keyPrefix="feat-paragraph"
      />
      <FeatureOptionsList
        optionsGroup={optionsGroup}
        lang={lang}
        text={selectText}
        character={character}
        buildKey={buildKey}
        buildId={buildId}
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
