import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useState } from "react";
import { Background } from "~dtos/constants/background/background";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import {
  BACKGROUND_GROUP_PREFIX,
  CLASS_GROUP_PREFIX,
} from "../utils/startingEquipmentKeys";
import EquipmentGroup from "./EquipmentGroup";

interface Props {
  readonly sectionText: BuilderEquipmentText["startingEquipment"];
  readonly onAddClicked: (
    selectedClassIndexes: (number | null)[],
    selectedBackgroundIndexes: (number | null)[],
  ) => void;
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
        ? startingClass.startingEquipment.equipment.groups.map((group) =>
            group.length === 1 ? 0 : null,
          )
        : [],
    );

  const [
    selectedBackgroundEquipmentIndex,
    setSelectedBackgroundEquipmentIndex,
  ] = useState<(number | null)[]>(
    characterBackground
      ? characterBackground.startingEquipment.groups.map((group) =>
          group.length === 1 ? 0 : null,
        )
      : [],
  );

  const onClassEquipmentChange = (groupIndex: number, itemIndex: number) => {
    setSelectedClassEquipmentIndex((prev) => {
      const currentlySelected = prev[groupIndex] === itemIndex;
      const newSelected = currentlySelected ? null : itemIndex;
      const newSelectedClassEquipmentIndex = [...prev];
      newSelectedClassEquipmentIndex[groupIndex] = newSelected;
      return newSelectedClassEquipmentIndex;
    });
  };

  const onBackgroundEquipmentChange = (
    groupIndex: number,
    itemIndex: number,
  ) => {
    setSelectedBackgroundEquipmentIndex((prev) => {
      const currentlySelected = prev[groupIndex] === itemIndex;
      const newSelected = currentlySelected ? null : itemIndex;
      const newSelectedBackgroundEquipmentIndex = [...prev];
      newSelectedBackgroundEquipmentIndex[groupIndex] = newSelected;
      return newSelectedBackgroundEquipmentIndex;
    });
  };

  const handleClearAll = () => {
    setSelectedClassEquipmentIndex((prev) =>
      prev.map(() => null),
    );
    setSelectedBackgroundEquipmentIndex((prev) =>
      prev.map(() => null),
    );
  };

  return startingClass || characterBackground ? (
    <div>
      {startingClass && (
        <div>
          <div className="my-3.75 text-center font-roboto text-lg leading-[1.2] md:text-left">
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
                    itemKeyPrefix={CLASS_GROUP_PREFIX}
                    selectedIndexes={selectedClassEquipmentIndex}
                    onChange={(itemIndex: number) =>
                      onClassEquipmentChange(index, itemIndex)
                    }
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
          <div className="my-3.75 text-center font-roboto text-lg leading-[1.2] md:text-left">
            {sectionText.backgrounds[characterBackground.name]} -{" "}
            {sectionText.startingEquipment}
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
                    itemKeyPrefix={BACKGROUND_GROUP_PREFIX}
                    selectedIndexes={selectedBackgroundEquipmentIndex}
                    onChange={(itemIndex: number) =>
                      onBackgroundEquipmentChange(index, itemIndex)
                    }
                    lang={lang}
                    text={sectionText}
                  />
                );
              },
            )}
          </div>
        </div>
      )}
      <div className="mt-3.75 text-center">
        <button
          className={`mr-3.75 py-2.25 px-3.75 duration-50 m-0 inline-block rounded-[3px] border border-[] bg-[#c53131] align-baseline font-roboto-condensed text-[10px] uppercase text-white transition-all hover:bg-[#9c2727] hover:text-white hover:shadow-[inset_0_0_10px_2px_#731d1d] disabled:border-[#eaeaea] disabled:bg-[#f9f9f9] disabled:text-[#aaaaaa] disabled:hover:shadow-none`}
          disabled={
            selectedClassEquipmentIndex.every((index) => index === null) &&
            selectedBackgroundEquipmentIndex.every((index) => index === null)
          }
          onClick={() =>
            onAddClicked(
              selectedClassEquipmentIndex,
              selectedBackgroundEquipmentIndex,
            )
          }
        >
          <span>{sectionText.addStartingEquipment}</span>
        </button>
        <span
          className="cursor-pointer text-[#1c9aef] no-underline"
          onClick={handleClearAll}
          onKeyDown={(e) => handleKeyboardEvent(e, handleClearAll)}
          role="button"
          tabIndex={0}
        >
          {sectionText.clearAll}
        </span>
      </div>
    </div>
  ) : (
    <div className="my-5 text-center">{sectionText.noClassAndBackground}</div>
  );
}
