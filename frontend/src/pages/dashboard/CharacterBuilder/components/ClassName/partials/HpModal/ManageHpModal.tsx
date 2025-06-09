import ManageHpModalText from "@/locales/interfaces/CharacterBuilder/ClassName/ManageHpModalText";
import { Character, HealthPoints } from "~dtos/dto/character-dto";
import { getMaxHitPoints } from "@/pages/dashboard/Characters/utils/utils";
import HpModalForm from "./HpModalForm";
import CharacterClassText from "@/locales/interfaces/Character/CharacterClassText";
import HpModalDescription from "./HpModalDescription";
import Paragraph from "../../../Paragraph";
import { useState } from "react";
import Modal from "../../../Modal";

interface Props {
  readonly character?: Character;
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
      <div className="left-0 max-h-[550px] overflow-y-auto bg-white p-5">
        <div className="inset-0 bottom-[45px] top-[60px] overflow-y-auto">
          <div>
            <div className="mb-[15px] text-center">
              <div className="text-[#aaa] text-[10px] uppercase">
                {text.maxHitPoints}
              </div>
              <div className="text-4xl leading-none font-bold">
                {getMaxHitPoints(characterValues)}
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
      </div>
    </Modal>
  );
}
export default ManageHpModal;
