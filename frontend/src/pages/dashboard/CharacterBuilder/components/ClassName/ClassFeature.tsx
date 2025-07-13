import { useState } from "react";
import Paragraph from "../Paragraph";
import ClassModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ClassModalText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { ClassName } from "~dtos/enums/class-name";
import { Feature, OptionGroup } from "~dtos/constants/classes/character-class";
import ClassFeatureHeader from "./partials/ClassFeature/ClassFeatureHeader";
import OptionSelect from "../OptionSelect";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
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
    const upgradeLevel = optionGroup.updgrades.level ?? 0;
    return (
      upgradeLevel <= (classLevel?.level ?? 0) &&
      Array(optionGroup.updgrades.times)
        .fill(null)
        .some((_, i) => {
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
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 block border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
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
            const upgradeLevel = optionGroup.updgrades.level ?? 0;
            return (
              upgradeLevel <= (classLevel?.level ?? 0) && (
                <div
                  key={`${optionGroup.section}-${optionGroup.type}.lv${upgradeLevel}.${index}`}
                >
                  {Array(optionGroup.updgrades.times)
                    .fill(null)
                    .map((_, i) => (
                      <OptionSelect
                        id={`${optionGroup?.type}.${characterClassName}.${feature.name}.lv${upgradeLevel}.${index}.${i}`}
                        key={`${optionGroup.section}-${optionGroup.type}.lv${upgradeLevel}[${i}]`}
                        lang={lang}
                        optionGroup={optionGroup}
                        text={text.select}
                        character={character}
                        onSelectionChange={(value) => handleSelectChange(value)}
                      />
                    ))}
                </div>
              )
            );
          })}
        </div>
      )}
    </div>
  );
}
export default ClassFeature;
