import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { BaseFeature } from "~dtos/types/character-class.type";
import { OptionGroup } from "~dtos/types/options.type";
import FeatureOptionsList from "../FeatureOptionsList";
import FeatureParagraphs from "../FeatureParagraphs";
import { buildClassOptionId } from "./utils/classOptionsUtils";

interface Props {
  readonly character: Character;
  readonly classLevel: ClassLevel;
  readonly feature: BaseFeature;
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly isGroupVisible?: (optionGroup: OptionGroup) => boolean;
}
// TODO it's not always the right amount of option
// TODO buildClassOptionId works but currently not fully working because if choices are not in the right order, it will not work. Need to find a way to get the right index of the choice in the option group
export default function ClassFeatureDescription({
  character,
  classLevel,
  feature,
  characterClassName,
  lang,
  text,
  optionsGroup = [],
  isGroupVisible = () => true,
}: Props) {
  const { updateChoice } = useCharacter(character?.id);
  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;

  return (
    <>
      <FeatureParagraphs
        lang={lang}
        paragraphs={descriptions.paragraphs}
        keyPrefix="classfeat-paragraph"
      />
      <FeatureOptionsList
        optionsGroup={optionsGroup}
        lang={lang}
        text={text.select}
        character={character}
        isGroupVisible={isGroupVisible}
        buildKey={(g, i) =>
          `${g.section}-${g.type}.lv${g.upgrades.level ?? 0}.${i}`
        }
        buildId={(g, i, k) =>
          buildClassOptionId(g, characterClassName, feature.name, i, k)
        }
        onSelectionChange={updateChoice}
      />
    </>
  );
}
