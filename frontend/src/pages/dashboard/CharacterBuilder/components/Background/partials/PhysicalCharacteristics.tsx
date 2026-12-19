import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import { useState } from "react";
import CharacteristicInput from "./CharacteristicInput";
import ToggableBody from "../../ToggableBody";
import ToggableHeader from "../../ToggableHeader";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly onHandleChange: () => void;
}

export default function PhysicalCharacteristics({
  text,
  onHandleChange,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <ToggableHeader
        title={text.details}
        subtitles={[
          text.characteristics.hair,
          text.characteristics.skin,
          text.characteristics.eyes,
          text.characteristics.height,
          text.characteristics.weight,
          text.characteristics.age,
          text.characteristics.gender,
        ]}
        isOpen={isOpen}
        onOpen={(value) => setIsOpen(value)}
      />
      <ToggableBody isOpen={isOpen}>
        <>
          <CharacteristicInput
            label={text.characteristics.hair}
            name="hair"
            onBlur={onHandleChange}
          />

          <CharacteristicInput
            label={text.characteristics.skin}
            name="skin"
            onBlur={onHandleChange}
          />

          <CharacteristicInput
            label={text.characteristics.eyes}
            name="eyes"
            onBlur={onHandleChange}
          />

          <CharacteristicInput
            label={text.characteristics.height}
            name="height"
            onBlur={onHandleChange}
          />

          <CharacteristicInput
            label={`${text.characteristics.weight} (lbs)`}
            name="weight"
            onBlur={onHandleChange}
          />

          <CharacteristicInput
            label={text.characteristics.age}
            name="age"
            onBlur={onHandleChange}
          />

          <CharacteristicInput
            label={text.characteristics.gender}
            name="gender"
            onBlur={onHandleChange}
          />
        </>
      </ToggableBody>
    </div>
  );
}
