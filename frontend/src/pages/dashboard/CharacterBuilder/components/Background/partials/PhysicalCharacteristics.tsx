import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import ToggableHeader from "../../ToggableHeader";
import { useState } from "react";
import { InputField } from "@/components/Base/Form/InputField";
import ToggableBody from "../../ToggableBody";

interface Props {
  readonly text: BuilderBackgroundText;
  readonly onHandleChange: () => void;
}

function PhysicalCharacteristics({ text, onHandleChange }: Props) {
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
          <InputField
            label={text.characteristics.hair}
            name="characteristics.hair"
            onBlur={onHandleChange}
          />

          <InputField
            label={text.characteristics.skin}
            name="characteristics.skin"
            onBlur={onHandleChange}
          />

          <InputField
            label={text.characteristics.eyes}
            name="characteristics.eyes"
            onBlur={onHandleChange}
          />

          <InputField
            label={text.characteristics.height}
            name="characteristics.height"
            onBlur={onHandleChange}
          />

          <InputField
            label={`${text.characteristics.weight} (lbs)`}
            name="characteristics.weight"
            onBlur={onHandleChange}
            type="number"
            step={1}
            min={0}
          />

          <InputField
            label={text.characteristics.age}
            name="characteristics.age"
            onBlur={onHandleChange}
            type="number"
            step={1}
            min={0}
          />

          <InputField
            label={text.characteristics.gender}
            name="characteristics.gender"
            onBlur={onHandleChange}
          />
        </>
      </ToggableBody>
    </div>
  );
}
export default PhysicalCharacteristics;
