import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import { Background } from "~dtos/constants/background/background";
import { CharacterClass } from "~dtos/constants/classes/character-class";
import EquipmentGroup from "./EquipmentGroup";
import { Character } from "~dtos/dto/character-dto";

interface Props {
  readonly character: Character;
  readonly sectionText: BuilderEquipmentText["startingEquipment"];
  readonly onAddClicked: (amountToAdd: number) => void;
  readonly startingClass?: CharacterClass;
  readonly characterBackground?: Background;
  readonly lang: string;
}

export default function StartingEquipment({
  character,
  sectionText,
  onAddClicked,
  startingClass = undefined,
  characterBackground = undefined,
  lang,
}: Props) {

  console.log(character);

  const [selectedClassEquipmentIndex, setSelectedClassEquipmentIndex] =
    useState<(number | null)[]>(
      startingClass
        ? startingClass.startingEquipment.equipment.groups.map(() => null)
        : [],
    );

  const onClassEquipmentChange = (groupIndex: number, newSelected: number|null) => {
    setSelectedClassEquipmentIndex((prev) => {
      const newSelectedClassEquipmentIndex = [...prev];
      newSelectedClassEquipmentIndex[groupIndex] = newSelected;
      return newSelectedClassEquipmentIndex;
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
                const key = `starting-equipment-group-${index}`;
                return (
                  <EquipmentGroup
                    key={key}
                    character={character}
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
          <div className="builder-page-subheader">
            Criminal / Spy Starting Equipment
          </div>
          <div className="starting-equipment-slots">
            <div className="starting-equipment-slot">
              <div className="starting-equipment-rule-slots">
                <div className="starting-equipment-rule-slot starting-equipment-rule-slot-active starting-equipment-rule-slot-selected">
                  <div className="starting-equipment-rule-slot-selection">
                    <div className="starting-equipment-rule-slot-checkmark">
                      <div
                        className="ddbc-checkbox character-checkbox  ddbc-checkbox--is-enabled character-checkbox-enabled ddbc-checkbox--is-interactive character-checkbox-interactive"
                        role="checkbox"
                        aria-checked="true"
                      >
                        <div className="ddbc-checkbox__input character-checkbox-input">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 1792 1792"
                            className="ddbc-svg ddbc-check-svg ddbc-svg--positive"
                          >
                            <path
                              fill="#00c680"
                              d="M1671 566q0 40-28 68l-724 724-136 136q-28 28-68 28t-68-28l-136-136-362-362q-28-28-28-68t28-68l136-136q28-28 68-28t68 28l294 295 656-657q28-28 68-28t68 28l136 136q28 28 28 68z"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="starting-equipment-rule-content">
                    <div className="starting-equipment-rule-slot-name">
                      crowbar
                    </div>
                    <div className="starting-equipment-rules"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="starting-equipment-slot">
              <div className="starting-equipment-rule-slots">
                <div className="starting-equipment-rule-slot starting-equipment-rule-slot-active starting-equipment-rule-slot-selected">
                  <div className="starting-equipment-rule-slot-selection">
                    <div className="starting-equipment-rule-slot-checkmark">
                      <div
                        className="ddbc-checkbox character-checkbox  ddbc-checkbox--is-enabled character-checkbox-enabled ddbc-checkbox--is-interactive character-checkbox-interactive"
                        role="checkbox"
                        aria-checked="true"
                      >
                        <div className="ddbc-checkbox__input character-checkbox-input">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 1792 1792"
                            className="ddbc-svg ddbc-check-svg ddbc-svg--positive"
                          >
                            <path
                              fill="#00c680"
                              d="M1671 566q0 40-28 68l-724 724-136 136q-28 28-68 28t-68-28l-136-136-362-362q-28-28-28-68t28-68l136-136q28-28 68-28t68 28l294 295 656-657q28-28 68-28t68 28l136 136q28 28 28 68z"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="starting-equipment-rule-content">
                    <div className="starting-equipment-rule-slot-name">
                      a set of dark common clothes including a hood
                    </div>
                    <div className="starting-equipment-rules"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="starting-equipment-slot">
              <div className="starting-equipment-rule-slots">
                <div className="starting-equipment-rule-slot starting-equipment-rule-slot-active starting-equipment-rule-slot-selected">
                  <div className="starting-equipment-rule-slot-selection">
                    <div className="starting-equipment-rule-slot-checkmark">
                      <div
                        className="ddbc-checkbox character-checkbox  ddbc-checkbox--is-enabled character-checkbox-enabled ddbc-checkbox--is-interactive character-checkbox-interactive"
                        role="checkbox"
                        aria-checked="true"
                      >
                        <div className="ddbc-checkbox__input character-checkbox-input">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 1792 1792"
                            className="ddbc-svg ddbc-check-svg ddbc-svg--positive"
                          >
                            <path
                              fill="#00c680"
                              d="M1671 566q0 40-28 68l-724 724-136 136q-28 28-68 28t-68-28l-136-136-362-362q-28-28-28-68t28-68l136-136q28-28 68-28t68 28l294 295 656-657q28-28 68-28t68 28l136 136q28 28 28 68z"
                            ></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="starting-equipment-rule-content">
                    <div className="starting-equipment-rule-slot-name">
                      a pouch containing 15 gp
                    </div>
                    <div className="starting-equipment-rules"></div>
                  </div>
                </div>
              </div>
            </div>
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
