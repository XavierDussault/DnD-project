import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import { Background } from "~dtos/constants/background/background";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import EquipmentGroup from "./EquipmentGroup";

interface Props {
  readonly sectionText: BuilderEquipmentText["startingEquipment"];
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly startingClass?: CharacterClass;
  readonly characterBackground?: Background;
  readonly lang: string;
}

export default function StartingEquipment({
  sectionText,
  onAddClicked,
  startingClass = undefined,
  characterBackground = undefined,
  lang,
}: Props) {

  const [selectedClassEquipmentIndex, setSelectedClassEquipmentIndex] =
    useState<(number | null)[]>(
      startingClass
        ? startingClass.startingEquipment.equipment.groups.map(() => null)
        : [],
    );

  const [selectedBackgroundEquipmentIndex, setSelectedBackgroundEquipmentIndex] =
    useState<(number | null)[]>(
      characterBackground
        ? characterBackground.startingEquipment.groups.map(() => null)
        : [],
    );

  const onClassEquipmentChange = (groupIndex: number, newSelected: number|null) => {
    setSelectedClassEquipmentIndex((prev) => {
      const newSelectedClassEquipmentIndex = [...prev];
      newSelectedClassEquipmentIndex[groupIndex] = newSelected;
      return newSelectedClassEquipmentIndex;
    });
  };

  const onBackgroundEquipmentChange = (groupIndex: number, newSelected: number|null) => {
    setSelectedBackgroundEquipmentIndex((prev) => {
      const newSelectedBackgroundEquipmentIndex = [...prev];
      newSelectedBackgroundEquipmentIndex[groupIndex] = newSelected;
      return newSelectedBackgroundEquipmentIndex;
    });
  };

  return startingClass || characterBackground ? (
    <div>
      {startingClass && (
        <div>
          <div className="text-center font-roboto text-lg leading-[1.2] my-3.75 md:text-left">
            {sectionText.classes[startingClass.type]} -{" "}
            {sectionText.startingEquipment}
          </div>
          <div className="flex flex-col gap-2">
            {startingClass.startingEquipment.equipment.groups.map(
              (group, index) => {
                const key = `starting-equipment-class-group-${index}`;
                return (
                  <EquipmentGroup
                    key={key}
                    group={group}
                    groupIndex={index}
                    onChange={(newSelected: number|null) => onClassEquipmentChange(index, newSelected)}
                    lang={lang}
                    text={sectionText}
                  />
                );
              },
            )}
          </div>
        </div>
      )}
      {characterBackground && (
        <div>
          <div className="text-center font-roboto text-lg leading-[1.2] my-3.75 md:text-left">
            {sectionText.backgrounds[characterBackground.name]} - {sectionText.startingEquipment}
          </div>
          <div className="flex flex-col gap-2">
         {characterBackground.startingEquipment.groups.map(
              (group, index) => {
                const key = `starting-equipment-background-group-${index}`;
                return (
                  <EquipmentGroup
                    key={key}
                    group={group}
                    groupIndex={index}
                    onChange={(newSelected: number|null) => onBackgroundEquipmentChange(index, newSelected)}
                    lang={lang}
                    text={sectionText}
                  />
                );
              },
            )}
          </div>
        </div>
      )}
      <div className="starting-equipment-gear-actions">
        <button
          className="ct-theme-button ct-theme-button--filled ct-theme-button--interactive ct-button character-button ddbc-button character-button"
          role="button"
        >
          <span className="ct-button__content">Add Starting Equipment</span>
        </button>
        <a className="ddbc-link">Clear All</a>
      </div>
    </div>
  ) : (
    <div className="my-5 text-center">{sectionText.noClassAndBackground}</div>
  );
}
