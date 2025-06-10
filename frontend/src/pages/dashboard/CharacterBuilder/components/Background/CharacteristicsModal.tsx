import { TextArea } from "@/components/Base/Form/TextArea";
import Modal from "../Modal";
import CharacteristicTable from "./partials/CharacteristicTable";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/BuilderBackgroundText";
import { Character } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import useCharacter from "@/pages/dashboard/Characters/hooks/useCharacter";
import { useFormContext } from "@/hooks/useFormContext";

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
  const { updateCharacteristics } = useCharacter(character.id);
  const { getValues } = useFormContext<Character>();

  const handleUpdateCharacteristics = () => {
    updateCharacteristics({
      [sectionKey]: getValues().characteristics[sectionKey],
    });
  };

  return (
    <Modal
      title={title}
      buttonsText={text.buttons}
      showModal={showCharacteristicsModal}
      setShowModal={setShowCharacteristicsModal}
      onApplyChange={handleUpdateCharacteristics}
    >
      <div>
        <TextArea
          label={text.characteristics[sectionKey]}
          rows={1}
          placeholder={`Add ${text.characteristics[
            sectionKey
          ].toLocaleLowerCase(lang)} here...`}
          name={`characteristics.${sectionKey}`}
        />
        <div className="box-border">
          <div className="text-base leading-4">
            <div className="mt-5">
              {text.characteristicDescriptions[sectionKey]}
            </div>
            {characteristics && (
              <>
                <div className="font-roboto-condensed text-sm font-bold mt-5 mb-2.5 uppercase">
                  {text.suggestions}
                </div>
                <CharacteristicTable
                  characteristics={characteristics}
                  title={text.characteristics.personality}
                  addText={text.add}
                  randomText={text.random}
                  lang={lang}
                  character={character}
                  sectionKey={sectionKey}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
export default CharacteristicsModal;
