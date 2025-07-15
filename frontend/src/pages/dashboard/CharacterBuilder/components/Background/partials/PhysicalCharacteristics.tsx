import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import ToggableHeader from "./ToggableHeader";
import { useState } from "react";
import { InputField } from "@/components/Base/Form/InputField";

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
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 flex flex-col gap-4 border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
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
        </div>
      )}
    </div>
  );
}
export default PhysicalCharacteristics;
