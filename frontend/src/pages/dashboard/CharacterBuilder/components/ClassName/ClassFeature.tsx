import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { ClassName } from "~dtos/enums/class-name";
import { Feature } from "~dtos/types/character-class.type";
import { OptionGroup } from "~dtos/types/options.type";
import { getIsMissingValue } from "../../builder.utils";
import ToggableBody from "../ToggableBody";
import { useFeatureCollapsible } from "../useFeatureCollapsible";
import ClassFeatureDescription from "./ClassFeatureDescription";
import ClassFeatureHeader from "./partials/ClassFeature/ClassFeatureHeader";
import { useCharacterClassContext } from "./partials/hooks/useCharacterClassContext";
import {
  buildClassOptionId,
  isClassGroupActive,
} from "./utils/classOptionsUtils";

interface Props {
  readonly feature: Feature;
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
}

export default function ClassFeature({
  feature,
  characterClassName,
  lang,
  text,
  optionsGroup = [],
}: Props) {
  const { character, classLevel } = useCharacterClassContext();
  const { isOpen, onOpen } = useFeatureCollapsible();

  const isMissingValue = getIsMissingValue({
    optionsGroup,
    selectedChoices: character?.choices.classSelection,
    isGroupActive: (group) => isClassGroupActive(group, classLevel?.level),
    buildId: (group, groupIndex, choiceIndex) =>
      buildClassOptionId(
        group,
        characterClassName,
        feature.name,
        groupIndex,
        choiceIndex,
      ),
  });

  return (
    <div>
      <ClassFeatureHeader
        feature={feature}
        classLevel={classLevel}
        text={text}
        optionsGroup={optionsGroup}
        onOpen={onOpen}
        isOpen={isOpen}
        isMissingValue={isMissingValue}
      />
      <ToggableBody isOpen={isOpen}>
        <ClassFeatureDescription
          character={character}
          classLevel={classLevel}
          feature={feature}
          characterClassName={characterClassName}
          lang={lang}
          text={text}
          optionsGroup={optionsGroup}
          isGroupVisible={(g) => isClassGroupActive(g, classLevel?.level)}
        />
      </ToggableBody>
    </div>
  );
}
