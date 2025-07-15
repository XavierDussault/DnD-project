import BuilderBackgroundText from "@/locales/interfaces/CharacterBuilder/Background/BuilderBackgroundText";
import ToggableHeader from "./ToggableHeader";
import { useState } from "react";
import { InputField } from "@/components/Base/Form/InputField";
import { Alignment } from "~dtos/enums/alignment";
import { translateOptionText } from "@/pages/dashboard/CharacterBuilder/builder.utils";
import { LIFESTYLES } from "~dtos/constants/lifestyle";
import { Money } from "~dtos/dto/money";
import OptionSelect from "../../OptionSelect";
import { Character } from "~dtos/dto/character-dto";
import { UpdateChoiceRequest } from "~dtos/requests/character/update-choice-request";

interface Props {
  readonly character: Character;
  readonly text: BuilderBackgroundText;
  readonly lang: string;
  readonly onHandleChange: () => void;
  readonly onSelectionChange: (value: UpdateChoiceRequest) => void;
}

function CharacterDetails({
  character,
  text,
  lang,
  onHandleChange,
  onSelectionChange,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const formatCurrency = (cost: Money) => {
    if (cost.value === 0) {
      return "";
    }

    const moreValue = cost.value >= 10 ? "minimum" : "";
    return `(${cost.value} ${cost.currency} ${moreValue})`;
  };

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
      {isOpen && (
        <div className="relative top-[-10px] mx-0.5 flex flex-col gap-4 border-x-2 border-x-[#ece9e9] bg-white px-[15px] py-5 text-sm leading-[1.7] after:absolute after:inset-x-[-2px] after:bottom-[-8px] after:h-[28px] after:bg-paper-bottom after:bg-[length:100%_28px] after:bg-no-repeat after:content-[''] ">
          <OptionSelect
            id={"characteristics.alignment"}
            character={character}
            onSelectionChange={onSelectionChange}
            lang={lang}
            label={text.characteristics.alignment}
            text={text.select}
            optionGroup={{
              section: "background",
              type: "alignment",
              isInfinite: false,
              options: Object.values(Alignment).map((alignment) => ({
                text: translateOptionText("alignment", alignment, "background"),
                value: alignment,
              })),
              updgrades: { times: 1 },
            }}
          />

          <InputField
            label={text.characteristics.faith}
            name="characteristics.faith"
            onBlur={onHandleChange}
          />

          <OptionSelect
            id={"characteristics.lifestyle"}
            character={character}
            lang={lang}
            label={text.characteristics.lifestyle}
            onSelectionChange={onSelectionChange}
            text={text.select}
            optionGroup={{
              section: "background",
              type: "lifestyle",
              isInfinite: false,
              options: Object.values(LIFESTYLES).map((lifestyle) => ({
                text: `${translateOptionText(
                  "lifestyle",
                  lifestyle.name,
                  "background",
                )} ${formatCurrency(lifestyle.cost)}`,
                value: lifestyle.name,
              })),
              updgrades: { times: 1 },
            }}
          />
        </div>
      )}
    </div>
  );
}
export default CharacterDetails;
