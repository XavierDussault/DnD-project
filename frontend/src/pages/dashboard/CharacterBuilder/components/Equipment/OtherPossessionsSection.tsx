import BuilderEquipmentText from "@/locales/interfaces/CharacterBuilder/Equipment/BuilderEquipmentText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import ModalSectionPreview from "../ModalSectionPreview";
import EquipmentSectionBody from "./partials/EquipmentSectionBody";
import EquipmentSectionHeader from "./partials/EquipmentSectionHeader";
import PossessionsModal from "./partials/PossessionsModal";
interface Props {
  readonly character?: Character;
  readonly sectionText: BuilderEquipmentText["otherPossessions"];
}

export default function OtherPossessionsSection({
  character = undefined,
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
          contentPreview={character?.inventory.possessions}
        >
          <PossessionsModal
            title={
              character?.inventory.possessions
                ? sectionText.personalPossessions.edit
                : sectionText.personalPossessions.add
            }
            text={sectionText}
            showPossessionsModal={showPossessionsModal}
            setPossessionsModal={setShowPossessionsModal}
          />
        </ModalSectionPreview>
      </EquipmentSectionBody>
    </>
  );
}
