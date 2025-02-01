import { useState } from "react";
import Paragraph from "../Paragraph";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { Character } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";
import ClassFeatureHeader from "./partials/ClassFeature/ClassFeatureHeader";
import ClassFeatureSelect from "./partials/ClassFeature/ClassFeatureSelect";

interface Props {
  readonly feature: Feature;
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly character?: Character;
  readonly onSelectionChange?: (
    updateChoiceRequest: UpdateChoiceRequest,
  ) => void;
}

function ClassFeature({
  feature,
  characterClassName = undefined,
  lang,
  text,
  optionsGroup = [],
  character = undefined,
  onSelectionChange = undefined,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    if (onSelectionChange !== undefined) {
      onSelectionChange(updateChoiceRequest);
    }
  };

  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;

  return (
    <div>
      <ClassFeatureHeader
        feature={feature}
        text={text}
        optionsGroup={optionsGroup}
        onOpen={(value) => setIsOpen(value)}
        isOpen={isOpen}
      />
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
          <div>
            <div>
              {descriptions.paragraphs.map((paragraph, index) => (
                <Paragraph
                  key={`feat-paragraph-${lang}-${index}`}
                  paragraph={paragraph}
                />
              ))}
            </div>
          </div>
          {optionsGroup.map((optionGroup) => (
            <div
              key={`${optionGroup.section}-${optionGroup.type}.lv${optionGroup.updgrades.level}`}
            >
              {Array(optionGroup.updgrades.times)
                .fill(null)
                .map(
                  (_, i) =>
                    optionGroup.updgrades.level === feature.level && (
                      <ClassFeatureSelect
                        key={`${optionGroup.section}-${optionGroup.type}.lv${optionGroup.updgrades.level}[${i}]`}
                        feature={feature}
                        lang={lang}
                        optionGroup={optionGroup}
                        choiceIndex={i}
                        text={text}
                        character={character}
                        characterClassName={characterClassName}
                        onSelectionChange={(value) => handleSelectChange(value)}
                      />
                    ),
                )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default ClassFeature;
