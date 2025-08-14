import { useState } from "react";
import Paragraph from "../Paragraph";
import SpecieModalText from "@/locales/interfaces/CharacterBuilder/Species/SpecieModalText";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import { SpeciesFeature as Feature } from "~dtos/constants/species/species";
import OptionSelect from "../OptionSelect";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { OptionGroup } from "~dtos/constants/classes/character-class";
import SpecieFeatureHeader from "./partials/SpecieFeature/SpecieFeatureHeader";
import { useCharacterSpecieContext } from "./partials/hooks/useCharacterSpecieContext";
import { SpeciesName } from "~dtos/enums/species/species-name";
import { translateOptionText } from "../../builder.utils";

interface Props {
  readonly feature: Feature;
  readonly characterSpecies?: SpeciesName;
  readonly lang: string;
  readonly text: SpecieModalText["features"];
  readonly optionsGroup?: OptionGroup[];
}

function SpeciesFeature({
  feature,
  characterSpecies = undefined,
  lang,
  text,
  optionsGroup = [],
}: Props) {
  const { character } = useCharacterSpecieContext();

  const { updateChoice } = useCharacter(character?.id);

  const [isOpen, setIsOpen] = useState(false);

  const handleSelectChange = (updateChoiceRequest: UpdateChoiceRequest) => {
    updateChoice(updateChoiceRequest);
  };

  const descriptions =
    lang === "en" ? feature.descriptionEn : feature.descriptionFr;

  const isMissingValue = optionsGroup.some((optionGroup, index) => {
    return Array(optionGroup.upgrades.times)
      .fill(null)
      .some((_, i) => {
        const id = `${optionGroup?.type}.${characterSpecies}.${feature.name}.${index}.${i}`;
        const selectedChoice = character?.choices.species.find(
          (choice) => choice.id === id,
        );
        return !selectedChoice?.value;
      });
  });

  return (
    <div>
      <SpecieFeatureHeader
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
                  key={`speciefeat-paragraph-${lang}-${index}`}
                  paragraph={paragraph}
                />
              ))}
            </div>
          </div>
          {optionsGroup.map((optionGroup, index) => (
            <div key={`${optionGroup.section}-${optionGroup.type}.${index}`}>
              {Array(optionGroup.upgrades.times)
                .fill(null)
                .map((_, i) => (
                  <OptionSelect
                    id={`${optionGroup?.type}.${characterSpecies}.${feature.name}.${index}.${i}`}
                    key={`${optionGroup.section}-${optionGroup.type}[${i}]`}
                    lang={lang}
                    optionGroup={{
                      ...optionGroup,
                      options: optionGroup.options.map((option) => ({
                        value: option.value,
                        text: translateOptionText(
                          optionGroup.type,
                          option.value,
                          optionGroup.section,
                        ),
                        descriptionEn:
                          "descriptionEn" in option
                            ? option.descriptionEn
                            : undefined,
                        descriptionFr:
                          "descriptionFr" in option
                            ? option.descriptionFr
                            : undefined,
                      })),
                    }}
                    text={text.select}
                    character={character}
                    onSelectionChange={(value) => handleSelectChange(value)}
                  />
                ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default SpeciesFeature;
