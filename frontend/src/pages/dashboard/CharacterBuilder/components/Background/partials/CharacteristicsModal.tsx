import { TextArea } from "@/components/Base/Form/TextArea";
import { useFormContext } from "@/hooks/useFormContext";
import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import useCharacterBackground from "@/pages/dashboard/Characters/hooks/useCharacterBackground";
import { CharacterTraitType } from "@/pages/dashboard/Characters/utils/enum/character-trait-type";
import { toastSuccess } from "@/utils/notification";
import { Character, CharacterUpdatable } from "~dtos/dto/character-dto";
import { ShortDescription } from "~dtos/utils/DescriptionText";
import Modal from "../../Modal";
import CharacteristicTable from "./CharacteristicTable";

interface Props {
  readonly title: string;
  readonly sectionKey: CharacterTraitType;
  readonly text: BuilderBackgroundText;
  readonly character: Character;
  readonly characteristics?: ShortDescription[];
  readonly lang: string;
  readonly showCharacteristicsModal: boolean;
  readonly setShowCharacteristicsModal: (val: boolean) => void;
}

export default function CharacteristicsModal({
  title,
  sectionKey,
  text,
  character,
  characteristics = [],
  lang,
  showCharacteristicsModal,
  setShowCharacteristicsModal,
}: Props) {
  const { updateCharacteristics } = useCharacterBackground(character.id);
  const { getValues } = useFormContext<CharacterUpdatable>();

  const handleUpdateCharacteristics = () => {
    updateCharacteristics(
      {
        [sectionKey]: getValues().characteristics?.[sectionKey]?.trim(),
      },
      { onSuccess: () => toastSuccess(text.characteristicsUpdated) },
    );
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
          placeholder={text.textAreaPlaceHolder(
            text.characteristics[sectionKey],
          )}
          name={`characteristics.${sectionKey}`}
        />
        {characteristics.length > 0 && (
          <div className="box-border">
            <div className="text-sm leading-4">
              <div className="mt-5">
                {text.characteristicDescriptions[sectionKey]}
              </div>

              <div className="mb-2.5 mt-5 font-roboto-condensed text-sm font-bold uppercase">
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
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
