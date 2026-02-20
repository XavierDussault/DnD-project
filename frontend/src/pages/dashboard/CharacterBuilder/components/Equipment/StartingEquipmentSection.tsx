import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import useInventory from "@/pages/dashboard/Equipment/hooks/useInventory";
import { handleKeyboardEvent } from "@/utils/eventHelper";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { Inventory } from "~dtos/dto/inventory";
import { findReferenceBackground } from "~dtos/utils/backgroundUtils";
import { findReferenceClass } from "~dtos/utils/classNameUtils";
import { useStartingEquipmentPayload } from "./hooks/useStartingEquipmentPayload";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import StartingEquipment from "./partials/StartingEquipment";
import StartingGold from "./partials/StartingGold";

interface Props {
  readonly character: Character;
  readonly inventory?: Inventory;
  readonly sectionText: BuilderEquipmentText["startingEquipment"];
  readonly lang: string;
}

export default function StartingEquipmentSection({
  character,
  inventory = undefined,
  sectionText,
  lang,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [openedSection, setOpenedSection] = useState<
    "equipment" | "gold" | null
  >(null);
  const { addStartingEquipment, updateCurrencies } = useInventory(
    character.inventoryId,
  );

  const baseClass = character.classes[0];
  const referenceClass = baseClass
    ? findReferenceClass(baseClass.name, baseClass.edition)
    : undefined;

  const referenceBackground = character.background
    ? findReferenceBackground(character.background.feature)
    : undefined;

  const { buildStartingEquipmentPayload } = useStartingEquipmentPayload({
    character,
    inventory,
    lang,
    referenceClass,
    referenceBackground,
  });

  const onAddEquipmentClicked = (
    selectedClassIndexes: (number | null)[],
    selectedBackgroundIndexes: (number | null)[],
  ) => {
    const payload = buildStartingEquipmentPayload(
      selectedClassIndexes,
      selectedBackgroundIndexes,
    );

    addStartingEquipment(payload, {
      onSuccess: () => {
        setOpenedSection(null);
      },
    });
  };

  const onAddGoldClicked = (amountToAdd: number) => {
    console.info("Adding gold: ", amountToAdd);
    updateCurrencies(
      { GP: (inventory?.currency.GP ?? 0) + amountToAdd },
      {
        onSuccess: () => {
          setOpenedSection(null);
        },
      },
    );
  };

  const renderOpnenedSection = () => {
    if (openedSection === "equipment") {
      return (
        <StartingEquipment
          startingClass={referenceClass}
          characterBackground={referenceBackground}
          lang={lang}
          onAddClicked={onAddEquipmentClicked}
          sectionText={sectionText}
        />
      );
    } else if (openedSection === "gold") {
      return (
        <StartingGold
          sectionText={sectionText}
          startingClass={referenceClass}
          onAddClicked={onAddGoldClicked}
        />
      );
    }
    return <></>;
  };

  return (
    <>
      <EquipmentSectionHeader
        title={sectionText.tabTitle}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <div className="m-5">
          <div className="text-sm text-center">{sectionText.choose}</div>
          <div className="itens-center flex font-roboto-condensed text-base font-bold justify-center leading-none mb-5 uppercase">
            <div
              className="cursor-pointer"
              onClick={() => setOpenedSection("equipment")}
              tabIndex={0}
              onKeyDown={(e) =>
                handleKeyboardEvent(e, () => setOpenedSection("equipment"))
              }
              role="button"
            >
              {sectionText.equipment}
            </div>
            <div className="text-xs font-normal py-0 px-2.5">
              {sectionText.or}
            </div>
            <div
              className="cursor-pointer"
              onClick={() => setOpenedSection("gold")}
              tabIndex={0}
              onKeyDown={(e) =>
                handleKeyboardEvent(e, () => setOpenedSection("gold"))
              }
              role="button"
            >
              {sectionText.gold}
            </div>
          </div>
          {renderOpnenedSection()}
        </div>
      </EquipmentSectionBody>
    </>
  );
}
