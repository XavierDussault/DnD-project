import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import ClassFeatureDescription from "@/pages/dashboard/CharacterBuilder/components/ClassName/ClassFeatureDescription";
import {
  isClassGroupActive,
  recalculateClassOptions,
} from "@/pages/dashboard/CharacterBuilder/components/ClassName/utils/classOptionsUtils";
import { getClassLevel } from "~dtos/constants/utils/classes-utils";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { BaseFeature } from "~dtos/types/character-class.type";

interface Props {
  readonly character: Character;
  readonly classLevel: ClassLevel;
  readonly feature: BaseFeature;
  readonly characterClassName: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
}

export default function ClassFeatureSlideoverContent({
  character,
  classLevel,
  feature,
  characterClassName,
  lang,
  text,
}: Props) {
  const recalculatedOptions = recalculateClassOptions(
    character,
    classLevel,
    feature.name,
    feature.options,
  );

  console.log(recalculatedOptions, classLevel);

  return (
    <div className="mt-2">
      <ClassFeatureDescription
        character={character}
        classLevel={classLevel}
        feature={feature}
        characterClassName={characterClassName}
        lang={lang}
        text={text}
        optionsGroup={recalculatedOptions}
        isGroupVisible={(g) =>
          isClassGroupActive(g, getClassLevel(character, classLevel.name))
        }
      />
    </div>
  );
}
