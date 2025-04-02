import { useState } from "react";
import Paragraph from "../Paragraph";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { Character, ClassLevel } from "~dtos/dto/character-dto";
import { ClassName } from "~dtos/enums/class-name";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";
import ClassFeatureHeader from "./partials/ClassFeature/ClassFeatureHeader";
import ClassFeatureSelect from "./partials/ClassFeature/ClassFeatureSelect";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { ClassFeatureName } from "~dtos/enums/class-feature-name";

interface Props {
  readonly feature: Feature;
  readonly characterClassName?: ClassName;
  readonly lang: string;
  readonly text: ClassModalText["features"];
  readonly optionsGroup?: OptionGroup[];
  readonly character?: Character;
  readonly classLevel?: ClassLevel;
}

function ClassFeature({
  feature,
  characterClassName = undefined,
  lang,
  text,
  optionsGroup = [],
  character = undefined,
  classLevel = undefined,
}: Props) {
  const { updateChoice } = useCharacter(character?.id);

  const [isOpen, setIsOpen] = useState(false);

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;

  const isMissingValue = optionsGroup.some((optionGroup, index) => {
    return (
      optionGroup.updgrades.level <= (classLevel?.level ?? 0) &&
      Array(optionGroup.updgrades.times)
        .fill(null)
        .some((_, i) => {
          const id = `${optionGroup.type}.${characterClassName}.lv${optionGroup.updgrades.level}.${index}.${i}`;
          const selectedChoice = character?.choices.classSelection.find(
            (choice) => choice.id === id,
          );
          return !selectedChoice?.value;
        })
    );
  });

  if (feature.name === ClassFeatureName.ELDRITCH_INVOCATIONS) {
    console.log(optionsGroup);
  }

  return (
    <div>
      <ClassFeatureHeader
        feature={feature}
        text={text}
        optionsGroup={optionsGroup}
        onOpen={(value) => setIsOpen(value)}
        isOpen={isOpen}
        isMissingValue={isMissingValue}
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
          {optionsGroup.map(
            (optionGroup, index) =>
              optionGroup.updgrades.level <= (classLevel?.level ?? 0) && (
                <div
                  key={`${optionGroup.section}-${optionGroup.type}.lv${optionGroup.updgrades.level}.${index}`}
                >
                  {Array(optionGroup.updgrades.times)
                    .fill(null)
                    .map((_, i) => (
                      <ClassFeatureSelect
                        key={`${optionGroup.section}-${optionGroup.type}.lv${optionGroup.updgrades.level}[${i}]`}
                        lang={lang}
                        optionGroup={optionGroup}
                        choiceIndex={`${index}.${i}`}
                        text={text}
                        character={character}
                        characterClassName={characterClassName}
                        onSelectionChange={(value) => handleSelectChange(value)}
                      />
                    ))}
                </div>
              ),
          )}
        </div>
      )}
    </div>
  );
}
export default ClassFeature;
