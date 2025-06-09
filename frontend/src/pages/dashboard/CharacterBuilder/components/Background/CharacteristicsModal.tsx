import { TextArea } from "@/components/Base/Form/TextArea";
import Modal from "../Modal";
import CharacteristicTable from "./partials/CharacteristicTable";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { Character } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";

interface Props {
  readonly title: string;
  readonly sectionKey: "personality" | "ideals" | "bonds" | "flaws";
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly characteristics?: ShortDescription[];
  readonly lang: string;
  readonly showCharacteristicsModal: boolean;
  readonly setShowCharacteristicsModal: (val: boolean) => void;
}

function CharacteristicsModal({
  title,
  sectionKey,
  text,
  character,
  characteristics,
  lang,
  showCharacteristicsModal,
  setShowCharacteristicsModal,
}: Props) {
  return (
    <Modal
      title={title}
      buttonsText={text.buttons}
      showModal={showCharacteristicsModal}
      setShowModal={setShowCharacteristicsModal}
      onApplyChange={function (): void {
        throw new Error("Function not implemented.");
      }}
    >
      <div>
        <TextArea
          label={text.characteristics[sectionKey]}
          rows={1}
          placeholder="Add traits here..."
          name={"characteristics.personality"}
        />
        <div className="box-border">
          <div className="text-base leading-4">
            <div className="mt-5">
              What is your character like? How do their Ability Scores, like
              Wisdom or Charisma, contribute to their personality?
            </div>
            <div className="description-suggestion-heading">Suggestions</div>
            {characteristics && (
              <div className="ct-suggestions-table">
                <CharacteristicTable
                  characteristics={characteristics}
                  title={text.characteristics.personality}
                  addText={text.add}
                  randomText={text.random}
                  lang={lang}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default CharacteristicsModal;
