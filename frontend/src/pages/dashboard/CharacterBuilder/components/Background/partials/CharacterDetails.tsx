import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { useState } from "react";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";
import BackgroundCharacteristicSelect from "./BackgroundCharacteristicSelect";
import CharacteristicInput from "./CharacteristicInput";
import ToggableBody from "../../ToggableBody";
import ToggableHeader from "../../ToggableHeader";

interface Props {
  readonly character: Character;
  readonly text: BuilderBackgroundText;
  readonly lang: string;
  readonly onHandleChange: () => void;
  readonly onSelectionChange: (value: UpdateChoiceRequest) => void;
}

export default function CharacterDetails({
  character,
  text,
  lang,
  onHandleChange,
  onSelectionChange,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <ToggableHeader
        title={text.details}
        subtitles={[
          text.characteristics.alignment,
          text.characteristics.faith,
          text.characteristics.lifestyle,
        ]}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
      />
      <ToggableBody isOpen={isOpen}>
        <>
          <BackgroundCharacteristicSelect
            type="alignment"
            character={character}
            onSelectionChange={onSelectionChange}
            lang={lang}
            label={text.characteristics.alignment}
            text={text.select}
            sortOptions={false}
          />

          <CharacteristicInput
            label={text.characteristics.faith}
            name="faith"
            onBlur={onHandleChange}
          />

          <BackgroundCharacteristicSelect
            type="lifestyle"
            character={character}
            lang={lang}
            label={text.characteristics.lifestyle}
            onSelectionChange={onSelectionChange}
            text={text.select}
            sortOptions={false}
          />
        </>
      </ToggableBody>
    </div>
  );
}
