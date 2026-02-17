import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import { Inventory } from "~dtos/dto/inventory";
import ModalSectionPreview from "../ModalSectionPreview";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import PossessionsModal from "./partials/PossessionsModal";
interface Props {
  readonly inventory?: Inventory;
  readonly sectionText: BuilderEquipmentText["otherPossessions"];
}

export default function OtherPossessionsSection({
  inventory = undefined,
  sectionText,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [showPossessionsModal, setShowPossessionsModal] = useState(false);

  return (
    <>
      <EquipmentSectionHeader
        title={sectionText.tabTitle}
        isOpen={isOpen}
        onOpen={setIsOpen}
      />
      <EquipmentSectionBody isOpen={isOpen}>
        <ModalSectionPreview
          text={sectionText.personalPossessions}
          section={sectionText.tabTitle}
          setShowCharacteristicModal={setShowPossessionsModal}
          contentPreview={inventory?.possessions}
        >
          <PossessionsModal
            title={
              inventory?.possessions
                ? sectionText.personalPossessions.edit
                : sectionText.personalPossessions.add
            }
            text={sectionText}
            showPossessionsModal={showPossessionsModal}
            setPossessionsModal={setShowPossessionsModal}
            inventoryId={inventory?.id || ""}
          />
        </ModalSectionPreview>
      </EquipmentSectionBody>
    </>
  );
}
