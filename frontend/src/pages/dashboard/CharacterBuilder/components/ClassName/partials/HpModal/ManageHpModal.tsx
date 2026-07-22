import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import useCharacterEquippedItems from "@/pages/dashboard/Characters/hooks/useCharacterEquippedItems";
import { getMaxHitPoints } from "@/pages/dashboard/Characters/utils/healthUtils";
import { useState } from "react";
import { Character, HealthPoints } from "~dtos/dto/character-dto";
import Modal from "../../../Modal";
import Paragraph from "../../../Paragraph";
import HpModalDescription from "./HpModalDescription";
import HpModalForm from "./HpModalForm";

interface Props {
  readonly character: Character;
  readonly showManageHpModal: boolean;
  readonly setShowManageHpModal: (val: boolean) => void;
  readonly text: ManageHpModalText;
  readonly onApplyHpChange: (healthPoints: HealthPoints) => void;
  readonly classNames: CharacterClassText;
}

function ManageHpModal({
  character,
  showManageHpModal,
  setShowManageHpModal,
  text,
  onApplyHpChange,
  classNames,
}: Props) {
  const [characterValues, setCharacterValues] = useState(character);

  function onValueChanged(newCharacterValues: Character) {
    setCharacterValues(newCharacterValues);
  }

  const { equippedItems } = useCharacterEquippedItems(character);

  return (
    <Modal
      title={text.title}
      buttonsText={text.buttons}
      showModal={showManageHpModal}
      setShowModal={setShowManageHpModal}
      onApplyChange={() => {
        onApplyHpChange(characterValues?.healthPoints ?? { rolledHp: 1 });
      }}
    >
      <div className="bottom-11.25 top-15 inset-0 overflow-y-auto">
        <div>
          <div className="mb-3.75 text-center">
            <div className="text-[10px] uppercase text-[#aaa]">
              {text.maxHitPoints}
            </div>
            <div className="text-4xl font-bold leading-none">
              {getMaxHitPoints(characterValues, equippedItems)}
            </div>
          </div>
          <HpModalForm
            text={text.form}
            character={characterValues}
            onValueChanged={onValueChanged}
          />
          <HpModalDescription
            text={text.description}
            character={character}
            classNames={classNames}
          />
          <div>
            {text.explanation.paragraphs.map((paragraph) => (
              <Paragraph
                key={paragraph.content[0]?.length}
                paragraph={paragraph}
              ></Paragraph>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default ManageHpModal;
