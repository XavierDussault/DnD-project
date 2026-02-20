import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useState } from "react";
import { Feature } from "~dtos/constants/classes/character-class";
import { ClassName } from "~dtos/enums/class-name";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { OptionGroup } from "~dtos/types/options";
import OptionSelect from "../OptionSelect";
import Paragraph from "../Paragraph";
import ToggableBody from "../ToggableBody";
import ClassFeatureHeader from "./partials/ClassFeature/ClassFeatureHeader";
import { useCharacterClassContext } from "./partials/hooks/useCharacterClassContext";

interface Props {
  readonly feature: Feature;
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
}

function ClassFeature({
  feature,
  characterClassName = undefined,
  lang,
  text,
  optionsGroup = [],
}: Props) {
  const { character, classLevel } = useCharacterClassContext();

  const { updateChoice } = useCharacter(character?.id);

  const [isOpen, setIsOpen] = useState(false);

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };
  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;

  const isMissingValue = optionsGroup.some((optionGroup, index) => {
    const upgradeLevel = optionGroup.upgrades.level ?? 0;
    return (
      upgradeLevel <= (classLevel?.level ?? 0) &&
      Array.from({ length: optionGroup.upgrades.times }).some((_, i) => {
        const id = `${optionGroup.type}.${characterClassName}.${feature.name}.lv${upgradeLevel}.${index}.${i}`;
        const selectedChoice = character?.choices.classSelection.find(
          (choice) => choice.id === id,
        );
        return !selectedChoice?.value;
      })
    );
  });

  return (
    <div>
      <ClassFeatureHeader
        feature={feature}
        classLevel={classLevel}
        text={text}
        optionsGroup={optionsGroup}
        onOpen={(value) => setIsOpen(value)}
        isOpen={isOpen}
        isMissingValue={isMissingValue}
      />
      <ToggableBody isOpen={isOpen}>
        <>
          <div>
            <div>
              {descriptions.paragraphs.map((paragraph, index) => (
                <Paragraph
                  key={`classfeat-paragraph-${lang}-${index}`}
                  paragraph={paragraph}
                />
              ))}
            </div>
          </div>
          {optionsGroup.map((optionGroup, index) => {
            const upgradeLevel = optionGroup.upgrades.level ?? 0;
            return (
              upgradeLevel <= (classLevel?.level ?? 0) && (
                <div
                  key={`${optionGroup.section}-${optionGroup.type}.lv${upgradeLevel}.${index}`}
                >
                  {Array.from({ length: optionGroup.upgrades.times }).map(
                    (_, i) => (
                      <OptionSelect
                        id={`${optionGroup?.type}.${characterClassName}.${feature.name}.lv${upgradeLevel}.${index}.${i}`}
                        key={`${optionGroup.section}-${optionGroup.type}.lv${upgradeLevel}[${i}]`}
                        lang={lang}
                        optionGroup={optionGroup}
                        text={text.select}
                        character={character}
                        onSelectionChange={(value) => handleSelectChange(value)}
                      />
                    ),
                  )}
                </div>
              )
            );
          })}
        </>
      </ToggableBody>
    </div>
  );
}
export default ClassFeature;
